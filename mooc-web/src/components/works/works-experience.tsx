"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useRef } from "react";
import type { Project } from "@/data/projects";

const backgrounds: Record<Project["accent"], string> = {
  blue: "bg-brand-blue text-white",
  green: "bg-[#dfe2ee] text-brand-blue",
  cream: "bg-[#edf0fa] text-brand-blue",
  red: "bg-[#cfd7f2] text-brand-blue",
};

function ProjectChapter({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 0.5, 1], [reduceMotion ? 0 : 100, 0, reduceMotion ? 0 : -100]);
  const imageRotate = useTransform(scrollYProgress, [0, 0.5, 1], [reduceMotion ? 0 : index % 2 === 0 ? -4 : 4, 0, reduceMotion ? 0 : index % 2 === 0 ? 3 : -3]);
  const copyX = useTransform(scrollYProgress, [0.15, 0.5], [reduceMotion ? 0 : index % 2 === 0 ? -60 : 60, 0]);
  const opacity = useTransform(scrollYProgress, [0.1, 0.35, 0.85, 1], [0.2, 1, 1, 0.25]);

  return (
    <section ref={ref} className={`relative min-h-[120svh] overflow-hidden px-4 sm:px-6 lg:px-[7vw] ${backgrounds[project.accent]}`}>
      <motion.div style={{ opacity }} className="sticky top-0 grid min-h-screen items-center gap-10 py-20 lg:grid-cols-[0.65fr_1.35fr]">
        <motion.div style={{ x: copyX }} className="relative z-20 self-end pb-6 lg:self-center lg:pb-0">
          <div className="mb-8 flex items-center gap-4 text-xs font-bold uppercase tracking-[0.15em]"><span>{project.number}</span><span className="h-px w-12 bg-current opacity-40" /><span>{project.category}</span></div>
          <h2 className="font-display text-[clamp(2.35rem,3.6vw,4.5rem)] font-black leading-[1] tracking-[-0.045em]">{project.client}</h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed opacity-70">{project.summary}</p>
          <Link href={`/works/${project.slug}`} className="mt-8 inline-flex items-center gap-3 border-b-2 border-current pb-2 font-bold transition-all hover:gap-5">View case study <ArrowUpRight size={20} /></Link>
        </motion.div>
        <motion.div style={{ y: imageY, rotate: imageRotate }} className="relative z-10 aspect-[4/3] overflow-hidden rounded-[2rem] bg-brand-white shadow-[0_45px_120px_rgba(10,13,40,0.25)]">
          <div className="flex h-8 items-center gap-1.5 border-b bg-brand-white px-4"><span className="size-2.5 rounded-full bg-brand-blue/30" /><span className="size-2.5 rounded-full bg-brand-blue/55" /><span className="size-2.5 rounded-full bg-brand-blue/80" /></div>
          <Image src={project.image} alt={`${project.client} website homepage`} fill sizes="(min-width: 1024px) 60vw, 100vw" className="top-8! h-[calc(100%-2rem)]! object-cover object-top" priority={index === 0} />
        </motion.div>
        <span className="pointer-events-none absolute -bottom-[0.18em] right-0 font-display text-[clamp(10rem,28vw,30rem)] font-black leading-none opacity-[0.055]">{project.number}</span>
      </motion.div>
    </section>
  );
}

export function WorksExperience({ projects }: { projects: Project[] }) {
  return <>{projects.map((project, index) => <ProjectChapter key={project.slug} project={project} index={index} />)}</>;
}
