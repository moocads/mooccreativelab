import {
  Bot,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  ChefHat,
  Code2,
  Construction,
  Factory,
  GitBranch,
  Globe2,
  GraduationCap,
  Laptop,
  Megaphone,
  SearchCheck,
  ShoppingBag,
  Wrench,
} from "lucide-react";

export const websiteCategories = [
  {
    slug: "global-brands",
    title: "Global Brands Entering North America",
    shortTitle: "Global brands",
    description: "Market-ready, bilingual websites that help established brands from China and Asia earn trust with North American buyers.",
    audience: "Manufacturers and consumer brands expanding overseas, cross-border sellers and distributors entering Canada and the US.",
    icon: Globe2,
    deliverables: ["North American positioning", "Bilingual content system", "Trust and compliance signals", "Distributor and retail inquiry flow"],
  },
  {
    slug: "manufacturing",
    title: "Manufacturing & B2B Suppliers",
    shortTitle: "Manufacturing",
    description: "Catalogue-led websites that turn technical products into clear specifications, credible proof and qualified quote requests.",
    audience: "Factories, OEM/ODM suppliers, wholesalers, building-material and industrial product companies.",
    icon: Factory,
    deliverables: ["Product and spec catalogue", "Quote request flow", "Certifications and capability proof", "Dealer and distributor pages"],
  },
  {
    slug: "education",
    title: "Education & Childcare",
    shortTitle: "Education",
    description: "Clear, reassuring websites that help families and students compare programs and book the next step.",
    audience: "Private schools, colleges, academies, tutoring centres and childcare centres.",
    icon: GraduationCap,
    deliverables: ["Program pages", "Enrollment and tour booking flow", "Parent-friendly information structure", "Bilingual content"],
  },
  {
    slug: "restaurant-franchise",
    title: "Restaurant & Franchise",
    shortTitle: "Restaurant & franchise",
    description: "Appetite-first websites for restaurants and multi-location brands: menus, locations, ordering and franchise growth in one system.",
    audience: "Restaurants, cafés, bakeries, hospitality groups and franchise brands.",
    icon: ChefHat,
    deliverables: ["Menu experience", "Location pages", "Online ordering handoff", "Franchise inquiry funnel"],
  },
  {
    slug: "construction",
    title: "Construction & Home Services",
    shortTitle: "Construction",
    description: "Project-led websites that make capability, safety, scope and proof immediately understandable.",
    audience: "Contractors, renovation and home-service companies, trades and engineering firms.",
    icon: Construction,
    deliverables: ["Project portfolio", "Service-area pages", "Estimate request flow", "Technical content structure"],
  },
  {
    slug: "web3-fintech",
    title: "Web3 & Fintech",
    shortTitle: "Web3 & fintech",
    description: "Trust-first digital experiences that explain technical and financial structures without flattening the ambition.",
    audience: "Tokenization, blockchain infrastructure, digital-asset and fintech teams.",
    icon: Code2,
    deliverables: ["Information hierarchy", "Compliance-aware UX", "Interactive system diagrams", "Investor conversion flow"],
  },
  {
    slug: "professional-services",
    title: "Professional Services & Clinics",
    shortTitle: "Professional services",
    description: "Credible, conversion-focused websites for practices where trust and easy booking decide the client.",
    audience: "Clinics, wellness and rehab practices, law, accounting, real estate and consulting firms.",
    icon: BriefcaseBusiness,
    deliverables: ["Service pages", "Booking and inquiry flow", "Team and practitioner profiles", "Local SEO foundation"],
  },
] as const;

export type WebsiteCategorySlug = (typeof websiteCategories)[number]["slug"];

export const ecommerceServices = [
  { title: "Shopify store build", copy: "Strategy, theme direction, information architecture and a responsive storefront.", icon: ShoppingBag },
  { title: "Store operations", copy: "Merchandising, campaign updates, product content and ongoing storefront care.", icon: Wrench },
  { title: "Paid growth", copy: "Campaign landing pages, ad creative systems and performance-focused iteration.", icon: Megaphone },
  { title: "SEO + GEO", copy: "Search foundations and content structured for both people and AI answer engines.", icon: SearchCheck },
] as const;

export const aiServices = [
  { title: "Custom Skills", copy: "We turn team knowledge into reusable instructions, guardrails and repeatable agent behavior.", icon: Bot },
  { title: "Workflow mapping", copy: "We map the real work first, then decide where AI assists, automates or needs human review.", icon: GitBranch },
  { title: "Codex training", copy: "Hands-on training for practical AI tools, including Codex and structured team workflows.", icon: GraduationCap },
  { title: "AI Mac mini workstation", copy: "A focused local AI workspace with the right tools, access model and operating playbook.", icon: Laptop },
] as const;

export const ongoingServices = [
  { title: "Measure", copy: "See what people search, visit and act on.", icon: ChartNoAxesCombined },
  { title: "Improve", copy: "Prioritize the content and experience changes that matter.", icon: SearchCheck },
  { title: "Maintain", copy: "Keep the website, store and growth system current.", icon: Wrench },
] as const;
