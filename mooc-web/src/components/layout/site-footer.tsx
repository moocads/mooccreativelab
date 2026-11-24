import { ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { navigation, contactEmail } from "@/data/site";
import { BrandMark } from "./brand-mark";

export async function SiteFooter({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "Footer" });
  const nav = await getTranslations({ locale, namespace: "Nav" });
  const common = await getTranslations({ locale, namespace: "Common" });

  return (
    <footer className="bg-brand-blue px-4 py-12 text-brand-white sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-[94rem] gap-12 border-b border-white/15 pb-12 lg:grid-cols-[1.15fr_0.85fr_0.85fr]">
        <div className="space-y-6">
          <BrandMark label={common("brandHome")} inverse />
          <p className="max-w-md text-lg leading-relaxed text-white/80">{t("tagline")}</p>
        </div>
        <nav aria-label={t("navigate")}>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-brand-neutral">{t("navigate")}</p>
          <div className="grid gap-3">
            {navigation.slice(1).map((item) => (
              <Link key={item.href} href={item.href} className="w-fit text-white/85 transition hover:text-white">
                {nav(item.key)}
              </Link>
            ))}
          </div>
        </nav>
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-brand-neutral">{t("startSomething")}</p>
          <Link href="/inquiry" className="inline-flex items-center gap-3 font-display text-xl font-bold transition-opacity hover:opacity-65">
            {t("projectInquiry")} <ArrowUpRight size={20} aria-hidden="true" />
          </Link>
          <a href={`mailto:${contactEmail}`} className="mt-5 block text-white/80 hover:text-white">{contactEmail}</a>
        </div>
      </div>
      <div className="mx-auto flex max-w-[94rem] flex-col gap-2 pt-6 text-sm text-white/70 sm:flex-row sm:items-center sm:justify-between">
        <span>{t("copyright", { year: 2026 })}</span>
        <span>{t("location")}</span>
      </div>
    </footer>
  );
}
