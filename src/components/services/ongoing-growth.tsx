import { ongoingServices } from "@/data/services";
import { Reveal } from "@/components/animation/reveal";
import { SectionHeading } from "@/components/shared/section-heading";

export function OngoingGrowth() {
  return (
    <section className="bg-brand-neutral px-4 py-24 sm:px-6 lg:px-[7vw] lg:py-36">
      <Reveal><SectionHeading eyebrow="Long-term online growth" title="Launch is the start of the system." copy="SEO, GEO, content, maintenance and performance improvement apply to websites and ecommerce—not only stores." /></Reveal>
      <div className="mt-16 grid gap-4 md:grid-cols-3">
        {ongoingServices.map(({ title, copy, icon: Icon }, index) => (
          <Reveal key={title} delay={index * 0.08} className="rounded-3xl border bg-white/50 p-7 sm:p-9">
            <Icon size={28} strokeWidth={1.5} className="mb-16 text-brand-blue" />
            <h3 className="mb-3 font-display text-xl font-bold text-brand-navy">{title}</h3>
            <p className="leading-relaxed text-brand-ink/70">{copy}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
