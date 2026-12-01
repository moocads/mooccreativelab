import { ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { contact, QUOTE_HREF } from "@/data/site";
import { BrandMark } from "./brand-mark";

const headingClass = "mb-4 text-xs font-bold uppercase tracking-[0.16em] text-brand-neutral";
const linkClass = "w-fit text-white/85 transition hover:text-white";

export async function SiteFooter({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "Footer" });
  const nav = await getTranslations({ locale, namespace: "Nav" });
  const common = await getTranslations({ locale, namespace: "Common" });

  const services = [
    { href: "/fde", label: nav("fde") },
    { href: "/websites", label: nav("websites") },
    { href: "/shopify", label: nav("shopify") },
    { href: "/growth", label: nav("growth") },
    { href: "/pricing", label: nav("pricing") },
  ];
  const company = [
    { href: "/about", label: nav("about") },
    { href: "/works", label: nav("works") },
    { href: "/blog", label: t("blog") },
    { href: "/careers", label: t("careers") },
  ];

  return (
    <footer className="bg-brand-blue py-12 text-brand-white">
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 pb-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_0.7fr_1fr]">
        <div className="space-y-6 sm:col-span-2 lg:col-span-1">
          <BrandMark label={common("brandHome")} inverse />
          <p className="max-w-md text-lg leading-relaxed text-white/80">{t("tagline")}</p>
        </div>
        <nav aria-label={t("services")}>
          <p className={headingClass}>{t("services")}</p>
          <div className="grid gap-3">
            {services.map((item) => (
              <Link key={item.href} href={item.href} className={linkClass}>{item.label}</Link>
            ))}
          </div>
        </nav>
        <nav aria-label={t("company")}>
          <p className={headingClass}>{t("company")}</p>
          <div className="grid gap-3">
            {company.map((item) => (
              <Link key={item.href} href={item.href} className={linkClass}>{item.label}</Link>
            ))}
          </div>
        </nav>
        <div>
          <p className={headingClass}>{t("contact")}</p>
          <Link href={QUOTE_HREF} className="inline-flex items-center gap-3 font-display text-xl font-bold transition-opacity hover:opacity-65">
            {common("getQuote")} <ArrowUpRight size={20} aria-hidden="true" />
          </Link>
          <a href={`mailto:${contact.email}`} className="mt-5 block w-fit text-white/85 hover:text-white">{contact.email}</a>
          <a href={contact.phoneHref} className="mt-2 block w-fit text-white/85 hover:text-white">{contact.phone}</a>
        </div>
      </div>
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 border-t border-white/15 px-6 pt-6 text-sm text-white/75 sm:flex-row sm:items-center sm:justify-between">
        <span>{t("copyright", { year: 2026 })}</span>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <Link href="/privacy" className="hover:text-white">{t("privacy")}</Link>
          <Link href="/terms" className="hover:text-white">{t("terms")}</Link>
          <span>{t("location")}</span>
        </div>
      </div>
    </footer>
  );
}
