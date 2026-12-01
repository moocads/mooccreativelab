import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { routing } from "./routing";

type Messages = Record<string, unknown>;

// Chinese copy is translated progressively: any key missing from zh.json falls back to English.
function mergeMessages(base: Messages, override: Messages): Messages {
  const result: Messages = { ...base };
  for (const [key, value] of Object.entries(override)) {
    const current = result[key];
    result[key] =
      value && typeof value === "object" && !Array.isArray(value) && current && typeof current === "object"
        ? mergeMessages(current as Messages, value as Messages)
        : value;
  }
  return result;
}

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;

  const english = (await import("../messages/en.json")).default as Messages;
  const messages =
    locale === routing.defaultLocale
      ? english
      : mergeMessages(english, (await import(`../messages/${locale}.json`)).default as Messages);

  return { locale, messages };
});
