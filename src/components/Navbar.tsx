"use client";

import { useEffect, useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { useI18n } from "@/i18n/I18nProvider";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { cn, scrollToSection, scrollToTop } from "@/lib/utils";

export const sectionIds = ["about", "projects", "experience", "skills", "education", "faq", "contact"] as const;

/** Scroll in-page when the section exists, otherwise navigate to the home page anchor. */
export function useSectionNav() {
  const { locale } = useI18n();
  return (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (!document.getElementById(id)) return; // let the browser follow /{locale}#id
    e.preventDefault();
    scrollToSection(id);
    history.replaceState(null, "", `/${locale}#${id}`);
  };
}

export default function Navbar() {
  const { locale, c, t } = useI18n();
  const onNav = useSectionNav();
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const { scrollY } = useScroll();

  // Out of the way while reading down, back as soon as the visitor scrolls up.
  useMotionValueEvent(scrollY, "change", (y) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (Math.abs(y - previous) < 2) return;
    setHidden(y > previous && y > 240);
  });

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn("fixed inset-x-0 top-0 z-50 px-3 pt-3 transition-transform duration-700 ease-glide focus-within:translate-y-0 md:px-6 md:pt-4", hidden && !open && "-translate-y-[120%]")}
    >
      <div className="mx-auto max-w-[98rem] rounded-[1.75rem] bg-paper text-ink ring-1 ring-ink/20">
        <nav aria-label={t.a11y.primaryNav} className="flex h-14 items-center justify-between gap-4 pl-5 pr-1.5">
          <a
            href={`/${locale}`}
            onClick={(e) => {
              if (!document.getElementById("hero")) return;
              e.preventDefault();
              scrollToTop();
            }}
            aria-label={`${c.personal.name}, ${t.a11y.backToTop}`}
            className="flex h-11 items-center whitespace-nowrap font-bold"
          >
            {c.personal.name}
          </a>

          <ul className="hidden items-center gap-6 lg:flex">
            {sectionIds.map((id) => (
              <li key={id}>
                <a href={`/${locale}#${id}`} onClick={(e) => onNav(e, id)} className="flex h-11 items-center text-[0.9375rem] font-medium hover:underline hover:decoration-2 hover:underline-offset-4">
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1 sm:gap-2">
            <LanguageSwitcher />
            <a
              href={c.personal.linkedin}
              target="_blank"
              rel="noopener noreferrer me"
              className="hidden h-11 items-center rounded-full bg-ink px-5 text-[0.9375rem] font-semibold text-paper transition-colors duration-500 hover:bg-amber hover:text-ink sm:flex"
            >
              {t.nav.cta}
            </a>
            <button
              ref={menuButton}
              type="button"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen((o) => !o)}
              className="h-11 rounded-full bg-lilac px-5 text-[0.9375rem] font-semibold lg:hidden"
            >
              {open ? t.nav.close : t.nav.menu}
            </button>
          </div>
        </nav>

        <div
          id="site-menu"
          inert={!open}
          className={cn("grid transition-[grid-template-rows] duration-700 ease-glide lg:hidden", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
        >
          <div className="min-h-0 overflow-hidden">
            <ul className="max-h-[calc(100svh-6rem)] overflow-y-auto px-5 pb-6 pt-2" data-lenis-prevent>
              {sectionIds.map((id) => (
                <li key={id}>
                  <a
                    href={`/${locale}#${id}`}
                    onClick={(e) => {
                      setOpen(false);
                      onNav(e, id);
                    }}
                    className="display block py-1.5 text-4xl leading-tight"
                  >
                    {t.nav[id]}
                  </a>
                </li>
              ))}
              <li className="mt-5">
                <a href={c.personal.linkedin} target="_blank" rel="noopener noreferrer me" className="btn-solid">
                  {t.hero.linkedin}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
}
