/**
 * MOOC pricing engine — the single source of truth for every price on the site
 * (/pricing today; the Momo instant quote later). Mirrors the claude.ai project doc
 * `moocads-services-pricing-spec.md` v1.3. Change that doc first, then this file.
 *
 * All amounts are defined in USD (pre-tax) and converted with fixed rates.
 * Pure functions only: no imports, safe on server and client, unit-tested in pricing.test.ts.
 */

export type Currency = "USD" | "CAD" | "CNY";

export const CURRENCIES: readonly Currency[] = ["USD", "CAD", "CNY"];

/** Fixed rates: 1 USD = 1.40 CAD = 7 RMB. */
export const FX_RATES: Record<Currency, number> = { USD: 1, CAD: 1.4, CNY: 7 };

export const PRICING = {
  contract: { minimumMonths: 12, billing: "annual" },
  singlePage: { buildFee: 0, monthly: 50, includesForms: false },
  multiPage: {
    baseFee: 1500,
    basePages: 5,
    midTierPerPage: 120, // pages 6–10
    midTierMaxPages: 10,
    highTierPerPage: 60, // page 11 onward
    monthly: 200,
  },
  shopify: {
    /** Build fee by SKU count: the first tier whose `maxSkus` covers the count. */
    tiers: [
      { maxSkus: 10, fee: 3500 },
      { maxSkus: 50, fee: 4000 },
      { maxSkus: 100, fee: 4500 },
      { maxSkus: 200, fee: 5000 },
      { maxSkus: 300, fee: 5500 },
    ],
    /** Above 300 SKUs: +$500 for every started block of 50 SKUs. */
    overflowBlockSkus: 50,
    overflowBlockFee: 500,
    monthly: 200,
  },
  seoGeo: { monthly: 1200, minimumMonths: 3 },
  googleAds: { monthly: 800, noticeMonths: 1 },
  /**
   * Enterprise FDE + Production: one fixed price per currency (NOT converted with FX_RATES).
   * Only USD and CAD are offered; RMB visitors see USD. From year two the client either buys out
   * the system or continues at a 50% lower monthly fee.
   */
  enterprise: { monthly: { USD: 3600, CAD: 5000 }, yearTwoDiscount: 0.5 },
} as const;

function assertCount(value: number, name: string, min: number) {
  if (!Number.isInteger(value) || value < min) throw new RangeError(`${name} must be an integer ≥ ${min}`);
}

/** Multi-page website build fee in USD. */
export function multiPageBuildFee(pages: number): number {
  assertCount(pages, "pages", 1);
  const { baseFee, basePages, midTierPerPage, midTierMaxPages, highTierPerPage } = PRICING.multiPage;
  const midPages = Math.max(0, Math.min(pages, midTierMaxPages) - basePages);
  const highPages = Math.max(0, pages - midTierMaxPages);
  return baseFee + midPages * midTierPerPage + highPages * highTierPerPage;
}

/** Shopify build fee in USD (pages and features are not priced separately). */
export function shopifyBuildFee(skus: number): number {
  assertCount(skus, "skus", 0);
  const { tiers, overflowBlockSkus, overflowBlockFee } = PRICING.shopify;
  const tier = tiers.find((item) => skus <= item.maxSkus);
  if (tier) return tier.fee;
  const last = tiers[tiers.length - 1];
  const blocks = Math.ceil((skus - last.maxSkus) / overflowBlockSkus);
  return last.fee + blocks * overflowBlockFee;
}

export type EnterpriseCurrency = keyof typeof PRICING.enterprise.monthly;

/** Enterprise is priced in CAD for Canadian visitors and USD everywhere else (no RMB). */
export function enterpriseCurrency(currency: Currency): EnterpriseCurrency {
  return currency === "CAD" ? "CAD" : "USD";
}

/** Enterprise monthly fee (pre-tax) for year one, or for year two onward when the client continues. */
export function enterpriseMonthly(currency: Currency, year: 1 | 2 = 1): { amount: number; currency: EnterpriseCurrency } {
  const code = enterpriseCurrency(currency);
  const base = PRICING.enterprise.monthly[code];
  const amount = year === 1 ? base : Math.round(base * (1 - PRICING.enterprise.yearTwoDiscount));
  return { amount, currency: code };
}

/** Convert a USD amount with the fixed rates, rounded to a whole unit. */
export function convertFromUsd(usd: number, currency: Currency): number {
  return Math.round(usd * FX_RATES[currency]);
}

export function annualFromMonthly(monthly: number): number {
  return monthly * 12;
}

/** Canada → CAD, mainland China → RMB, everywhere else → USD. */
export function currencyForCountry(countryCode: string | null | undefined): Currency {
  switch (countryCode?.trim().toUpperCase()) {
    case "CA":
      return "CAD";
    case "CN":
      return "CNY";
    default:
      return "USD";
  }
}

export function isCurrency(value: unknown): value is Currency {
  return typeof value === "string" && (CURRENCIES as readonly string[]).includes(value);
}

const SYMBOLS: Record<Currency, string> = { USD: "$", CAD: "$", CNY: "¥" };

/** Label shown next to prices; RMB is the familiar name for CNY. */
export const CURRENCY_LABELS: Record<Currency, string> = { USD: "USD", CAD: "CAD", CNY: "RMB" };

/** "$1,500", "¥10,500" — the currency code is shown separately by the UI. */
export function formatMoney(amount: number, currency: Currency, locale: string): string {
  const number = new Intl.NumberFormat(locale === "zh" ? "zh-CN" : "en-US", { maximumFractionDigits: 0 }).format(amount);
  return `${SYMBOLS[currency]}${number}`;
}

/** Convert from USD and format in one step. */
export function price(usd: number, currency: Currency, locale: string): string {
  return formatMoney(convertFromUsd(usd, currency), currency, locale);
}
