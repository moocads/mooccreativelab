import { pageMetadata } from "@/lib/seo";
import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/layout/site-header";
import { Reveal } from "@/components/animation/reveal";
import { Button } from "@/components/ui/button";
import { getProjectBySlug, getProjects } from "@/lib/projects";
import { ServiceCta } from "@/components/services/service-cta";

type ProjectPageProps = PageProps<"/[locale]/works/[slug]">;

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({ slug: project.slug }));
}


export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const found = await getProjectBySlug(slug);
  return found ? pageMetadata(locale, `/works/${slug}`, { title: found.project.client, description: found.project.summary }) : {};
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const found = await getProjectBySlug(slug);
  if (!found) notFound();
  const { project, projects, index } = found;
  const next = projects[(index + 1) % projects.length];
  return (
    <main>
      <section className="min-h-[78svh] bg-brand-neutral"><SiteHeader /><div className="mx-auto flex min-h-[calc(78svh-6rem)] w-[min(100%-2rem,94rem)] flex-col justify-between py-10 sm:py-14"><div className="flex items-center justify-between border-t pt-5 text-xs font-bold uppercase tracking-[0.16em] text-brand-blue"><Link href="/works" className="inline-flex items-center gap-2 transition-opacity hover:opacity-65"><ArrowLeft size={16} /> All work</Link><span>{project.number} / {projects.length.toString().padStart(2, "0")}</span></div><Reveal><div className="grid items-end gap-10 lg:grid-cols-[1fr_22rem]"><div><p className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-brand-blue">{project.category} · {project.year}</p><h1 className="max-w-[14ch] font-display text-[clamp(2.8rem,6.5vw,6.5rem)] font-black leading-[0.98] tracking-[-0.05em] text-brand-blue">{project.client}</h1></div><div className="pb-2"><p className="text-xl leading-relaxed text-brand-ink/75">{project.summary}</p><Button asChild variant="outline" className="mt-7"><a href={project.url} target="_blank" rel="noreferrer">Visit live site <ArrowUpRight size={18} /></a></Button></div></div></Reveal></div></section>
      <section className="bg-brand-white px-4 py-20 sm:px-6 lg:px-[7vw] lg:py-28"><Reveal><div className="relative mx-auto aspect-[16/10] max-w-[94rem] overflow-hidden rounded-[2rem] bg-brand-neutral shadow-soft"><div className="flex h-9 items-center gap-1.5 border-b bg-white px-4"><span className="size-2.5 rounded-full bg-brand-blue/30" /><span className="size-2.5 rounded-full bg-brand-blue/55" /><span className="size-2.5 rounded-full bg-brand-blue/80" /></div><Image src={project.image} alt={`${project.client} website experience`} fill sizes="94vw" className="top-9! h-[calc(100%-2.25rem)]! object-cover object-top" priority /></div></Reveal></section>
      <section className="bg-brand-white px-4 pb-28 sm:px-6 lg:px-[7vw] lg:pb-40"><div className="mx-auto grid max-w-[94rem] gap-16 border-t pt-16 lg:grid-cols-[0.65fr_1.35fr]"><Reveal><p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-blue">The challenge</p><p className="mt-6 text-2xl leading-relaxed text-brand-navy">{project.challenge}</p></Reveal><Reveal direction="right"><p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-blue">The approach</p><div className="mt-6 grid gap-3 md:grid-cols-3">{project.approach.map((item, itemIndex) => <div key={item} className="flex min-h-48 flex-col justify-between rounded-3xl bg-brand-neutral p-6"><span className="font-display text-sm font-bold text-brand-blue">0{itemIndex + 1}</span><strong className="font-display text-lg text-brand-navy">{item}</strong></div>)}</div><p className="mt-12 text-xs font-bold uppercase tracking-[0.16em] text-brand-blue">Deliverables</p><div className="mt-5 flex flex-wrap gap-2">{project.deliverables.map((item) => <span key={item} className="rounded-full border px-4 py-2 text-sm font-semibold text-brand-navy">{item}</span>)}</div></Reveal></div></section>
      <section className="bg-brand-neutral px-4 py-24 sm:px-6 lg:px-[7vw]"><Link href={`/works/${next.slug}`} className="group mx-auto flex max-w-[94rem] items-end justify-between gap-8"><div><p className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-brand-blue">Next project</p><h2 className="max-w-[14ch] font-display text-[clamp(2.4rem,5vw,5rem)] font-black leading-[1] tracking-[-0.045em] text-brand-navy">{next.client}</h2></div><span className="grid size-16 shrink-0 place-items-center rounded-full bg-brand-blue text-white transition group-hover:translate-x-2"><ArrowRight size={25} /></span></Link></section>
      <ServiceCta />
    </main>
  );
}
