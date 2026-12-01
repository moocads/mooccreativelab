import { ArrowRight, Boxes, Code2, Palette } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/animation/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { EnterprisePrice } from "@/components/pricing/enterprise-price";

type Item = { title: string; copy: string };
const icons = [Palette, Code2, Boxes];

/** Home: the flagship Enterprise FDE + Production service, right after the hero. */
export async function HomeEnterprise({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "Home.enterprise" });
  const items = t.raw("items") as Item[];
  return (
    <Section id="enterprise">
      <div className="grid items-start gap-12 lg:grid-cols-[3fr_2fr]">
        <Reveal><SectionHeading eyebrow={t("eyebrow")} title={t("title")} copy={t("copy")} /></Reveal>
        <Reveal direction="right" className="rounded-2xl border border-brand-blue/15 bg-brand-neutral p-6 sm:p-8">
          <p className="type-eyebrow">{t("priceLabel")}</p>
          <p className="mt-3 font-display text-3xl font-bold text-brand-blue"><EnterprisePrice locale={locale} /></p>
          <p className="type-body mt-2">{t("priceNote")}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/fde#book">{t("bookCall")} <ArrowRight size={20} aria-hidden="true" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/fde">{t("learnMore")}</Link>
            </Button>
          </div>
        </Reveal>
      </div>
      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {items.map((item, index) => {
          const Icon = icons[index] ?? Boxes;
          return (
            <Reveal key={item.title} delay={index * 0.1} className="rounded-2xl border border-brand-blue/10 bg-white p-6 shadow-soft">
              <Icon className="text-brand-blue" size={28} strokeWidth={1.5} aria-hidden="true" />
              <h3 className="type-h3 mt-6">{item.title}</h3>
              <p className="type-body mt-2">{item.copy}</p>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
