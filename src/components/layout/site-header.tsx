"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navigation } from "@/data/site";
import { cn } from "@/lib/utils";
import { BrandMark } from "./brand-mark";
import { Button } from "@/components/ui/button";

export function SiteHeader({ overlay: _overlay = false }: { overlay?: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-brand-blue/10 bg-brand-white/85 backdrop-blur-xl">
        <div className="relative mx-auto flex h-20 w-[min(100%-2rem,94rem)] items-center justify-between gap-8 sm:h-24">
          <BrandMark />
          <nav aria-label="Primary navigation" className="hidden items-center gap-7 text-[0.9rem] font-semibold text-brand-blue lg:flex xl:gap-10">
        {navigation.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn("relative py-2 transition-opacity hover:opacity-65", pathname === item.href && "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-brand-blue")}
          >
            {item.label}
          </Link>
        ))}
          </nav>
          <Button asChild className="hidden lg:inline-flex">
            <Link href="/inquiry">Start a project <ArrowRight size={18} /></Link>
          </Button>
          <Button variant="outline" size="icon" aria-label={open ? "Close navigation" : "Open navigation"} onClick={() => setOpen((value) => !value)} className="lg:hidden">
            {open ? <X size={22} /> : <Menu size={22} />}
          </Button>
          <AnimatePresence>
            {open && (
              <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-0 top-[calc(100%+0.5rem)] mx-auto flex w-[calc(100%-1rem)] flex-col rounded-3xl border border-brand-blue/15 bg-brand-white p-4 shadow-soft lg:hidden"
            aria-label="Mobile navigation"
          >
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3 text-lg font-semibold text-brand-navy hover:bg-brand-neutral">
                {item.label}
              </Link>
            ))}
            <Button asChild className="mt-2">
              <Link href="/inquiry" onClick={() => setOpen(false)}>Start a project <ArrowRight size={18} /></Link>
            </Button>
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </header>
      <div aria-hidden="true" className="h-20 sm:h-24" />
    </>
  );
}
