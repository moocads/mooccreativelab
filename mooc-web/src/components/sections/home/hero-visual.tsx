"use client";

import { motion, useReducedMotion } from "motion/react";
import { HeroRing } from "@/components/hero/hero-ring";

/** The interactive 3D ring (drag to rotate), sized to the hero's right column. */
export function HeroVisual({ label }: { label: string }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      role="img"
      aria-label={label}
      initial={reduceMotion ? false : { opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto aspect-square w-full max-w-lg drop-shadow-[0_32px_36px_rgba(42,61,151,0.2)]"
    >
      <HeroRing />
    </motion.div>
  );
}
