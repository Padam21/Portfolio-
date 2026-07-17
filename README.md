# Padam Gohel — Lunar Observatory Portfolio

Portfolio of **Padam Gohel**, multimedia designer. A one-page scroll experience
where a persistent NASA-imaged moon glides between four observatory "stations":
Home, Work, About and Contact.

## Stack

Next.js 15 (App Router) · React 19 · TypeScript (strict) · Tailwind CSS v4
(CSS-first `@theme` tokens) · `motion` v12 (LazyMotion) · zod · Resend.

## Getting started

```bash
npm install
npm run assets:moon   # one-time: fetches + grades NASA moon imagery
npm run dev
```

### Contact form

Copy `.env.local.example` to `.env.local` and set:

- `RESEND_API_KEY` — from https://resend.com (free tier)
- `CONTACT_TO_EMAIL` — where submissions are delivered
- `CONTACT_FROM_EMAIL` — a verified sender (`onboarding@resend.dev` for dev)
- `NEXT_PUBLIC_SITE_URL` — canonical URL for metadata/sitemap

The API route has zod validation, a honeypot + time-trap (bots get a generic
success), and an in-memory rate limit (5/hour per hashed IP).

## Architecture notes

- `components/moon/MoonStage.tsx` — the single fixed moon; scroll-linked
  transform/opacity only, keyframed per section in `hooks/useMoonKeyframes.ts`.
- Sections position rings/labels with the shared `--moon-d` and `--acx/--acy`
  anchors so the fixed moon and scrolling content align at each station.
- `components/observatory/*` — the SVG design system (rings, nodes, markers,
  ~28-icon set); all server components, hairline strokes via
  `vector-effect: non-scaling-stroke`.
- `styles/tokens.css` — the entire visual language (palette, type scale,
  tracking, strokes). Contrast guardrails documented inline.
- `scripts/process-moon.mts` — NASA SVS "Dial-a-Moon" pipeline: fetches the
  full-disc render, bakes the warm grade, emits AVIF/WebP renditions + a typed
  manifest. Public domain imagery (LRO/LROC).
- Below `lg`, orbit layouts become editorial lists and the moon recedes to a
  faint arc; all layout swaps are CSS-only (both variants SSR'd).
- Reduced motion: reveals become crossfades, the moon repositions discretely,
  idle orbit spins and twinkles are disabled.

Audited at **Lighthouse 97 / 100 / 100 / 100** (perf / a11y / best practices /
SEO), CLS 0.

## Future

`lib/content/*.ts` holds all copy as typed data; case-study routes
(`/work/[slug]`), a playground, or CMS integration can build on it without
touching the sections. `public/assets/**` mirrors the master asset system so
real files can replace the code-generated ones later.
