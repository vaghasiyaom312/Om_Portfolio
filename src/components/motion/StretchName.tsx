"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const NARROW = 62;
const REST = 100;
const WIDE = 125;
const INTRO_MS = 2800;

const gauss = (distance: number, spread: number) => Math.exp(-(distance * distance) / (2 * spread * spread));

/**
 * The name, set letter by letter in a variable font. On load a wave runs through
 * the letters and opens them up; afterwards they widen around the pointer.
 */
export default function StretchName({ words }: { words: string[] }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const letters = Array.from(root.querySelectorAll<HTMLElement>("[data-letter]"));
    const set = (el: HTMLElement, w: number) => {
      el.style.fontVariationSettings = `"wdth" ${w.toFixed(2)}`;
    };
    if (reduced) {
      letters.forEach((el) => set(el, REST));
      return;
    }

    const widths = letters.map(() => NARROW);
    let pointer: { x: number; y: number } | null = null;
    let start: number | null = null;
    let last = 0;
    let frame = 0;

    const tick = (now: number) => {
      start ??= now;
      // Time-based easing: same speed at any frame rate (0.07 per frame at 60 fps).
      const ease = 1 - Math.pow(0.93, (last ? Math.min(now - last, 250) : 16.7) / 16.7);
      last = now;
      const intro = Math.min(1, (now - start) / INTRO_MS);
      const wave = -0.25 + intro * 1.5;
      const boxes = pointer ? letters.map((el) => el.getBoundingClientRect()) : null;
      let moving = intro < 1;

      const targets = letters.map((_, i) => {
        const pos = i / (letters.length - 1);
        const base = intro < 1 ? (pos < wave ? REST : NARROW) + gauss(pos - wave, 0.14) * (WIDE - REST) : REST;
        if (!pointer || !boxes) return base;
        const b = boxes[i];
        const d = Math.hypot(pointer.x - (b.left + b.width / 2), pointer.y - (b.top + b.height / 2));
        return base + gauss(d, b.height * 0.9) * (WIDE - base);
      });

      letters.forEach((el, i) => {
        const delta = targets[i] - widths[i];
        if (Math.abs(delta) > 0.05) moving = true;
        widths[i] += delta * ease;
        set(el, widths[i]);
      });
      if (!moving) last = 0;
      frame = moving ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer = { x: e.clientX, y: e.clientY };
      wake();
    };
    const onLeave = () => {
      pointer = null;
      wake();
    };

    const area = root.closest("section") ?? root;
    area.addEventListener("pointermove", onMove as EventListener);
    area.addEventListener("pointerleave", onLeave);
    wake();
    return () => {
      cancelAnimationFrame(frame);
      area.removeEventListener("pointermove", onMove as EventListener);
      area.removeEventListener("pointerleave", onLeave);
    };
  }, [reduced]);

  return (
    <>
      <span className="sr-only">{words.join(" ")}</span>
      <span ref={ref} aria-hidden className="flex flex-col md:flex-row md:gap-[0.22em]">
        {words.map((word) => (
          <span key={word} className="flex">
            {word.split("").map((ch, i) => (
              /* Drawn with CSS so the heading's text contains the name only once. */
              <span key={i} data-letter={ch} className="before:content-[attr(data-letter)]" style={{ fontVariationSettings: `"wdth" ${NARROW}` }} />
            ))}
          </span>
        ))}
      </span>
    </>
  );
}
