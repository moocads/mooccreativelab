import "server-only";
import { tool } from "ai";
import { z } from "zod";
import { isCurrency, type Currency } from "@/lib/pricing";
import { priceRange, startingPrices } from "./quote";
import { createLead, INDUSTRIES, updateConversation, updateLead, type Conversation } from "./store";
import type { MomoLocale } from "./shared";

export type MomoToolContext = {
  conversation: Conversation;
  locale: MomoLocale;
  currency: Currency;
  /** Mutable per-request state: the lead id once contact details are saved. */
  state: { leadId: string | null };
};

const currencySchema = z.enum(["USD", "CAD", "CNY"]).nullable().describe("USD, CAD or CNY (RMB). Null = visitor default.");
const pickCurrency = (value: string | null, fallback: Currency): Currency => (isCurrency(value) ? value : fallback);

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function checkContact(input: { email: string | null; phone: string | null; wechat: string | null; whatsapp: string | null }) {
  const email = input.email?.trim() || null;
  const phoneDigits = input.phone?.replace(/\D/g, "") ?? "";
  const hasValid =
    (email !== null && EMAIL.test(email)) ||
    (phoneDigits.length >= 7 && phoneDigits.length <= 15) ||
    Boolean(input.wechat?.trim()) ||
    Boolean(input.whatsapp?.trim());
  const malformed = (email !== null && !EMAIL.test(email)) || (input.phone ? phoneDigits.length < 7 || phoneDigits.length > 15 : false);
  return { hasValid, malformed };
}

export function createMomoTools(ctx: MomoToolContext) {
  return {
    save_lead: tool({
      description:
        "Save the visitor's contact details and everything learned about their project so far. Call as soon as the visitor gives at least one contact method (email, phone, WeChat or WhatsApp). Call again later to add details.",
      inputSchema: z.object({
        name: z.string().max(80).describe("How the visitor wants to be called"),
        email: z.string().max(120).nullable(),
        phone: z.string().max(40).nullable(),
        wechat: z.string().max(60).nullable(),
        whatsapp: z.string().max(40).nullable(),
        preferredContact: z.enum(["email", "phone", "wechat", "whatsapp"]).nullable(),
        company: z.string().max(120).nullable(),
        projectType: z.enum(["website", "shopify", "unsure"]).nullable(),
        industry: z.enum(INDUSTRIES).nullable(),
        industryDetail: z.string().max(120).nullable().describe("Their business in their own words, e.g. 'faux fur OEM factory'"),
        region: z.string().max(120).nullable().describe("Where their customers / service area are"),
        scale: z.string().max(120).nullable().describe("e.g. '6-8 pages' or 'about 40 SKUs'"),
        languages: z.string().max(80).nullable(),
        timeline: z.string().max(80).nullable(),
        hasExistingSite: z.boolean().nullable(),
        existingSiteUrl: z.string().max(200).nullable(),
      }),
      execute: async (input) => {
        const { hasValid, malformed } = checkContact(input);
        if (!hasValid) {
          return { ok: false, error: "missing_or_invalid_contact", message: "Ask politely for a valid email, phone number, WeChat or WhatsApp." };
        }
        const suspicious = malformed || input.name.trim().length < 1 || /https?:\/\//i.test(input.name);
        if (ctx.state.leadId) {
          await updateLead(ctx.state.leadId, { ...input, needsReview: suspicious || undefined });
          return { ok: true, updated: true };
        }
        const leadId = await createLead(ctx.conversation.documentId, ctx.locale, { ...input, needsReview: suspicious });
        ctx.state.leadId = leadId;
        await updateConversation(ctx.conversation.documentId, { stage: "lead_saved" });
        return { ok: true, saved: true, next: "Thank them briefly, then call get_price_range." };
      },
    }),

    get_price_range: tool({
      description:
        "Get the price range for the visitor's project from MOOC's pricing engine. Only works after save_lead succeeded. Use the returned text exactly; do not change the numbers.",
      inputSchema: z.object({
        projectType: z.enum(["single_page", "website", "shopify"]).describe("single_page = one landing page; website = multi-page company site; shopify = online store"),
        pagesMin: z.number().int().min(1).max(200).nullable().describe("Website: lowest page estimate"),
        pagesMax: z.number().int().min(1).max(200).nullable().describe("Website: highest page estimate"),
        skusMin: z.number().int().min(0).max(100000).nullable().describe("Shopify: lowest product count estimate"),
        skusMax: z.number().int().min(0).max(100000).nullable().describe("Shopify: highest product count estimate"),
        currency: currencySchema,
      }),
      execute: async (input) => {
        const currency = pickCurrency(input.currency, ctx.currency);
        if (!ctx.state.leadId) {
          return {
            ok: false,
            error: "contact_required",
            message: "Ask for contact details first (then save_lead). You may share these starting prices only.",
            startingPrices: startingPrices(currency, ctx.locale),
          };
        }
        const range = priceRange({ ...input, currency, locale: ctx.locale });
        await updateLead(ctx.state.leadId, {
          priceRangeShown: `${range.scale}: build ${range.buildFee.text} + ${range.monthlyPlan.text} (first year ${range.firstYearTotal.text}) ${range.currency}`,
          currency,
        }).catch(() => undefined);
        return range;
      },
    }),

    get_starting_prices: tool({
      description: "Public starting ('from') prices. The only prices you may share before contact details are saved.",
      inputSchema: z.object({ currency: currencySchema }),
      execute: async ({ currency }) => startingPrices(pickCurrency(currency, ctx.currency), ctx.locale),
    }),

    end_conversation: tool({
      description:
        "End the chat. reason 'completed' after the wrap-up (visitor confirmed they're done, you gave the summary and asked for their email), 'offtopic' after three off-topic messages in a row, 'abusive' for abuse or harassment. Call it after writing your closing message.",
      inputSchema: z.object({ reason: z.enum(["completed", "offtopic", "abusive"]) }),
      execute: async ({ reason }) => {
        if (reason !== "completed") {
          await updateConversation(ctx.conversation.documentId, {
            status: reason === "abusive" ? "ended_abuse" : "ended_offtopic",
            flag: reason === "abusive" ? "abusive" : "offtopic",
            endedAt: new Date().toISOString(),
          });
        }
        // 'completed' keeps status "active" so the end-of-chat extraction (/api/momo/end) still runs;
        // the widget sees ended: true, locks the input and triggers that extraction.
        return { ended: true, reason };
      },
    }),
  };
}

export type MomoTools = ReturnType<typeof createMomoTools>;
