"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Tells a hand-drawn line when to start drawing itself: once the element is on screen and the page is ready.
 * It waits for the first frame after the page has loaded, so a phone that is still busy loading does not
 * finish the animation before anyone can see it. It plays once per page load.
 * The CSS decides whether anything animates (it does not in Reduced motion).
 */
export function useDrawIn<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    let seen = false;
    let done = false;
    let observer: IntersectionObserver | undefined;
    const start = () => {
      if (done || !seen || document.visibilityState !== "visible") return;
      done = true;
      document.removeEventListener("visibilitychange", start);
      frame = requestAnimationFrame(() => { frame = requestAnimationFrame(() => setPlaying(true)); });
    };
    document.addEventListener("visibilitychange", start);
    if (typeof IntersectionObserver === "undefined") { seen = true; start(); }
    else {
      observer = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) { seen = true; observer?.disconnect(); start(); }
      }, { threshold: 0.6 });
      observer.observe(el);
    }
    return () => { observer?.disconnect(); cancelAnimationFrame(frame); document.removeEventListener("visibilitychange", start); };
  }, []);
  return { ref, playing };
}
