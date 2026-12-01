import { getTranslations, setRequestLocale } from "next-intl/server";
import { staticPageMetadata } from "@/lib/seo";
import { Section } from "@/components/layout/section";
import { PageHero } from "@/components/shared/page-hero";
import { InquiryWizard } from "@/components/inquiry/inquiry-wizard";

export function generateMetadata({ params }: PageProps<"/[locale]/inquiry">) {
  return staticPageMetadata(params, "inquiry", "/inquiry");
}

// Temporary quote form until Momo (the AI quote assistant) replaces it.
export default async function InquiryPage({ params }: PageProps<"/[locale]/inquiry">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Inquiry" });
  return (
    <main>
      <PageHero eyebrow={t("eyebrow")} title={t("title")} description={t("description")} />
      <Section tone="neutral"><InquiryWizard /></Section>
    </main>
  );
}
