import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/animation/reveal";
import { HeroActions } from "@/components/shared/hero-actions";
import { WebsiteLayers, type WebsiteLayer } from "./website-layers";

type Stat = { value: string; label: string };

export async function HomeHero({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "Home.hero" });
  const stats = t.raw("stats") as Stat[];
  return (
    <section className="overflow-hidden bg-brand-neutral py-16">
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <p className="type-eyebrow mb-4">{t("eyebrow")}</p>
          <h1 className="type-h1">{t("title")}</h1>
          <p className="type-lead mt-6 max-w-2xl">{t("lead")}</p>
          <div className="mt-8 flex flex-wrap gap-3"><HeroActions locale={locale} /></div>
          <dl className="mt-12 grid max-w-md grid-cols-2 gap-6 border-t border-brand-blue/15 pt-8">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-3xl font-bold text-brand-blue">{stat.value}</dd>
                <dd className="mt-1 text-sm text-brand-text">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <WebsiteLayers layers={t.raw("layers") as WebsiteLayer[]} label={t("visualLabel")} hint={t("layersHint")} />
      </Container>
    </section>
  );
}
