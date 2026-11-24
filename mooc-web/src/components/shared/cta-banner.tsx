import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { QUOTE_HREF } from "@/data/site";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";

/** Closing call to action used at the bottom of most pages. */
export async function CtaBanner({ locale, title, copy }: { locale: string; title?: string; copy?: string }) {
  const t = await getTranslations({ locale, namespace: "Cta" });
  const common = await getTranslations({ locale, namespace: "Common" });
  return (
    <Section tone="blue" containerClassName="grid items-center gap-8 lg:grid-cols-[3fr_2fr]">
      <div>
        <h2 className="type-h2 text-white">{title ?? t("title")}</h2>
        <p className="mt-4 text-lg leading-relaxed text-white/90">{copy ?? t("copy")}</p>
      </div>
      <div className="flex flex-wrap gap-3 lg:justify-end">
        <Button asChild size="lg" variant="inverse">
          <Link href={QUOTE_HREF}>{common("getQuote")} <ArrowRight size={20} aria-hidden="true" /></Link>
        </Button>
        <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-brand-blue">
          <Link href="/pricing">{common("seePricing")}</Link>
        </Button>
      </div>
    </Section>
  );
}
