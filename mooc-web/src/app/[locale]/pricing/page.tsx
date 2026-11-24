import { Suspense } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { staticPageMetadata } from "@/lib/seo";
import { PricingHero } from "@/components/pricing/pricing-hero";
import { PricingPlans, PricingPlansSkeleton } from "@/components/pricing/pricing-plans";
import { FaqSection, type FaqItem } from "@/components/shared/faq-section";
import { CtaBanner } from "@/components/shared/cta-banner";

export function generateMetadata({ params }: PageProps<"/[locale]/pricing">) {
  return staticPageMetadata(params, "pricing", "/pricing");
}

export default async function PricingPage({ params }: PageProps<"/[locale]/pricing">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Pricing" });

  return (
    <main>
      {/* Prices depend on the visitor's currency (cookie / location), so they stream in inside the hero. */}
      <PricingHero locale={locale} />
      <Suspense fallback={<PricingPlansSkeleton />}>
        <PricingPlans locale={locale} />
      </Suspense>
      <FaqSection title={t("faqTitle")} items={t.raw("faq") as FaqItem[]} />
      <CtaBanner locale={locale} />
    </main>
  );
}
