import "server-only";
import type { UIMessage } from "ai";
import { strapiFetch } from "@/lib/strapi";
import type { MomoLocale } from "./shared";

/** Strapi data access for Momo (collections from mooc-cms). */

export const INDUSTRIES = [
  "global_brands",
  "manufacturing",
  "education",
  "restaurant_franchise",
  "construction",
  "web3_fintech",
  "professional_services",
  "other",
] as const;
export type Industry = (typeof INDUSTRIES)[number];

export type ConversationStatus = "active" | "completed" | "abandoned" | "ended_offtopic" | "ended_abuse";
export type ConversationFlag = "normal" | "offtopic" | "suspicious" | "abusive";

export type Conversation = {
  documentId: string;
  sessionId: string;
  locale: MomoLocale;
  messages: UIMessage[] | null;
  status: ConversationStatus;
  flag: ConversationFlag;
  stage: string | null;
  turnCount: number | null;
  lead: { documentId: string } | null;
};

type One<T> = { data: T };
type Many<T> = { data: T[] };

export async function findConversation(sessionId: string): Promise<Conversation | null> {
  const query = new URLSearchParams({
    "filters[sessionId][$eq]": sessionId,
    "populate[lead][fields][0]": "documentId",
    "pagination[pageSize]": "1",
  });
  const result = await strapiFetch<Many<Conversation>>(`/momo-conversations?${query}`);
  return result.data[0] ?? null;
}

export async function createConversation(input: { sessionId: string; locale: MomoLocale; ipHash: string; messages: UIMessage[]; promptVersion: string }) {
  const result = await strapiFetch<One<Conversation>>("/momo-conversations", {
    method: "POST",
    body: { data: { ...input, status: "active", flag: "normal", turnCount: 0, startedAt: new Date().toISOString() } },
  });
  return { ...result.data, lead: null, messages: input.messages };
}

export async function updateConversation(documentId: string, data: Record<string, unknown>) {
  await strapiFetch(`/momo-conversations/${documentId}`, { method: "PUT", body: { data } });
}

export type LeadInput = {
  name: string;
  email?: string | null;
  phone?: string | null;
  wechat?: string | null;
  whatsapp?: string | null;
  preferredContact?: "email" | "phone" | "wechat" | "whatsapp" | null;
  company?: string | null;
  projectType?: "website" | "shopify" | "unsure" | null;
  industry?: Industry | null;
  industryDetail?: string | null;
  region?: string | null;
  scale?: string | null;
  languages?: string | null;
  timeline?: string | null;
  hasExistingSite?: boolean | null;
  existingSiteUrl?: string | null;
};

/** Drop null/empty values so Strapi keeps its defaults and existing data. */
function clean<T extends Record<string, unknown>>(data: T): Partial<T> {
  return Object.fromEntries(Object.entries(data).filter(([, value]) => value !== null && value !== undefined && value !== "")) as Partial<T>;
}

export async function createLead(conversationId: string, locale: MomoLocale, input: LeadInput & { needsReview: boolean }) {
  const result = await strapiFetch<One<{ documentId: string }>>("/momo-leads", {
    method: "POST",
    body: { data: { ...clean(input), locale, followUpStatus: "new", conversation: conversationId } },
  });
  return result.data.documentId;
}

export async function updateLead(documentId: string, data: Record<string, unknown>) {
  await strapiFetch(`/momo-leads/${documentId}`, { method: "PUT", body: { data: clean(data) } });
}

export async function getLead(documentId: string) {
  const result = await strapiFetch<One<Record<string, unknown>>>(`/momo-leads/${documentId}`);
  return result.data;
}

export type Insight = { industry: Industry; projectType: "website" | "shopify" | "both"; content: string };

let insightCache: { at: number; items: Insight[] } | null = null;

/** Approved industry insights only (drafts never reach the prompt). Cached for 5 minutes. */
export async function listApprovedInsights(): Promise<Insight[]> {
  if (insightCache && Date.now() - insightCache.at < 5 * 60_000) return insightCache.items;
  const query = new URLSearchParams({
    "filters[status][$eq]": "approved",
    "fields[0]": "industry",
    "fields[1]": "projectType",
    "fields[2]": "content",
    "pagination[pageSize]": "200",
  });
  const result = await strapiFetch<Many<Insight>>(`/momo-insights?${query}`);
  insightCache = { at: Date.now(), items: result.data };
  return result.data;
}

export async function createInsightDraft(conversationId: string, insight: Insight) {
  await strapiFetch("/momo-insights", {
    method: "POST",
    body: { data: { ...insight, status: "draft", sourceConversation: conversationId } },
  });
}
