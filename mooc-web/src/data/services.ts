import {
  Bot,
  Building2,
  ChartNoAxesCombined,
  ChefHat,
  Code2,
  Construction,
  GitBranch,
  GraduationCap,
  Laptop,
  Megaphone,
  SearchCheck,
  ShoppingBag,
  Store,
  Wrench,
} from "lucide-react";

export const websiteCategories = [
  {
    slug: "company-landing-pages",
    title: "Company Landing Pages",
    shortTitle: "Company",
    description: "Focused, credible landing experiences built to turn complex offers into clear next steps.",
    audience: "Professional services, B2B teams, launches, campaigns and growing companies.",
    icon: Building2,
    deliverables: ["Messaging architecture", "Responsive page design", "Conversion paths", "Analytics-ready build"],
  },
  {
    slug: "restaurant-websites",
    title: "Restaurant Websites",
    shortTitle: "Restaurant",
    description: "High-character hospitality sites that bring the food, space and ordering journey together.",
    audience: "Restaurants, cafés, bakeries, hospitality groups and new concepts.",
    icon: ChefHat,
    deliverables: ["Menu experience", "Location pages", "Online order handoff", "Seasonal content system"],
  },
  {
    slug: "franchise-websites",
    title: "Franchise Websites",
    shortTitle: "Franchise",
    description: "One brand system that supports customers, locations and franchise growth without losing clarity.",
    audience: "Multi-location brands, franchise operators and expansion-stage hospitality teams.",
    icon: Store,
    deliverables: ["Location architecture", "Franchise lead funnel", "Brand content system", "Local SEO foundation"],
  },
  {
    slug: "web3-websites",
    title: "Web3 Websites",
    shortTitle: "Web3",
    description: "Trust-first digital experiences that explain technical structures without flattening the ambition.",
    audience: "Tokenization, blockchain infrastructure, fintech and emerging technology teams.",
    icon: Code2,
    deliverables: ["Information hierarchy", "Compliance-aware UX", "Interactive system diagrams", "Investor conversion flow"],
  },
  {
    slug: "construction-company-websites",
    title: "Construction Company Websites",
    shortTitle: "Construction",
    description: "Project-led websites that make capability, safety, scope and proof immediately understandable.",
    audience: "Contractors, developers, trades, engineering firms and industrial service companies.",
    icon: Construction,
    deliverables: ["Project portfolio", "Service-area pages", "Estimate inquiry flow", "Technical content structure"],
  },
] as const;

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
