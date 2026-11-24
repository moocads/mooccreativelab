import { setRequestLocale, getTranslations } from "next-intl/server";
import { Check, Megaphone, SearchCheck, TrendingUp } from "lucide-react";
import { staticPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal } from "@/components/animation/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { ProcessSteps } from "@/components/services/process-steps";
import { ServiceCta } from "@/components/services/service-cta";

export function generateMetadata({ params }: PageProps<"/[locale]/growth">) {
  return staticPageMetadata(params, "growth", "/growth");
}

// TODO(phase 4): move process copy into messages.
const process = [
  { number: "01", title: "Audit", copy: "Search position, AI-answer visibility, analytics, competitors and what the business needs from traffic." },
  { number: "02", title: "Strategy", copy: "Realistic goals for your market, the keywords and questions worth owning, and the content plan." },
  { number: "03", title: "Execute", copy: "Technical fixes, content, structured data and campaigns, shipped through your maintenance plan." },
  { number: "04", title: "Report", copy: "Monthly results against the goals, and what we change next." },
];

export default async function GrowthPage({ params }: PageProps<"/[locale]/growth">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Growth" });
  const services = [
    { key: "seo", icon: SearchCheck },
    { key: "ads", icon: Megaphone },
  ] as const;

  return (
    <main>
      <PageHero eyebrow={t("eyebrow")} index={t("index")} title={t("title")} description={t("description")} icon={TrendingUp} />
      <section className="bg-brand-white px-4 py-24 sm:px-6 lg:px-[7vw] lg:py-36">
        <Reveal><SectionHeading eyebrow={t("servicesEyebrow")} title={t("servicesTitle")} copy={t("servicesCopy")} /></Reveal>
        <div className="mt-16 grid gap-4 lg:grid-cols-2">
          {services.map(({ key, icon: Icon }, index) => (
            <Reveal key={key} delay={index * 0.08} className="flex flex-col rounded-[1.75rem] bg-brand-neutral p-7 sm:p-10">
              <Icon className="text-brand-blue" size={32} strokeWidth={1.5} aria-hidden="true" />
              <h2 className="mt-10 font-display text-2xl font-bold text-brand-navy sm:text-3xl">{t(`${key}.title`)}</h2>
              <p className="mt-4 text-lg leading-relaxed text-brand-ink/80">{t(`${key}.copy`)}</p>
              <ul className="mt-8 grid gap-3">
                {(t.raw(`${key}.points`) as string[]).map((point) => (
                  <li key={point} className="flex gap-3 text-brand-ink/85">
                    <Check size={20} className="mt-0.5 shrink-0 text-brand-blue" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="bg-brand-neutral px-4 py-24 sm:px-6 lg:px-[7vw] lg:py-36">
        <Reveal><SectionHeading eyebrow={t("processEyebrow")} title={t("processTitle")} /></Reveal>
        <div className="mt-20"><ProcessSteps steps={process} /></div>
      </section>
      <ServiceCta />
    </main>
  );
}
