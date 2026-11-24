import { setRequestLocale, getTranslations } from "next-intl/server";
import { Bot, Eye, PiggyBank, Sparkles, Users, Workflow } from "lucide-react";
import { staticPageMetadata } from "@/lib/seo";
import { contact } from "@/data/site";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal } from "@/components/animation/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { ServiceCta } from "@/components/services/service-cta";

export function generateMetadata({ params }: PageProps<"/[locale]/about">) {
  return staticPageMetadata(params, "about", "/about");
}

const aiIcons = [Sparkles, Workflow, Eye, PiggyBank];

export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "About" });
  const aiPillars = t.raw("ai") as { title: string; copy: string }[];

  return (
    <main>
      <PageHero eyebrow={t("eyebrow")} index={t("index")} title={t("title")} description={t("description")} icon={Users} />
      <section className="bg-brand-white px-4 py-24 sm:px-6 lg:px-[7vw] lg:py-36">
        <Reveal><SectionHeading eyebrow={t("introEyebrow")} title={t("introTitle")} copy={t("introCopy")} /></Reveal>
      </section>
      <section id="ai-driven" className="scroll-mt-28 bg-brand-blue px-4 py-24 text-white sm:px-6 lg:px-[7vw] lg:py-36">
        <Reveal><SectionHeading eyebrow={t("aiEyebrow")} title={t("aiTitle")} copy={t("aiCopy")} inverse /></Reveal>
        <div className="mt-16 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {aiPillars.map((pillar, index) => {
            const Icon = aiIcons[index] ?? Bot;
            return (
              <Reveal key={pillar.title} delay={index * 0.07} className="flex min-h-72 flex-col rounded-[1.75rem] border border-white/20 bg-white/5 p-7">
                <span className="font-display text-sm font-bold text-brand-neutral">0{index + 1}</span>
                <Icon className="mb-auto mt-10 text-brand-neutral" size={30} strokeWidth={1.5} aria-hidden="true" />
                <h3 className="font-display text-xl font-bold">{pillar.title}</h3>
                <p className="mt-4 leading-relaxed text-white/85">{pillar.copy}</p>
              </Reveal>
            );
          })}
        </div>
      </section>
      <section className="bg-brand-neutral px-4 py-24 sm:px-6 lg:px-[7vw] lg:py-36">
        <div className="grid gap-16 lg:grid-cols-2">
          <Reveal><SectionHeading eyebrow={t("workEyebrow")} title={t("workTitle")} copy={t("workCopy")} /></Reveal>
          <Reveal direction="right">
            <SectionHeading eyebrow={t("contactEyebrow")} title={t("contactTitle")} />
            <a href={`mailto:${contact.email}`} className="mt-8 block w-fit text-xl font-semibold text-brand-blue underline-offset-4 hover:underline">{contact.email}</a>
            <a href={contact.phoneHref} className="mt-3 block w-fit text-xl font-semibold text-brand-blue underline-offset-4 hover:underline">{contact.phone}</a>
          </Reveal>
        </div>
      </section>
      <ServiceCta />
    </main>
  );
}
