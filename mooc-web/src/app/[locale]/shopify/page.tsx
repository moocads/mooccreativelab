import { staticPageMetadata } from "@/lib/seo";
import { setRequestLocale } from "next-intl/server";
import { ShoppingBag } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal } from "@/components/animation/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { ecommerceServices } from "@/data/services";
import { CommerceFlow } from "@/components/infographics/commerce-flow";
import { ProcessSteps } from "@/components/services/process-steps";
import { OngoingGrowth } from "@/components/services/ongoing-growth";
import { ServiceCta } from "@/components/services/service-cta";
import { ToolLogos } from "@/components/services/tool-logos";

export function generateMetadata({ params }: PageProps<"/[locale]/shopify">) {
  return staticPageMetadata(params, "shopify", "/shopify");
}

const process = [
  { number: "01", title: "Store audit", copy: "Offer, catalogue, operations, analytics, customer journey and growth constraints." },
  { number: "02", title: "Commerce plan", copy: "Platform structure, theme direction, merchandising and the acquisition-to-retention loop." },
  { number: "03", title: "Build + migrate", copy: "Responsive Shopify implementation, content, products, integrations and quality assurance." },
  { number: "04", title: "Operate + grow", copy: "Campaigns, merchandising, content, paid growth, SEO, GEO and ongoing improvement." },
];

export default async function ShopifyPage({ params }: PageProps<"/[locale]/shopify">) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <main>
      <PageHero eyebrow="Service 02" index="02 / 03" title="SHOPIFY" description="Shopify stores and ongoing growth systems that connect brand, product, operations and acquisition." icon={ShoppingBag} />
      <section className="bg-brand-white px-4 py-24 sm:px-6 lg:px-[7vw] lg:py-36"><Reveal><SectionHeading eyebrow="Shopify, end to end" title="Commerce that grows." copy="We design the customer experience and maintain the operational and growth work around it." /></Reveal><div className="mt-12"><ToolLogos names={["Shopify"]} /></div><div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-4">{ecommerceServices.map(({ title, copy, icon: Icon }, index) => <Reveal key={title} delay={index * 0.07} className="flex min-h-80 flex-col rounded-[1.75rem] bg-brand-neutral p-7"><span className="font-display text-sm font-bold text-brand-blue">0{index + 1}</span><Icon className="mb-auto mt-10 text-brand-blue" size={30} strokeWidth={1.5} /><h2 className="font-display text-xl font-bold text-brand-navy">{title}</h2><p className="mt-4 leading-relaxed text-brand-ink/65">{copy}</p></Reveal>)}</div></section>
      <section className="bg-brand-neutral px-4 py-24 sm:px-6 lg:px-[7vw] lg:py-36"><Reveal><SectionHeading eyebrow="Commerce system" title="Every stage connects." /></Reveal><Reveal className="mt-14"><CommerceFlow /></Reveal></section>
      <section className="bg-brand-white px-4 py-24 sm:px-6 lg:px-[7vw] lg:py-36"><Reveal><SectionHeading eyebrow="Commerce process" title="Build. Learn. Grow." /></Reveal><div className="mt-20"><ProcessSteps steps={process} /></div></section>
      <OngoingGrowth /><ServiceCta title="Make the store easier to run." />
    </main>
  );
}
