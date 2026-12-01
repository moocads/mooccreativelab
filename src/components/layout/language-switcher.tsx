"use client";

import { Suspense, useTransition } from "react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

const LOCALE_LABELS: Record<Locale, string> = { en: "EN", zh: "中文" };

type LanguageSwitcherProps = { className?: string };

// usePathname() must render inside <Suspense> under cacheComponents.
export function LanguageSwitcher(props: LanguageSwitcherProps) {
  return (
    <Suspense fallback={<div className={cn("h-9 w-24", props.className)} aria-hidden="true" />}>
      <LanguageSwitcherInner {...props} />
    </Suspense>
  );
}

function LanguageSwitcherInner({ className }: LanguageSwitcherProps) {
  const t = useTranslations("Common");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  return (
    <div role="group" aria-label={t("language")} className={cn("flex items-center rounded-full border border-brand-blue/20 p-0.5", className)}>
      {routing.locales.map((target) => (
        <button
          key={target}
          type="button"
          lang={target === "zh" ? "zh-CN" : "en"}
          disabled={isPending}
          aria-pressed={locale === target}
          onClick={() => startTransition(() => router.replace(pathname, { locale: target }))}
          className={cn(
            "min-h-9 rounded-full px-3 text-sm font-semibold transition-colors",
            locale === target ? "bg-brand-blue text-brand-white" : "text-brand-blue hover:bg-brand-neutral",
          )}
        >
          {LOCALE_LABELS[target]}
        </button>
      ))}
    </div>
  );
}
