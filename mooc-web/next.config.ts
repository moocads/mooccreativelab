import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { networkInterfaces } from "node:os";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

// Old moocads.com v2 prototype paths → sitemap v2. Applied to both / (en) and /zh.
const LEGACY_REDIRECTS: [string, string][] = [
  ["/ecommerce", "/shopify"],
  ["/ai-agent-solutions", "/fde"],
  ["/enterprise", "/fde"],
  ["/websites/company-landing-pages", "/websites/professional-services"],
  ["/websites/restaurant-websites", "/websites/restaurant-franchise"],
  ["/websites/franchise-websites", "/websites/restaurant-franchise"],
  ["/websites/web3-websites", "/websites/web3-fintech"],
  ["/websites/construction-company-websites", "/websites/construction"],
  // TODO(Momo): ["/inquiry", "/?quote=open"] once the Momo panel replaces the inquiry form.
];

// Dev only: allow opening the dev server via this machine's LAN IP (phone / other-device testing).
// Picked up automatically so it keeps working when DHCP hands out a new IP. Restart `npm run dev` after IP changes.
const LAN_IPS = Object.values(networkInterfaces())
  .flat()
  .filter((i) => i && i.family === "IPv4" && !i.internal)
  .map((i) => i!.address);

const nextConfig: NextConfig = {
  allowedDevOrigins: [...LAN_IPS, "192.168.*.*", "10.*.*.*"],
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
