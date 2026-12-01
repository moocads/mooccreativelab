import {
  CURRENCY_LABELS,
  PRICING,
  annualFromMonthly,
  convertFromUsd,
  formatMoney,
  multiPageBuildFee,
  shopifyBuildFee,
  type Currency,
} from "@/lib/pricing";

/**
 * Momo's price ranges. Every number comes from the pricing engine (src/lib/pricing.ts);
 * the model only relays what these functions return.
 */
export type MomoProjectType = "single_page" | "website" | "shopify";

export type PriceRangeInput = {
  projectType: MomoProjectType;
  /** Website: page count estimate (min..max). */
  pagesMin?: number | null;
  pagesMax?: number | null;
  /** Shopify: SKU count estimate (min..max). */
  skusMin?: number | null;
  skusMax?: number | null;
  currency: Currency;
  locale: string;
};

const money = (usd: number, currency: Currency, locale: string) => formatMoney(convertFromUsd(usd, currency), currency, locale);

function span(minUsd: number, maxUsd: number, currency: Currency, locale: string) {
  const min = convertFromUsd(minUsd, currency);
  const max = convertFromUsd(maxUsd, currency);
  const text = min === max ? formatMoney(min, currency, locale) : `${formatMoney(min, currency, locale)} – ${formatMoney(max, currency, locale)}`;
  return { min, max, text };
}

function orderedCount(a: number | null | undefined, b: number | null | undefined, fallback: number, floor: number) {
  const first = Number.isFinite(a) && a != null ? Math.max(floor, Math.round(a)) : null;
  const second = Number.isFinite(b) && b != null ? Math.max(floor, Math.round(b)) : null;
  const low = first ?? second ?? fallback;
  const high = second ?? first ?? fallback;
  return [Math.min(low, high), Math.max(low, high)] as const;
}

export function priceRange(input: PriceRangeInput) {
  const { projectType, currency, locale } = input;
  let buildMinUsd = 0;
  let buildMaxUsd = 0;
  let monthlyUsd = 0;
  let scale = "";

  if (projectType === "single_page") {
    monthlyUsd = PRICING.singlePage.monthly;
    scale = "1 page";
  } else if (projectType === "website") {
    const [low, high] = orderedCount(input.pagesMin, input.pagesMax, PRICING.multiPage.basePages, 1);
    buildMinUsd = multiPageBuildFee(low);
    buildMaxUsd = multiPageBuildFee(high);
    monthlyUsd = PRICING.multiPage.monthly;
    scale = low === high ? `${low} pages` : `${low}–${high} pages`;
  } else {
    const [low, high] = orderedCount(input.skusMin, input.skusMax, 10, 0);
    buildMinUsd = shopifyBuildFee(low);
    buildMaxUsd = shopifyBuildFee(high);
    monthlyUsd = PRICING.shopify.monthly;
    scale = low === high ? `${low} products (SKUs)` : `${low}–${high} products (SKUs)`;
  }

  const build = span(buildMinUsd, buildMaxUsd, currency, locale);
  const firstYear = span(buildMinUsd + annualFromMonthly(monthlyUsd), buildMaxUsd + annualFromMonthly(monthlyUsd), currency, locale);

  return {
    ok: true as const,
    projectType,
    scale,
    currency: CURRENCY_LABELS[currency],
    buildFee: build,
    monthlyPlan: { amount: convertFromUsd(monthlyUsd, currency), text: `${money(monthlyUsd, currency, locale)}/mo` },
    firstYearTotal: firstYear,
    contract: `${PRICING.contract.minimumMonths}-month minimum, billed annually. Plan includes hosting, maintenance and front-end updates (new pages included).`,
    optionalAddOns: {
      seoGeo: `${money(PRICING.seoGeo.monthly, currency, locale)}/mo, ${PRICING.seoGeo.minimumMonths}-month minimum`,
      googleAds: `${money(PRICING.googleAds.monthly, currency, locale)}/mo management, ${PRICING.googleAds.noticeMonths}-month notice`,
    },
    note: "Pre-tax estimate from MOOC's public pricing. Final quote comes from a MOOC consultant after reviewing the details.",
  };
}

/** Public "from" prices, the only numbers Momo may share before contact details are saved. */
export function startingPrices(currency: Currency, locale: string) {
  return {
    currency: CURRENCY_LABELS[currency],
    singlePage: `No build fee, ${money(PRICING.singlePage.monthly, currency, locale)}/mo`,
    companyWebsite: `From ${money(PRICING.multiPage.baseFee, currency, locale)} build (up to ${PRICING.multiPage.basePages} pages) + ${money(PRICING.multiPage.monthly, currency, locale)}/mo`,
    shopifyStore: `From ${money(PRICING.shopify.tiers[0].fee, currency, locale)} build (up to ${PRICING.shopify.tiers[0].maxSkus} SKUs) + ${money(PRICING.shopify.monthly, currency, locale)}/mo`,
  };
}
