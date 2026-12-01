import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";

/** Public URL path for a route in a locale: en has no prefix, zh is under /zh. */
export function localizedPath(locale: string, path: string) {
  if (locale === routing.defaultLocale) return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

/**
 * Per-page metadata with its own canonical + hreflang.
 * Never put canonical in a layout: every child page would inherit it.
 */
export function pageMetadata(
  locale: string,
  path: string,
  { title, description }: { title?: string; description: string },
): Metadata {
  const languages = Object.fromEntries(routing.locales.map((l: Locale) => [l, localizedPath(l, path)]));
  return {
    ...(title ? { title } : {}),
    description,
    alternates: {
      canonical: localizedPath(locale, path),
      languages: { ...languages, "x-default": localizedPath(routing.defaultLocale, path) },
    },
    openGraph: { url: localizedPath(locale, path), ...(title ? { title } : {}), description },
  };
}

type MetaKey = "home" | "fde" | "websites" | "shopify" | "growth" | "pricing" | "works" | "about" | "blog" | "careers" | "privacy" | "terms" | "inquiry";

/** Metadata for a static page whose title/description live in messages under Meta.<key>. */
export async function staticPageMetadata(params: Promise<{ locale: string }>, key: MetaKey, path: string): Promise<Metadata> {
  const { getTranslations } = await import("next-intl/server");
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: `Meta.${key}` });
  return pageMetadata(locale, path, { title: t.has("title") ? t("title") : undefined, description: t("description") });
}
