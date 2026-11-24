import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { websiteCategories } from "@/data/services";
import { pageMetadata } from "@/lib/seo";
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
import { IndustriesSection } from "@/components/sections/industries-section";
import { WorkGrid } from "@/components/sections/home/home-work";

type CategoryPageProps = PageProps<"/[locale]/websites/[category]">;

export function generateStaticParams() {
  return websiteCategories.map((category) => ({ category: category.slug }));
}

function findCategory(slug: string) {
  return websiteCategories.find((item) => item.slug === slug);
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { locale, category: slug } = await params;
  if (!findCategory(slug)) return {};
  const t = await getTranslations({ locale, namespace: `Industries.${slug}` });
  return pageMetadata(locale, `/websites/${slug}`, { title: t("metaTitle"), description: t("metaDescription") });
}

export default async function WebsiteCategoryPage({ params }: CategoryPageProps) {
  const { locale, category: slug } = await params;
  setRequestLocale(locale);
  const category = findCategory(slug);
  if (!category) notFound();
  const t = await getTranslations({ locale, namespace: `Industries.${slug}` });
  const page = await getTranslations({ locale, namespace: "IndustryPage" });

  return (
    <main>
      <PageHero
        eyebrow={page("eyebrow")}
        title={t("title")}
        description={t("lead")}
        highlights={t.raw("highlights") as string[]}
        actions={<HeroActions locale={locale} />}
        aside={<MediaSlot width={1200} height={900} alt={t("title")} label={`${page("imageLabel")} (${t("name")})`} priority />}
      />
      <Section>
        <Reveal><SectionHeading eyebrow={page("challengesEyebrow")} title={page("challengesTitle")} /></Reveal>
        <FeatureGrid items={t.raw("challenges") as Feature[]} numbered className="mt-12" />
      </Section>
      <Section tone="neutral">
        <Reveal><SectionHeading eyebrow={page("pagesEyebrow")} title={page("pagesTitle")} copy={page("pagesCopy")} /></Reveal>
        <FeatureGrid items={t.raw("pages") as Feature[]} className="mt-12" />
      </Section>
      <Section containerClassName="grid gap-12 lg:grid-cols-[2fr_3fr]">
        <Reveal>
          <SectionHeading eyebrow={page("pricingEyebrow")} title={page("pricingTitle")} copy={page("pricingCopy")} />
          <div className="mt-8 rounded-2xl bg-brand-neutral p-6">
            <p className="font-semibold text-brand-text">{page("buildFrom")}</p>
            <p className="mt-1 font-display text-3xl font-bold text-brand-blue"><FromPrice locale={locale} usd={PRICING.multiPage.baseFee} from /></p>
            <p className="mt-4 font-semibold text-brand-text">{page("monthly")}</p>
            <p className="mt-1 font-display text-xl font-bold text-brand-blue"><FromPrice locale={locale} usd={PRICING.multiPage.monthly} monthly /></p>
          </div>
        </Reveal>
        {category.relatedWork.length > 0 ? (
          <Reveal direction="right">
            <SectionHeading eyebrow={page("workEyebrow")} title={page("workTitle")} />
            <div className="mt-8"><WorkGrid locale={locale} slugs={category.relatedWork} /></div>
          </Reveal>
        ) : (
          <Reveal direction="right"><MediaSlot width={1200} height={750} alt={t("name")} label={`${page("workEyebrow")}: ${t("name")}`} /></Reveal>
        )}
      </Section>
      <FaqSection title={page("faqTitle")} items={t.raw("faq") as FaqItem[]} tone="neutral" />
      <IndustriesSection locale={locale} title={page("otherIndustries")} exclude={slug} tone="white" />
      <CtaBanner locale={locale} />
    </main>
  );
}
