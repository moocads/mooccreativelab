import { setRequestLocale, getTranslations } from "next-intl/server";
import { Newspaper } from "lucide-react";
import { staticPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/page-hero";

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
      <PageHero eyebrow={t("eyebrow")} index={t("index")} title={t("title")} description={t("description")} icon={Newspaper} />
      <section className="bg-brand-white px-4 py-24 sm:px-6 lg:px-[7vw]">
        <p className="mx-auto max-w-[94rem] text-xl text-brand-ink/80">{t("empty")}</p>
      </section>
    </main>
  );
}
