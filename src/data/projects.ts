export type Project = {
  slug: string;
  number: string;
  client: string;
  category: string;
  service: string;
  year: string;
  url: string;
  image: string;
  accent: "blue" | "green" | "cream" | "red";
  summary: string;
  challenge: string;
  approach: string[];
  deliverables: string[];
};

export const projects: Project[] = [
  {
    slug: "z-growth-bvi",
    number: "01",
    client: "ZGrowth BVI",
    category: "Web3",
    service: "Trust-first investor experience",
    year: "2026",
    url: "https://www.zgrowthbvi.com/",
    image: "/assets/projects/z-growth/homepage.png",
    accent: "blue",
    summary: "A structured Web3 landing experience that makes a complex tokenized instrument easier to understand and evaluate.",
    challenge: "Balance technical ambition, investor clarity and compliance-sensitive information without losing momentum.",
    approach: ["Lead with the structure", "Visualize how value flows", "Place risk and proof in context"],
    deliverables: ["Information architecture", "Responsive web design", "Interactive structure diagrams", "Eligibility journey"],
  },
  {
    slug: "glacier-fresh-business",
    number: "02",
    client: "Glacier Fresh Business",
    category: "Brand website",
    service: "B2B product and partner platform",
    year: "2026",
    url: "https://www.glacierfreshbusiness.com/",
    image: "/assets/projects/glacier-fresh-business/homepage.png",
    accent: "green",
    summary: "A product-led B2B website that helps dealers, installers and wholesale partners navigate a broad filtration portfolio.",
    challenge: "Turn a large technical catalogue into a credible, approachable growth platform for several professional audiences.",
    approach: ["Organize the product system", "Build partner confidence", "Connect products to business value"],
    deliverables: ["Brand website", "Product architecture", "Partner conversion paths", "Responsive implementation"],
  },
  {
    slug: "kanae-cafe",
    number: "03",
    client: "Kanae Cafe",
    category: "Franchise / Restaurant",
    service: "Bilingual hospitality experience",
    year: "2026",
    url: "https://www.kanaecafe.com/",
    image: "/assets/projects/kanae-cafe/homepage.png",
    accent: "cream",
    summary: "A playful bilingual brand website built around Japanese cream choux, product texture and an expressive café identity.",
    challenge: "Translate a tactile in-store brand into a responsive digital experience while keeping ordering and news easy to access.",
    approach: ["Let the product lead", "Use bilingual rhythm", "Design for repeat visits"],
    deliverables: ["Brand website", "Bilingual content system", "Product storytelling", "Online-order integration"],
  },
  {
    slug: "makimart",
    number: "04",
    client: "MakiMart",
    category: "Franchise / Restaurant",
    service: "Multi-location franchise platform",
    year: "2026",
    url: "https://www.makimart.ca/",
    image: "/assets/projects/makimart/homepage.png",
    accent: "red",
    summary: "A high-energy restaurant website connecting product storytelling, multiple locations and franchise growth.",
    challenge: "Give customers fast access to the menu and locations while creating a clear path for franchise interest.",
    approach: ["Build appetite quickly", "Make every location findable", "Give expansion its own story"],
    deliverables: ["Franchise website", "Location experience", "Menu storytelling", "Lead generation"],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
