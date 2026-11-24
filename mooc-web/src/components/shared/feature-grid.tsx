import { Reveal } from "@/components/animation/reveal";
import { cn } from "@/lib/utils";

export type Feature = { title: string; copy: string };

/** Card grid for features/pages/challenges. 2, 3 or 4 columns on desktop, 1 on mobile. */
export function FeatureGrid({ items, columns = 3, numbered = false, className }: { items: Feature[]; columns?: 2 | 3 | 4; numbered?: boolean; className?: string }) {
  const cols = { 2: "md:grid-cols-2", 3: "md:grid-cols-2 lg:grid-cols-3", 4: "md:grid-cols-2 lg:grid-cols-4" }[columns];
  return (
    <div className={cn("grid grid-cols-1 gap-6", cols, className)}>
      {items.map((item, index) => (
        <Reveal key={item.title} delay={index * 0.05} className="rounded-2xl border border-brand-blue/10 bg-white p-6 shadow-soft">
          {numbered && <span className="font-display text-sm font-bold text-brand-blue">{String(index + 1).padStart(2, "0")}</span>}
          <h3 className={cn("type-h3", numbered && "mt-4")}>{item.title}</h3>
          <p className="type-body mt-2">{item.copy}</p>
        </Reveal>
      ))}
    </div>
  );
}
