import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { InquiryWizard } from "@/components/inquiry/inquiry-wizard";
import { Reveal } from "@/components/animation/reveal";

export const metadata: Metadata = { title: "Start a Project", description: "Share your project, company, references, budget and timeline with Mooc Creative Lab." };

export default async function InquiryPage({ params }: PageProps<"/[locale]/inquiry">) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <main className="min-h-screen bg-brand-neutral pb-28">
      <SiteHeader />
      <section className="mx-auto w-[min(100%-2rem,94rem)] py-12 sm:py-20">
        <Reveal className="mb-16 grid items-end gap-10 lg:grid-cols-[1fr_26rem]"><div><p className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-brand-blue">Project inquiry</p><h1 className="font-display text-[clamp(2.8rem,6.5vw,6.5rem)] font-black leading-[0.98] tracking-[-0.05em] text-brand-blue">START WITH<br />A BRIEF.</h1></div><p className="text-xl leading-relaxed text-brand-ink/70">A short guided process that gives us enough context to make the first conversation useful.</p></Reveal>
        <InquiryWizard />
      </section>
    </main>
  );
}
