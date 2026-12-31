import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";
import type Lenis from "lenis";

declare global {
  interface Window {
    /** Active smooth-scroll instance; absent on touch devices and with reduced motion. */
    __lenis?: Lenis;
  }
}

/* Custom font sizes, so they are not mistaken for text colours. */
const twMerge = extendTailwindMerge({ extend: { classGroups: { "font-size": [{ text: ["name", "name-wide", "title", "statement"] }] } } });

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function scrollToTarget(target: HTMLElement | number) {
  if (window.__lenis) {
    window.__lenis.scrollTo(target, { duration: 2.2, easing: easeInOut });
    return;
  }
  const top = typeof target === "number" ? target : target.getBoundingClientRect().top + window.scrollY;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
}

export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) scrollToTarget(el);
}

export function scrollToTop() {
  scrollToTarget(0);
}
