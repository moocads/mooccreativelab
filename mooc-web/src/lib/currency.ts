import "server-only";
import { cookies, headers } from "next/headers";
import { currencyForCountry, isCurrency, type Currency } from "@/lib/pricing";

export const CURRENCY_COOKIE = "mooc_currency";

/**
 * Visitor currency: an explicit choice (cookie) wins, otherwise the country from the
 * hosting edge (Vercel `x-vercel-ip-country`, Cloudflare `cf-ipcountry`). Language never decides currency.
 * Reads request data, so callers must render inside <Suspense> (cacheComponents).
 */
export async function resolveCurrency(): Promise<{ currency: Currency; source: "choice" | "location" }> {
  const chosen = (await cookies()).get(CURRENCY_COOKIE)?.value;
  if (isCurrency(chosen)) return { currency: chosen, source: "choice" };
  const headerList = await headers();
  const country = headerList.get("x-vercel-ip-country") ?? headerList.get("cf-ipcountry");
  return { currency: currencyForCountry(country), source: "location" };
}
