import type { Metadata } from "next";
import "./globals.css";
import { SiteFooter } from "@/components/layout/site-footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://moocads.com"),
  title: { default: "Mooc Creative Lab — Design the front. Automate the back.", template: "%s | Mooc Creative Lab" },
  description: "Websites, Shopify ecommerce and practical AI agent systems for growing businesses worldwide.",
  openGraph: { type: "website", locale: "en_CA", siteName: "Mooc Creative Lab" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="overflow-x-clip bg-brand-neutral text-brand-ink antialiased">
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
