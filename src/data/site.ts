import { websiteCategories } from "@/data/services";

export type NavKey = "fde" | "websites" | "shopify" | "growth" | "pricing" | "works" | "about";

export const navigation: readonly { key: NavKey; href: string }[] = [
  { key: "fde", href: "/fde" },
  { key: "websites", href: "/websites" },
  { key: "shopify", href: "/shopify" },
  { key: "growth", href: "/growth" },
  { key: "pricing", href: "/pricing" },
  { key: "works", href: "/works" },
  { key: "about", href: "/about" },
];

/** Industry sub-menu under Websites (labels live in messages: Nav.industries.<slug>). */
export const industryNav = websiteCategories.map((category) => ({
  slug: category.slug,
  href: `/websites/${category.slug}`,
}));

/**
 * Every "get a quote" CTA points here.
 * Until Momo (the AI quote assistant) ships, this is the existing /inquiry form.
 * When Momo ships, CTAs open the Momo panel and /inquiry redirects (see next.config.ts).
 */
export const QUOTE_HREF = "/inquiry";

export const contact = {
  email: "info@moocads.com",
  phone: "416-475-9828",
  phoneHref: "tel:+14164759828",
} as const;

/** @deprecated use contact.email */
export const contactEmail = contact.email;

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://moocads.com";
