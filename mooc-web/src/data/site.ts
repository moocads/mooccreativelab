export const navigation = [
  { key: "home", href: "/" },
  { key: "websites", href: "/websites" },
  { key: "ecommerce", href: "/ecommerce" },
  { key: "aiAgentSolutions", href: "/ai-agent-solutions" },
  { key: "works", href: "/works" },
] as const;

export type NavKey = (typeof navigation)[number]["key"];

export const contactEmail = "info@moocads.com";
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://moocads.com";
