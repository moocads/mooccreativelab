import "server-only";

/** Bump when the prompt or tools change, so conversations can be compared by version. */
export const MOMO_PROMPT_VERSION = "2026-11-26.v2";

/** Chat model (OpenAI). Change with MOMO_MODEL, no code change needed. */
export const MOMO_MODEL = process.env.MOMO_MODEL || "gpt-6-luna";
/** Model for end-of-chat extraction (lead summary + industry insights). */
export const MOMO_EXTRACT_MODEL = process.env.MOMO_EXTRACT_MODEL || MOMO_MODEL;
/** Speech-to-text model. */
export const MOMO_TRANSCRIBE_MODEL = process.env.MOMO_TRANSCRIBE_MODEL || "gpt-4o-mini-transcribe";

/** Per-IP request budget per minute (per server instance; Turnstile/KV can replace this later). */
export const MOMO_IP_REQUESTS_PER_MINUTE = 20;
