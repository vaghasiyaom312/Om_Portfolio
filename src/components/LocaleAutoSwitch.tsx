"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { germanTimeZones, LOCALE_COOKIE, TZ_CHECK_COOKIE } from "@/i18n/config";
import { useI18n } from "@/i18n/I18nProvider";
import { readCookie, deleteCookie, rememberLocale, localizedPath } from "@/i18n/locale-client";

/**
 * Fallback for hosts that don't send a country header: when the proxy found no
 * language signal (it sets a short-lived hint cookie), use the browser's time zone.
 * A visitor in Germany, Austria or Switzerland then lands on the German page.
 * Never runs when the visitor opened a language-specific link or chose a language.
 */
export default function LocaleAutoSwitch() {
  const { locale } = useI18n();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (!readCookie(TZ_CHECK_COOKIE)) return;
    deleteCookie(TZ_CHECK_COOKIE);
    if (readCookie(LOCALE_COOKIE) || locale === "de") return;

    let tz = "";
    try {
      tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    } catch {}
    if (germanTimeZones.includes(tz)) {
      rememberLocale("de");
      router.replace(localizedPath(pathname, "de"), { scroll: false });
    }
  }, [locale, pathname, router]);

  return null;
}
