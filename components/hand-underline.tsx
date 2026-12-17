"use client";

import { useDrawIn } from "@/components/use-draw-in";

/** The hand-drawn line and leaf under a word in a heading. It draws itself in once, like the logo's swash. */
export function HandUnderline({ children }: { children: React.ReactNode }) {
  const { ref, playing } = useDrawIn<HTMLSpanElement>();
  return <span ref={ref} className={`hand-underline hand-underline--draw${playing ? " hand-underline--play" : ""}`}>
    {children}
    <svg aria-hidden="true" viewBox="0 0 175 26" preserveAspectRatio="none" focusable="false">
      <path className="hand-underline__line" pathLength={1} d="M3 15C32 5 58 22 88 11S138 6 160 13"/>
      <path className="hand-underline__leaf" d="M158 14c2.7-10.8 12.2-16.2 23-14.9-1.4 10.8-10.8 17.6-23 14.9Z"/>
    </svg>
  </span>;
}
