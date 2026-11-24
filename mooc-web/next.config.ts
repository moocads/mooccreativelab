import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

// Old moocads.com v2 prototype paths → sitemap v2. Applied to both / (en) and /zh.
const LEGACY_REDIRECTS: [string, string][] = [
  ["/ecommerce", "/shopify"],
  ["/ai-agent-solutions", "/about#ai-driven"],
  ["/websites/company-landing-pages", "/websites/professional-services"],
  ["/websites/restaurant-websites", "/websites/restaurant-franchise"],
  ["/websites/franchise-websites", "/websites/restaurant-franchise"],
  ["/websites/web3-websites", "/websites/web3-fintech"],
  ["/websites/construction-company-websites", "/websites/construction"],
  // TODO(Momo): ["/inquiry", "/?quote=open"] once the Momo panel replaces the inquiry form.
];

const nextConfig: NextConfig = {
  async redirects() {
    return LEGACY_REDIRECTS.flatMap(([source, destination]) => [
      { source, destination, permanent: true },
      { source: `/zh${source}`, destination: `/zh${destination}`, permanent: true },
    ]);
  },
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: {
    // Strapi media lives in the S3 bucket (mooccreativelab-mooc, ca-central-1)
    remotePatterns: [
      { protocol: "https", hostname: "*.s3.ca-central-1.amazonaws.com" },
      { protocol: "http", hostname: "localhost", port: "1337" },
    ],
  },
};

export default withNextIntl(nextConfig);
