import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/animation/reveal";

const services = [
  {
    title: "Websites",
    descriptor: "Design & Development",
    href: "/websites",
    image: "/assets/home/services/websites-service-v2.png",
    alt: "Sculptural website interface installation in the Mooc blue and white visual system",
  },
  {
    title: "Shopify",
    descriptor: "Ecommerce stores",
    href: "/shopify",
    image: "/assets/home/services/ecommerce-service-v2.png",
    alt: "Shopify ecommerce dashboard with sales, orders, ROAS and Google Ads performance",
  },
  {
    title: "Growth",
    descriptor: "SEO, GEO & Google Ads",
    href: "/growth",
    // TODO(phase 4): dedicated Growth artwork; temporarily reuses the v1 ecommerce dashboard image.
    image: "/assets/home/services/ecommerce-service.png",
    alt: "Performance dashboard with search, sales and Google Ads results",
  },
] as const;

export function HomeServices() {
  return (
    <section id="services" className="border-b border-brand-blue/15 bg-brand-white text-brand-ink">
      <div className="px-4 pb-14 pt-20 sm:px-6 sm:pb-16 sm:pt-24 lg:px-[3vw] lg:pb-20 lg:pt-28">
        <Reveal direction="none">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-brand-blue/65">
            Core services
          </p>
          <h2 className="max-w-[12ch] font-display text-[clamp(2.8rem,5.2vw,5.8rem)] font-black leading-[0.98] tracking-[-0.05em] text-brand-blue">
            What we build
          </h2>
        </Reveal>
      </div>

      <div className="grid border-t border-brand-blue/15 lg:grid-cols-3">
        {services.map((service, index) => (
          <Reveal
            key={service.title}
            delay={index * 0.08}
            className="min-w-0 border-b border-brand-blue/15 last:border-b-0 lg:border-b-0 lg:border-r lg:last:border-r-0"
          >
            <Link
              href={service.href}
              aria-label={`Explore ${service.title}`}
              className="group block h-full px-4 py-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-blue sm:px-6 sm:py-10 lg:px-[2.35vw] lg:py-11"
            >
              <div className="mb-6 flex min-h-12 items-start justify-between gap-5 sm:mb-7">
                <h3 className="font-display text-[clamp(1.05rem,1.55vw,1.45rem)] font-bold leading-tight tracking-[-0.04em] text-brand-blue">
                  {service.title}
                </h3>
                <span className="flex items-center gap-2 pt-0.5 text-right text-sm font-semibold leading-tight text-brand-ink/60 transition-colors group-hover:text-brand-blue">
                  {service.descriptor}
                  <ArrowUpRight
                    size={16}
                    strokeWidth={2}
                    aria-hidden="true"
                    className="shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
              </div>

              <div className="overflow-hidden bg-brand-neutral">
                <Image
                  src={service.image}
                  alt={service.alt}
                  width={1122}
                  height={1402}
                  sizes="(min-width: 1024px) 31vw, 100vw"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                />
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
