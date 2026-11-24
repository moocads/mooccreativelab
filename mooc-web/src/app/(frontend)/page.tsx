import { HomeCta } from "@/components/home/home-cta";
import { HomeProcess } from "@/components/home/home-process";
import { HomeServices } from "@/components/home/home-services";
import { HomeWork } from "@/components/home/home-work";
import { HomeHero } from "@/components/hero/home-hero";

export const dynamic = "force-dynamic";

export default function HomePage() {
  return <main><HomeHero /><HomeServices /><HomeProcess /><HomeWork /><HomeCta /></main>;
}
