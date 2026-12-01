import { ArrowRight, Boxes, Code2, Headset, Palette, Phone, X } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { staticPageMetadata } from "@/lib/seo";
import { contact } from "@/data/site";
import { Link } from "@/i18n/navigation";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/animation/reveal";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { CheckList } from "@/components/shared/check-list";
import { FeatureGrid, type Feature } from "@/components/shared/feature-grid";
import { FaqSection, type FaqItem } from "@/components/shared/faq-section";
import { Button } from "@/components/ui/button";
import { EnterprisePrice } from "@/components/pricing/enterprise-price";
import { BookingCalendar } from "@/components/booking/booking-calendar";
import { StepList, type Step } from "@/components/sections/home/home-process";

export function generateMetadata({ params }: PageProps<"/[locale]/fde">) {
  return staticPageMetadata(params, "fde", "/fde");
}

const included = [
  { key: "creative", icon: Palette },
  { key: "technical", icon: Code2 },
  { key: "fde", icon: Boxes },
  { key: "pm", icon: Headset },
] as const;

/** FDE + Production as a 12-month package (year two at 50% off). Flagship service page; /enterprise 301s here. */
export default async function FdePage({ params }: PageProps<"/[locale]/fde">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Fde" });

  const bookButton = (variant?: "inverse") => (
    <Button asChild size="lg" variant={variant}>
      <a href="#book">{t("bookCall")} <ArrowRight size={20} aria-hidden="true" /></a>
    </Button>
  );

  return (
    <main>
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
        highlights={t.raw("highlights") as string[]}
        actions={
          <>
            {bookButton()}
            <Button asChild size="lg" variant="outline">
              <a href="#year">{t("seeYear")}</a>
            </Button>
          </>
        }
        aside={
          <div className="rounded-2xl border border-brand-blue/15 bg-white p-6 shadow-soft sm:p-8">
            <p className="type-eyebrow">{t("price.label")}</p>
            <p className="mt-3 font-display text-3xl font-bold text-brand-blue sm:text-4xl"><EnterprisePrice locale={locale} /></p>
            <p className="type-body mt-2">{t("price.note")}</p>
            <CheckList items={t.raw("price.points") as string[]} className="mt-6" />
            <p className="type-body mt-6 border-t border-brand-blue/10 pt-4 text-sm">
              {t("price.yearTwoLead")} <strong className="text-brand-blue"><EnterprisePrice locale={locale} year={2} /></strong>
            </p>
          </div>
        }
      />

      <Section tone="blue">
        <Reveal><SectionHeading eyebrow={t("messageEyebrow")} title={t("messageTitle")} copy={t("messageCopy")} inverse /></Reveal>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {(t.raw("pillars") as Feature[]).map((pillar, index) => (
            <Reveal key={pillar.title} delay={index * 0.05} className="rounded-2xl border border-white/20 bg-white/10 p-6">
              <span className="font-display text-sm font-bold text-brand-neutral">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="type-h3 mt-4 text-white">{pillar.title}</h3>
              <p className="mt-2 leading-relaxed text-white/90">{pillar.copy}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="included" className="scroll-mt-24">
        <Reveal><SectionHeading eyebrow={t("includedEyebrow")} title={t("includedTitle")} copy={t("includedCopy")} /></Reveal>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {included.map(({ key, icon: Icon }, index) => (
            <Reveal key={key} delay={index * 0.05} className="flex flex-col rounded-2xl border border-brand-blue/15 bg-brand-neutral p-6">
              <Icon className="text-brand-blue" size={32} strokeWidth={1.5} aria-hidden="true" />
              <h3 className="type-h3 mt-6">{t(`included.${key}.title`)}</h3>
              <CheckList items={t.raw(`included.${key}.points`) as string[]} className="mt-4" />
            </Reveal>
          ))}
        </div>
        <div className="mt-8 rounded-2xl border border-brand-blue/10 p-6 sm:p-8">
          <h3 className="type-h3">{t("rulesTitle")}</h3>
          <ul className="mt-4 grid gap-2 md:grid-cols-2">
            {(t.raw("rules") as string[]).map((rule) => (
              <li key={rule} className="type-body flex gap-2">
                <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand-blue" aria-hidden="true" />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="neutral">
        <Reveal><SectionHeading eyebrow={t("fitEyebrow")} title={t("fitTitle")} copy={t("fitCopy")} /></Reveal>
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-[3fr_2fr]">
          <Reveal className="rounded-2xl border border-brand-blue/10 bg-white p-6 shadow-soft sm:p-8">
            <h3 className="type-h3">{t("fit.yes.title")}</h3>
            <CheckList items={t.raw("fit.yes.points") as string[]} className="mt-4" />
            <p className="type-eyebrow mt-8">{t("industriesLabel")}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {(t.raw("industries") as string[]).map((industry) => (
                <li key={industry} className="rounded-full border border-brand-blue/15 px-3 py-1 text-sm text-brand-text">{industry}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col rounded-2xl border border-brand-blue/10 bg-white/60 p-6 sm:p-8">
            <h3 className="type-h3">{t("fit.no.title")}</h3>
            <ul className="mt-4 grid gap-2">
              {(t.raw("fit.no.points") as string[]).map((point) => (
                <li key={point} className="flex gap-2 text-brand-text">
                  <X size={20} className="mt-0.5 shrink-0 text-brand-text/60" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <Link href="/websites" className="mt-auto inline-flex items-center gap-2 pt-8 font-semibold text-brand-blue hover:underline">
              {t("fit.no.link")} <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </Section>

      <Section id="year" className="scroll-mt-24">
        <Reveal><SectionHeading eyebrow={t("yearEyebrow")} title={t("yearTitle")} copy={t("yearCopy")} /></Reveal>
        <div className="mt-12"><StepList steps={t.raw("year") as Step[]} /></div>
      </Section>

      <Section tone="neutral">
        <Reveal><SectionHeading eyebrow={t("yearTwoEyebrow")} title={t("yearTwoTitle")} copy={t("yearTwoCopy")} /></Reveal>
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Reveal className="rounded-2xl border border-brand-blue/15 bg-white p-6 shadow-soft sm:p-8">
            <span className="font-display text-sm font-bold text-brand-blue">01</span>
            <h3 className="type-h3 mt-4 text-2xl">{t("yearTwo.continue.title")}</h3>
            <p className="type-body mt-2">{t("yearTwo.continue.copy")}</p>
            <p className="mt-4 font-display text-2xl font-bold text-brand-blue"><EnterprisePrice locale={locale} year={2} /></p>
          </Reveal>
          <Reveal delay={0.1} className="rounded-2xl border border-brand-blue/10 bg-white p-6 shadow-soft sm:p-8">
            <span className="font-display text-sm font-bold text-brand-blue">02</span>
            <h3 className="type-h3 mt-4 text-2xl">{t("yearTwo.buyout.title")}</h3>
            <p className="type-body mt-2">{t("yearTwo.buyout.copy")}</p>
          </Reveal>
        </div>
        <p className="type-body mt-8 max-w-3xl">{t("ownership")}</p>
      </Section>

      <Section containerClassName="grid gap-12 lg:grid-cols-2">
        <Reveal direction="left">
          <SectionHeading eyebrow={t("proofEyebrow")} title={t("proofTitle")} copy={t("proofCopy")} />
          <CheckList items={t.raw("proofPoints") as string[]} className="mt-8" />
        </Reveal>
        <Reveal direction="right">
          <FeatureGrid items={t.raw("cases") as Feature[]} columns={2} />
        </Reveal>
      </Section>

      <Section id="book" tone="neutral" className="scroll-mt-24">
        <Reveal><SectionHeading eyebrow={t("bookEyebrow")} title={t("bookTitle")} copy={t("bookCopy")} /></Reveal>
        <div className="mt-12"><BookingCalendar sourcePage="/fde" /></div>
      </Section>

      <FaqSection title={t("faqTitle")} items={t.raw("faq") as FaqItem[]} />

      <Section tone="blue" containerClassName="grid items-center gap-8 lg:grid-cols-[3fr_2fr]">
        <div>
          <h2 className="type-h2 text-white">{t("ctaTitle")}</h2>
          <p className="mt-4 text-lg leading-relaxed text-white/90">{t("ctaCopy")}</p>
        </div>
        <div className="flex flex-wrap gap-3 lg:justify-end">
          {bookButton("inverse")}
          <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-brand-blue">
            <a href={contact.phoneHref}><Phone size={20} aria-hidden="true" /> {contact.phone}</a>
          </Button>
        </div>
      </Section>
    </main>
  );
}
