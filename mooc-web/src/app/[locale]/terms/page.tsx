import { setRequestLocale } from "next-intl/server";
import { staticPageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/shared/legal-page";

export function generateMetadata({ params }: PageProps<"/[locale]/terms">) {
  return staticPageMetadata(params, "terms", "/terms");
}

export default async function Page({ params }: PageProps<"/[locale]/terms">) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <LegalPage locale={locale} kind="terms" />;
}
