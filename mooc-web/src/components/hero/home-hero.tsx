"use client";

import { QUOTE_HREF } from "@/data/site";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Plus } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { useRef } from "react";
import { SiteHeader } from "@/components/layout/site-header";
import { HeroRing } from "./hero-ring";

export function HomeHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const objectY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 110]);
  const objectScale = useTransform(scrollYProgress, [0, 1], [1, reduceMotion ? 1 : 0.88]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.35]);

  return (
    <section ref={sectionRef} className="relative min-h-[max(100svh,47rem)] overflow-hidden bg-brand-neutral text-brand-navy">
      <SiteHeader />
      <Plus className="absolute left-5 top-5 hidden text-brand-ink md:block" size={28} strokeWidth={1} />
      <Plus className="absolute right-5 top-5 hidden text-brand-blue/35 md:block" size={28} strokeWidth={1} />
      <Plus className="absolute bottom-5 left-5 hidden text-brand-blue/35 md:block" size={28} strokeWidth={1} />
      <Plus className="absolute bottom-5 right-5 hidden text-brand-ink md:block" size={28} strokeWidth={1} />

      <motion.h1 style={{ opacity: titleOpacity }} className="pointer-events-none absolute inset-x-4 top-[17%] z-10 font-display text-brand-blue sm:inset-x-[5.8vw] sm:top-[16%]">
        <motion.span initial={{ opacity: 0, y: 45 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }} className="block text-[clamp(4rem,12.2vw,12rem)] font-black leading-[0.76] tracking-[-0.075em]">DESIGN</motion.span>
        <motion.span initial={{ opacity: 0, y: 45 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }} className="absolute left-0 top-[clamp(24rem,49vh,34rem)] block text-[clamp(3.25rem,11.6vw,11.5rem)] font-black leading-[0.76] tracking-[-0.075em]">AUTOMATE</motion.span>
      </motion.h1>

      <span className="absolute right-[6vw] top-[35%] z-20 hidden font-display text-xs font-bold uppercase leading-tight sm:block">The customer<br />experience</span>
      <span className="absolute bottom-[17%] right-[4vw] z-20 hidden font-display text-xs font-bold uppercase leading-tight sm:block">The work<br />behind it</span>

      <motion.div style={{ y: objectY, scale: objectScale }} className="absolute left-1/2 top-[48%] z-20 aspect-square w-[min(96vw,43rem)] -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_32px_36px_rgba(42,61,151,0.2)] sm:top-1/2 sm:w-[min(48vw,64vh,43rem)]">
        <HeroRing />
      </motion.div>

      <a href="#services" className="absolute bottom-[29%] left-[7vw] z-30 hidden border-b-2 border-brand-blue pb-2 font-display text-[0.62rem] font-bold uppercase tracking-[0.12em] text-brand-blue md:block">Scroll to connect</a>
      <p className="absolute bottom-[4.6rem] left-5 z-30 w-[calc(100%-2.5rem)] max-w-sm text-sm leading-snug sm:bottom-10 sm:left-[6.8vw] sm:w-[54%] sm:text-xl">Websites, ecommerce and practical AI agent systems for growing businesses worldwide.</p>
      <Link href={QUOTE_HREF} className="absolute bottom-6 right-5 z-30 inline-flex items-center gap-2 border-b-2 border-brand-blue pb-1 font-bold text-brand-blue transition-all hover:gap-4 hover:opacity-65 sm:bottom-11 sm:right-[7.2vw] sm:gap-4 sm:text-xl">Start a project <ArrowRight size={22} /></Link>
    </section>
  );
}
