import Image from "next/image";
import { Reveal } from "@/components/animation/reveal";

const tools = [
  { name: "Codex", descriptor: "Build and code workflows", logo: "/assets/logos/openai.svg", width: 40, height: 40 },
  { name: "ChatGPT", descriptor: "Knowledge and team assistance", logo: "/assets/logos/openai.svg", width: 40, height: 40 },
  { name: "Shopify", descriptor: "Commerce platform", logo: "/assets/logos/shopify.svg", width: 40, height: 40 },
  { name: "Mac mini", descriptor: "Local AI workstation", logo: "/assets/logos/apple.svg", width: 40, height: 40 },
] as const;

export function ToolLogos({ names }: { names: Array<(typeof tools)[number]["name"]> }) {
  const selected = tools.filter((tool) => names.includes(tool.name));
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {selected.map((tool, index) => (
        <Reveal key={tool.name} delay={index * 0.07} className="flex items-center gap-4 rounded-3xl border bg-white/60 p-5">
          <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-white"><Image src={tool.logo} alt={`${tool.name} logo`} width={tool.width} height={tool.height} /></span>
          <span><strong className="block text-brand-navy">{tool.name}</strong><span className="text-sm text-brand-ink/55">{tool.descriptor}</span></span>
        </Reveal>
      ))}
    </div>
  );
}
