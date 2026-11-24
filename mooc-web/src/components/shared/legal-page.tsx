import { getTranslations } from "next-intl/server";
import { Section } from "@/components/layout/section";
import { PageHero } from "@/components/shared/page-hero";

/** Shared layout for /privacy and /terms. Final legal text is added before launch and must be reviewed by Mike. */
export async function LegalPage({ locale, kind }: { locale: string; kind: "privacy" | "terms" }) {
  const t = await getTranslations({ locale, namespace: "Legal" });
  return (
    <main>
      <PageHero eyebrow={t(`${kind}.eyebrow`)} title={t(`${kind}.title`)} description={t(`${kind}.description`)} />
      <Section containerClassName="max-w-3xl">
        <p role="note" className="rounded-2xl border border-dashed border-brand-blue/30 p-6 text-lg text-brand-text">{t("draftNotice")}</p>
      </Section>
    </main>
  );
}
