"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Index state for a looping one-up slider: prev/next/goTo, optional autoplay
 * (paused under reduced motion and while hovered), and pointer swipes.
 */
export function useSlider(count: number, { autoplay = 0 }: { autoplay?: number } = {}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const startX = useRef<number | null>(null);

  const goTo = useCallback((next: number) => setIndex(((next % count) + count) % count), [count]);
  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count]);

  useEffect(() => {
    if (!autoplay || paused || count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(next, autoplay);
    return () => window.clearTimeout(id);
  }, [autoplay, paused, index, next, count]);

  const bind = {
    onPointerDown: (event: React.PointerEvent) => {
      startX.current = event.clientX;
    },
    onPointerUp: (event: React.PointerEvent) => {
      if (startX.current === null) return;
      const dx = event.clientX - startX.current;
      startX.current = null;
      if (Math.abs(dx) > 40) (dx < 0 ? next : prev)();
    },
    onPointerLeave: () => {
      startX.current = null;
      setPaused(false);
    },
    onPointerEnter: () => setPaused(true),
  };

  return { index, goTo, next, prev, bind };
}
