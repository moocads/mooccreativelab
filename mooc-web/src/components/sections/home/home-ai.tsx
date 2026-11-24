import { ArrowRight, Clock, FilePlus2, MessagesSquare } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/animation/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { MediaSlot } from "@/components/shared/media-slot";

const icons = [MessagesSquare, Clock, FilePlus2];

export async function HomeAi({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "Home.ai" });
  const points = t.raw("points") as { title: string; copy: string }[];
  return (
    <Section tone="blue" containerClassName="grid items-center gap-12 lg:grid-cols-2">
      <Reveal direction="left">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} copy={t("copy")} inverse />
        <ul className="mt-8 grid gap-6">
          {points.map((point, index) => {
            const Icon = icons[index];
            return (
              <li key={point.title} className="flex gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-white/10"><Icon size={24} aria-hidden="true" /></span>
                <div>
                  <h3 className="font-display text-lg font-bold">{point.title}</h3>
                  <p className="mt-1 leading-relaxed text-white/90">{point.copy}</p>
                </div>
              </li>
            );
          })}
        </ul>
        <Link href="/about#ai-driven" className="mt-8 inline-flex items-center gap-2 font-bold text-white underline-offset-4 hover:underline">
          {t("link")} <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </Reveal>
      <Reveal direction="right">
        <MediaSlot width={1200} height={900} alt={t("imageLabel")} label={t("imageLabel")} className="border-white/40 bg-white/90" />
      </Reveal>
    </Section>
  );
}
