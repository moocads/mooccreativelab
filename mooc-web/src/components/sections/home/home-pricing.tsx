import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { PRICING } from "@/lib/pricing";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/animation/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { FromPrice } from "@/components/pricing/from-price";

const plans = {
  single: { build: PRICING.singlePage.buildFee, monthly: PRICING.singlePage.monthly, from: false },
  multi: { build: PRICING.multiPage.baseFee, monthly: PRICING.multiPage.monthly, from: true },
  shopify: { build: PRICING.shopify.tiers[0].fee, monthly: PRICING.shopify.monthly, from: true },
} as const;

export async function HomePricing({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "Home.pricing" });
  const items = t.raw("plans") as { key: keyof typeof plans; title: string; note: string }[];
  return (
    <Section>
      <Reveal><SectionHeading eyebrow={t("eyebrow")} title={t("title")} copy={t("copy")} /></Reveal>
      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {items.map((item, index) => {
          const plan = plans[item.key];
          return (
            <Reveal key={item.key} delay={index * 0.1} className="rounded-2xl border border-brand-blue/15 bg-brand-neutral p-6">
              <h3 className="type-h3">{item.title}</h3>
              <p className="mt-1 text-sm font-semibold text-brand-text">{item.note}</p>
              <p className="mt-6 font-display text-3xl font-bold text-brand-blue"><FromPrice locale={locale} usd={plan.build} from={plan.from} /></p>
              <p className="mt-2 font-semibold text-brand-text">+ <FromPrice locale={locale} usd={plan.monthly} monthly /></p>
            </Reveal>
          );
        })}
      </div>
      <Link href="/pricing" className="mt-8 inline-flex items-center gap-2 font-bold text-brand-blue hover:underline">{t("all")} <ArrowRight size={18} aria-hidden="true" /></Link>
    </Section>
  );
}
