import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/container";
import { resolveCurrency } from "@/lib/currency";
import { annualFromMonthly, CURRENCY_LABELS, price, PRICING, type Currency } from "@/lib/pricing";
import { CurrencySwitcher } from "./currency-switcher";

const rows = [
  { key: "single", build: PRICING.singlePage.buildFee, monthly: PRICING.singlePage.monthly, from: false, href: "#plan-single" },
  { key: "multi", build: PRICING.multiPage.baseFee, monthly: PRICING.multiPage.monthly, from: true, href: "#plan-multi" },
  { key: "shopify", build: PRICING.shopify.tiers[0].fee, monthly: PRICING.shopify.monthly, from: true, href: "#plan-shopify" },
  { key: "growth", build: null, monthly: PRICING.seoGeo.monthly, from: false, href: "#plan-growth" },
] as const;

/** Currency box + starting-price summary (depends on the visitor's currency). */
async function PricingHeroPrices({ locale, currency: forced }: { locale: string; currency?: Currency }) {
  const t = await getTranslations({ locale, namespace: "Pricing" });
  const resolved = forced ? { currency: forced, source: "location" as const } : await resolveCurrency();
  const { currency, source } = resolved;
  const p = (usd: number) => price(usd, currency, locale);
  const tax = t(`tax.${currency}`);

  return (
    <>
      <div className="mt-8 rounded-2xl border border-brand-blue/15 bg-white p-6 lg:col-start-1">
        <p className="font-semibold text-brand-blue">
          {t(source === "location" ? "currency.detected" : "currency.chosen", { code: CURRENCY_LABELS[currency] })}
        </p>
        <p className="mt-1 text-brand-text">{t(`taxNote.${currency}`)}</p>
        <CurrencySwitcher current={currency} label={t("currency.label")} className="mt-4" />
      </div>
      <div className="rounded-2xl bg-white p-6 shadow-soft sm:p-8 lg:col-start-2 lg:row-span-2 lg:row-start-1">
        <h2 className="type-h3">{t("summaryTitle")} <span className="text-sm font-semibold text-brand-text">({CURRENCY_LABELS[currency]}{tax && ` ${tax}`})</span></h2>
        <ul className="mt-4 divide-y divide-brand-blue/10">
          {rows.map((row) => (
            <li key={row.key}>
              <a href={row.href} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-4 hover:bg-brand-neutral/40">
                <span className="font-semibold text-brand-blue">{t(`summary.${row.key}`)}</span>
                <span className="text-right">
                  {row.build !== null && (
                    <span className="font-display text-2xl font-bold text-brand-blue">
                      {row.from ? t("fromPrice", { price: p(row.build) }) : p(row.build)}
                      <span className="ml-1 text-sm font-semibold text-brand-text">{t("summaryBuild")}</span>
                    </span>
                  )}
                  <span className={row.build === null ? "block font-display text-2xl font-bold text-brand-blue" : "block text-sm font-semibold text-brand-text"}>
                    {row.build === null ? `${p(row.monthly)}${t("perMonth")}` : t("summaryThen", { price: `${p(row.monthly)}${t("perMonth")}` })}
                  </span>
                  {row.build !== null && <span className="block text-xs text-brand-text">{t("billedAnnually", { price: p(annualFromMonthly(row.monthly)) })}</span>}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

/** Pricing hero: the h1 is static; the currency box and price summary stream in (USD fallback, same layout). */
export async function PricingHero({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "Pricing" });
  return (
    <section className="bg-brand-neutral py-16">
      <Container className="grid items-start gap-x-12 lg:grid-cols-2">
        <div className="lg:col-start-1">
          <p className="type-eyebrow mb-4">{t("eyebrow")}</p>
          <h1 className="type-h1">{t("title")}</h1>
          <p className="type-lead mt-6">{t("description")}</p>
        </div>
        <Suspense fallback={<PricingHeroPrices locale={locale} currency="USD" />}>
          <PricingHeroPrices locale={locale} />
        </Suspense>
      </Container>
    </section>
  );
}
