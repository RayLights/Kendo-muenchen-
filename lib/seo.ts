import type { Metadata } from "next";
import { defaultLocale, locales } from "./i18n";
import { site } from "./site";

/** Canonical URL and language versions of one page, e.g. localeAlternates("de", "/impressum"). */
export function localeAlternates(locale: string, path = ""): Metadata["alternates"] {
  return {
    canonical: `${site.url}/${locale}${path}`,
    languages: {
      ...Object.fromEntries(locales.map((l) => [l, `${site.url}/${l}${path}`])),
      "x-default": `${site.url}/${defaultLocale}${path}`,
    },
  };
}
