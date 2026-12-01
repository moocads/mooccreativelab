import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { QUOTE_HREF } from "@/data/site";
import { Button } from "@/components/ui/button";

/** Primary "Get a quote" + optional secondary link (default: pricing). */
export async function HeroActions({ locale, secondary }: { locale: string; secondary?: { href: string; label: string } | false }) {
  const t = await getTranslations({ locale, namespace: "Common" });
  const second = secondary === undefined ? { href: "/pricing", label: t("seePricing") } : secondary;
  return (
    <>
      <Button asChild size="lg">
        <Link href={QUOTE_HREF}>{t("getQuote")} <ArrowRight size={20} aria-hidden="true" /></Link>
      </Button>
      {second && (
        <Button asChild size="lg" variant="outline">
          <Link href={second.href}>{second.label}</Link>
        </Button>
      )}
    </>
  );
}
