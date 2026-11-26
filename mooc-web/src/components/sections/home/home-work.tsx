import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getProjects } from "@/lib/projects";
import { Reveal } from "@/components/animation/reveal";
import { WorkMarquee, type MarqueeProject } from "@/components/sections/home/work-marquee";

/** Project cards; also used on industry pages (pass `slugs` to filter). */
export async function WorkGrid({ locale, slugs }: { locale: string; slugs?: string[] }) {
  const all = await getProjects();
  const projects = slugs ? all.filter((project) => slugs.includes(project.slug)) : all;
  void locale;
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {projects.map((project, index) => (
        <Reveal key={project.slug} delay={index * 0.08}>
          <Link href={`/works/${project.slug}`} className="group block">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-brand-neutral shadow-soft">
              <Image src={project.image} alt={`${project.client} website homepage`} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-top transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className="mt-4 flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-bold text-brand-text">{project.category} · {project.year}</p>
                <h3 className="type-h3 mt-1">{project.client}</h3>
                <p className="type-body mt-1 text-sm">{project.service}</p>
              </div>
              <ArrowRight className="mt-6 shrink-0 text-brand-blue transition-transform group-hover:translate-x-1" size={24} aria-hidden="true" />
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

export async function HomeWork({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "Home.work" });
  const projects: MarqueeProject[] = (await getProjects()).map(({ slug, client, category, service, year, image, summary, deliverables }) => ({
    slug,
    client,
    category,
    service,
    year,
    image,
    summary,
    deliverables,
  }));
  return (
    <WorkMarquee
      projects={projects}
      copy={{
        eyebrow: t("eyebrow"),
        title: t("title"),
        all: t("all"),
        learnMore: t("learnMore"),
        pause: t("pause"),
        play: t("play"),
        dragHint: t("dragHint"),
      }}
    />
  );
}
