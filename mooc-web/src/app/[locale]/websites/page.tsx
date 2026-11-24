import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { ArrowRight, SquareCode } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal } from "@/components/animation/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { ProcessSteps } from "@/components/services/process-steps";
import { OngoingGrowth } from "@/components/services/ongoing-growth";
import { ServiceCta } from "@/components/services/service-cta";
import { websiteCategories } from "@/data/services";

export const metadata: Metadata = { title: "Websites", description: "Strategy, design and development for company, restaurant, franchise, Web3 and construction websites." };

const process = [
  { number: "01", title: "Understand", copy: "Audience, offer, proof, competitors and the decision the website needs to support." },
  { number: "02", title: "Structure", copy: "Messaging, content hierarchy, page system and the conversion path before visual polish." },
  { number: "03", title: "Design + build", copy: "Responsive design, animation and production implementation in one connected process." },
  { number: "04", title: "Launch + learn", copy: "Quality assurance, analytics readiness and a plan for maintenance, SEO and GEO." },
];

export default async function WebsitesPage({ params }: PageProps<"/[locale]/websites">) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <main>
      <PageHero eyebrow="Service 01" index="01 / 03" title="WEBSITES" description="Clear positioning, memorable design and production-ready implementation for businesses that need their website to work harder." icon={SquareCode} />
      <section className="bg-brand-white px-4 py-24 sm:px-6 lg:px-[7vw] lg:py-36">
        <Reveal><SectionHeading eyebrow="Built for the business" title="Five ways to start." copy="The right structure depends on how people evaluate the business, what proof they need and what action comes next." /></Reveal>
        <div className="mt-16 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {websiteCategories.map((category, index) => (
            <Reveal key={category.slug} delay={index * 0.06}>
              <Link href={`/websites/${category.slug}`} className="group flex min-h-[25rem] flex-col rounded-[1.75rem] border bg-brand-neutral p-6 transition duration-300 hover:-translate-y-1 hover:bg-brand-blue hover:text-white hover:shadow-float">
                <span className="font-display text-sm font-bold text-brand-blue group-hover:text-white">0{index + 1}</span>
                <category.icon className="mb-auto mt-10 text-brand-blue group-hover:text-white" size={30} strokeWidth={1.5} />
                <h2 className="font-display text-xl font-bold leading-tight text-brand-navy group-hover:text-white">{category.title}</h2>
                <p className="mt-4 text-sm leading-relaxed text-brand-ink/65 group-hover:text-white/65">{category.description}</p>
                <ArrowRight className="mt-6 text-brand-blue transition group-hover:translate-x-1 group-hover:text-white" size={20} />
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="bg-brand-neutral px-4 py-24 sm:px-6 lg:px-[7vw] lg:py-36"><Reveal><SectionHeading eyebrow="Website process" title="Strategy first." /></Reveal><div className="mt-20"><ProcessSteps steps={process} /></div></section>
      <OngoingGrowth />
      <ServiceCta title="Build for what comes next." />
    </main>
  );
}
