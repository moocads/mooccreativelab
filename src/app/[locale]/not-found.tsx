import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Section } from "@/components/layout/section";

export default function NotFound() {
  const t = useTranslations("NotFound");
  const nav = useTranslations("Nav");
  const links = ["websites", "shopify", "pricing", "works"] as const;
  return (
    <main>
      <Section tone="neutral" className="min-h-[60svh]">
        <p className="type-eyebrow">404</p>
        <h1 className="type-h1 mt-4">{t("title")}</h1>
        <p className="type-lead mt-4">{t("copy")}</p>
        <ul className="mt-8 flex flex-wrap gap-3">
          <li><Link href="/" className="inline-flex items-center gap-2 rounded-full bg-brand-blue px-6 py-3 font-bold text-white">{t("backHome")} <ArrowRight size={18} aria-hidden="true" /></Link></li>
          {links.map((key) => (
            <li key={key}><Link href={`/${key}`} className="inline-flex rounded-full border border-brand-blue px-6 py-3 font-bold text-brand-blue hover:bg-white">{nav(key)}</Link></li>
          ))}
        </ul>
      </Section>
    </main>
  );
}
