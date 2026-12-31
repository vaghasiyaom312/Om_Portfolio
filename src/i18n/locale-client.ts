import { LOCALE_COOKIE, type Locale } from "./config";

/** Remember the visitor's language for a year (read by the proxy on "/"). */
export function rememberLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; Path=/; Max-Age=${60 * 60 * 24 * 365}; SameSite=Lax`;
}

export function readCookie(name: string) {
  const m = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return m ? decodeURIComponent(m[1]) : null;
}

export function deleteCookie(name: string) {
  document.cookie = `${name}=; Path=/; Max-Age=0; SameSite=Lax`;
}

/** Same path in the other language, keeping the #section. */
export function localizedPath(pathname: string, target: Locale) {
  const parts = pathname.split("/");
  parts[1] = target;
  return (parts.join("/") || `/${target}`) + window.location.hash;
}
