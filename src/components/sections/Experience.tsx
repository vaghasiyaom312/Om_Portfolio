"use client";

import Image from "next/image";
import StretchTitle from "@/components/motion/StretchTitle";
import Disclosure, { PlusMinus } from "@/components/ui/Disclosure";
import { useI18n } from "@/i18n/I18nProvider";

export default function Experience() {
  const { c, t } = useI18n();

  return (
    <section id="experience" aria-labelledby="experience-title" className="overflow-x-clip bg-ink text-paper">
      <div className="shell py-24 md:py-40">
        <StretchTitle id="experience-title" className="text-lilac">{t.nav.experience}</StretchTitle>
        <p className="mt-8 max-w-[60ch] text-lg">{t.experience.description}</p>

        <ol className="mt-16 md:mt-24">
          {c.experiences.map((exp, i) => (
            <li key={exp.id} className="group grid gap-4 border-t border-fern/40 py-10 last:border-b md:grid-cols-12 md:gap-10 md:py-14">
              <p className="whitespace-nowrap text-fern md:col-span-3">{exp.duration}</p>
              <div className="md:col-span-9">
                <h3 className="display stretch text-[1.75rem] leading-[1.05] tracking-[-0.02em] md:text-[clamp(2rem,3.4vw,3.25rem)]">{exp.role}</h3>
                <div className="mt-5 flex items-center gap-4">
                  <Image src={exp.logo} alt="" width={80} height={80} unoptimized className="h-14 w-14 shrink-0 rounded-lg border border-fern/40" />
                  <div>
                    <p className="text-lg text-lilac">
                      {exp.company}, {exp.location}
                    </p>
                    <p className="text-fern">{exp.type}</p>
                  </div>
                </div>
                <p className="mt-6 max-w-[62ch] text-lg">{exp.summary}</p>
                <div className="mt-4 max-w-[62ch]">
                  <Disclosure
                    defaultOpen={i === 0}
                    buttonClassName="flex min-h-[3rem] items-center gap-3 font-semibold text-lilac"
                    summary={(open) => (
                      <>
                        <PlusMinus open={open} />
                        {t.experience.details}
                      </>
                    )}
                  >
                    <ul className="list-disc space-y-3 pb-2 pl-5 pt-3 marker:text-fern">
                      {exp.description.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </Disclosure>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
