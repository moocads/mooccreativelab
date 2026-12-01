import { openai } from "@ai-sdk/openai";
import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  isStepCount,
  streamText,
  toUIMessageStream,
  validateUIMessages,
  type UIMessage,
} from "ai";
import { z } from "zod";
import { resolveCurrency } from "@/lib/currency";
import { strapiConfigured } from "@/lib/strapi";
import { MOMO_MODEL, MOMO_PROMPT_VERSION } from "@/lib/momo/config";
import { allowRequest, clientIp, hashIp } from "@/lib/momo/guard";
import { buildSystemPrompt } from "@/lib/momo/prompt";
import { greetingMessage, MOMO_LIMITS } from "@/lib/momo/shared";
import { createConversation, findConversation, listApprovedInsights, updateConversation } from "@/lib/momo/store";
import { createMomoTools } from "@/lib/momo/tools";

export const maxDuration = 30;

const requestSchema = z.object({
  sessionId: z.string().uuid(),
  locale: z.enum(["en", "zh"]),
  message: z.object({
    id: z.string().max(100),
    role: z.literal("user"),
    parts: z
      .array(z.object({ type: z.literal("text"), text: z.string().trim().min(1).max(MOMO_LIMITS.maxMessageChars) }))
      .length(1),
  }),
});

const json = (body: unknown, status: number) => Response.json(body, { status });

export async function POST(request: Request) {
  if (!process.env.OPENAI_API_KEY || !strapiConfigured()) return json({ error: "unavailable" }, 503);

  const ip = clientIp(request.headers);
  if (!allowRequest(ip)) return json({ error: "rate_limited" }, 429);

  const parsed = requestSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return json({ error: "bad_request" }, 400);
  const { sessionId, locale, message } = parsed.data;

  // History comes from the server, never from the browser, so it cannot be forged.
  let conversation = await findConversation(sessionId);
  if (!conversation) {
    conversation = await createConversation({
      sessionId,
      locale,
      ipHash: hashIp(ip),
      messages: [greetingMessage(locale)],
      promptVersion: MOMO_PROMPT_VERSION,
    });
  }
  if (conversation.status !== "active") return json({ error: "ended" }, 403);

  const history = conversation.messages?.length ? conversation.messages : [greetingMessage(locale)];
  const userTurns = history.filter((item) => item.role === "user").length;
  if (userTurns >= MOMO_LIMITS.maxUserTurns) return json({ error: "turn_limit" }, 429);

  const { currency } = await resolveCurrency();
  const insights = await listApprovedInsights().catch(() => []);
  const state = { leadId: conversation.lead?.documentId ?? null };
  const tools = createMomoTools({ conversation, locale, currency, state });
  const documentId = conversation.documentId;

  const messages = await validateUIMessages({ messages: [...history, message as UIMessage], tools });

  const result = streamText({
    model: openai(MOMO_MODEL),
    instructions: buildSystemPrompt({ locale, currency, leadSaved: Boolean(state.leadId), insights }),
    messages: await convertToModelMessages(messages),
    tools,
    stopWhen: isStepCount(5),
    maxOutputTokens: 700,
  });

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({
      stream: result.stream,
      tools,
      originalMessages: messages,
      onError: () => (locale === "zh" ? "抱歉，目目暂时出了点问题，请稍后再试。" : "Sorry, Momo hit a problem. Please try again in a moment."),
      onEnd: async ({ messages: finalMessages }) => {
        await updateConversation(documentId, {
          messages: finalMessages,
          turnCount: finalMessages.filter((item) => item.role === "user").length,
          promptVersion: MOMO_PROMPT_VERSION,
        }).catch((error) => console.error("[momo] save conversation failed", error));
      },
    }),
  });
}
