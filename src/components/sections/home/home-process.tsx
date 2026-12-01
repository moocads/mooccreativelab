import { getTranslations } from "next-intl/server";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/animation/reveal";
import { SectionHeading } from "@/components/shared/section-heading";

export type Step = { title: string; copy: string };

/** Numbered 4-step process; reused on service pages. */
export function StepList({ steps }: { steps: Step[] }) {
  return (
    <ol className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, index) => (
        <Reveal key={step.title} delay={index * 0.1} className="rounded-2xl border border-brand-blue/10 bg-white p-6">
          <li className="list-none">
            <span className="grid size-12 place-items-center rounded-full bg-brand-blue font-display font-bold text-white">{index + 1}</span>
            <h3 className="type-h3 mt-6">{step.title}</h3>
            <p className="type-body mt-2">{step.copy}</p>
          </li>
        </Reveal>
      ))}
    </ol>
  );
}

export async function HomeProcess({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "Home.process" });
  return (
    <Section tone="neutral">
      <Reveal><SectionHeading eyebrow={t("eyebrow")} title={t("title")} /></Reveal>
      <div className="mt-12"><StepList steps={t.raw("steps") as Step[]} /></div>
    </Section>
  );
}
