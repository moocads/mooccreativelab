import { QUOTE_HREF } from "@/data/site";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/animation/reveal";
import { SectionHeading } from "@/components/shared/section-heading";

const steps = [
  ["01", "Discover", "We learn the business, the audience and the work behind the request."],
  ["02", "Define", "We turn insight into a focused scope, content system and measurable path."],
  ["03", "Build", "We design, develop, connect and test the experience across real breakpoints."],
  ["04", "Grow", "We launch, learn and maintain the parts that keep creating value."],
] as const;

export function HomeProcess() {
  return (
    <section className="bg-brand-neutral px-4 py-28 sm:px-6 lg:px-[7vw] lg:py-40">
      <Reveal><SectionHeading eyebrow="Our process" title="Clear from first question to launch." /></Reveal>
      <div className="mt-20 grid border-t md:grid-cols-2 lg:grid-cols-4">
        {steps.map(([number, title, copy], index) => (
          <Reveal key={number} delay={index * 0.08} className="border-b py-8 md:px-8 md:first:pl-0 lg:border-b-0 lg:border-r lg:last:border-r-0">
            <span className="font-bold text-brand-blue">{number}</span>
            <h3 className="mb-5 mt-14 font-display text-2xl font-bold tracking-[-0.04em] text-brand-blue">{title}</h3>
            <p className="max-w-xs leading-relaxed text-brand-ink/75">{copy}</p>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-14"><Link href={QUOTE_HREF} className="inline-flex items-center gap-3 font-bold text-brand-blue transition-opacity hover:opacity-65">Start with your brief <ArrowRight size={20} /></Link></Reveal>
    </section>
  );
}
