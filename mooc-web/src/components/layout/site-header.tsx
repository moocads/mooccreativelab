"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Menu, X } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { Suspense, useState } from "react";
import { useTranslations } from "next-intl";
import { navigation } from "@/data/site";
import { cn } from "@/lib/utils";
import { BrandMark } from "./brand-mark";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "./language-switcher";

// Active-link state reads usePathname(), which must sit inside <Suspense> under cacheComponents.
function DesktopNavLinks() {
  const t = useTranslations("Nav");
  const pathname = usePathname();
  return (
    <>
      {navigation.map((item) => {
        const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn("relative py-2 transition-opacity hover:opacity-65", active && "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-brand-blue")}
          >
            {t(item.key)}
          </Link>
        );
      })}
    </>
  );
}

export function SiteHeader() {
  const t = useTranslations("Nav");
  const tc = useTranslations("Common");
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-brand-blue/10 bg-brand-white/85 backdrop-blur-xl">
        <div className="relative mx-auto flex h-20 w-[min(100%-2rem,94rem)] items-center justify-between gap-8 sm:h-24">
          <BrandMark label={tc("brandHome")} />
          <nav aria-label={t("primary")} className="hidden items-center gap-7 text-[0.9rem] font-semibold text-brand-blue lg:flex xl:gap-10">
            <Suspense fallback={navigation.map((item) => <span key={item.href} className="py-2">{t(item.key)}</span>)}>
              <DesktopNavLinks />
            </Suspense>
          </nav>
          <div className="hidden items-center gap-3 lg:flex">
            <LanguageSwitcher />
            <Button asChild>
              <Link href="/inquiry">{tc("startProject")} <ArrowRight size={18} aria-hidden="true" /></Link>
            </Button>
          </div>
          <Button variant="outline" size="icon" aria-label={open ? tc("closeMenu") : tc("openMenu")} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen((value) => !value)} className="lg:hidden">
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </Button>
          <AnimatePresence>
            {open && (
              <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-0 top-[calc(100%+0.5rem)] mx-auto flex w-[calc(100%-1rem)] flex-col rounded-3xl border border-brand-blue/15 bg-brand-white p-4 shadow-soft lg:hidden"
            id="mobile-navigation"
            aria-label={t("mobile")}
          >
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3 text-lg font-semibold text-brand-navy hover:bg-brand-neutral">
                {t(item.key)}
              </Link>
            ))}
            <LanguageSwitcher className="mt-3 self-start" />
            <Button asChild className="mt-3">
              <Link href="/inquiry" onClick={() => setOpen(false)}>{tc("startProject")} <ArrowRight size={18} aria-hidden="true" /></Link>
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
