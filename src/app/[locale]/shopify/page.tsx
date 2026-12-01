import { ArrowRight, ExternalLink } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { staticPageMetadata } from "@/lib/seo";
import { PRICING } from "@/lib/pricing";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/animation/reveal";
import { PageHero } from "@/components/shared/page-hero";
import { HeroActions } from "@/components/shared/hero-actions";
import { MediaSlot } from "@/components/shared/media-slot";
import { SectionHeading } from "@/components/shared/section-heading";
import { FeatureGrid, type Feature } from "@/components/shared/feature-grid";
import { FaqSection, type FaqItem } from "@/components/shared/faq-section";
import { CtaBanner } from "@/components/shared/cta-banner";
import { FromPrice } from "@/components/pricing/from-price";
import { StepList, type Step } from "@/components/sections/home/home-process";

export function generateMetadata({ params }: PageProps<"/[locale]/shopify">) {
  return staticPageMetadata(params, "shopify", "/shopify");
}

export default async function ShopifyPage({ params }: PageProps<"/[locale]/shopify">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Shopify" });
  const pricing = await getTranslations({ locale, namespace: "Pricing" });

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
        <Reveal><SectionHeading eyebrow={t("includedEyebrow")} title={t("includedTitle")} /></Reveal>
        <FeatureGrid items={t.raw("included") as Feature[]} className="mt-12" />
      </Section>
      <Section tone="neutral" containerClassName="grid gap-12 lg:grid-cols-2">
        <Reveal>
          <SectionHeading eyebrow={t("pricingEyebrow")} title={t("pricingTitle")} copy={t("pricingCopy")} />
          <Link href="/pricing#plan-shopify" className="mt-6 inline-flex items-center gap-2 font-bold text-brand-blue hover:underline">{t("pricingLink")} <ArrowRight size={18} aria-hidden="true" /></Link>
        </Reveal>
        <Reveal direction="right" className="grid gap-4">
          <div className="rounded-2xl bg-white p-6 shadow-soft">
            <p className="font-semibold text-brand-text">{pricing("buildFee")} · {pricing("shopify.buildNote")}</p>
            <p className="mt-2 font-display text-3xl font-bold text-brand-blue"><FromPrice locale={locale} usd={PRICING.shopify.tiers[0].fee} from /></p>
            <p className="mt-4 font-semibold text-brand-text">{pricing("supportFee")}</p>
            <p className="mt-1 font-display text-xl font-bold text-brand-blue"><FromPrice locale={locale} usd={PRICING.shopify.monthly} monthly /></p>
          </div>
          <div className="rounded-2xl border border-brand-blue/15 p-6">
            <h3 className="type-h3">{t("b2bTitle")}</h3>
            <p className="type-body mt-2">{t("b2bCopy")}</p>
          </div>
        </Reveal>
      </Section>
      <Section>
        <Reveal><SectionHeading eyebrow={t("storesEyebrow")} title={t("storesTitle")} /></Reveal>
        <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {(t.raw("stores") as string[]).map((domain) => (
            <li key={domain}>
              <a href={`https://${domain}`} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-2xl border border-brand-blue/15 px-6 py-4 font-semibold text-brand-blue hover:bg-brand-neutral">
                {domain} <ExternalLink size={18} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-12 rounded-2xl bg-brand-neutral p-6 sm:p-8">
          <h3 className="type-h3">{t("growthTitle")}</h3>
          <p className="type-body mt-2">{t("growthCopy")}</p>
          <Link href="/growth" className="mt-4 inline-flex items-center gap-2 font-bold text-brand-blue hover:underline">{t("growthLink")} <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
      </Section>
      <Section tone="neutral">
        <Reveal><SectionHeading eyebrow={t("processEyebrow")} title={t("processTitle")} /></Reveal>
        <div className="mt-12"><StepList steps={t.raw("steps") as Step[]} /></div>
      </Section>
      <FaqSection title={t("faqTitle")} items={t.raw("faq") as FaqItem[]} />
      <CtaBanner locale={locale} />
    </main>
  );
}
