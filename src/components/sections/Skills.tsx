"use client";

import StretchTitle from "@/components/motion/StretchTitle";
import { useI18n } from "@/i18n/I18nProvider";

export default function Skills() {
  const { c, t } = useI18n();
  const rows = c.skillGroups;

  return (
    <section id="skills" aria-labelledby="skills-title" className="overflow-x-clip bg-paper">
      <div className="shell py-24 md:py-40">
        <StretchTitle id="skills-title">{t.nav.skills}</StretchTitle>
        <p className="mt-8 max-w-[60ch] text-lg">{t.skills.description}</p>
        <dl className="mt-16 md:mt-24">
          {rows.map((row) => (
            <div key={row.id} className="group grid gap-3 border-t border-ink/25 py-7 last:border-b md:grid-cols-12 md:gap-10 md:py-9">
              <dt className="display stretch text-[1.75rem] leading-none tracking-[-0.02em] md:col-span-5 md:text-[clamp(1.75rem,2.7vw,2.6rem)]">{row.label}</dt>
              <dd className="md:col-span-7">
                <ul className="flex flex-wrap gap-x-6 gap-y-2 text-lg">
                  {row.skills.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
