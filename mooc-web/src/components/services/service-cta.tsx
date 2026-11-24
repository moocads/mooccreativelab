import { QUOTE_HREF } from "@/data/site";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/animation/reveal";
import { Button } from "@/components/ui/button";

export function ServiceCta({ title = "Bring us the real problem." }: { title?: string }) {
  return (
    <section className="bg-brand-blue px-4 py-24 text-white sm:px-6 lg:px-[7vw] lg:py-32">
      <Reveal className="mx-auto grid max-w-[94rem] items-end gap-10 lg:grid-cols-[1fr_0.65fr]">
        <h2 className="max-w-[15ch] font-display text-[clamp(2.4rem,4.8vw,5rem)] font-black leading-[1] tracking-[-0.045em]">{title}</h2>
        <div><p className="mb-8 max-w-lg text-xl leading-relaxed text-white/70">Our inquiry process helps us understand the business, references, scope and budget before recommending the right route.</p><Button asChild variant="inverse" size="lg"><Link href={QUOTE_HREF}>Start a project <ArrowRight size={20} /></Link></Button></div>
      </Reveal>
    </section>
  );
}
