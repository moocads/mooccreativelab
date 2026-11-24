import { setRequestLocale } from "next-intl/server";
import { staticPageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/shared/legal-page";

export function generateMetadata({ params }: PageProps<"/[locale]/privacy">) {
  return staticPageMetadata(params, "privacy", "/privacy");
}

export default async function Page({ params }: PageProps<"/[locale]/privacy">) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <LegalPage locale={locale} kind="privacy" />;
}
