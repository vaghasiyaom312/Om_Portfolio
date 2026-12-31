"use client";

import { usePathname, useRouter } from "next/navigation";
import { locales, localeNames, type Locale } from "@/i18n/config";
import { useI18n } from "@/i18n/I18nProvider";
import { rememberLocale, localizedPath } from "@/i18n/locale-client";
import { cn } from "@/lib/utils";

/** DE | EN switch. Remembers the choice so auto-detection never overrides it. */
export default function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, t } = useI18n();
  const pathname = usePathname();
  const router = useRouter();

  const go = (target: Locale) => {
    rememberLocale(target);
    if (target === locale) return;
    router.push(localizedPath(pathname, target), { scroll: false });
  };

  return (
    <div role="group" aria-label={t.a11y.language} className={cn("flex items-center", className)}>
      {locales.map((l) => {
        const active = l === locale;
        return (
          <a
            key={l}
            href={pathname.replace(/^\/(de|en)(?=\/|$)/, `/${l}`)}
            hrefLang={l}
            lang={l}
            onClick={(e) => {
              e.preventDefault();
              go(l);
            }}
            aria-current={active ? "true" : undefined}
            aria-label={active ? localeNames[l] : t.a11y.switchTo}
            className={cn("flex h-11 w-10 items-center justify-center text-sm uppercase", active ? "font-bold underline decoration-2 underline-offset-4" : "font-medium hover:underline hover:underline-offset-4")}
          >
            {l}
          </a>
        );
      })}
    </div>
  );
}
