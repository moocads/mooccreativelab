import { Suspense } from "react";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Tags } from "lucide-react";
import { staticPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/page-hero";
import { PricingPlans, PricingPlansSkeleton } from "@/components/pricing/pricing-plans";

export function generateMetadata({ params }: PageProps<"/[locale]/pricing">) {
  return staticPageMetadata(params, "pricing", "/pricing");
}

export default async function PricingPage({ params }: PageProps<"/[locale]/pricing">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Pricing" });

  return (
    <main>
      <PageHero eyebrow={t("eyebrow")} index={t("index")} title={t("title")} description={t("description")} icon={Tags} />
      {/* Static shell above; prices depend on the visitor's currency, so they stream in. */}
      <Suspense fallback={<PricingPlansSkeleton />}>
        <PricingPlans locale={locale} />
      </Suspense>
    </main>
  );
}
