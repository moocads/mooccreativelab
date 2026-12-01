import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { resolveCurrency } from "@/lib/currency";
import { enterpriseMonthly, formatMoney, type Currency } from "@/lib/pricing";

type EnterprisePriceProps = { locale: string; year?: 1 | 2 };

async function Label({ locale, year = 1, currency }: EnterprisePriceProps & { currency: Currency }) {
  const t = await getTranslations({ locale, namespace: "Pricing" });
  const { amount, currency: code } = enterpriseMonthly(currency, year);
  const tax = t(`tax.${code}`);
  return (
    <span>
      {formatMoney(amount, code, locale)}{t("perMonth")}{" "}
      <span className="text-[0.75em] font-semibold">{code}{tax && ` ${tax}`}</span>
    </span>
  );
}

async function Resolved(props: EnterprisePriceProps) {
  const { currency } = await resolveCurrency();
  return <Label {...props} currency={currency} />;
}

/** Enterprise monthly fee: fixed CAD for Canada, USD elsewhere (no RMB). Streams in with a USD fallback. */
export function EnterprisePrice(props: EnterprisePriceProps) {
  return (
    <Suspense fallback={<Label {...props} currency="USD" />}>
      <Resolved {...props} />
    </Suspense>
  );
}
