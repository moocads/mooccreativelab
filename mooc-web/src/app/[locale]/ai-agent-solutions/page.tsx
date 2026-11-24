import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { Bot } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal } from "@/components/animation/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { aiServices } from "@/data/services";
import { ToolLogos } from "@/components/services/tool-logos";
import { ServiceSystemMap } from "@/components/infographics/service-system-map";
import { ProcessSteps } from "@/components/services/process-steps";
import { ServiceCta } from "@/components/services/service-cta";

export const metadata: Metadata = { title: "AI Agent Solutions", description: "Custom Skills, workflow mapping, Codex training and AI Mac mini workstation setup." };

const process = [
  { number: "01", title: "Observe", copy: "Map the work as it happens, including tools, handoffs, exceptions and review points." },
  { number: "02", title: "Design", copy: "Choose the right combination of Skills, prompts, agents, access and human control." },
  { number: "03", title: "Implement", copy: "Build the workflow, configure the environment and document how the system should behave." },
  { number: "04", title: "Enable", copy: "Train the team, test real tasks and improve the system from actual use." },
];

export default async function AiAgentSolutionsPage({ params }: PageProps<"/[locale]/ai-agent-solutions">) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <main>
      <PageHero eyebrow="Service 03" index="03 / 03" title="AI SOLUTIONS" description="Practical AI systems built around real work, useful tools and human review." icon={Bot} dark />
      <section className="bg-brand-white px-4 py-24 sm:px-6 lg:px-[7vw] lg:py-36"><Reveal><SectionHeading eyebrow="Tools with a job" title="AI that fits the work." copy="We start with the business process, then shape the Skills, tools, training and workstation around the outcome." /></Reveal><div className="mt-12"><ToolLogos names={["Codex", "ChatGPT", "Mac mini"]} /></div><div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-4">{aiServices.map(({ title, copy, icon: Icon }, index) => <Reveal key={title} delay={index * 0.07} className="flex min-h-80 flex-col rounded-[1.75rem] bg-brand-neutral p-7"><span className="font-display text-sm font-bold text-brand-blue">0{index + 1}</span><Icon className="mb-auto mt-10 text-brand-blue" size={30} strokeWidth={1.5} /><h2 className="font-display text-xl font-bold text-brand-navy">{title}</h2><p className="mt-4 leading-relaxed text-brand-ink/65">{copy}</p></Reveal>)}</div></section>
      <section className="bg-brand-blue px-4 py-24 text-white sm:px-6 lg:px-[7vw] lg:py-36"><Reveal><SectionHeading eyebrow="Workflow" title="Visible control." copy="Each step has a defined input, owner, output and review rule." inverse /></Reveal><Reveal className="mt-14"><ServiceSystemMap /></Reveal></section>
      <section className="bg-brand-neutral px-4 py-24 sm:px-6 lg:px-[7vw] lg:py-36"><Reveal><SectionHeading eyebrow="AI process" title="Map. Then automate." /></Reveal><div className="mt-20"><ProcessSteps steps={process} /></div></section>
      <ServiceCta title="Turn AI into a working system." />
    </main>
  );
}
