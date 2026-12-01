import { Check } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/animation/reveal";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  /** Short proof points shown under the description. */
  highlights?: string[];
  /** CTA row (see HeroActions). */
  actions?: React.ReactNode;
  /** Right column: an image slot, price summary, etc. */
  aside?: React.ReactNode;
  tone?: "neutral" | "white";
};

/** Compact page hero: the h1, the key message and the next action are visible without scrolling. */
export function PageHero({ eyebrow, title, description, highlights, actions, aside, tone = "neutral" }: PageHeroProps) {
  return (
    <section className={cn("py-16", tone === "neutral" ? "bg-brand-neutral" : "bg-brand-white")}>
      <Container className={cn("grid items-center gap-12", aside && "lg:grid-cols-2")}>
        <Reveal>
          <p className="type-eyebrow mb-4">{eyebrow}</p>
          <h1 className="type-h1">{title}</h1>
          <p className="type-lead mt-6 max-w-2xl">{description}</p>
          {highlights && highlights.length > 0 && (
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {highlights.map((item) => (
                <li key={item} className="flex gap-2 font-semibold text-brand-text">
                  <Check size={20} className="mt-0.5 shrink-0 text-brand-green" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
          {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
        </Reveal>
        {aside && <Reveal direction="right">{aside}</Reveal>}
      </Container>
    </section>
  );
}
