"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Bot, Check, Database, MessageSquareText, UserRoundCheck } from "lucide-react";

const nodes = [
  { label: "Customer signal", icon: MessageSquareText },
  { label: "AI interprets", icon: Bot },
  { label: "Human review", icon: UserRoundCheck },
  { label: "Systems update", icon: Database },
] as const;

export function ServiceSystemMap() {
  const reduceMotion = useReducedMotion();
  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-white/25 bg-brand-blue p-5 text-white shadow-soft sm:p-8">
      <div className="mb-12 flex items-center justify-between text-xs font-bold uppercase tracking-[0.14em] text-brand-neutral"><span>Live workflow</span><span className="flex items-center gap-2"><span className="size-2 rounded-full bg-brand-neutral" /> Human controlled</span></div>
      <div className="grid gap-3 md:grid-cols-4">
        {nodes.map(({ label, icon: Icon }, index) => (
          <motion.div
            key={label}
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.14, duration: 0.5 }}
            className="relative rounded-2xl border border-white/15 bg-white/5 p-5"
          >
            <Icon className="mb-9 text-brand-neutral" size={24} strokeWidth={1.7} />
            <span className="font-semibold">{label}</span>
            {index < nodes.length - 1 && <motion.span initial={reduceMotion ? false : { scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 + index * 0.14, duration: 0.5 }} className="absolute -right-4 top-1/2 z-10 hidden h-px w-5 origin-left bg-brand-neutral md:block" />}
          </motion.div>
        ))}
      </div>
      <div className="mt-8 flex items-center gap-3 rounded-2xl bg-white/10 p-4 text-sm text-white/75"><Check size={18} className="text-brand-neutral" /> Every automated step has a clear owner, rule and review point.</div>
    </div>
  );
}
