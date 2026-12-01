import { ChevronDown } from "lucide-react";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/shared/section-heading";

export type FaqItem = { q: string; a: string };

/** Native <details> accordion (keyboard + screen-reader friendly) plus FAQPage structured data for search/AI answers. */
export function FaqSection({ eyebrow, title, items, tone = "white" }: { eyebrow?: string; title: string; items: FaqItem[]; tone?: "white" | "neutral" }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
  };
  return (
    <Section tone={tone} containerClassName="grid gap-12 lg:grid-cols-[1fr_2fr]">
      <SectionHeading eyebrow={eyebrow} title={title} />
      <div className="grid gap-3">
        {items.map((item) => (
          <details key={item.q} className="group rounded-2xl border border-brand-blue/15 bg-white/70 px-6 py-4 open:bg-white">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-2 font-display text-lg font-bold text-brand-blue [&::-webkit-details-marker]:hidden">
              {item.q}
              <ChevronDown size={20} className="shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <p className="type-body pb-2 pt-2">{item.a}</p>
          </details>
        ))}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </Section>
  );
}
