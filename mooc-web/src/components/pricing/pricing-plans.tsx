import { getTranslations } from "next-intl/server";
import { Check, Minus } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { QUOTE_HREF } from "@/data/site";
import { resolveCurrency } from "@/lib/currency";
import { annualFromMonthly, CURRENCY_LABELS, multiPageBuildFee, price, PRICING, type Currency } from "@/lib/pricing";
import { Reveal } from "@/components/animation/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { CurrencySwitcher } from "./currency-switcher";

type T = Awaited<ReturnType<typeof getTranslations<"Pricing">>>;

function Amount({ value, suffix, currency, t }: { value: string; suffix?: string; currency: Currency; t: T }) {
  // No "+ HST" on a $0 fee.
  const tax = /[1-9]/.test(value) ? t(`tax.${currency}`) : "";
  return (
    <p className="flex flex-wrap items-baseline gap-x-2">
      <span className="font-display text-4xl font-black tracking-[-0.04em] text-brand-blue">{value}</span>
      {suffix && <span className="text-lg font-semibold text-brand-blue">{suffix}</span>}
      <span className="text-sm font-bold text-brand-ink/80">
        {CURRENCY_LABELS[currency]}
        {tax && ` ${tax}`}
      </span>
    </p>
  );
}

function FeeRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-brand-blue/15 py-5">
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-brand-ink/80">{label}</p>
      {children}
    </div>
  );
}

function List({ items, excluded = false }: { items: string[]; excluded?: boolean }) {
  const Icon = excluded ? Minus : Check;
  return (
    <ul className="grid gap-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-brand-ink/85">
          <Icon size={20} className="mt-0.5 shrink-0 text-brand-blue" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

const cardClass = "flex h-full flex-col rounded-[1.75rem] bg-brand-neutral p-7 sm:p-9";
const sectionClass = "px-4 py-20 sm:px-6 lg:px-[7vw] lg:py-28";

/** Reads the visitor's currency (cookie/location), so it must render inside <Suspense>. */
export async function PricingPlans({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "Pricing" });
  const { currency, source } = await resolveCurrency();
  const p = (usd: number) => price(usd, currency, locale);
  const monthly = (usd: number) => (
    <>
      <Amount value={p(usd)} suffix={t("perMonth")} currency={currency} t={t} />
      <p className="mt-1 text-sm text-brand-ink/80">{t("billedAnnually", { price: p(annualFromMonthly(usd)) })}</p>
    </>
  );
  const { multiPage, singlePage, shopify, seoGeo, googleAds } = PRICING;

  return (
    <>
      <section className={`bg-brand-white ${sectionClass} pb-0 lg:pb-0`}>
        <div className="mx-auto flex max-w-[94rem] flex-col gap-4 rounded-3xl border border-brand-blue/15 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold text-brand-navy">
              {t(source === "location" ? "currency.detected" : "currency.chosen", { code: CURRENCY_LABELS[currency] })}
            </p>
            <p className="mt-1 text-brand-ink/80">{t(`taxNote.${currency}`)}</p>
          </div>
          <CurrencySwitcher current={currency} label={t("currency.label")} />
        </div>
      </section>

      <section className={`bg-brand-white ${sectionClass}`}>
        <Reveal><SectionHeading eyebrow={t("websitesEyebrow")} title={t("websitesTitle")} /></Reveal>
        <div className="mt-14 grid gap-4 lg:grid-cols-2">
          <article className={cardClass} aria-labelledby="plan-single">
            <h3 id="plan-single" className="font-display text-2xl font-bold text-brand-navy">{t("single.name")}</h3>
            <p className="mt-3 text-brand-ink/85">{t("single.copy")}</p>
            <div className="mt-6">
              <FeeRow label={t("buildFee")}><Amount value={p(singlePage.buildFee)} currency={currency} t={t} /></FeeRow>
              <FeeRow label={t("monthlyFee")}>{monthly(singlePage.monthly)}</FeeRow>
            </div>
            <div className="mt-auto grid gap-5 border-t border-brand-blue/15 pt-6">
              <List items={t.raw("single.includes") as string[]} />
              <div>
                <p className="mb-2 text-sm font-bold text-brand-ink/80">{t("notIncluded")}</p>
                <List items={t.raw("single.excludes") as string[]} excluded />
              </div>
            </div>
          </article>

          <article className={cardClass} aria-labelledby="plan-multi">
            <h3 id="plan-multi" className="font-display text-2xl font-bold text-brand-navy">{t("multi.name")}</h3>
            <p className="mt-3 text-brand-ink/85">{t("multi.copy")}</p>
            <div className="mt-6">
              <FeeRow label={`${t("buildFee")} · ${t("multi.buildNote")}`}>
                <Amount value={p(multiPage.baseFee)} currency={currency} t={t} />
                <p className="mt-3 text-sm font-semibold text-brand-navy">{t("multi.extraTitle")}</p>
                <ul className="mt-1 text-sm text-brand-ink/85">
                  <li>{t("multi.extraMid", { price: p(multiPage.midTierPerPage) })}</li>
                  <li>{t("multi.extraHigh", { price: p(multiPage.highTierPerPage) })}</li>
                </ul>
                <p className="mt-2 text-sm text-brand-ink/80">{t("multi.example", { price10: p(multiPageBuildFee(10)), price20: p(multiPageBuildFee(20)) })}</p>
              </FeeRow>
              <FeeRow label={t("monthlyFee")}>{monthly(multiPage.monthly)}</FeeRow>
            </div>
            <div className="mt-auto border-t border-brand-blue/15 pt-6"><List items={t.raw("multi.includes") as string[]} /></div>
          </article>
        </div>
      </section>

      <section className={`bg-brand-neutral ${sectionClass}`}>
        <Reveal><SectionHeading eyebrow={t("shopifyEyebrow")} title={t("shopifyTitle")} /></Reveal>
        <div className="mt-14 grid gap-4 lg:grid-cols-2">
          <article className="flex flex-col rounded-[1.75rem] bg-brand-white p-7 sm:p-9" aria-labelledby="plan-shopify">
            <h3 id="plan-shopify" className="font-display text-2xl font-bold text-brand-navy">{t("shopify.name")}</h3>
            <p className="mt-3 text-brand-ink/85">{t("shopify.copy")}</p>
            <div className="mt-6">
              <FeeRow label={`${t("buildFee")} · ${t("shopify.buildNote")}`}>
                <p className="mb-1 text-sm font-bold text-brand-ink/80">{t("from")}</p>
                <Amount value={p(shopify.tiers[0].fee)} currency={currency} t={t} />
              </FeeRow>
              <FeeRow label={t("supportFee")}>{monthly(shopify.monthly)}</FeeRow>
            </div>
            <div className="mt-auto grid gap-5 border-t border-brand-blue/15 pt-6">
              <List items={t.raw("shopify.includes") as string[]} />
              <ul className="grid gap-2 text-sm text-brand-ink/80">
                {(t.raw("shopify.notes") as string[]).map((note) => <li key={note}>{note}</li>)}
              </ul>
            </div>
          </article>
          <div className="overflow-x-auto rounded-[1.75rem] bg-brand-white p-7 sm:p-9">
            <table className="w-full text-left">
              <caption className="mb-4 text-left font-display text-lg font-bold text-brand-navy">{t("shopify.tableCaption")}</caption>
              <thead>
                <tr className="border-b border-brand-blue/20 text-sm text-brand-ink/80">
                  <th scope="col" className="py-3 pr-4 font-bold">{t("shopify.skuColumn")}</th>
                  <th scope="col" className="py-3 font-bold">{t("shopify.feeColumn")} ({CURRENCY_LABELS[currency]})</th>
                </tr>
              </thead>
              <tbody>
                {shopify.tiers.map((tier, index) => {
                  const min = index === 0 ? 0 : shopify.tiers[index - 1].maxSkus + 1;
                  return (
                    <tr key={tier.maxSkus} className="border-b border-brand-blue/10">
                      <th scope="row" className="py-3 pr-4 font-semibold text-brand-navy">
                        {index === 0 ? t("shopify.upTo", { max: tier.maxSkus }) : t("shopify.range", { min, max: tier.maxSkus })}
                      </th>
                      <td className="py-3 font-semibold text-brand-blue">{p(tier.fee)}</td>
                    </tr>
                  );
                })}
                <tr>
                  <th scope="row" className="py-3 pr-4 font-semibold text-brand-navy">{t("shopify.overflow")}</th>
                  <td className="py-3 font-semibold text-brand-blue">{t("shopify.overflowFee", { price: p(shopify.overflowBlockFee) })}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className={`bg-brand-white ${sectionClass}`}>
        <Reveal><SectionHeading eyebrow={t("growthEyebrow")} title={t("growthTitle")} copy={t("growthCopy")} /></Reveal>
        <div className="mt-14 grid gap-4 lg:grid-cols-2">
          <article className={cardClass}>
            <h3 className="font-display text-2xl font-bold text-brand-navy">{t("seoGeo.name")}</h3>
            <p className="mt-3 text-brand-ink/85">{t("seoGeo.copy")}</p>
            <div className="mt-6 border-t border-brand-blue/15 pt-5">
              <Amount value={p(seoGeo.monthly)} suffix={t("perMonth")} currency={currency} t={t} />
              <p className="mt-2 text-sm font-semibold text-brand-ink/85">{t("seoGeo.term")}</p>
            </div>
          </article>
          <article className={cardClass}>
            <h3 className="font-display text-2xl font-bold text-brand-navy">{t("ads.name")}</h3>
            <p className="mt-3 text-brand-ink/85">{t("ads.copy")}</p>
            <div className="mt-6 border-t border-brand-blue/15 pt-5">
              <Amount value={p(googleAds.monthly)} suffix={t("perMonth")} currency={currency} t={t} />
              <p className="mt-2 text-sm font-semibold text-brand-ink/85">{t("ads.term")}</p>
              <p className="mt-1 text-sm text-brand-ink/80">{t("ads.spend")}</p>
            </div>
          </article>
        </div>
      </section>

      <section className={`bg-brand-neutral ${sectionClass}`}>
        <div className="mx-auto grid max-w-[94rem] gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-brand-navy">{t("termsTitle")}</h2>
            <ul className="mt-6 grid gap-3">
              {[...(t.raw("terms") as string[]), t(`taxNote.${currency}`)].map((item) => (
                <li key={item} className="flex gap-3 text-brand-ink/85">
                  <Check size={20} className="mt-0.5 shrink-0 text-brand-blue" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[1.75rem] bg-brand-blue p-8 text-white sm:p-10">
            <h2 className="font-display text-2xl font-bold">{t("quoteTitle")}</h2>
            <p className="mt-3 text-white/85">{t("quoteCopy")}</p>
            <Button asChild variant="inverse" size="lg" className="mt-8">
              <Link href={QUOTE_HREF}>{t("quoteCta")}</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

export function PricingPlansSkeleton() {
  return (
    <section aria-hidden="true" className={`bg-brand-white ${sectionClass}`}>
      <div className="mx-auto grid max-w-[94rem] gap-4 lg:grid-cols-2">
        <div className="h-[36rem] animate-pulse rounded-[1.75rem] bg-brand-neutral" />
        <div className="h-[36rem] animate-pulse rounded-[1.75rem] bg-brand-neutral" />
      </div>
    </section>
  );
}
