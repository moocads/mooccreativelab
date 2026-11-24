import { ArrowLeft } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { SiteHeader } from "@/components/layout/site-header";

export default function NotFound() {
  const t = useTranslations("NotFound");
  return (
    <main className="min-h-[80svh] bg-brand-neutral">
      <SiteHeader />
      <div className="mx-auto flex min-h-[calc(80svh-6rem)] w-[min(100%-2rem,94rem)] flex-col justify-center">
        <p className="font-display text-sm font-bold text-brand-blue">404</p>
        <h1 className="mt-5 max-w-[14ch] font-display text-[clamp(2.8rem,6.5vw,6.5rem)] font-black leading-[1] tracking-[-0.05em] text-brand-blue">{t("title")}</h1>
        <Link href="/" className="mt-10 inline-flex items-center gap-3 font-bold text-brand-blue transition-opacity hover:opacity-65">
          <ArrowLeft size={20} aria-hidden="true" /> {t("backHome")}
        </Link>
      </div>
    </main>
  );
}
