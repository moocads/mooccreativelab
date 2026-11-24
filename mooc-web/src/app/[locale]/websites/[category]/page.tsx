import { pageMetadata } from "@/lib/seo";
import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { websiteCategories } from "@/data/services";
import { SiteHeader } from "@/components/layout/site-header";
import { Reveal } from "@/components/animation/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { ProcessSteps } from "@/components/services/process-steps";
import { OngoingGrowth } from "@/components/services/ongoing-growth";
import { ServiceCta } from "@/components/services/service-cta";

type CategoryPageProps = PageProps<"/[locale]/websites/[category]">;

export function generateStaticParams() {
  return websiteCategories.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { locale, category: slug } = await params;
  const category = websiteCategories.find((item) => item.slug === slug);
  return category ? pageMetadata(locale, `/websites/${slug}`, { title: category.title, description: category.description }) : {};
}

export default async function WebsiteCategoryPage({ params }: CategoryPageProps) {
  const { locale, category: slug } = await params;
  setRequestLocale(locale);
  const category = websiteCategories.find((item) => item.slug === slug);
  if (!category) notFound();
  const Icon = category.icon;
  const process = [
    { number: "01", title: "Brief", copy: "Clarify the offer, users, evidence and the most valuable next action." },
    { number: "02", title: "Content", copy: "Shape the story and gather the assets, references and proof the page needs." },
    { number: "03", title: "Experience", copy: "Design and build the responsive system, interaction and conversion flow." },
    { number: "04", title: "Release", copy: "Test, launch and define the plan for content, search and maintenance." },
  ];

  return (
    <main>
      <section className="min-h-[76svh] bg-brand-neutral"><SiteHeader /><div className="mx-auto flex min-h-[calc(76svh-6rem)] w-[min(100%-2rem,94rem)] flex-col justify-between py-10 sm:py-14"><div className="flex items-center justify-between border-t pt-5 text-xs font-bold uppercase tracking-[0.16em] text-brand-blue"><span>Website type</span><Link href="/websites" className="inline-flex items-center gap-2 transition-opacity hover:opacity-65">All websites <ArrowRight size={16} /></Link></div><Reveal><div className="grid items-end gap-10 lg:grid-cols-[1fr_22rem]"><h1 className="max-w-[14ch] font-display text-[clamp(2.8rem,6.5vw,6.5rem)] font-black leading-[0.98] tracking-[-0.05em] text-brand-blue">{category.title}</h1><div className="pb-2"><Icon className="mb-8 text-brand-blue" size={42} strokeWidth={1.4} /><p className="text-xl leading-relaxed text-brand-ink/75">{category.description}</p></div></div></Reveal></div></section>
      <section className="bg-brand-white px-4 py-24 sm:px-6 lg:px-[7vw] lg:py-36"><div className="grid gap-14 lg:grid-cols-[0.7fr_1.3fr]"><Reveal><p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-blue">Who it is for</p><p className="mt-5 text-2xl leading-relaxed text-brand-navy">{category.audience}</p></Reveal><Reveal direction="right"><SectionHeading eyebrow="Deliverables" title="A focused system." /><div className="mt-12 grid gap-3 sm:grid-cols-2">{category.deliverables.map((item, index) => <div key={item} className="flex min-h-32 flex-col justify-between rounded-3xl bg-brand-neutral p-5"><span className="font-display text-sm font-bold text-brand-blue">0{index + 1}</span><strong className="text-brand-navy">{item}</strong></div>)}</div></Reveal></div></section>
      <section className="bg-brand-neutral px-4 py-24 sm:px-6 lg:px-[7vw] lg:py-36"><Reveal><SectionHeading eyebrow="Working process" title="From the business case to the live experience." /></Reveal><div className="mt-20"><ProcessSteps steps={process} /></div></section>
      <OngoingGrowth /><ServiceCta />
    </main>
  );
}
