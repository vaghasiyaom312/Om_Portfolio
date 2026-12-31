"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useScroll, useSpring, useTransform } from "framer-motion";
import { Package, Pause, Play } from "lucide-react";
import StretchName from "@/components/motion/StretchName";
import { useI18n } from "@/i18n/I18nProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn, scrollToSection } from "@/lib/utils";

const SLOTS = 5;
const STEP_MS = 2200;
const glide = [0.22, 1, 0.36, 1] as const;

/** Boxes move through a shelf: the oldest leaves on the right, a new one joins on the left. */
function Shelf({ running }: { running: boolean }) {
  const [first, setFirst] = useState(1);

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setFirst((n) => n + 1), STEP_MS);
    return () => clearInterval(timer);
  }, [running]);

  return (
    <div className="relative h-[clamp(4.5rem,17vw,15rem)] overflow-hidden border-b-4 border-lilac">
      <AnimatePresence initial={false}>
        {Array.from({ length: SLOTS }, (_, i) => first + i).map((id, i) => (
          <motion.div
            key={id}
            className="absolute inset-y-0 w-1/5 px-1 md:px-2.5"
            initial={{ left: "-20%" }}
            animate={{ left: `${(SLOTS - 1 - i) * 20}%` }}
            exit={{ left: "100%" }}
            transition={{ duration: 1.3, ease: glide }}
          >
            <div className={cn("flex h-full flex-col justify-between rounded-t-xl p-2 transition-colors duration-1000 md:rounded-t-3xl md:p-5", i === 0 ? "bg-amber text-ink" : "bg-lilac text-ink")}>
              <Package className="h-5 w-5 md:h-9 md:w-9" strokeWidth={1.75} />
              <span className="display text-xl leading-none tabular-nums md:text-5xl">{id}</span>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

/** Starts as an inset frame and slowly opens to the full viewport. */
function StockFlow() {
  const { t } = useI18n();
  const h = t.hero;
  const wrap = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const visible = useInView(wrap);
  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start end", "start start"] });
  const p = useSpring(scrollYProgress, { stiffness: 60, damping: 24, restDelta: 0.001 });
  const clipPath = useTransform(p, (v) => {
    const rest = reduced ? 0 : Math.max(0, 1 - v);
    return `inset(0% ${(rest * 22).toFixed(2)}% 0% ${(rest * 22).toFixed(2)}% round ${(rest * 40).toFixed(1)}px)`;
  });
  const width = useTransform(p, (v) => `"wdth" ${reduced ? 110 : (62 + Math.min(1, Math.max(0, v)) * 48).toFixed(2)}`);

  return (
    <div ref={wrap} className="relative h-[72svh] md:h-[150svh]">
      <div className="sticky top-0 h-[72svh] md:h-svh">
        <motion.div style={{ clipPath }} className="relative h-full overflow-hidden bg-ink text-paper">
          <div className="shell flex h-full flex-col justify-center gap-10 pb-16 md:gap-16">
            <motion.p className="display text-center text-[clamp(1.75rem,8vw,8rem)] leading-[0.95] tracking-[-0.03em] text-lilac" style={{ fontVariationSettings: width }}>
              {h.flowTitle}
            </motion.p>
            <div role="img" aria-label={t.a11y.flow}>
              <Shelf running={visible && !paused && !reduced} />
              <div className="mt-3 flex justify-between gap-4 text-fern md:text-xl">
                <span>{h.newest}</span>
                <span className="text-amber">{h.oldest}</span>
              </div>
            </div>
          </div>
          {!reduced && (
            <button
              type="button"
              onClick={() => setPaused((v) => !v)}
              className="absolute bottom-5 left-1/2 flex h-12 -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-paper px-5 font-semibold text-ink transition-colors duration-500 hover:bg-amber md:bottom-8"
            >
              {paused ? <Play size={18} aria-hidden /> : <Pause size={18} aria-hidden />}
              {paused ? h.play : h.pause}
            </button>
          )}
        </motion.div>
      </div>
    </div>
  );
}

export default function Hero() {
  const { c, t } = useI18n();
  const p = c.personal;
  const h = t.hero;

  return (
    <>
      <section id="hero" aria-label={p.name} className="overflow-x-clip bg-lilac">
        <div className="shell pb-14 pt-28 md:pb-16 md:pt-36">
          <h1 className="display text-name text-ink md:text-name-wide">
            <StretchName words={[p.firstName, p.lastName]} />
          </h1>

          <div className="mt-10 grid gap-8 md:mt-14 lg:grid-cols-12 lg:gap-10">
            <p className="max-w-[46rem] text-lg leading-relaxed md:text-xl md:leading-relaxed lg:col-span-7">
              {h.intro.a}
              <strong className="font-bold">{h.intro.b}</strong>
              {h.intro.c}
            </p>
            <div className="lg:col-span-5 lg:justify-self-end">
              <div className="flex flex-wrap gap-3">
                <button type="button" onClick={() => scrollToSection("projects")} className="btn-solid">
                  {h.viewProjects}
                </button>
                <a href={p.linkedin} target="_blank" rel="noopener noreferrer me" className="btn-line">
                  {h.linkedin}
                </a>
              </div>
              <p className="mt-5 max-w-md">{h.looking}</p>
            </div>
          </div>
        </div>
      </section>
      <div className="-mt-px bg-gradient-to-b from-lilac from-50% to-paper to-50%">
        <StockFlow />
      </div>
    </>
  );
}
