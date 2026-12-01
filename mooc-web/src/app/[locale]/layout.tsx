import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { siteUrl } from "@/data/site";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { MomoLauncher } from "@/components/momo/momo-launcher";
import "../globals.css";

// Only these namespaces are sent to the browser (used by "use client" components).
// Add a namespace here when a client component calls useTranslations() on it.
const CLIENT_MESSAGE_NAMESPACES = ["Common", "Nav", "Momo", "Booking"] as const;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    metadataBase: new URL(siteUrl),
    title: { default: t("defaultTitle"), template: `%s | ${t("title")}` },
    description: t("description"),
    // canonical + hreflang are set per page (phase 2), never here: a layout value would be inherited by every child page.
    openGraph: {
      type: "website",
      siteName: t("title"),
      locale: locale === "zh" ? "zh_CN" : "en_CA",
    },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "Common" });
  const messages = await getMessages({ locale });
  const clientMessages = Object.fromEntries(CLIENT_MESSAGE_NAMESPACES.map((ns) => [ns, messages[ns]]));

  return (
    <html lang={locale === "zh" ? "zh-CN" : "en"}>
      <body className="overflow-x-clip bg-brand-neutral text-brand-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-brand-white focus:px-5 focus:py-3 focus:font-semibold focus:text-brand-blue focus:shadow-soft"
        >
          {t("skipToContent")}
        </a>
        <NextIntlClientProvider messages={clientMessages}>
          <SiteHeader />
          <div id="main">{children}</div>
          <SiteFooter locale={locale} />
          <MomoLauncher />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
