import {
  BriefcaseBusiness,
  ChefHat,
  Code2,
  Construction,
  Factory,
  Globe2,
  GraduationCap,
} from "lucide-react";

export const websiteCategories = [
  {
    slug: "global-brands",
    /** Case studies (src/data/projects.ts slugs) shown on the industry page. */
    relatedWork: [] as string[],
    title: "Global Brands Entering North America",
    shortTitle: "Global brands",
    description: "Market-ready, bilingual websites that help established brands from China and Asia earn trust with North American buyers.",
    audience: "Manufacturers and consumer brands expanding overseas, cross-border sellers and distributors entering Canada and the US.",
    icon: Globe2,
    deliverables: ["North American positioning", "Bilingual content system", "Trust and compliance signals", "Distributor and retail inquiry flow"],
  },
  {
    slug: "manufacturing",
    /** Case studies (src/data/projects.ts slugs) shown on the industry page. */
    relatedWork: ["glacier-fresh-business"] as string[],
    title: "Manufacturing & B2B Suppliers",
    shortTitle: "Manufacturing",
    description: "Catalogue-led websites that turn technical products into clear specifications, credible proof and qualified quote requests.",
    audience: "Factories, OEM/ODM suppliers, wholesalers, building-material and industrial product companies.",
    icon: Factory,
    deliverables: ["Product and spec catalogue", "Quote request flow", "Certifications and capability proof", "Dealer and distributor pages"],
  },
  {
    slug: "education",
    /** Case studies (src/data/projects.ts slugs) shown on the industry page. */
    relatedWork: [] as string[],
    title: "Education & Childcare",
    shortTitle: "Education",
    description: "Clear, reassuring websites that help families and students compare programs and book the next step.",
    audience: "Private schools, colleges, academies, tutoring centres and childcare centres.",
    icon: GraduationCap,
    deliverables: ["Program pages", "Enrollment and tour booking flow", "Parent-friendly information structure", "Bilingual content"],
  },
  {
    slug: "restaurant-franchise",
    /** Case studies (src/data/projects.ts slugs) shown on the industry page. */
    relatedWork: ["kanae-cafe", "makimart"] as string[],
    title: "Restaurant & Franchise",
    shortTitle: "Restaurant & franchise",
    description: "Appetite-first websites for restaurants and multi-location brands: menus, locations, ordering and franchise growth in one system.",
    audience: "Restaurants, cafés, bakeries, hospitality groups and franchise brands.",
    icon: ChefHat,
    deliverables: ["Menu experience", "Location pages", "Online ordering handoff", "Franchise inquiry funnel"],
  },
  {
    slug: "construction",
    /** Case studies (src/data/projects.ts slugs) shown on the industry page. */
    relatedWork: [] as string[],
    title: "Construction & Home Services",
    shortTitle: "Construction",
    description: "Project-led websites that make capability, safety, scope and proof immediately understandable.",
    audience: "Contractors, renovation and home-service companies, trades and engineering firms.",
    icon: Construction,
    deliverables: ["Project portfolio", "Service-area pages", "Estimate request flow", "Technical content structure"],
  },
  {
    slug: "web3-fintech",
    /** Case studies (src/data/projects.ts slugs) shown on the industry page. */
    relatedWork: ["z-growth-bvi"] as string[],
    title: "Web3 & Fintech",
    shortTitle: "Web3 & fintech",
    description: "Trust-first digital experiences that explain technical and financial structures without flattening the ambition.",
    audience: "Tokenization, blockchain infrastructure, digital-asset and fintech teams.",
    icon: Code2,
    deliverables: ["Information hierarchy", "Compliance-aware UX", "Interactive system diagrams", "Investor conversion flow"],
  },
  {
    slug: "professional-services",
    /** Case studies (src/data/projects.ts slugs) shown on the industry page. */
    relatedWork: [] as string[],
    title: "Professional Services & Clinics",
    shortTitle: "Professional services",
    description: "Credible, conversion-focused websites for practices where trust and easy booking decide the client.",
    audience: "Clinics, wellness and rehab practices, law, accounting, real estate and consulting firms.",
    icon: BriefcaseBusiness,
    deliverables: ["Service pages", "Booking and inquiry flow", "Team and practitioner profiles", "Local SEO foundation"],
  },
] as const;

export type WebsiteCategorySlug = (typeof websiteCategories)[number]["slug"];
