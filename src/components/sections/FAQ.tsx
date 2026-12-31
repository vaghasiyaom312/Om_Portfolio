"use client";

import StretchTitle from "@/components/motion/StretchTitle";
import Disclosure, { PlusMinus } from "@/components/ui/Disclosure";
import { useI18n } from "@/i18n/I18nProvider";

export default function FAQ() {
  const { c, t } = useI18n();
  return (
    <section id="faq" aria-labelledby="faq-title" className="overflow-x-clip bg-lilac">
      <div className="shell py-24 md:py-40">
        <StretchTitle id="faq-title">{t.faq.title}</StretchTitle>
        <p className="mt-8 max-w-[60ch] text-lg">{t.faq.description}</p>
        <ul className="mt-14 md:mt-20">
          {c.faqs.map((f, i) => (
            <li key={f.question} className="border-t border-ink/30 last:border-b">
              <Disclosure
                heading="h3"
                defaultOpen={i === 0}
                buttonClassName="flex w-full items-center justify-between gap-6 py-5 text-left text-xl font-bold leading-snug md:py-7 md:text-2xl"
                summary={(open) => (
                  <>
                    {f.question}
                    <PlusMinus open={open} />
                  </>
                )}
              >
                <p className="max-w-[68ch] pb-8 text-lg">{f.answer}</p>
              </Disclosure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
