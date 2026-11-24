"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { Suspense, useEffect, useId, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { industryNav, navigation, QUOTE_HREF, type NavKey } from "@/data/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { BrandMark } from "./brand-mark";
import { LanguageSwitcher } from "./language-switcher";

const linkClass = "relative py-2 transition-opacity hover:opacity-65";
const activeClass = "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-brand-blue";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Websites link + disclosure button that opens the industry sub-menu (hover, click, Escape to close). */
function WebsitesMenu({ pathname }: { pathname: string }) {
  const t = useTranslations("Nav");
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const active = isActive(pathname, "/websites");

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div
      ref={wrapperRef}
      className="relative flex items-center gap-1"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <Link href="/websites" aria-current={pathname === "/websites" ? "page" : undefined} className={cn(linkClass, active && activeClass)}>
        {t("websites")}
      </Link>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={t("toggleIndustries")}
        onClick={() => setOpen((value) => !value)}
        className="grid size-8 place-items-center rounded-full transition hover:bg-brand-neutral"
      >
        <ChevronDown size={16} aria-hidden="true" className={cn("transition-transform", open && "rotate-180")} />
      </button>
      <div
        id={menuId}
        hidden={!open}
        className="absolute left-0 top-full z-50 w-80 pt-3"
      >
        <ul aria-label={t("industriesMenu")} className="grid gap-1 rounded-3xl border border-brand-blue/15 bg-brand-white p-3 shadow-soft">
          {industryNav.map((item) => (
            <li key={item.slug}>
              <Link
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={cn("block rounded-2xl px-4 py-2.5 text-[0.95rem] font-semibold text-brand-blue hover:bg-brand-neutral", pathname === item.href && "bg-brand-neutral")}
              >
                {t(`industries.${item.slug}`)}
              </Link>
            </li>
          ))}
          <li className="mt-1 border-t border-brand-blue/10 pt-1">
            <Link href="/websites" onClick={() => setOpen(false)} className="flex items-center justify-between rounded-2xl px-4 py-2.5 text-[0.95rem] font-semibold text-brand-blue hover:bg-brand-neutral">
              {t("allWebsites")} <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}

// usePathname() must sit inside <Suspense> under cacheComponents.
function DesktopNavLinks() {
  const t = useTranslations("Nav");
  const pathname = usePathname();
  return (
    <>
      {navigation.map((item) =>
        item.key === "websites" ? (
          <WebsitesMenu key={item.key} pathname={pathname} />
        ) : (
          <Link
            key={item.key}
            href={item.href}
            aria-current={pathname === item.href ? "page" : undefined}
            className={cn(linkClass, isActive(pathname, item.href) && activeClass)}
          >
            {t(item.key)}
          </Link>
        ),
      )}
    </>
  );
}

function StaticNavLabels() {
  const t = useTranslations("Nav");
  return (
    <>
      {navigation.map((item) => (
        <span key={item.key} className="py-2">
          {t(item.key as NavKey)}
        </span>
      ))}
    </>
  );
}

export function SiteHeader() {
  const t = useTranslations("Nav");
  const tc = useTranslations("Common");
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-brand-blue/10 bg-brand-white/90 backdrop-blur-xl">
        <div className="relative mx-auto flex h-20 w-[min(100%-2rem,94rem)] items-center justify-between gap-6 sm:h-24">
          <BrandMark label={tc("brandHome")} />
          <nav aria-label={t("primary")} className="hidden items-center gap-6 text-[0.9rem] font-semibold text-brand-blue lg:flex xl:gap-8">
            <Suspense fallback={<StaticNavLabels />}>
              <DesktopNavLinks />
            </Suspense>
          </nav>
          <div className="hidden items-center gap-3 lg:flex">
            <LanguageSwitcher />
            <Button asChild>
              <Link href={QUOTE_HREF}>
                {tc("getQuote")} <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <Button
            variant="outline"
            size="icon"
            aria-label={open ? tc("closeMenu") : tc("openMenu")}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((value) => !value)}
            className="lg:hidden"
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </Button>
          <AnimatePresence>
            {open && (
              <motion.nav
                id="mobile-navigation"
                aria-label={t("mobile")}
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.2 }}
                className="absolute inset-x-0 top-[calc(100%+0.5rem)] mx-auto flex max-h-[calc(100dvh-7rem)] w-[calc(100%-1rem)] flex-col overflow-y-auto rounded-3xl border border-brand-blue/15 bg-brand-white p-4 shadow-soft lg:hidden"
              >
                {navigation.map((item) => (
                  <div key={item.key}>
                    <Link href={item.href} onClick={close} className="block rounded-2xl px-4 py-3 text-lg font-semibold text-brand-navy hover:bg-brand-neutral">
                      {t(item.key)}
                    </Link>
                    {item.key === "websites" && (
                      <ul aria-label={t("industriesMenu")} className="mb-2 ml-4 grid border-l border-brand-blue/15 pl-2">
                        {industryNav.map((industry) => (
                          <li key={industry.slug}>
                            <Link href={industry.href} onClick={close} className="block rounded-xl px-3 py-2 font-semibold text-brand-blue hover:bg-brand-neutral">
                              {t(`industries.${industry.slug}`)}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
                <LanguageSwitcher className="mt-3 self-start" />
                <Button asChild className="mt-3">
                  <Link href={QUOTE_HREF} onClick={close}>
                    {tc("getQuote")} <ArrowRight size={18} aria-hidden="true" />
                  </Link>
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
