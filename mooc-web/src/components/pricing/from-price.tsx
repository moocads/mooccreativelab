import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { resolveCurrency } from "@/lib/currency";
import { CURRENCY_LABELS, price, type Currency } from "@/lib/pricing";

type FromPriceProps = { locale: string; usd: number; monthly?: boolean; from?: boolean };

async function Resolved({ locale, usd, monthly, from }: FromPriceProps) {
  const { currency } = await resolveCurrency();
  return <Label locale={locale} usd={usd} monthly={monthly} from={from} currency={currency} />;
}

async function Label({ locale, usd, monthly, from, currency }: FromPriceProps & { currency: Currency }) {
  const t = await getTranslations({ locale, namespace: "Pricing" });
  const tax = usd > 0 ? t(`tax.${currency}`) : "";
  const amount = `${price(usd, currency, locale)}${monthly ? t("perMonth") : ""}`;
  return (
    <span>
      {from ? t("fromPrice", { price: amount }) : amount}{" "}
      <span className="text-[0.75em] font-semibold">{CURRENCY_LABELS[currency]}{tax && ` ${tax}`}</span>
    </span>
  );
}

/** A price in the visitor's currency; streams in (cacheComponents) with a USD fallback. */
export function FromPrice(props: FromPriceProps) {
  return (
    <Suspense fallback={<Label {...props} currency="USD" />}>
      <Resolved {...props} />
    </Suspense>
  );
}
