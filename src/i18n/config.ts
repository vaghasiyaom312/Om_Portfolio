/** Supported languages. German first: the site targets the German job market. */
export const locales = ["de", "en"] as const;
export type Locale = (typeof locales)[number];

/** Used when nothing about the visitor points to German. */
export const defaultLocale: Locale = "en";

/** Remembers a visitor's explicit language choice (set by the language switch). */
export const LOCALE_COOKIE = "NEXT_LOCALE";
/** Short-lived hint from the proxy: "no signal found, let the browser check its time zone". */
export const TZ_CHECK_COOKIE = "ov-tz-check";

/** Countries whose visitors get German first. */
export const germanCountries = ["DE", "AT", "CH", "LI"];
/** Time zones that indicate a visitor in a German-speaking country (client-side fallback). */
export const germanTimeZones = ["Europe/Berlin", "Europe/Busingen", "Europe/Vienna", "Europe/Zurich", "Europe/Vaduz"];

export const ogLocale: Record<Locale, string> = { de: "de_DE", en: "en_US" };
export const localeNames: Record<Locale, string> = { de: "Deutsch", en: "English" };

export function hasLocale(value: string | undefined | null): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}

export function otherLocale(locale: Locale): Locale {
  return locale === "de" ? "en" : "de";
}
