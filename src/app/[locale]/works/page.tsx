import { getTranslations, setRequestLocale } from "next-intl/server";
import { staticPageMetadata } from "@/lib/seo";
import { Section } from "@/components/layout/section";
import { PageHero } from "@/components/shared/page-hero";
import { HeroActions } from "@/components/shared/hero-actions";
import { CtaBanner } from "@/components/shared/cta-banner";
import { WorkGrid } from "@/components/sections/home/home-work";

export function generateMetadata({ params }: PageProps<"/[locale]/works">) {
  return staticPageMetadata(params, "works", "/works");
}

export default async function WorksPage({ params }: PageProps<"/[locale]/works">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Works" });
  return (
    <main>
      <PageHero eyebrow={t("eyebrow")} title={t("title")} description={t("description")} actions={<HeroActions locale={locale} />} />
      <Section><WorkGrid locale={locale} /></Section>
      <CtaBanner locale={locale} />
    </main>
  );
}
