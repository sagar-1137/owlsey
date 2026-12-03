import React from "react";

/* Where the reference shows a tinted city photo, we draw the studio's place:
   a blueprint map tile with Surat's coordinates. Deterministic SVG only. */
export const StudioMap: React.FC = () => (
  <svg viewBox="0 0 455 170" className="c-map" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice">
    <defs>
      <pattern id="c-map-grid" width="22" height="22" patternUnits="userSpaceOnUse">
        <path d="M22 0H0V22" fill="none" stroke="#fff" strokeOpacity="0.14" />
      </pattern>
      <linearGradient id="c-map-bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#3f5cff" />
        <stop offset="1" stopColor="#0f22c9" />
      </linearGradient>
    </defs>
    <rect width="455" height="170" fill="url(#c-map-bg)" />
    <rect width="455" height="170" fill="url(#c-map-grid)" />
    {/* A river and a few roads, drawn loosely. */}
    <path d="M-10 128 C 70 110 120 140 190 118 S 300 70 360 92 S 440 120 470 96" fill="none" stroke="#9fb0ff" strokeOpacity="0.5" strokeWidth="9" />
    <path d="M40 -10 L 120 180 M 0 52 L 470 30 M 250 -10 L 300 180 M 330 -10 C 350 60 400 110 470 150" fill="none" stroke="#fff" strokeOpacity="0.28" strokeDasharray="4 5" />
    <circle cx="276" cy="72" r="30" fill="#fff" fillOpacity="0.12" />
    <circle cx="276" cy="72" r="15" fill="#fff" fillOpacity="0.22" />
    <path d="M276 52 c-8 0 -13 6 -13 13 c0 10 13 22 13 22 s13 -12 13 -22 c0 -7 -5 -13 -13 -13z" fill="#fff" />
    <circle cx="276" cy="65" r="4.5" fill="#1634ef" />
    <text x="18" y="28" fill="#fff" fontSize="12" letterSpacing="1.5">SURAT · GUJARAT · INDIA</text>
    <text x="18" y="156" fill="#fff" fillOpacity="0.75" fontSize="11" letterSpacing="1">21.17° N, 72.83° E</text>
  </svg>
);
