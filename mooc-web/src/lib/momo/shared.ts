import type { UIMessage } from "ai";

/** Client-safe Momo constants (no secrets, no server imports). */
export type MomoLocale = "en" | "zh";

export const MOMO_GREETING_ID = "momo-greeting";

const GREETING: Record<MomoLocale, string> = {
  en: "Hi, I'm Momo, MOOC's AI assistant. I can help you plan your website and give you a price range. What should I call you?",
  zh: "你好，我是目目，MOOC 的 AI 助手。我可以帮您梳理网站需求，并给出价格区间。请问怎么称呼您？",
};

export function greetingMessage(locale: MomoLocale): UIMessage {
  return { id: MOMO_GREETING_ID, role: "assistant", parts: [{ type: "text", text: GREETING[locale] }] };
}

/** Hard limits shared by the UI and the API. */
export const MOMO_LIMITS = {
  maxMessageChars: 800,
  maxUserTurns: 30,
  maxAudioBytes: 4_000_000,
  maxRecordSeconds: 60,
} as const;
