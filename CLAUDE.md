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
- Blue (the page accent) is the "loud" band: besides the hero, a page has at
  most one accent statement band mid-page (service pages: `ServiceStatement`,
  text in `servicePages.ts → statement`) plus the accent FAQ band.
  Never put blue text on a blue band; the logo's blue eye uses `--logo-eye`
  (set it to `#fff` on blue/ink surfaces).

## Page accents (logo colours)

- Every page wears one colour from the logo, like the reference site's
  per-page themes: `<SitePage accent="…">`. It re-points `--s-blue`, so the
  scrolled header bar, blue bands, buttons and hero glow all follow.
  - blue (default): home, about, FAQ, contact, legal, services index,
    custom software
  - cyan: web apps, mobile apps, how we work · green: internal tools, integrations, sectors ·
    magenta: SaaS, AI & data, testimonials · orange: projects, case studies, e-commerce & fintech
- Accent tokens live in `site.css` (`.site[data-accent=…]`): `--s-blue` is a
  deep shade (white text ≥ 4.5:1), `--s-spark` is the bright logo colour for
  shapes only — never text. `--glow-*` colour the hero light.
- Never hard-code the brand blue in CSS; use `var(--s-blue)` or
  `color-mix(in srgb, var(--s-blue) N%, transparent)` so accents carry through.
- Amber is too muddy as a page colour; keep it for small accents.
- The accent runs through the whole page, not just the hero: dark bands get
  a corner glow (`s-glow-tl | s-glow-tr | s-glow-bl` on an ink band; glows
  fade inside their band, never cut by the next one), triangle markers (`.s-plus`, drawn as the logo's corner triangle; the FAQ toggle keeps a real +), slider
  dots, number bars and link underlines follow the page colour.
- The compact header is tinted glass of the hero (`html.s-ohero`) while it
  still sits over a dark hero, and the accent bar after that.

## Hero light

- Every hero background is `HeroGlow` (`src/components/site/HeroGlow.tsx`):
  a small hand-written WebGL shader, three drifting glows + grain + vignette,
  coloured by the page's `--glow-*` tokens. It starts after load on idle,
  runs ~30 fps at half resolution only while visible, freezes on slow
  devices and under reduced motion, and the CSS gradient in `.s-hero-bg`
  is the fallback. Don't add per-hero decoration on top of it.
- Each dark page hero carries a `HeroPanel` with that page's own data (case
  counts from `src/data`, process steps, confirmed facts) and its own glow
  `seed`, so no two heroes look alike. Real numbers only; bars are true shares.

## Logo

- `src/components/common/OwlseyLogo.tsx` is **generated** by
  `temp/logo-work/adopt.py` from `temp/logo-work/final.json` (also writes
  `public/logos/owlsey-logo*.svg` and `public/icons/favicon.svg`). Change the
  source and re-run; don't hand-edit the SVG paths.
- Letters use `currentColor`; the triangles keep their fixed spectrum colours;
  the eye and full stop use `var(--logo-eye, #103cfd)`.
- Logo motion: `scripts/logo-motion.mjs` builds `public/logos/*-animated.svg`
  (wordmark + square mark) from the generated paths — re-run it after a logo
  change. On the site the motion is CSS only (`site.css` → Logo motion): eye
  sweep + triangle pop + full-stop drop in the page-transition curtain, a wink
  on header-logo hover, a slow blink on the footer logo. Never under reduced
  motion; never hide the header logo waiting for an animation.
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
- `PageTransition` intercepts internal link clicks and runs the curtain with
  the logo, in the colours of the page being left (its `--s-blue` and
  `--glow-base`, copied onto the overlay on click); the next page's hero waits for `html.pt-on` to clear.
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

## Case studies

- `src/data/projectCases.ts` holds each case; `src/data/case-details/*`
  adds "How it works" and "Choices that mattered", written only from the
  case's own data. The page also links the services and blog posts that
  cite the case (computed from `servicePages` / `blogPosts`).

## Industry pages

- `/sectors/[slug]` reuses the service template (`ServiceDetailContent
  industry`), data in `src/data/industries/*` via `industryPages.ts`. Only
  industries with substantial real work get a page.

## Blog

- Posts live in `src/data/blogPosts.ts` (typed blocks; inline `[text](/path)`
  and `**bold**`), rendered by `BlogPostContent` at `/blog/[slug]` with
  BlogPosting + BreadcrumbList schema; sitemap and the generated `/llms.txt` list them.
- Each post wears an accent (`accent`); cards show it through `.s-accent`.
  Every post links its service page and real case studies. Same honesty
  rules as the rest of the site: no invented prices, stats, clients or quotes.

## Forms

- The home "Let's talk" form and the contact page form post the same payload
  to `/api/contact`. The "What do you need?" choice is the shared
  `NeedPicker` (real radios styled as pills, `tone="ink" | "paper"`); its
  values are what the brief and email receive, so rename them in one place.
- On failure the brief is never lost: offer the mailto hand-off.

## Footer "Ask AI about Owlsey"

- `src/components/site/AskAi.tsx`: tiles that open ChatGPT, Claude, Google AI
  Mode (Gemini has no prefill URL), Perplexity and Grok with a question about
  Owlsey typed in. Icons are inlined LobeHub icons (MIT). Keep the prompt
  factual; `/llms.txt` and `/llms-full.txt` (generated by `src/lib/llms.ts` from the site data) are what those assistants should find.

## Content honesty

- Never invent testimonials, client names, logos, numbers or promises. Real
  testimonials go in `src/data/testimonials.ts`; the section stays hidden while
  it is empty.
- Confirmed facts: building since 2020 · 28+ projects · 7–8 core engineers plus
  a specialist network · studio in Surat, India; takes on projects from any
  country (work runs online) — past clients are in India, so never claim
  clients in other countries until real ones exist · free discovery · fixed estimate ·
  code and IP belong to the client · NDA on request · weekly demos · first
  months of support free per agreement · replies within three business days.
- NDA work (`confidential: true` in `src/data/projectCases.ts`): never show the
  client's name, product brand, screenshots or live URL. Use a generic title
  and a `ProjectIllustration` instead.
- The jewellery commerce case (`jewellery-commerce-os`) is shown this way at
  the owner's request: never use the brand name, its screenshot or its site.
- Our own products: GymNexora (gymnexora.com, formerly GymPro), NetDrill
  (formerly VeilGuard), MailDrill (formerly MailProof). Old case URLs
  redirect in `public/_redirects`. Product facts come from the product's
  own site; never repeat its marketing numbers (ratings, uptime) here.
- No product screenshots anywhere on the site (owner's choice): every case,
  including our own products, uses its `ProjectIllustration` (`visual`).

## Privacy

- No tracking cookies. The consent banner only appears when
  `OPTIONAL_COOKIES_IN_USE` (`src/lib/cookieConsent.ts`) is true — flip it in
  the same change that adds any cookie-setting script.
- Analytics is cookie-less Cloudflare Web Analytics, enabled only when
  `NEXT_PUBLIC_CF_ANALYTICS_TOKEN` is set. Keep the Cookies/Privacy copy in sync
  with what actually runs.

## Secrets and git

- Only `.env.example` (an empty template) is tracked. `.env.production`, `.env.local` and
  `.dev.vars` stay on the machine that builds and deploys; server-side values
  (`OWLSEY_CONSOLE_PRODUCT_KEY`, `TURNSTILE_SECRET_KEY`) are Cloudflare Pages secrets.
- `.githooks/pre-commit` runs `scripts/check-secrets.mjs` and stops a commit that adds an
  env/key file or a secret-looking value (`npm install` enables it via `prepare`;
  `npm run check:secrets` checks what is staged). Never bypass it with `--no-verify`.
