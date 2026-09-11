import { Reveal } from "@/components/animation/reveal";

type Step = { number: string; title: string; copy: string };

export function ProcessSteps({ steps, dark = false }: { steps: Step[]; dark?: boolean }) {
  return (
    <div className="grid border-t md:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, index) => (
        <Reveal key={step.number} delay={index * 0.08} className="border-b py-8 md:px-8 md:first:pl-0 lg:border-b-0 lg:border-r lg:last:border-r-0">
          <span className={dark ? "font-display font-bold text-brand-neutral" : "font-display font-bold text-brand-blue"}>{step.number}</span>
          <h3 className={dark ? "mb-5 mt-14 font-display text-2xl font-bold text-white" : "mb-5 mt-14 font-display text-2xl font-bold text-brand-navy"}>{step.title}</h3>
          <p className={dark ? "max-w-xs leading-relaxed text-white/60" : "max-w-xs leading-relaxed text-brand-ink/70"}>{step.copy}</p>
        </Reveal>
      ))}
    </div>
  );
}
