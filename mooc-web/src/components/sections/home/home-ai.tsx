import { ArrowRight, Globe, Handshake, MessagesSquare, ShieldCheck } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/animation/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { TeamGlobe, type GlobeCity } from "./team-globe";

const icons = [MessagesSquare, ShieldCheck, Handshake, Globe];

/** Team locations shown on the globe. Names come from messages (Home.ai.globe.cities). */
const CITY_COORDS: Omit<GlobeCity, "name">[] = [
  { key: "toronto", lat: 43.65, lng: -79.38, hq: true },
  { key: "losAngeles", lat: 34.05, lng: -118.24, labelSide: "left" },
  { key: "london", lat: 51.51, lng: -0.13 },
  { key: "shanghai", lat: 31.23, lng: 121.47, labelDy: -10 },
  { key: "shenzhen", lat: 22.54, lng: 114.06, labelSide: "left", labelDy: 10 },
];

export async function HomeAi({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "Home.ai" });
  const points = t.raw("points") as { title: string; copy: string }[];
  const cityNames = t.raw("globe.cities") as Record<string, string>;
  const cities: GlobeCity[] = CITY_COORDS.map((c) => ({ ...c, name: cityNames[c.key] ?? c.key }));

  return (
    <Section tone="blue" containerClassName="grid items-center gap-12 lg:grid-cols-2">
      <Reveal direction="left">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} copy={t("copy")} inverse />
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          {points.map((point, index) => {
            const Icon = icons[index] ?? MessagesSquare;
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
        <figure>
          <TeamGlobe
            cities={cities}
            hqLabel={t("globe.hq")}
            labels={{ pause: t("globe.pause"), play: t("globe.play"), drag: t("globe.drag") }}
          />
          <figcaption className="mt-3 text-center text-sm text-white/80">{t("globe.caption")}</figcaption>
        </figure>
      </Reveal>
    </Section>
  );
}
