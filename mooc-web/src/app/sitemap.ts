import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { siteUrl } from "@/data/site";
import { websiteCategories } from "@/data/services";
import { getProjects } from "@/lib/projects";
import { localizedPath } from "@/lib/seo";

const STATIC_ROUTES = ["/", "/fde", "/websites", "/shopify", "/growth", "/pricing", "/works", "/about", "/blog", "/careers", "/privacy", "/terms"];

function entry(route: string, priority: number): MetadataRoute.Sitemap[number] {
  return {
    url: new URL(localizedPath(routing.defaultLocale, route), siteUrl).toString(),
    priority,
    alternates: {
      languages: Object.fromEntries(routing.locales.map((locale) => [locale, new URL(localizedPath(locale, route), siteUrl).toString()])),
    },
  };
}

// TODO(phase 5): append Strapi blog posts and job listings.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects();
  return [
    ...STATIC_ROUTES.map((route) => entry(route, route === "/" ? 1 : 0.7)),
    ...websiteCategories.map((category) => entry(`/websites/${category.slug}`, 0.6)),
    ...projects.map((project) => entry(`/works/${project.slug}`, 0.5)),
  ];
}
