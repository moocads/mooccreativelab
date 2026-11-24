"use client";

import { useTransition } from "react";
import { useRouter } from "@/i18n/navigation";
import { CURRENCIES, CURRENCY_LABELS, type Currency } from "@/lib/pricing";
import { cn } from "@/lib/utils";

const COOKIE = "mooc_currency"; // keep in sync with CURRENCY_COOKIE in src/lib/currency.ts

function rememberCurrency(currency: Currency) {
  document.cookie = `${COOKIE}=${currency}; path=/; max-age=31536000; samesite=lax`;
}

export function CurrencySwitcher({ current, label, className }: { current: Currency; label: string; className?: string }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const choose = (currency: Currency) => {
    rememberCurrency(currency);
    startTransition(() => router.refresh());
  };

  return (
    <div role="group" aria-label={label} aria-busy={isPending} className={cn("inline-flex rounded-full border border-brand-blue/25 bg-brand-white p-1", className)}>
      {CURRENCIES.map((currency) => (
        <button
          key={currency}
          type="button"
          aria-pressed={current === currency}
          disabled={isPending}
          onClick={() => choose(currency)}
          className={cn(
            "min-h-10 min-w-16 rounded-full px-4 text-sm font-bold transition-colors disabled:cursor-wait",
            current === currency ? "bg-brand-blue text-brand-white" : "text-brand-blue hover:bg-brand-neutral",
          )}
        >
          {CURRENCY_LABELS[currency]}
        </button>
      ))}
    </div>
  );
}
