import { getTranslations, setRequestLocale } from "next-intl/server";
import { staticPageMetadata } from "@/lib/seo";
import { contact } from "@/data/site";
import { Section } from "@/components/layout/section";
import { PageHero } from "@/components/shared/page-hero";

export function generateMetadata({ params }: PageProps<"/[locale]/careers">) {
  return staticPageMetadata(params, "careers", "/careers");
}

// Phase 5: list Job Listings from Strapi and add /careers/[slug]. Candidates apply by email.
export default async function CareersPage({ params }: PageProps<"/[locale]/careers">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Careers" });
  return (
    <main>
      <PageHero eyebrow={t("eyebrow")} title={t("title")} description={t("description")} />
      <Section>
        <h2 className="type-h3 text-2xl">{t("empty")}</h2>
        <p className="type-lead mt-4">
          {t.rich("emptyCopy", {
            email: () => <a href={`mailto:${contact.email}`} className="font-semibold text-brand-blue underline underline-offset-4">{contact.email}</a>,
          })}
        </p>
      </Section>
    </main>
  );
}
