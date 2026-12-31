"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/utils";

/** Plus sign that turns into a minus when open. */
export function PlusMinus({ open }: { open: boolean }) {
  return (
    <span aria-hidden className="relative block h-5 w-5 shrink-0">
      <span className="absolute left-0 top-1/2 h-0.5 w-full -translate-y-1/2 bg-current" />
      <span className={cn("absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 bg-current transition-transform duration-700 ease-glide", open && "scale-y-0")} />
    </span>
  );
}

type Props = {
  /** Button content; receives the open state. */
  summary: (open: boolean) => React.ReactNode;
  children: React.ReactNode;
  defaultOpen?: boolean;
  buttonClassName?: string;
  /** Wrap the button in a heading so the accordion shows up in the page outline. */
  heading?: "h3" | "h4";
};

/** Accordion item. Closed content stays in the HTML, so search engines can read it. */
export default function Disclosure({ summary, children, defaultOpen = false, buttonClassName, heading: Heading }: Props) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  const button = (
    <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)} className={buttonClassName}>
      {summary(open)}
    </button>
  );
  return (
    <>
      {Heading ? <Heading>{button}</Heading> : button}
      <div id={id} inert={!open} className={cn("disclosure grid transition-[grid-template-rows] duration-700 ease-glide", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
        <div className="min-h-0 overflow-hidden">{children}</div>
      </div>
    </>
  );
}
