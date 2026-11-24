import { setRequestLocale, getTranslations } from "next-intl/server";
import { BriefcaseBusiness } from "lucide-react";
import { staticPageMetadata } from "@/lib/seo";
import { contact } from "@/data/site";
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
      <PageHero eyebrow={t("eyebrow")} index={t("index")} title={t("title")} description={t("description")} icon={BriefcaseBusiness} />
      <section className="bg-brand-white px-4 py-24 sm:px-6 lg:px-[7vw]">
        <div className="mx-auto max-w-[94rem]">
          <h2 className="font-display text-2xl font-bold text-brand-navy">{t("empty")}</h2>
          <p className="mt-4 text-lg text-brand-ink/80">
            {t.rich("emptyCopy", {
              email: () => <a href={`mailto:${contact.email}`} className="font-semibold text-brand-blue underline underline-offset-4">{contact.email}</a>,
            })}
          </p>
        </div>
      </section>
    </main>
  );
}
