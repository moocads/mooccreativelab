import "server-only";
import { openai } from "@ai-sdk/openai";
import { generateText, Output, type UIMessage } from "ai";
import { z } from "zod";
import { MOMO_EXTRACT_MODEL } from "./config";
import { createInsightDraft, getLead, INDUSTRIES, updateConversation, updateLead, type Conversation } from "./store";

/** Plain transcript for the extraction model (text parts only, tool details dropped). */
function transcript(messages: UIMessage[]): string {
  return messages
    .map((message) => {
      const text = message.parts
        .filter((part): part is { type: "text"; text: string } => part.type === "text")
        .map((part) => part.text)
        .join(" ")
        .trim();
      return text ? `${message.role === "user" ? "Visitor" : "Momo"}: ${text}` : "";
    })
    .filter(Boolean)
    .join("\n");
}

const extractionSchema = z.object({
  summary: z.string().describe("3–5 sentence summary of the visitor's needs for the sales team, in Simplified Chinese"),
  intent: z.enum(["high", "medium", "low"]).describe("high = clear project + timeline; low = just browsing"),
  company: z.string().nullable(),
  projectType: z.enum(["website", "shopify", "unsure"]).nullable(),
  industry: z.enum(INDUSTRIES).nullable(),
  industryDetail: z.string().nullable(),
  region: z.string().nullable(),
  scale: z.string().nullable(),
  languages: z.string().nullable(),
  timeline: z.string().nullable(),
  hasExistingSite: z.boolean().nullable(),
  existingSiteUrl: z.string().nullable(),
  insights: z
    .array(
      z.object({
        industry: z.enum(INDUSTRIES),
        projectType: z.enum(["website", "shopify", "both"]),
        content: z
          .string()
          .describe("One reusable, anonymized lesson in Simplified Chinese about what businesses in this industry need from a website"),
      }),
    )
    .max(3)
    .describe("0–3 insights. Empty if the visitor gave no detailed, reusable information."),
});

const INSTRUCTIONS = `You analyse a finished sales chat between Momo (MOOC's website assistant) and a visitor.
Extract facts the visitor actually said; use null when unknown. Never invent.
Insights: only generalizable needs of businesses in that industry (pages, features, content, integrations, buyer concerns) that would help Momo ask better questions next time.
Insights must NOT contain names, company names, contact details, URLs, prices, or anything identifying. Skip vague or one-off details.`;

/**
 * End-of-chat processing: lead summary/intent for the sales table, plus industry insight drafts
 * (status "draft" — a person approves them before Momo uses them).
 */
export async function finishConversation(conversation: Conversation) {
  const messages = conversation.messages ?? [];
  const userTurns = messages.filter((message) => message.role === "user").length;
  const endedAt = new Date().toISOString();

  if (!conversation.lead) {
    if (userTurns > 0) await updateConversation(conversation.documentId, { status: "abandoned", endedAt });
    return;
  }

  const { output } = await generateText({
    model: openai(MOMO_EXTRACT_MODEL),
    output: Output.object({ schema: extractionSchema }),
    instructions: INSTRUCTIONS,
    prompt: transcript(messages),
  });

  // Fill only fields the lead does not have yet; the summary and intent are always refreshed.
  const current = await getLead(conversation.lead.documentId).catch(() => ({}) as Record<string, unknown>);
  const { insights, ...fields } = output;
  const updates: Record<string, unknown> = { summary: fields.summary, intent: fields.intent };
  for (const [key, value] of Object.entries(fields)) {
    if (key === "summary" || key === "intent") continue;
    if (value !== null && (current[key] === null || current[key] === undefined || current[key] === "")) updates[key] = value;
  }
  await updateLead(conversation.lead.documentId, updates);

  for (const insight of insights) {
    await createInsightDraft(conversation.documentId, insight).catch(() => undefined);
  }

  await updateConversation(conversation.documentId, { status: "completed", endedAt });
}
