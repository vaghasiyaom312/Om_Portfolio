"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { CalendarClock, ClipboardList, Hourglass, RefreshCw } from "lucide-react";
import Disclosure, { PlusMinus } from "@/components/ui/Disclosure";
import { useI18n } from "@/i18n/I18nProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { Project } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const glide = [0.22, 1, 0.36, 1] as const;

/** Waste under both rotation rules. Totals from StockSense (dashboard/data.js). */
function Rotation() {
  const { locale, t } = useI18n();
  const d = t.projects.rotation;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const euro = new Intl.NumberFormat(locale === "de" ? "de-DE" : "en-IE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
  const rows = [
    { name: d.fifo, value: 261, className: "bg-amber" },
    { name: d.lifo, value: 1967, className: "border-2 border-paper" },
  ];
  return (
    <figure ref={ref}>
      <figcaption className="font-semibold">{d.label}</figcaption>
      <div className="mt-6 space-y-7">
        {rows.map((r) => (
          <div key={r.name}>
            <div className="flex items-baseline justify-between gap-4">
              <span>{r.name}</span>
              <span className="display whitespace-nowrap text-3xl tabular-nums md:text-4xl">{euro.format(r.value)}</span>
            </div>
            <motion.div
              aria-hidden
              className={cn("mt-2 h-12 origin-left rounded-xl", r.className)}
              style={{ width: `${(r.value / 1967) * 100}%` }}
              initial={false}
              animate={{ scaleX: inView ? 1 : 0.02 }}
              transition={{ duration: 2.2, ease: glide }}
            />
          </div>
        ))}
      </div>
      <p className="mt-6 text-fern">{d.note}</p>
    </figure>
  );
}

/** The routine behind the result, joined by a line that draws itself. */
function Routine() {
  const { t } = useI18n();
  const d = t.projects.steps;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  return (
    <figure ref={ref}>
      <figcaption className="font-semibold">{d.label}</figcaption>
      <ul className="relative mt-5">
        <motion.span
          aria-hidden
          className="absolute bottom-7 left-[1.4375rem] top-7 w-0.5 origin-top bg-ink"
          initial={false}
          animate={{ scaleY: inView ? 1 : 0 }}
          transition={{ duration: 2.6, ease: glide }}
        />
        {d.items.map((item, i) => {
          const Icon = icons[i];
          return (
            <li key={item} className="relative flex items-center gap-4 py-2">
              <span className="z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink text-lilac">
                <Icon size={20} aria-hidden />
              </span>
              <span className="flex-1 border-b border-ink/30 py-3 text-lg font-semibold">{item}</span>
            </li>
          );
        })}
      </ul>
    </figure>
  );
}

const icons = [RefreshCw, ClipboardList, CalendarClock, Hourglass];

const looks: Record<string, { panel: string; muted: string; button: string; Visual: () => React.ReactNode }> = {
  stocksense: { panel: "bg-ink text-paper", muted: "text-fern", button: "border-paper hover:bg-paper hover:text-ink", Visual: Rotation },
  waste: { panel: "bg-lilac text-ink", muted: "text-ink", button: "", Visual: Routine },
};

/** Sticks while the next panel slides over it. Panels taller than the screen scroll to their end first. */
function Panel({ project, last }: { project: Project; last: boolean }) {
  const { t } = useI18n();
  const { panel, muted, button, Visual } = looks[project.id];
  const outer = useRef<HTMLDivElement>(null);
  const [top, setTop] = useState(0);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: outer, offset: ["end end", "end start"] });
  const scale = useTransform(scrollYProgress, (v) => (last || reduced ? 1 : 1 - v * 0.07));

  useEffect(() => {
    const el = outer.current;
    if (!el) return;
    const measure = () => setTop(Math.min(12, window.innerHeight - el.offsetHeight - 12));
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <div ref={outer} className="sticky pb-4" style={{ top }}>
      <motion.article style={{ scale }} className={cn("flex origin-top flex-col justify-between rounded-[2rem] px-5 py-10 md:min-h-[78svh] md:rounded-[2.5rem] md:px-12 md:py-16", panel)}>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <h3 className="display text-[clamp(2.4rem,6.4vw,6rem)] leading-[0.95] tracking-[-0.03em]">{project.name}</h3>
            <p className="mt-5 max-w-[34ch] text-xl font-semibold leading-snug md:text-2xl">{project.subtitle}</p>
            <p className="mt-6 max-w-[62ch]">{project.description}</p>
            {project.links.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-3">
                {project.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={cn("btn-line", button)}>
                    {l.label}
                  </a>
                ))}
              </div>
            )}
            {project.features.length > 0 && (
              <div className="mt-8 max-w-[62ch] border-y border-current">
                <Disclosure
                  buttonClassName="flex min-h-[3.5rem] w-full items-center justify-between gap-4 text-left font-semibold"
                  summary={(open) => (
                    <>
                      {t.projects.keyFeatures}
                      <PlusMinus open={open} />
                    </>
                  )}
                >
                  <ul className="space-y-3 pb-6">
                    {project.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </Disclosure>
              </div>
            )}
          </div>
          <div className="lg:col-span-5 lg:pl-6">
            <Visual />
          </div>
        </div>
        <p className={cn("mt-10", muted)}>
          {[project.context, project.tech.join(", ")].filter(Boolean).join(". ")}
        </p>
      </motion.article>
    </div>
  );
}

export default function FeaturedProjects() {
  const { c } = useI18n();
  const items = c.projects;
  return (
    <div className="px-2 md:px-4">
      {items.map((p, i) => (
        <Panel key={p.id} project={p} last={i === items.length - 1} />
      ))}
    </div>
  );
}
