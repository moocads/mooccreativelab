import { getTranslations } from "next-intl/server";
import { ArrowRight, Check, Minus } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { QUOTE_HREF } from "@/data/site";
import { resolveCurrency } from "@/lib/currency";
import { annualFromMonthly, CURRENCY_LABELS, enterpriseMonthly, formatMoney, multiPageBuildFee, price, PRICING, type Currency } from "@/lib/pricing";
import { Reveal } from "@/components/animation/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";

type T = Awaited<ReturnType<typeof getTranslations<"Pricing">>>;

function Amount({ value, suffix, currency, t }: { value: string; suffix?: string; currency: Currency; t: T }) {
  // No "+ HST" on a $0 fee.
  const tax = /[1-9]/.test(value) ? t(`tax.${currency}`) : "";
  return (
    <p className="flex flex-wrap items-baseline gap-x-2">
      <span className="font-display text-4xl font-black tracking-[-0.04em] text-brand-blue">{value}</span>
      {suffix && <span className="text-lg font-semibold text-brand-blue">{suffix}</span>}
      <span className="text-sm font-bold text-brand-text">
        {CURRENCY_LABELS[currency]}
        {tax && ` ${tax}`}
      </span>
    </p>
  );
}

function FeeRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-brand-blue/15 py-5">
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-brand-text">{label}</p>
      {children}
    </div>
  );
}

function List({ items, excluded = false }: { items: string[]; excluded?: boolean }) {
  const Icon = excluded ? Minus : Check;
  return (
    <ul className="grid gap-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-brand-text">
          <Icon size={20} className="mt-0.5 shrink-0 text-brand-blue" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

const cardClass = "flex h-full flex-col rounded-2xl bg-brand-neutral p-6 sm:p-8";
const sectionClass = "py-16";

/** Reads the visitor's currency (cookie/location), so it must render inside <Suspense>. */
export async function PricingPlans({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "Pricing" });
  const { currency } = await resolveCurrency();
  const p = (usd: number) => price(usd, currency, locale);
  const monthly = (usd: number) => (
    <>
      <Amount value={p(usd)} suffix={t("perMonth")} currency={currency} t={t} />
      <p className="mt-1 text-sm text-brand-text">{t("billedAnnually", { price: p(annualFromMonthly(usd)) })}</p>
    </>
  );
  const { multiPage, singlePage, shopify, seoGeo, googleAds } = PRICING;
  // Enterprise has fixed CAD/USD prices (no FX conversion, no RMB).
  const enterprise = enterpriseMonthly(currency);
  const enterpriseYearTwo = enterpriseMonthly(currency, 2);

  return (
    <>
      <section className={`bg-brand-blue text-white ${sectionClass}`} aria-labelledby="plan-enterprise">
        <Container className="grid items-center gap-10 lg:grid-cols-[3fr_2fr]">
          <Reveal>
            <p className="type-eyebrow mb-4 text-brand-neutral">{t("enterprise.eyebrow")}</p>
            <h2 id="plan-enterprise" className="type-h2 text-white">{t("enterprise.title")}</h2>
            <p className="mt-4 text-lg leading-relaxed text-white/90">{t("enterprise.copy")}</p>
            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {(t.raw("enterprise.includes") as string[]).map((item) => (
                <li key={item} className="flex gap-3 text-white/90">
                  <Check size={20} className="mt-0.5 shrink-0 text-brand-neutral" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal direction="right" className="rounded-2xl bg-brand-white p-6 text-brand-text sm:p-8">
            <h3 className="type-h3 text-2xl">{t("enterprise.name")}</h3>
            <div className="mt-4">
              <Amount value={formatMoney(enterprise.amount, enterprise.currency, locale)} suffix={t("perMonth")} currency={enterprise.currency} t={t} />
              <p className="mt-2 text-sm">{t("enterprise.yearTwo", { price: `${formatMoney(enterpriseYearTwo.amount, enterpriseYearTwo.currency, locale)}${t("perMonth")} ${enterpriseYearTwo.currency}` })}</p>
              <p className="mt-1 text-sm">{t("enterprise.currencyNote")}</p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/fde#book">{t("enterprise.bookCall")} <ArrowRight size={20} aria-hidden="true" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/fde">{t("enterprise.learnMore")}</Link>
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className={`bg-brand-white ${sectionClass}`}>
        <Container>
        <Reveal><SectionHeading eyebrow={t("websitesEyebrow")} title={t("websitesTitle")} /></Reveal>
        <div className="mt-12 grid gap-4 lg:grid-cols-2">
          <article className={cardClass} aria-labelledby="plan-single">
            <h3 id="plan-single" className="type-h3 text-2xl">{t("single.name")}</h3>
            <p className="mt-3 text-brand-text">{t("single.copy")}</p>
            <div className="mt-6">
              <FeeRow label={t("buildFee")}><Amount value={p(singlePage.buildFee)} currency={currency} t={t} /></FeeRow>
              <FeeRow label={t("monthlyFee")}>{monthly(singlePage.monthly)}</FeeRow>
            </div>
            <div className="mt-auto grid gap-5 border-t border-brand-blue/15 pt-6">
              <List items={t.raw("single.includes") as string[]} />
              <div>
                <p className="mb-2 text-sm font-bold text-brand-text">{t("notIncluded")}</p>
                <List items={t.raw("single.excludes") as string[]} excluded />
              </div>
            </div>
          </article>

          <article className={cardClass} aria-labelledby="plan-multi">
            <h3 id="plan-multi" className="type-h3 text-2xl">{t("multi.name")}</h3>
            <p className="mt-3 text-brand-text">{t("multi.copy")}</p>
            <div className="mt-6">
              <FeeRow label={`${t("buildFee")} · ${t("multi.buildNote")}`}>
                <Amount value={p(multiPage.baseFee)} currency={currency} t={t} />
                <p className="mt-3 text-sm font-semibold text-brand-blue">{t("multi.extraTitle")}</p>
                <ul className="mt-1 text-sm text-brand-text">
                  <li>{t("multi.extraMid", { price: p(multiPage.midTierPerPage) })}</li>
                  <li>{t("multi.extraHigh", { price: p(multiPage.highTierPerPage) })}</li>
                </ul>
                <p className="mt-2 text-sm text-brand-text">{t("multi.example", { price10: p(multiPageBuildFee(10)), price20: p(multiPageBuildFee(20)) })}</p>
              </FeeRow>
              <FeeRow label={t("monthlyFee")}>{monthly(multiPage.monthly)}</FeeRow>
            </div>
            <div className="mt-auto border-t border-brand-blue/15 pt-6"><List items={t.raw("multi.includes") as string[]} /></div>
          </article>
        </div>
        </Container>
      </section>

      <section className={`bg-brand-neutral ${sectionClass}`}>
        <Container>
        <Reveal><SectionHeading eyebrow={t("shopifyEyebrow")} title={t("shopifyTitle")} /></Reveal>
        <div className="mt-12 grid gap-4 lg:grid-cols-2">
          <article className="flex flex-col rounded-2xl bg-brand-white p-6 sm:p-8" aria-labelledby="plan-shopify">
            <h3 id="plan-shopify" className="type-h3 text-2xl">{t("shopify.name")}</h3>
            <p className="mt-3 text-brand-text">{t("shopify.copy")}</p>
            <div className="mt-6">
              <FeeRow label={`${t("buildFee")} · ${t("shopify.buildNote")}`}>
                <p className="mb-1 text-sm font-bold text-brand-text">{t("from")}</p>
                <Amount value={p(shopify.tiers[0].fee)} currency={currency} t={t} />
              </FeeRow>
              <FeeRow label={t("supportFee")}>{monthly(shopify.monthly)}</FeeRow>
            </div>
            <div className="mt-auto grid gap-5 border-t border-brand-blue/15 pt-6">
              <List items={t.raw("shopify.includes") as string[]} />
              <ul className="grid gap-2 text-sm text-brand-text">
                {(t.raw("shopify.notes") as string[]).map((note) => <li key={note}>{note}</li>)}
              </ul>
            </div>
          </article>
          <div className="overflow-x-auto rounded-2xl bg-brand-white p-6 sm:p-8">
            <table className="w-full text-left">
              <caption className="mb-4 text-left font-display text-lg font-bold text-brand-blue">{t("shopify.tableCaption")}</caption>
              <thead>
                <tr className="border-b border-brand-blue/20 text-sm text-brand-text">
                  <th scope="col" className="py-3 pr-4 font-bold">{t("shopify.skuColumn")}</th>
                  <th scope="col" className="py-3 font-bold">{t("shopify.feeColumn")} ({CURRENCY_LABELS[currency]})</th>
                </tr>
              </thead>
              <tbody>
                {shopify.tiers.map((tier, index) => {
                  const min = index === 0 ? 0 : shopify.tiers[index - 1].maxSkus + 1;
                  return (
                    <tr key={tier.maxSkus} className="border-b border-brand-blue/10">
                      <th scope="row" className="py-3 pr-4 font-semibold text-brand-blue">
                        {index === 0 ? t("shopify.upTo", { max: tier.maxSkus }) : t("shopify.range", { min, max: tier.maxSkus })}
                      </th>
                      <td className="py-3 font-semibold text-brand-blue">{p(tier.fee)}</td>
                    </tr>
                  );
                })}
                <tr>
                  <th scope="row" className="py-3 pr-4 font-semibold text-brand-blue">{t("shopify.overflow")}</th>
                  <td className="py-3 font-semibold text-brand-blue">{t("shopify.overflowFee", { price: p(shopify.overflowBlockFee) })}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        </Container>
      </section>

      <section className={`bg-brand-white ${sectionClass}`}>
        <Container>
        <Reveal><SectionHeading id="plan-growth" eyebrow={t("growthEyebrow")} title={t("growthTitle")} copy={t("growthCopy")} /></Reveal>
        <div className="mt-12 grid gap-4 lg:grid-cols-2">
          <article className={cardClass}>
            <h3 className="type-h3 text-2xl">{t("seoGeo.name")}</h3>
            <p className="mt-3 text-brand-text">{t("seoGeo.copy")}</p>
            <div className="mt-6 border-t border-brand-blue/15 pt-5">
              <Amount value={p(seoGeo.monthly)} suffix={t("perMonth")} currency={currency} t={t} />
              <p className="mt-2 text-sm font-semibold text-brand-text">{t("seoGeo.term")}</p>
            </div>
          </article>
          <article className={cardClass}>
            <h3 className="type-h3 text-2xl">{t("ads.name")}</h3>
            <p className="mt-3 text-brand-text">{t("ads.copy")}</p>
            <div className="mt-6 border-t border-brand-blue/15 pt-5">
              <Amount value={p(googleAds.monthly)} suffix={t("perMonth")} currency={currency} t={t} />
              <p className="mt-2 text-sm font-semibold text-brand-text">{t("ads.term")}</p>
              <p className="mt-1 text-sm text-brand-text">{t("ads.spend")}</p>
            </div>
          </article>
        </div>
        </Container>
      </section>

      <section className={`bg-brand-neutral ${sectionClass}`}>
        <Container>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="type-h3 text-2xl">{t("termsTitle")}</h2>
            <ul className="mt-6 grid gap-3">
              {[...(t.raw("terms") as string[]), t(`taxNote.${currency}`)].map((item) => (
                <li key={item} className="flex gap-3 text-brand-text">
                  <Check size={20} className="mt-0.5 shrink-0 text-brand-blue" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-brand-blue p-8 text-white">
            <h2 className="font-display text-2xl font-bold">{t("quoteTitle")}</h2>
            <p className="mt-3 text-white/85">{t("quoteCopy")}</p>
            <Button asChild variant="inverse" size="lg" className="mt-8">
              <Link href={QUOTE_HREF}>{t("quoteCta")}</Link>
            </Button>
          </div>
        </div>
        </Container>
      </section>
    </>
  );
}

export function PricingPlansSkeleton() {
  return (
    <section aria-hidden="true" className={`bg-brand-white ${sectionClass}`}>
      <div className="mx-auto grid max-w-7xl gap-4 px-6 lg:grid-cols-2">
        <div className="h-[36rem] animate-pulse rounded-2xl bg-brand-neutral" />
        <div className="h-[36rem] animate-pulse rounded-2xl bg-brand-neutral" />
      </div>
    </section>
  );
}
