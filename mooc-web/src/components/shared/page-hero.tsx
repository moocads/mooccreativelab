import type { LucideIcon } from "lucide-react";
import { ArrowDownRight } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { Reveal } from "@/components/animation/reveal";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  index: string;
  icon: LucideIcon;
  dark?: boolean;
};

export function PageHero({ eyebrow, title, description, index, icon: Icon, dark = false }: PageHeroProps) {
  return (
    <section className={dark ? "min-h-[72svh] bg-brand-blue text-white" : "min-h-[72svh] bg-brand-neutral text-brand-blue"}>
      <SiteHeader />
      <div className="mx-auto flex min-h-[calc(72svh-6rem)] w-[min(100%-2rem,94rem)] flex-col justify-between py-8 sm:py-12">
        <div className="flex items-center justify-between border-t pt-5 text-xs font-bold uppercase tracking-[0.16em]">
          <span>{eyebrow}</span>
          <span>{index}</span>
        </div>
        <Reveal>
          <div className="grid items-end gap-10 lg:grid-cols-[1fr_22rem]">
            <h1 className="font-display text-[clamp(2.8rem,7vw,7rem)] font-black leading-[0.92] tracking-[-0.055em]">{title}</h1>
            <div className="pb-2">
              <Icon className={dark ? "mb-8 text-brand-neutral" : "mb-8 text-brand-blue"} size={40} strokeWidth={1.4} />
              <p className={dark ? "text-lg leading-relaxed text-white/65" : "text-lg leading-relaxed text-brand-ink/75"}>{description}</p>
              <ArrowDownRight className="mt-8" size={26} />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
