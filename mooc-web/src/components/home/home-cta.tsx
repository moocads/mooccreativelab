import { QUOTE_HREF } from "@/data/site";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/animation/reveal";
import { Button } from "@/components/ui/button";

export function HomeCta() {
  return (
    <section className="relative overflow-hidden bg-brand-blue px-4 py-28 text-white sm:px-6 lg:px-[7vw] lg:py-36">
      <Reveal className="relative z-10 grid items-end gap-10 lg:grid-cols-[1fr_0.65fr]">
        <div><p className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-white/70">Have a project?</p><h2 className="font-display text-[clamp(2.5rem,4.8vw,5rem)] font-black leading-[1] tracking-[-0.045em]">Ready to build?</h2></div>
        <div className="max-w-lg"><p className="mb-8 text-xl leading-relaxed text-white/75">Tell us what you want to launch, improve or automate. We&apos;ll turn the first conversation into a useful next step.</p><Button asChild variant="inverse" size="lg"><Link href={QUOTE_HREF}>Start a project <ArrowRight size={20} /></Link></Button></div>
      </Reveal>
    </section>
  );
}
