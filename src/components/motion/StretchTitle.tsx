"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

/** Section heading whose letters widen from condensed to extended as it scrolls into view. */
export default function StretchTitle({ id, children, className }: { id: string; children: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 30%"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 50, damping: 22, restDelta: 0.001 });
  const width = useTransform(smooth, (v) => `"wdth" ${reduced ? 125 : (62 + Math.min(1, Math.max(0, v)) * 63).toFixed(2)}`);

  return (
    <motion.h2 ref={ref} id={id} className={cn("display whitespace-nowrap text-title", className)} style={{ fontVariationSettings: width }}>
      {children}
    </motion.h2>
  );
}
