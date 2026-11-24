import { setRequestLocale, getTranslations } from "next-intl/server";
import { Tags } from "lucide-react";
import { staticPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/page-hero";
import { ServiceCta } from "@/components/services/service-cta";

export function generateMetadata({ params }: PageProps<"/[locale]/pricing">) {
  return staticPageMetadata(params, "pricing", "/pricing");
}

// Phase 3 replaces the placeholder with the pricing table (src/lib/pricing) and currency switcher.
export default async function PricingPage({ params }: PageProps<"/[locale]/pricing">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Pricing" });

  return (
    <main>
      <PageHero eyebrow={t("eyebrow")} index={t("index")} title={t("title")} description={t("description")} icon={Tags} />
      <section className="bg-brand-white px-4 py-24 sm:px-6 lg:px-[7vw]">
        <p className="mx-auto max-w-[94rem] rounded-3xl border border-dashed border-brand-blue/30 p-8 text-lg text-brand-ink/80">{t("placeholder")}</p>
      </section>
      <ServiceCta />
    </main>
  );
}
