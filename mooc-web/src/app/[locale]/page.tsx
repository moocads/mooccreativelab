import { setRequestLocale } from "next-intl/server";
import { HomeCta } from "@/components/home/home-cta";
import { HomeProcess } from "@/components/home/home-process";
import { HomeServices } from "@/components/home/home-services";
import { HomeWork } from "@/components/home/home-work";
import { HomeHero } from "@/components/hero/home-hero";


export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <main><HomeHero /><HomeServices /><HomeProcess /><HomeWork /><HomeCta /></main>;
}
