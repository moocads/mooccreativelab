import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { websiteCategories } from "@/data/services";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/animation/reveal";
import { SectionHeading } from "@/components/shared/section-heading";

/** Grid of industry landing pages. `exclude` hides the current industry. */
export async function IndustriesSection({ locale, eyebrow, title, copy, exclude, tone = "neutral" }: { locale: string; eyebrow?: string; title: string; copy?: string; exclude?: string; tone?: "white" | "neutral" }) {
  const ind = await getTranslations({ locale, namespace: "Industries" });
  const items = websiteCategories.filter((category) => category.slug !== exclude);
  return (
    <Section tone={tone}>
      <Reveal><SectionHeading eyebrow={eyebrow} title={title} copy={copy} /></Reveal>
      <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {items.map((category, index) => (
          <Reveal key={category.slug} delay={index * 0.05}>
            <Link href={`/websites/${category.slug}`} className="group flex h-full flex-col rounded-2xl border border-brand-blue/10 bg-white p-6 shadow-soft transition-all duration-300 ease-out hover:-translate-y-1">
              <category.icon className="text-brand-blue" size={28} strokeWidth={1.5} aria-hidden="true" />
              <h3 className="type-h3 mt-6">{ind(`${category.slug}.name`)}</h3>
              <p className="type-body mt-2 text-sm">{ind(`${category.slug}.summary`)}</p>
              <ArrowRight className="mt-auto pt-4 text-brand-blue transition-transform group-hover:translate-x-1" size={36} aria-hidden="true" />
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
