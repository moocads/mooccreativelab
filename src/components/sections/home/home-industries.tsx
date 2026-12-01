import { getTranslations } from "next-intl/server";
import { IndustriesSection } from "@/components/sections/industries-section";

export async function HomeIndustries({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "Home.industries" });
  return <IndustriesSection locale={locale} eyebrow={t("eyebrow")} title={t("title")} copy={t("copy")} />;
}
