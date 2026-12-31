"use client";

import { useI18n } from "@/i18n/I18nProvider";
import { sectionIds, useSectionNav } from "@/components/Navbar";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default function Footer() {
  const { locale, c, t } = useI18n();
  const p = c.personal;
  const f = t.footer;
  const onNav = useSectionNav();
  const repos = c.projects.flatMap((proj) => proj.links.filter((l) => l.href.startsWith("https://github.com/")).map((l) => ({ name: proj.name, href: l.href })));

  const linkClass = "inline-flex min-h-[2.5rem] items-center hover:underline hover:decoration-2 hover:underline-offset-4";

  return (
    <footer className="bg-ink text-paper">
      <div className="shell pb-10 pt-20 md:pt-28">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="sm:col-span-2 lg:col-span-5">
            <p className="max-w-[34ch] text-2xl font-semibold leading-snug">{p.headline}.</p>
            <a href={p.linkedin} target="_blank" rel="noopener noreferrer me" className="btn mt-8 border-paper hover:bg-paper hover:text-ink">
              {t.hero.linkedin}
            </a>
          </div>
          <nav aria-label={t.a11y.footerNav} className="lg:col-span-3">
            <h2 className="text-fern">{f.sections}</h2>
            <ul className="mt-2">
              {sectionIds.map((id) => (
                <li key={id}>
                  <a href={`/${locale}#${id}`} onClick={(e) => onNav(e, id)} className={linkClass}>{t.nav[id]}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="lg:col-span-4">
            <h2 className="text-fern">{f.elsewhere}</h2>
            <ul className="mt-2">
              <li><a href={p.linkedin} target="_blank" rel="noopener noreferrer me" className={linkClass}>LinkedIn</a></li>
              <li><a href={p.github} target="_blank" rel="noopener noreferrer me" className={linkClass}>GitHub</a></li>
              {repos.map((r) => (
                <li key={r.href}><a href={r.href} target="_blank" rel="noopener noreferrer" className={linkClass}>{r.name} (GitHub)</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-fern/40 pt-6 text-fern">
          <p>© {new Date().getFullYear()} {p.name}</p>
          <div className="flex flex-wrap items-center gap-x-6">
            <a href={`/${locale}/datenschutz`} className={linkClass}>{f.privacy}</a>
            <LanguageSwitcher className="-mr-2" />
          </div>
        </div>
      </div>
    </footer>
  );
}
