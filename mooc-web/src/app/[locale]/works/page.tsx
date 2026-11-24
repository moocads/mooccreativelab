import { staticPageMetadata } from "@/lib/seo";
import { setRequestLocale } from "next-intl/server";
import { SiteHeader } from "@/components/layout/site-header";
import { Reveal } from "@/components/animation/reveal";
import { WorksExperience } from "@/components/works/works-experience";
import { getProjects } from "@/lib/projects";
import { ServiceCta } from "@/components/services/service-cta";

export function generateMetadata({ params }: PageProps<"/[locale]/works">) {
  return staticPageMetadata(params, "works", "/works");
}


export default async function WorksPage({ params }: PageProps<"/[locale]/works">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const projects = await getProjects();
  return (
    <main>
      <section className="min-h-[76svh] bg-brand-neutral"><SiteHeader /><div className="mx-auto flex min-h-[calc(76svh-6rem)] w-[min(100%-2rem,94rem)] flex-col justify-between py-10 sm:py-14"><div className="flex items-center justify-between border-t pt-5 text-xs font-bold uppercase tracking-[0.16em] text-brand-blue"><span>Selected work</span><span>Scroll to explore</span></div><Reveal><div className="grid items-end gap-10 lg:grid-cols-[1fr_22rem]"><h1 className="font-display text-[clamp(4rem,11vw,10rem)] font-black leading-[0.9] tracking-[-0.055em] text-brand-blue">WORKS</h1><p className="pb-3 text-xl leading-relaxed text-brand-ink/75">Four businesses. Four digital systems built around what people need to do next.</p></div></Reveal></div></section>
      <WorksExperience projects={projects} />
      <ServiceCta title="Every project needs its own answer." />
    </main>
  );
}
