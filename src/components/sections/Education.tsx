"use client";

import StretchTitle from "@/components/motion/StretchTitle";
import { useI18n } from "@/i18n/I18nProvider";

export default function Education() {
  const { c, t } = useI18n();
  const e = t.education;
  const edu = c.education;

  return (
    <section id="education" aria-labelledby="education-title" className="overflow-x-clip bg-paper">
      <div className="shell pb-24 md:pb-40">
        <StretchTitle id="education-title">{t.nav.education}</StretchTitle>
        <p className="mt-8 max-w-[60ch] text-lg">{e.description}</p>

        <article className="mt-14 grid gap-6 rounded-[2rem] bg-lilac p-7 md:mt-20 md:p-10 lg:grid-cols-2 lg:gap-10">
          <div>
            <p>{edu.status}</p>
            <h3 className="mt-4 text-2xl font-bold leading-tight md:text-3xl">{edu.degree}</h3>
            <p className="mt-3 font-medium">
              <a href={edu.institutionUrl} target="_blank" rel="noopener noreferrer" className="link">{edu.institution}</a>
            </p>
          </div>
          <p className="max-w-[48ch] self-end text-lg">{edu.note}</p>
        </article>

        <div className="mt-20 grid gap-16 lg:grid-cols-2 lg:gap-16">
          <div>
            <h3 className="text-2xl font-bold md:text-3xl">{e.languages}</h3>
            <ul className="mt-6">
              {c.languages.map((lang) => (
                <li key={lang.code} className="flex flex-wrap items-baseline justify-between gap-x-4 border-t border-ink/25 py-4 last:border-b">
                  <span className="text-lg font-bold">{lang.name}</span>
                  <span className="text-moss">{lang.level}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-2xl font-bold md:text-3xl">{e.certifications}</h3>
            <ul className="mt-6">
              {c.certifications.map((cert) => (
                <li key={cert.name} className="flex items-baseline justify-between gap-6 border-t border-ink/25 py-4 last:border-b">
                  <span>
                    <span className="block text-lg font-bold leading-snug">{cert.name}</span>
                    <span className="text-moss">{cert.issuer}</span>
                  </span>
                  <span className="whitespace-nowrap text-moss">{cert.date}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
