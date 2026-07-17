# Plain HTML/CSS/JS Rewrite — Design

**Date:** 2026-07-17
**Status:** Approved by Padam Gohel

## Goal

Rebuild the portfolio as a plain HTML/CSS/JavaScript static site that is easy for
the owner (a designer, not a professional developer) to read and edit. No
framework, no build step, no server. The finished site must look and behave the
same as the current Next.js version.

## Decisions made with the owner

| Question | Decision |
|---|---|
| Keep Next.js or rewrite? | Full rewrite to plain HTML/CSS/JS |
| Contact form | Free form service (Web3Forms) — posts directly from the browser |
| Language | Plain JavaScript (no TypeScript, no compile step) |
| Visual fidelity | Keep everything: moving moon, starfield, orbit rings, shooting stars, reveal animations |
| File organization | Several small files, each with one job |
| Old code | Keep Next.js code untouched until the new site is approved, then delete |

## File structure

```
site/
  index.html          — all page content: nav, home, work, about, contact, footer
  css/
    tokens.css        — colors, fonts, spacing variables (theme lives here)
    base.css          — resets, typography, buttons, links, shared utilities
    sections.css      — layout for the four sections + nav/footer/side rails
    effects.css       — starfield, grain overlay, orbit rings, shooting stars,
                        reveal animation classes, reduced-motion overrides
  js/
    content.js        — editable content: name, role, tags, projects,
                        disciplines, socials (mirror of lib/content/*.ts today)
    moon.js           — scroll-linked moon position/scale/opacity
    reveal.js         — IntersectionObserver that adds .is-visible to sections
    form.js           — contact form submit via Web3Forms + success/error UI
    main.js           — entry point: builds dynamic lists from content.js and
                        starts moon.js / reveal.js / form.js
  assets/             — moon avif/webp renditions, phase glyphs, icon.svg,
                        og-image.png (static share image)
  README.md           — plain-language "how to change things" guide
```

Every file begins with a comment block in simple English: what the file does,
what is safe to edit, what to leave alone.

## How each hard part works without React

### Moon movement (moon.js)
- Same anchor tables as `hooks/useMoonKeyframes.ts` today: desktop and mobile
  arrays of `{ id, cx, cy, scale, opacity }` per section.
- On scroll: find the current position within the piecewise glide windows
  (glide begins 0.9 viewport-heights before a section top, ends 0.1 before),
  linearly interpolate between anchors.
- Smoothing: a small critically-damped lerp in `requestAnimationFrame`
  replaces the React spring (stiffness 90 / damping 24 feel).
- `prefers-reduced-motion`: glide window collapses to a near-instant step and
  smoothing is disabled — the moon still repositions, it does not drift.
- Re-measures section offsets on resize.

### Reveal animations (reveal.js)
- `IntersectionObserver` adds `.is-visible` when a `[data-reveal]` element
  enters the viewport; CSS transitions handle the fade/slide.
- Under reduced motion, elements are visible immediately.

### Starfield / grain / orbit rings / shooting stars (effects.css)
- Starfield: the current component is a deterministic SVG (seeded random,
  same stars every load). It is pre-generated once and pasted as a static
  inline SVG in index.html — identical output, zero JavaScript. Twinkle
  stays a CSS keyframe.
- Grain overlay, orbit rings, and shooting stars: plain CSS (gradients,
  keyframe animations) and inline SVG matching the current components'
  output. No canvas anywhere.

### Contact form (form.js)
- POST to `https://api.web3forms.com/submit` with an access key constant at
  the top of form.js (one-time free signup with the owner's email).
- Client-side checks: name/email/message non-empty, email format.
- Success: inline confirmation message. Failure: inline error including the
  owner's email address as a manual fallback.
- A honeypot field deters bots (Web3Forms convention).

### Content editing (content.js)
- Plain object literals: `site`, `projects`, `disciplines`.
- `main.js` renders projects, tags, social links, and discipline lists from
  these objects into placeholder containers in index.html, so routine text
  edits never touch HTML structure.

## SEO and metadata

- `<title>`, description, canonical, Open Graph, and Twitter tags written
  directly in `index.html` head.
- JSON-LD Person + WebSite structured data as an inline `<script
  type="application/ld+json">` block (same data as `lib/seo/jsonld.ts`).
- Share image: one static `assets/og-image.png` (1200x630) generated once
  from the current opengraph-image design.
- `robots.txt` and `sitemap.xml` as static files in `site/`.

## Error handling

- Form: network/service failures show a friendly inline message with the
  direct email fallback; the page never crashes.
- Moon/reveal scripts: feature-detect (`IntersectionObserver`,
  `matchMedia`); if missing, content is fully visible and static — the page
  degrades gracefully with no blank sections.
- Missing images: `<picture>` falls back webp → avif ordering handled by the
  browser; `alt` text everywhere.

## Testing / acceptance

Verified in a real browser at each step:
1. Opens correctly via double-click on `index.html` (file://) and via a
   static host.
2. Moon glides between all four sections on desktop width; mobile width uses
   the mobile anchors (faint arc behavior).
3. Reveal animations fire once per section; reduced-motion shows everything
   without drift.
4. Contact form sends a real message via Web3Forms and shows success; a
   forced failure shows the error + email fallback.
5. Lighthouse sanity pass: no console errors, images load as avif/webp.
6. Side-by-side visual comparison with the running Next.js site.

## Out of scope

- Deleting the Next.js code (separate step after owner approval).
- New visual design, new sections, or content changes.
- Any server-side functionality.
