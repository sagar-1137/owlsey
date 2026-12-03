# Owlsey — project rules

Marketing site for Owlsey, a custom software studio. Next.js (App Router, static
export to Cloudflare Pages), Tailwind v4, GSAP (ScrollTrigger) + Lenis. Clean
editorial design: full-width bands in three tones (white paper, near-black ink,
brand blue), Host Grotesk type, dashed hairlines, one electric-blue accent.

## Where things live

- Design styles: `src/styles/site.css` (shared, `s-*` classes) plus
  `src/styles/pages/*.css` for page-specific parts. `src/app/globals.css` only
  holds fonts, base resets and the few legacy tokens still referenced — don't
  grow it.
- Components: `src/components/site/*` (header, footer, motion, sections,
  per-page folders) and `src/components/common/*` (logo, page transition,
  smooth scroll, analytics, cookie consent).
- Tokens: `--s-blue #103cfd`, `--s-ink #0f1112`, `--s-ink-2`, `--s-paper`,
  `--s-muted`, `--s-line`, `--s-pad`, `--s-section`. Use them, not new hex values.

## Bands and colour

- Every section is a band: `s-band s-band--paper | --ink | --blue`. The tone
  re-points `--s-text`, `--s-muted` and `--s-line`; restyle through those.
- Dark bands (ink, blue) also carry `data-dark` so the fixed header switches to
  its light-on-dark state.
- Blue is the accent and the one "loud" band per page at most (hero or CTA).
  Never put blue text on a blue band; the logo's blue eye uses `--logo-eye`
  (set it to `#fff` on blue/ink surfaces).

## Logo

- `src/components/common/OwlseyLogo.tsx` is **generated** by
  `temp/logo-work/adopt.py` from `temp/logo-work/final.json` (also writes
  `public/logos/owlsey-logo*.svg` and `public/icons/favicon.svg`). Change the
  source and re-run; don't hand-edit the SVG paths.
- Letters use `currentColor`; the triangles keep their fixed spectrum colours;
  the eye and full stop use `var(--logo-eye, #103cfd)`.
- The share image (`src/app/opengraph-image.tsx`, re-exported for Twitter)
  embeds the white-eye variant as a data URI — regenerate it if the logo changes.

## Motion

- `SiteMotion` drives page motion through attributes: `data-m-section` (a
  section that reveals), `data-m-hero` / `data-m-hero-wrap` (hero lines on
  load), `data-m-up` (lines rising from masks), `data-m-plus`, `data-m-load` +
  `data-m-value` / `data-m-count` (bars and counters), `data-m-parallax`,
  `data-m-drift`, `data-m-speed`. Add the attribute; don't write per-section
  GSAP unless the effect is genuinely new.
- Scroll/reveal effects run on desktop with a fine pointer only and never under
  `prefers-reduced-motion`. Content must be fully visible without them —
  never hide text on touch devices waiting for an animation (it ruins LCP).
- `PageTransition` intercepts internal link clicks and runs the ink/blue
  curtain with the logo; the next page's hero waits for `html.pt-on` to clear.
  Plugins other than ScrollTrigger (SplitText, DrawSVG…) are imported where
  used, not registered in `src/lib/gsap.ts`, to keep the shared bundle small.

## Responsive and accessibility

- Grid columns use `minmax(0, 1fr)`, never bare `1fr` — sliders and long words
  otherwise widen the track and the page scrolls sideways on phones.
- Tap targets are at least 24×24 px; grow the hit area with padding rather
  than changing the look.
- One `h1` per page and no skipped heading levels (use `sr-only` headings
  where a section has no visible title). Link text must make sense alone
  (add `sr-only` context to "Learn more").
- Check 360, 390, 768, 1024 and 1440 widths before calling a page done;
  Lighthouse mobile targets: performance ≥ 95, everything else 100.

## Forms

- The home "Let's talk" form and the contact page form post the same payload
  to `/api/contact`. The "What do you need?" choice is the shared
  `NeedPicker` (real radios styled as pills, `tone="ink" | "paper"`); its
  values are what the brief and email receive, so rename them in one place.
- On failure the brief is never lost: offer the mailto hand-off.

## Content honesty

- Never invent testimonials, client names, logos, numbers or promises. Real
  testimonials go in `src/data/testimonials.ts`; the section stays hidden while
  it is empty.
- Confirmed facts: building since 2020 · 28+ projects · 7–8 core engineers plus
  a specialist network · clients in India · free discovery · fixed estimate ·
  code and IP belong to the client · NDA on request · weekly demos · first
  months of support free per agreement · replies within three business days.
- NDA work (`confidential: true` in `src/data/projectCases.ts`): never show the
  client's name, product brand, screenshots or live URL. Use a generic title
  and a `ProjectIllustration` instead.

## Privacy

- No tracking cookies. The consent banner only appears when
  `OPTIONAL_COOKIES_IN_USE` (`src/lib/cookieConsent.ts`) is true — flip it in
  the same change that adds any cookie-setting script.
- Analytics is cookie-less Cloudflare Web Analytics, enabled only when
  `NEXT_PUBLIC_CF_ANALYTICS_TOKEN` is set. Keep the Cookies/Privacy copy in sync
  with what actually runs.
