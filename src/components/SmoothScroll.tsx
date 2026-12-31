"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/** Lower = slower, longer glide. 0.1 is the Lenis default. */
const LERP = 0.05;

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();

  useEffect(() => {
    // Touch devices keep native scrolling: Lenis leaves it alone anyway, and its
    // non-passive touch listeners interfere with iOS Safari.
    if (reduced || window.matchMedia("(hover: none) and (pointer: coarse)").matches) return;

    const lenis = new Lenis({ lerp: LERP, wheelMultiplier: 0.9, autoRaf: true });
    window.__lenis = lenis;
    return () => {
      lenis.destroy();
      delete window.__lenis;
    };
  }, [reduced]);

  return <>{children}</>;
}
