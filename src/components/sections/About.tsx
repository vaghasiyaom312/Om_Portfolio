"use client";

import Image from "next/image";
import StretchTitle from "@/components/motion/StretchTitle";
import WordReveal from "@/components/motion/WordReveal";
import { useI18n } from "@/i18n/I18nProvider";

export default function About() {
  const { c, t } = useI18n();
  const a = t.about;
  const p = c.personal;

  const facts = [
    { label: a.location, value: p.location },
    { label: a.lookingFor, value: a.lookingForValue },
    { label: a.studies, value: `${c.education.degree}, HFU` },
    { label: a.languages, value: c.languages.map((l) => l.name).join(", ") },
  ];

  return (
    <section id="about" aria-labelledby="about-title" className="overflow-x-clip bg-paper">
      <div className="shell py-24 md:py-40">
        <StretchTitle id="about-title">{t.nav.about}</StretchTitle>
        <WordReveal text={a.statement} className="mt-10 max-w-[24ch] text-statement font-semibold sm:max-w-[34ch] md:mt-16" />

        <div className="mt-16 grid gap-12 md:mt-28 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <div className="relative aspect-[4/5] max-w-sm overflow-hidden rounded-[2rem]">
              <Image src={p.portrait} alt={t.a11y.portrait} fill sizes="(min-width: 1024px) 30vw, 24rem" className="object-cover" />
            </div>
          </div>
          <div className="space-y-6 text-lg leading-relaxed lg:col-span-7 lg:col-start-6">
            <p>
              {a.p1a}
              <strong className="font-bold">{a.p1b}</strong>
              {a.p1c}
            </p>
            <p>{a.p2}</p>
          </div>
        </div>

        <div className="mt-16 grid gap-12 md:mt-28 lg:grid-cols-12 lg:gap-10">
          <div className="rounded-[2rem] bg-amber p-7 md:p-9 lg:col-span-5">
            <h3 className="text-2xl font-bold leading-tight">{a.help}</h3>
            <ul className="mt-5 space-y-3">
              {c.strengths.map((s) => (
                <li key={s} className="leading-snug">{s}</li>
              ))}
            </ul>
          </div>
          <dl className="lg:col-span-7">
            {facts.map(({ label, value }) => (
              <div key={label} className="grid gap-1 border-t border-ink/25 py-4 last:border-b sm:grid-cols-[11rem_1fr] sm:gap-6">
                <dt className="text-moss">{label}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
