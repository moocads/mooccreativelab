import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { pageMetadata } from "@/lib/seo";
import { getProjectBySlug, getProjects } from "@/lib/projects";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/animation/reveal";
import { Button } from "@/components/ui/button";
import { CtaBanner } from "@/components/shared/cta-banner";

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
  const t = await getTranslations({ locale, namespace: "Works" });
  const { project, projects, index } = found;
  const next = projects[(index + 1) % projects.length];

  return (
    <main>
      <section className="bg-brand-neutral py-16">
        <Container>
          <Link href="/works" className="inline-flex items-center gap-2 font-bold text-brand-blue hover:underline"><ArrowLeft size={18} aria-hidden="true" /> {t("back")}</Link>
          <div className="mt-8 grid items-end gap-8 lg:grid-cols-[3fr_2fr]">
            <div>
              <p className="type-eyebrow mb-4">{project.category} · {project.year}</p>
              <h1 className="type-h1">{project.client}</h1>
              <p className="type-lead mt-4">{project.service}</p>
            </div>
            <div>
              <p className="type-body text-lg">{project.summary}</p>
              <Button asChild variant="outline" className="mt-6">
                <a href={project.url} target="_blank" rel="noopener noreferrer">{t("visit")} <ArrowUpRight size={18} aria-hidden="true" /></a>
              </Button>
            </div>
          </div>
        </Container>
      </section>
      <Section>
        <Reveal className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-brand-neutral shadow-soft">
          <Image src={project.image} alt={t("imageAlt", { client: project.client })} fill sizes="(min-width: 1280px) 1232px, 100vw" className="object-cover object-top" priority />
        </Reveal>
      </Section>
      <Section tone="neutral" containerClassName="grid gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="type-h2">{t("challenge")}</h2>
          <p className="type-lead mt-4">{project.challenge}</p>
        </Reveal>
        <Reveal direction="right">
          <h2 className="type-h2">{t("approach")}</h2>
          <ol className="mt-6 grid gap-3">
            {project.approach.map((item, itemIndex) => (
              <li key={item} className="flex items-center gap-4 rounded-2xl bg-white p-4">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-blue text-sm font-bold text-white">{itemIndex + 1}</span>
                <span className="font-semibold text-brand-blue">{item}</span>
              </li>
            ))}
          </ol>
          <h2 className="type-h3 mt-8">{t("deliverables")}</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.deliverables.map((item) => <li key={item} className="rounded-full border border-brand-blue/20 bg-white px-4 py-2 text-sm font-semibold text-brand-blue">{item}</li>)}
          </ul>
        </Reveal>
      </Section>
      <Section>
        <Link href={`/works/${next.slug}`} className="group flex items-center justify-between gap-6 rounded-2xl border border-brand-blue/15 p-6 hover:bg-brand-neutral">
          <div>
            <p className="type-eyebrow">{t("next")}</p>
            <p className="type-h2 mt-2">{next.client}</p>
          </div>
          <span className="grid size-12 shrink-0 place-items-center rounded-full bg-brand-blue text-white transition-transform group-hover:translate-x-1"><ArrowRight size={24} aria-hidden="true" /></span>
        </Link>
      </Section>
      <CtaBanner locale={locale} />
    </main>
  );
}
