import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/animation/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { getProjects } from "@/lib/projects";

export async function HomeWork() {
  const projects = await getProjects();
  return (
    <section className="overflow-hidden bg-brand-white px-4 py-28 sm:px-6 lg:px-[7vw] lg:py-40">
      <Reveal><SectionHeading eyebrow="Selected work" title="Built to work beautifully." /></Reveal>
      <div className="mt-20 grid gap-8 lg:grid-cols-2">
        {projects.slice(0, 2).map((project, index) => (
          <Reveal key={project.slug} delay={index * 0.08}>
            <Link href={`/works/${project.slug}`} className="group block">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-brand-neutral">
                <Image src={project.image} alt={`${project.client} website case study`} fill sizes="(min-width: 1024px) 46vw, 100vw" className="object-cover object-top transition duration-700 group-hover:scale-[1.025]" />
                <span className="absolute right-5 top-5 grid size-14 place-items-center rounded-full bg-brand-white text-brand-blue shadow-soft transition group-hover:-translate-y-1"><ArrowRight size={22} /></span>
              </div>
              <div className="mt-5 flex items-start justify-between gap-6 border-t pt-5">
                <div><p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-blue">{project.category}</p><h3 className="mt-2 font-display text-2xl font-bold text-brand-navy">{project.client}</h3></div>
                <span className="font-display font-bold text-brand-blue">{project.number}</span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-14"><Link href="/works" className="inline-flex items-center gap-3 font-bold text-brand-blue transition-all hover:gap-5 hover:opacity-65">View all work <ArrowRight size={20} /></Link></Reveal>
    </section>
  );
}
