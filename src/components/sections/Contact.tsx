"use client";

import { ArrowUpRight } from "lucide-react";
import StretchTitle from "@/components/motion/StretchTitle";
import { useI18n } from "@/i18n/I18nProvider";

export default function Contact() {
  const { c, t } = useI18n();
  const k = t.contact;
  const channels = [
    { name: "LinkedIn", action: k.linkedin, href: c.personal.linkedin },
    { name: "GitHub", action: k.github, href: c.personal.github },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="overflow-x-clip bg-amber">
      <div className="shell py-24 md:py-40">
        <StretchTitle id="contact-title">{k.title}</StretchTitle>
        <div className="mt-12 grid gap-6 md:mt-20 lg:grid-cols-12 lg:gap-10">
          <p className="max-w-[24ch] text-2xl font-bold leading-snug md:text-4xl lg:col-span-6">{k.lead}</p>
          <p className="max-w-[48ch] text-lg lg:col-span-6">{k.body}</p>
        </div>
        <ul className="mt-14 md:mt-24">
          {channels.map(({ name, action, href }) => (
            <li key={name} className="border-t-2 border-ink last:border-b-2">
              <a href={href} target="_blank" rel="noopener noreferrer me" className="group flex items-center justify-between gap-6 py-6 md:py-9">
                <span className="display stretch text-[clamp(2.4rem,8vw,7rem)] leading-none tracking-[-0.03em]">{name}</span>
                <span className="flex shrink-0 items-center gap-3 text-lg font-semibold">
                  <span className="hidden sm:inline">{action}</span>
                  <ArrowUpRight aria-hidden className="h-8 w-8 transition-transform duration-700 ease-glide group-hover:-translate-y-1 group-hover:translate-x-1 md:h-12 md:w-12" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
