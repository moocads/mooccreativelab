import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { navigation, contactEmail } from "@/data/site";
import { BrandMark } from "./brand-mark";

export function SiteFooter() {
  return (
    <footer className="bg-brand-blue px-4 py-12 text-brand-white sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-[94rem] gap-12 border-b border-white/15 pb-12 lg:grid-cols-[1.15fr_0.85fr_0.85fr]">
        <div className="space-y-6">
          <BrandMark inverse />
          <p className="max-w-md text-lg leading-relaxed text-white/65">Websites, ecommerce and practical AI systems designed to move growing businesses forward.</p>
        </div>
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-brand-neutral">Navigate</p>
          <div className="grid gap-3">
            {navigation.slice(1).map((item) => <Link key={item.href} href={item.href} className="w-fit text-white/75 transition hover:text-white">{item.label}</Link>)}
          </div>
        </div>
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-brand-neutral">Start something</p>
          <Link href="/inquiry" className="inline-flex items-center gap-3 font-display text-xl font-bold transition-opacity hover:opacity-65">Project inquiry <ArrowUpRight size={20} /></Link>
          <a href={`mailto:${contactEmail}`} className="mt-5 block text-white/65 hover:text-white">{contactEmail}</a>
        </div>
      </div>
      <div className="mx-auto flex max-w-[94rem] flex-col gap-2 pt-6 text-sm text-white/45 sm:flex-row sm:items-center sm:justify-between">
        <span>© 2026 Mooc Creative Lab</span><span>Toronto · Working worldwide</span>
      </div>
    </footer>
  );
}
