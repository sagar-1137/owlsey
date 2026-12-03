"use client";

import React, { useEffect, useRef } from "react";

/**
 * Slow silk folds behind the hero, drawn in SVG (no video, no raster). Each
 * fold morphs between three fixed shapes, so it looks the same on every
 * visit. A soft dark band above each fold's edge reads as the crease shadow.
 * Animation pauses off-screen and stays still under reduced motion.
 */
type Fold = { id: string; shapes: string[]; dur: string; from: string; to: string };

const ease = "0.45 0 0.55 1";

const folds: Fold[] = [
  {
    id: "back",
    dur: "26s",
    from: "#4462ff",
    to: "#1b34f0",
    shapes: [
      "M -200 300 C 100 180 300 150 470 240 C 640 330 820 380 1020 520 C 1220 660 1380 820 1640 900 L 1640 1100 L -200 1100 Z",
      "M -200 340 C 120 220 330 210 510 280 C 690 350 870 430 1070 570 C 1270 710 1410 800 1640 850 L 1640 1100 L -200 1100 Z",
      "M -200 270 C 80 200 270 120 430 200 C 610 290 790 350 980 480 C 1190 630 1350 850 1640 930 L 1640 1100 L -200 1100 Z",
    ],
  },
  {
    id: "mid",
    dur: "21s",
    from: "#2d49ff",
    to: "#1428e6",
    shapes: [
      "M -200 520 C 150 400 380 380 600 470 C 820 560 980 700 1120 820 C 1220 900 1300 1000 1400 1100 L -200 1100 Z",
      "M -200 570 C 170 440 430 430 650 510 C 860 600 1020 740 1160 860 C 1260 940 1340 1020 1430 1100 L -200 1100 Z",
      "M -200 490 C 130 390 340 340 560 430 C 790 530 940 670 1080 790 C 1190 880 1270 990 1370 1100 L -200 1100 Z",
    ],
  },
  {
    id: "front",
    dur: "17s",
    from: "#1d37f2",
    to: "#0d1dc8",
    shapes: [
      "M -200 700 C 120 620 320 630 500 720 C 660 800 780 940 880 1100 L -200 1100 Z",
      "M -200 750 C 140 660 370 670 550 760 C 710 840 830 970 930 1100 L -200 1100 Z",
      "M -200 670 C 100 600 290 590 460 680 C 620 760 740 910 840 1100 L -200 1100 Z",
    ],
  },
];

const Morph: React.FC<{ fold: Fold }> = ({ fold }) => (
  <animate
    attributeName="d"
    dur={fold.dur}
    repeatCount="indefinite"
    calcMode="spline"
    keyTimes="0;0.33;0.66;1"
    keySplines={`${ease};${ease};${ease}`}
    values={[...fold.shapes, fold.shapes[0]].join(";")}
  />
);

export const HeroWave: React.FC = () => {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = true;
    const sync = () => (visible && !reduce.matches ? svg.unpauseAnimations() : svg.pauseAnimations());
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(svg);
    reduce.addEventListener("change", sync);
    sync();
    return () => {
      observer.disconnect();
      reduce.removeEventListener("change", sync);
    };
  }, []);

  return (
    <svg ref={ref} className="s-hero-wave" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        {folds.map((fold) => (
          <linearGradient key={fold.id} id={`wave-${fold.id}`} x1="0" y1="0" x2="0.35" y2="1">
            <stop offset="0" stopColor={fold.from} />
            <stop offset="0.55" stopColor={fold.to} />
          </linearGradient>
        ))}
        <filter id="wave-crease" x="-10%" y="-20%" width="120%" height="140%">
          <feGaussianBlur stdDeviation="16" />
        </filter>
        <filter id="wave-sheen" x="-10%" y="-20%" width="120%" height="140%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>

      {folds.map((fold) => (
        <g key={fold.id}>
          {/* Crease shadow just above the fold's edge. */}
          <path d={fold.shapes[0]} fill="#050c8a" opacity="0.55" transform="translate(0 -14)" filter="url(#wave-crease)">
            <Morph fold={fold} />
          </path>
          <path d={fold.shapes[0]} fill={`url(#wave-${fold.id})`}>
            <Morph fold={fold} />
          </path>
          {/* Thin light along the edge, like silk catching the light. */}
          <path d={fold.shapes[0]} fill="none" stroke="#9fb0ff" strokeOpacity="0.35" strokeWidth="2" filter="url(#wave-sheen)">
            <Morph fold={fold} />
          </path>
        </g>
      ))}
    </svg>
  );
};
