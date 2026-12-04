// Builds the animated logo files from the generated wordmark paths in
// src/components/common/OwlseyLogo.tsx, so they stay in step with the logo:
//   node scripts/logo-motion.mjs
// Writes to public/logos/:
//   owlsey-logo-animated.svg        wordmark, ink letters (light surfaces)
//   owlsey-logo-animated-white.svg  wordmark, white letters + white eye (dark/blue)
//   owlsey-mark-animated.svg        square "o" mark on ink (app icon, avatars)
//   owlsey-mark-animated-blue.svg   square "o" mark on brand blue
// Motion: letters rise in one by one, the logo-colour triangles pop, the eye
// quarter sweeps into the "o" and the full stop drops in; then the eye blinks
// every few seconds. Reduced motion shows the finished logo, still.
import { readFileSync, writeFileSync } from "node:fs";

const src = readFileSync(new URL("../src/components/common/OwlseyLogo.tsx", import.meta.url), "utf8");
const INK = src.match(/const INK = "([^"]+)"/)[1];
const ACCENTS = [...src.matchAll(/\["(#[0-9a-f]{6})", "([^"]+)"\]/g)].map((m) => ({ fill: m[1], d: m[2] }));
if (ACCENTS.length !== 7) throw new Error(`expected 7 accent paths, found ${ACCENTS.length}`);

// The letters are one compound path; split it into sub-paths and group them
// by letter (by where each sub-path starts on the x axis).
const subpaths = INK.split(/(?=M)/).filter(Boolean);
const LETTERS = [
  ["o", 0, 110],
  ["w", 110, 285],
  ["l", 285, 322],
  ["s", 322, 395],
  ["e", 395, 515],
  ["y", 515, 700],
];
const letterOf = (d) => {
  const x = parseFloat(d.slice(1));
  return LETTERS.find(([, a, b]) => x >= a && x < b)[0];
};
const groups = LETTERS.map(([name]) => ({ name, d: subpaths.filter((p) => letterOf(p) === name).join("") }));

const BLUE = "#103cfd";
const INK_COLOUR = "#0f1112";
const EASE = "cubic-bezier(.2,.8,.2,1)";
const POP = "cubic-bezier(.34,1.56,.64,1)";

const css = ({ letters = true } = {}) => `
  .l,.t,.q,.dot{transform-box:fill-box}
  .l{animation:rise .6s ${EASE} both}
  .t{transform-origin:50% 50%;animation:pop .45s ${POP} both}
  .q{transform-origin:0% 100%;animation:sweep .7s ${EASE} both, blink 7s 2.4s ease-in-out infinite}
  .dot{transform-origin:50% 50%;animation:drop .6s ${POP} both, blink 7s 2.5s ease-in-out infinite}
  @keyframes rise{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:none}}
  @keyframes pop{from{opacity:0;transform:scale(0)}to{opacity:1;transform:none}}
  @keyframes sweep{from{opacity:0;transform:rotate(-90deg) scale(.4)}to{opacity:1;transform:none}}
  @keyframes drop{from{opacity:0;transform:translateY(-60px)}to{opacity:1;transform:none}}
  @keyframes blink{0%,94%,100%{transform:none}97%{transform:scaleY(.12)}}
  @media (prefers-reduced-motion:reduce){.l,.t,.q,.dot{animation:none}}${letters ? "" : ""}`;

const wordmark = ({ letterFill, eyeFill }) => {
  const letterPaths = groups
    .map((g, i) => `<path class="l" style="animation-delay:${(i * 0.08).toFixed(2)}s" fill="${letterFill}" d="${g.d}"/>`)
    .join("");
  const [eye, ...rest] = ACCENTS;
  const dot = rest.pop();
  const triangles = rest
    .map((a, i) => `<path class="t" style="animation-delay:${(0.55 + i * 0.09).toFixed(2)}s" fill="${a.fill}" fill-rule="evenodd" d="${a.d}"/>`)
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-2 6 679 210" width="679" height="210" role="img" aria-label="Owlsey"><title>Owlsey</title><style>${css()}</style>${letterPaths}${triangles}<path class="q" style="animation-delay:.35s,2.4s" fill="${eyeFill}" fill-rule="evenodd" d="${eye.d}"/><path class="dot" style="animation-delay:1.1s,2.5s" fill="${eyeFill}" fill-rule="evenodd" d="${dot.d}"/></svg>\n`;
};

const mark = ({ bg }) => {
  const o = groups[0].d;
  const eye = ACCENTS[0];
  const eyeFill = bg === BLUE ? "#ffffff" : BLUE;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-22 38 148 148" width="512" height="512" role="img" aria-label="Owlsey"><title>Owlsey</title><style>
  .ring,.q{transform-box:fill-box}
  .ring{transform-origin:50% 50%;animation:ring .7s cubic-bezier(.34,1.56,.64,1) both}
  .q{transform-origin:0% 100%;animation:sweep .7s ${EASE} .45s both, blink 6s 2s ease-in-out infinite}
  @keyframes ring{from{opacity:0;transform:scale(.55) rotate(-60deg)}to{opacity:1;transform:none}}
  @keyframes sweep{from{opacity:0;transform:rotate(-90deg) scale(.4)}to{opacity:1;transform:none}}
  @keyframes blink{0%,93%,100%{transform:none}96.5%{transform:scaleY(.12)}}
  @media (prefers-reduced-motion:reduce){.ring,.q{animation:none}}
</style><rect x="-22" y="38" width="148" height="148" rx="30" fill="${bg}"/><path class="ring" fill="#ffffff" d="${o}"/><path class="q" fill="${eyeFill}" fill-rule="evenodd" d="${eye.d}"/></svg>\n`;
};

const out = (name, svg) => writeFileSync(new URL(`../public/logos/${name}`, import.meta.url), svg);
out("owlsey-logo-animated.svg", wordmark({ letterFill: INK_COLOUR, eyeFill: BLUE }));
out("owlsey-logo-animated-white.svg", wordmark({ letterFill: "#ffffff", eyeFill: "#ffffff" }));
out("owlsey-mark-animated.svg", mark({ bg: INK_COLOUR }));
out("owlsey-mark-animated-blue.svg", mark({ bg: BLUE }));
console.log("animated logos written to public/logos/");
