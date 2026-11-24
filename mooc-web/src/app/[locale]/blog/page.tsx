import { getTranslations, setRequestLocale } from "next-intl/server";
import { staticPageMetadata } from "@/lib/seo";
import { Section } from "@/components/layout/section";
import { PageHero } from "@/components/shared/page-hero";
import { CtaBanner } from "@/components/shared/cta-banner";

export function generateMetadata({ params }: PageProps<"/[locale]/blog">) {
  return staticPageMetadata(params, "blog", "/blog");
}

// Phase 5: list articles from Strapi (Blog) and add /blog/[slug].
export default async function BlogPage({ params }: PageProps<"/[locale]/blog">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Blog" });
  return (
    <main>
      <PageHero eyebrow={t("eyebrow")} title={t("title")} description={t("description")} />
      <Section><p className="type-lead">{t("empty")}</p></Section>
      <CtaBanner locale={locale} />
    </main>
  );
}
