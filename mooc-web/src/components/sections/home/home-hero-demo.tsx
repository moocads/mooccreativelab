import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { resolveCurrency } from "@/lib/currency";
import { CURRENCY_LABELS, multiPageBuildFee, price, PRICING, type Currency } from "@/lib/pricing";
import { HeroDemo, type DemoScene } from "./hero-demo";

async function Demo({ locale, currency }: { locale: string; currency?: Currency }) {
  const t = await getTranslations({ locale, namespace: "Home.hero" });
  const pricing = await getTranslations({ locale, namespace: "Pricing" });
  const cur = currency ?? (await resolveCurrency()).currency;
  const tax = pricing(`tax.${cur}`);
  const suffix = ` ${CURRENCY_LABELS[cur]}${tax ? ` ${tax}` : ""}`;
  // The quote scene shows real prices from the pricing engine, in the visitor's currency.
  const scenes = (t.raw("demo.scenes") as DemoScene[]).map((scene) => ({
    ...scene,
    rows: scene.rows.map((row) =>
      row
        .replace("{build}", `${price(multiPageBuildFee(10), cur, locale)}${suffix}`)
        .replace("{monthly}", `${price(PRICING.multiPage.monthly, cur, locale)}${pricing("perMonth")}`),
    ),
  }));
  return (
    <HeroDemo
      scenes={scenes}
      labels={{ pause: t("demo.pause"), play: t("demo.play"), working: t("demo.working"), worked: t.raw("demo.worked") as string, description: t("visualLabel") }}
    />
  );
}

/** Hero animation; resolves the visitor's currency (streams in, USD fallback with the same layout). */
export function HomeHeroDemo({ locale }: { locale: string }) {
  return (
    <Suspense fallback={<Demo locale={locale} currency="USD" />}>
      <Demo locale={locale} />
    </Suspense>
  );
}
