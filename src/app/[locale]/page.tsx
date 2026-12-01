import { getTranslations, setRequestLocale } from "next-intl/server";
import { staticPageMetadata } from "@/lib/seo";
import { multiPageBuildFee, price, PRICING } from "@/lib/pricing";
import { HomeHero } from "@/components/sections/home/home-hero";
import { HomeEnterprise } from "@/components/sections/home/home-enterprise";
import { HomeServices } from "@/components/sections/home/home-services";
import { HomeAi } from "@/components/sections/home/home-ai";
import { HomeIndustries } from "@/components/sections/home/home-industries";
import { HomeWork } from "@/components/sections/home/home-work";
import { HomeProcess } from "@/components/sections/home/home-process";
import { HomePricing } from "@/components/sections/home/home-pricing";
import { FaqSection, type FaqItem } from "@/components/shared/faq-section";
import { CtaBanner } from "@/components/shared/cta-banner";

export function generateMetadata({ params }: PageProps<"/[locale]">) {
  return staticPageMetadata(params, "home", "/");
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Home.faq" });
  // FAQ answers quote USD prices straight from the pricing engine (also used in FAQ structured data).
  const usd = (value: number) => price(value, "USD", locale);
  const faq = (t.raw("items") as FaqItem[]).map((item) => ({
    q: item.q,
    a: item.a
      .replace("{single}", usd(PRICING.singlePage.monthly))
      .replace("{multi}", usd(multiPageBuildFee(PRICING.multiPage.basePages)))
      .replace("{monthly}", usd(PRICING.multiPage.monthly))
      .replace("{shopify}", usd(PRICING.shopify.tiers[0].fee)),
  }));

  return (
    <main>
      <HomeHero locale={locale} />
      <HomeEnterprise locale={locale} />
      <HomeServices locale={locale} />
      <HomeAi locale={locale} />
      <HomeIndustries locale={locale} />
      <HomeWork locale={locale} />
      <HomeProcess locale={locale} />
      <HomePricing locale={locale} />
      <FaqSection eyebrow={t("eyebrow")} title={t("title")} items={faq} tone="neutral" />
      <CtaBanner locale={locale} />
    </main>
  );
}
