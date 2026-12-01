import { ArrowRight, Check } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { PRICING } from "@/lib/pricing";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/animation/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { MediaSlot } from "@/components/shared/media-slot";
import { FromPrice } from "@/components/pricing/from-price";

type Item = { key: "websites" | "shopify" | "growth"; title: string; copy: string; points: string[]; imageLabel: string };

const meta = {
  websites: { href: "/websites", usd: PRICING.multiPage.baseFee, monthly: false, image: undefined as string | undefined },
  shopify: { href: "/shopify", usd: PRICING.shopify.tiers[0].fee, monthly: false, image: "/assets/home/services/ecommerce-service.jpg"},
  growth: { href: "/growth", usd: PRICING.googleAds.monthly, monthly: true, image: undefined as string | undefined },
};

export async function HomeServices({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "Home.services" });
  const common = await getTranslations({ locale, namespace: "Common" });
  const items = t.raw("items") as Item[];
  return (
    <Section id="services">
      <Reveal><SectionHeading eyebrow={t("eyebrow")} title={t("title")} copy={t("copy")} /></Reveal>
      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {items.map((item, index) => {
          const m = meta[item.key];
          return (
            <Reveal key={item.key} delay={index * 0.1} className="flex flex-col rounded-2xl border border-brand-blue/10 bg-white p-6 shadow-soft">
              <MediaSlot src={m.image} width={800} height={600} alt={item.title} label={item.imageLabel} sizes="(min-width: 1024px) 33vw, 100vw" />
              <h3 className="type-h3 mt-6">{item.title}</h3>
              <p className="type-body mt-3">{item.copy}</p>
              <ul className="mt-6 grid gap-2">
                {item.points.map((point) => (
                  <li key={point} className="flex gap-2 text-brand-text">
                    <Check size={20} className="mt-0.5 shrink-0 text-brand-green" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex items-end justify-between gap-4 border-t border-brand-blue/10 pt-6">
                <p className="font-display text-lg font-bold text-brand-blue"><FromPrice locale={locale} usd={m.usd} monthly={m.monthly} from /></p>
                <Link href={m.href} className="inline-flex shrink-0 items-center gap-2 font-bold text-brand-blue hover:underline">
                  {common("learnMore")} <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
