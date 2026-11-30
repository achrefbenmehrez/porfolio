import { en } from "./en";
import { fr } from "./fr";
import { locales, type Content, type Locale } from "./types";

const byLocale: Record<Locale, Content> = { en, fr };

export function getContent(locale: Locale): Content {
  return byLocale[locale];
}

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** canonical + hreflang alternates for a path like "/" or "/work/realsmile/". */
export function alternates(locale: Locale, path: string) {
  return {
    canonical: `/${locale}${path}`,
    languages: {
      en: `/en${path}`,
      fr: `/fr${path}`,
      "x-default": `/en${path}`,
    },
  };
}

/** Shared Open Graph fields; pages that set openGraph must spread this, since Next replaces the whole object. */
export function openGraphBase(locale: Locale) {
  return {
    siteName: "Achref Ben Mehrez",
    locale: locale === "fr" ? "fr_FR" : "en_US",
    images: [{ url: `/${locale}/og.png`, width: 1200, height: 630, alt: "Achref Ben Mehrez" }],
  };
}

export { locales, caseSlugs } from "./types";
export type { Locale, Content, CaseSlug, CaseStudy } from "./types";
