import { getTranslations } from "next-intl/server";
import { FileText } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";

/** Shared layout for /privacy and /terms. Final legal text is added in phase 4 and must be reviewed by Mike. */
export async function LegalPage({ locale, kind }: { locale: string; kind: "privacy" | "terms" }) {
  const t = await getTranslations({ locale, namespace: "Legal" });
  return (
    <main>
      <PageHero eyebrow={t(`${kind}.eyebrow`)} index="Mooc Advertising Inc." title={t(`${kind}.title`)} description={t(`${kind}.description`)} icon={FileText} />
      <section className="bg-brand-white px-4 py-24 sm:px-6 lg:px-[7vw]">
        <p role="note" className="mx-auto max-w-3xl rounded-3xl border border-dashed border-brand-blue/30 p-8 text-lg text-brand-ink/80">{t("draftNotice")}</p>
      </section>
    </main>
  );
}
