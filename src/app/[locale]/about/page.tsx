import { Eye, PiggyBank, Sparkles, Workflow } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { staticPageMetadata } from "@/lib/seo";
import { contact } from "@/data/site";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/animation/reveal";
import { PageHero } from "@/components/shared/page-hero";
import { HeroActions } from "@/components/shared/hero-actions";
import { MediaSlot } from "@/components/shared/media-slot";
import { SectionHeading } from "@/components/shared/section-heading";
import { FeatureGrid, type Feature } from "@/components/shared/feature-grid";
import { CtaBanner } from "@/components/shared/cta-banner";

export function generateMetadata({ params }: PageProps<"/[locale]/about">) {
  return staticPageMetadata(params, "about", "/about");
}

const aiIcons = [Sparkles, Workflow, Eye, PiggyBank];

export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "About" });
  const pillars = t.raw("ai") as Feature[];
  const steps = t.raw("aiSteps.items") as string[];

  return (
    <main>
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
        highlights={t.raw("highlights") as string[]}
        actions={<HeroActions locale={locale} secondary={{ href: "/fde", label: t("enterpriseLink") }} />}
        aside={<MediaSlot width={1200} height={900} alt={t("imageLabel")} label={t("imageLabel")} priority />}
      />
      <Section containerClassName="grid gap-12 lg:grid-cols-2">
        <Reveal><SectionHeading eyebrow={t("introEyebrow")} title={t("introTitle")} copy={t("introCopy")} /></Reveal>
        <Reveal direction="right"><FeatureGrid items={t.raw("storyPoints") as Feature[]} columns={2} /></Reveal>
      </Section>
      <Section id="ai-driven" tone="blue">
        <Reveal><SectionHeading eyebrow={t("aiEyebrow")} title={t("aiTitle")} copy={t("aiCopy")} inverse /></Reveal>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar, index) => {
            const Icon = aiIcons[index] ?? Sparkles;
            return (
              <Reveal key={pillar.title} delay={index * 0.1} className="rounded-2xl border border-white/20 bg-white/5 p-6">
                <Icon className="text-brand-neutral" size={28} strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mt-6 font-display text-lg font-bold">{pillar.title}</h3>
                <p className="mt-2 leading-relaxed text-white/90">{pillar.copy}</p>
              </Reveal>
            );
          })}
        </div>
        <Reveal className="mt-12 rounded-2xl bg-white/10 p-6 sm:p-8">
          <h3 className="font-display text-lg font-bold">{t("aiSteps.title")}</h3>
          <ol className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step} className="flex gap-4">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white font-bold text-brand-blue">{index + 1}</span>
                <span className="text-white/90">{step}</span>
              </li>
            ))}
          </ol>
        </Reveal>
      </Section>
      <Section tone="neutral" containerClassName="grid gap-12 lg:grid-cols-2">
        <Reveal><SectionHeading eyebrow={t("workEyebrow")} title={t("workTitle")} copy={t("workCopy")} /></Reveal>
        <Reveal direction="right" className="rounded-2xl bg-white p-6 shadow-soft sm:p-8">
          <h2 className="type-h3">{t("contactTitle")}</h2>
          <p className="type-body mt-2">{t("contactCopy")}</p>
          <a href={`mailto:${contact.email}`} className="mt-6 block w-fit text-lg font-semibold text-brand-blue underline-offset-4 hover:underline">{contact.email}</a>
          <a href={contact.phoneHref} className="mt-2 block w-fit text-lg font-semibold text-brand-blue underline-offset-4 hover:underline">{contact.phone}</a>
        </Reveal>
      </Section>
      <CtaBanner locale={locale} />
    </main>
  );
}
