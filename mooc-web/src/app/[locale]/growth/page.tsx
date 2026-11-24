import { Megaphone, SearchCheck } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { staticPageMetadata } from "@/lib/seo";
import { PRICING } from "@/lib/pricing";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/animation/reveal";
import { PageHero } from "@/components/shared/page-hero";
import { HeroActions } from "@/components/shared/hero-actions";
import { MediaSlot } from "@/components/shared/media-slot";
import { SectionHeading } from "@/components/shared/section-heading";
import { CheckList } from "@/components/shared/check-list";
import { FaqSection, type FaqItem } from "@/components/shared/faq-section";
import { CtaBanner } from "@/components/shared/cta-banner";
import { FromPrice } from "@/components/pricing/from-price";
import { StepList, type Step } from "@/components/sections/home/home-process";

export function generateMetadata({ params }: PageProps<"/[locale]/growth">) {
  return staticPageMetadata(params, "growth", "/growth");
}

const services = [
  { key: "seo", icon: SearchCheck, usd: PRICING.seoGeo.monthly },
  { key: "ads", icon: Megaphone, usd: PRICING.googleAds.monthly },
] as const;

export default async function GrowthPage({ params }: PageProps<"/[locale]/growth">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Growth" });

  return (
    <main>
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
        highlights={t.raw("highlights") as string[]}
        actions={<HeroActions locale={locale} />}
        aside={<MediaSlot width={1200} height={900} alt={t("imageLabel")} label={t("imageLabel")} priority />}
      />
      <Section>
        <Reveal><SectionHeading eyebrow={t("servicesEyebrow")} title={t("servicesTitle")} copy={t("servicesCopy")} /></Reveal>
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {services.map(({ key, icon: Icon, usd }, index) => (
            <Reveal key={key} delay={index * 0.1} className="flex flex-col rounded-2xl border border-brand-blue/15 bg-brand-neutral p-6 sm:p-8">
              <Icon className="text-brand-blue" size={32} strokeWidth={1.5} aria-hidden="true" />
              <h3 className="type-h3 mt-6 text-2xl">{t(`${key}.title`)}</h3>
              <p className="type-body mt-2">{t(`${key}.copy`)}</p>
              <CheckList items={t.raw(`${key}.points`) as string[]} className="mt-6" />
              <p className="mt-auto pt-6 font-display text-2xl font-bold text-brand-blue"><FromPrice locale={locale} usd={usd} monthly /></p>
            </Reveal>
          ))}
        </div>
      </Section>
      <Section tone="blue" containerClassName="grid items-center gap-12 lg:grid-cols-2">
        <Reveal direction="left">
          <SectionHeading eyebrow={t("geoEyebrow")} title={t("geoTitle")} copy={t("geoCopy")} inverse />
          <CheckList items={t.raw("geoPoints") as string[]} inverse className="mt-8" />
        </Reveal>
        <Reveal direction="right">
          <MediaSlot width={1200} height={900} alt={t("geoTitle")} label={t("geoImageLabel")} className="bg-white/90" />
        </Reveal>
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
