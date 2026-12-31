import { NextResponse, type NextRequest } from "next/server";
import {
  defaultLocale,
  hasLocale,
  LOCALE_COOKIE,
  TZ_CHECK_COOKIE,
  germanCountries,
  type Locale,
} from "@/i18n/config";

/** Country headers set by common CDNs / reverse proxies (first one present wins). */
const COUNTRY_HEADERS = ["x-vercel-ip-country", "cf-ipcountry", "cloudfront-viewer-country", "x-country-code"];

function countryFrom(req: NextRequest): string | null {
  for (const h of COUNTRY_HEADERS) {
    const v = req.headers.get(h);
    if (v && /^[A-Za-z]{2}$/.test(v)) return v.toUpperCase();
  }
  return null;
}

/** Parse Accept-Language and return the best supported locale, or null. */
function localeFromAcceptLanguage(header: string | null): Locale | null {
  if (!header) return null;
  const ranked = header
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.find((p) => p.trim().startsWith("q="));
      return { lang: tag.toLowerCase().split("-")[0], q: q ? Number(q.trim().slice(2)) || 0 : 1 };
    })
    .filter((x) => x.lang && x.q > 0)
    .sort((a, b) => b.q - a.q);
  for (const { lang } of ranked) if (hasLocale(lang)) return lang;
  return null;
}

/**
 * Locale selection for paths without a language prefix:
 * 1. explicit choice (cookie) → 2. visitor's country (if the host provides it)
 * → 3. browser language → 4. English, plus a hint for a client-side time-zone check.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1];
  if (hasLocale(first)) return NextResponse.next();

  let locale: Locale | null = null;
  let undecided = false;

  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  if (hasLocale(saved)) locale = saved;

  if (!locale) {
    const country = countryFrom(request);
    if (country && germanCountries.includes(country)) locale = "de";
  }
  if (!locale) locale = localeFromAcceptLanguage(request.headers.get("accept-language"));
  if (!locale) {
    locale = defaultLocale;
    undecided = true;
  }

  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  const res = NextResponse.redirect(url, 307);
  res.headers.set("Vary", "Accept-Language, Cookie");
  res.headers.set("Cache-Control", "private, no-store");
  if (undecided) {
    res.cookies.set(TZ_CHECK_COOKIE, "1", { path: "/", maxAge: 120, sameSite: "lax" });
  }
  return res;
}

export const config = {
  // Everything except API routes, Next internals and files with an extension
  // (robots.txt, sitemap.xml, manifest, icons, llms.txt, images, demo files).
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
