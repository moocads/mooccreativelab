"use client";

import { motion, useReducedMotion } from "framer-motion";
import { BadgeCheck, Megaphone, PackageCheck, Search, ShoppingCart } from "lucide-react";

const stages = [
  { label: "Discover", detail: "Search · GEO · Ads", icon: Search },
  { label: "Consider", detail: "Story · Product · Proof", icon: Megaphone },
  { label: "Convert", detail: "Shopify · Checkout", icon: ShoppingCart },
  { label: "Return", detail: "Operations · Retention", icon: PackageCheck },
] as const;

export function CommerceFlow() {
  const reduceMotion = useReducedMotion();
  return (
    <div className="rounded-[2rem] border bg-white/70 p-5 shadow-soft sm:p-8">
      <div className="mb-10 flex items-center justify-between text-xs font-bold uppercase tracking-[0.14em] text-brand-blue"><span>Connected growth loop</span><BadgeCheck size={20} /></div>
      <div className="grid gap-3 md:grid-cols-4">
        {stages.map(({ label, detail, icon: Icon }, index) => (
          <motion.div key={label} initial={reduceMotion ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.12 }} className="relative rounded-2xl bg-brand-neutral p-5">
            <Icon className="mb-12 text-brand-blue" size={25} strokeWidth={1.6} />
            <p className="font-display font-bold text-brand-navy">{label}</p><p className="mt-2 text-sm text-brand-ink/60">{detail}</p>
            {index < stages.length - 1 && <motion.span initial={reduceMotion ? false : { scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ delay: 0.15 + index * 0.12 }} className="absolute -right-4 top-1/2 z-10 hidden h-px w-5 origin-left bg-brand-blue md:block" />}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
