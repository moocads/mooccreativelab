import { getTranslations, setRequestLocale } from "next-intl/server";
import { staticPageMetadata } from "@/lib/seo";
import { PRICING } from "@/lib/pricing";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/animation/reveal";
import { PageHero } from "@/components/shared/page-hero";
import { HeroActions } from "@/components/shared/hero-actions";
import { MediaSlot } from "@/components/shared/media-slot";
import { SectionHeading } from "@/components/shared/section-heading";
import { FeatureGrid, type Feature } from "@/components/shared/feature-grid";
import { CheckList } from "@/components/shared/check-list";
import { FaqSection, type FaqItem } from "@/components/shared/faq-section";
import { CtaBanner } from "@/components/shared/cta-banner";
import { FromPrice } from "@/components/pricing/from-price";
import { IndustriesSection } from "@/components/sections/industries-section";
import { StepList, type Step } from "@/components/sections/home/home-process";

export function generateMetadata({ params }: PageProps<"/[locale]/websites">) {
  return staticPageMetadata(params, "websites", "/websites");
}

const planPrices = {
  single: { build: PRICING.singlePage.buildFee, monthly: PRICING.singlePage.monthly, from: false },
  multi: { build: PRICING.multiPage.baseFee, monthly: PRICING.multiPage.monthly, from: true },
} as const;

export default async function WebsitesPage({ params }: PageProps<"/[locale]/websites">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Websites" });
  const plans = t.raw("plans") as { key: keyof typeof planPrices; title: string; copy: string; points: string[] }[];

  return (
    <main>
      <PageHero
        eyebrow={t("hero.eyebrow")}
        title={t("hero.title")}
        description={t("hero.lead")}
        highlights={t.raw("hero.highlights") as string[]}
        actions={<HeroActions locale={locale} />}
        aside={<MediaSlot width={1200} height={900} alt={t("hero.imageLabel")} label={t("hero.imageLabel")} priority />}
      />
      <Section>
        <Reveal><SectionHeading eyebrow={t("plansEyebrow")} title={t("plansTitle")} copy={t("plansCopy")} /></Reveal>
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {plans.map((plan, index) => {
            const prices = planPrices[plan.key];
            return (
              <Reveal key={plan.key} delay={index * 0.1} className="rounded-2xl border border-brand-blue/15 bg-brand-neutral p-6 sm:p-8">
                <h3 className="type-h3 text-2xl">{plan.title}</h3>
                <p className="type-body mt-2">{plan.copy}</p>
                <p className="mt-6 font-display text-3xl font-bold text-brand-blue"><FromPrice locale={locale} usd={prices.build} from={prices.from} /></p>
                <p className="mt-1 font-semibold text-brand-text">+ <FromPrice locale={locale} usd={prices.monthly} monthly /></p>
                <CheckList items={plan.points} className="mt-6" />
              </Reveal>
            );
          })}
        </div>
      </Section>
      <Section tone="neutral">
        <Reveal><SectionHeading eyebrow={t("featuresEyebrow")} title={t("featuresTitle")} /></Reveal>
        <FeatureGrid items={t.raw("features") as Feature[]} columns={4} className="mt-12" />
      </Section>
      <IndustriesSection locale={locale} eyebrow={t("industriesEyebrow")} title={t("industriesTitle")} tone="white" />
      <Section tone="neutral">
        <Reveal><SectionHeading eyebrow={t("processEyebrow")} title={t("processTitle")} /></Reveal>
        <div className="mt-12"><StepList steps={t.raw("steps") as Step[]} /></div>
      </Section>
      <FaqSection title={t("faqTitle")} items={t.raw("faq") as FaqItem[]} />
      <CtaBanner locale={locale} />
    </main>
  );
}
