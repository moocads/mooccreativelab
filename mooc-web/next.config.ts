import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cloudflare Workers cannot run sharp, so images are served as-is.
  images: { unoptimized: true },
  poweredByHeader: false,
  // Packages with Cloudflare Workers (workerd) specific code
  serverExternalPackages: ["jose", "pg-cloudflare"],
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      ".cjs": [".cts", ".cjs"],
      ".js": [".ts", ".tsx", ".js", ".jsx"],
      ".mjs": [".mts", ".mjs"],
    };
    return webpackConfig;
  },
};

export default withPayload(nextConfig, { devBundleServerPackages: false });
