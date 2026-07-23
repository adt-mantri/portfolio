# Aditi Mantri — Portfolio (Next.js)

A single-page portfolio built with the Next.js App Router. The hero is a
generative "pen-plotter" flow field drawn on `<canvas>` in a client component;
everything else is static and server-rendered. Fonts (Bricolage Grotesque,
Newsreader, IBM Plex Mono) load via a CSS `@import` in `globals.css`, so the
build has no external dependencies. If you prefer self-hosted, optimized fonts,
you can switch to `next/font/google` in `app/layout.jsx`.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Build and preview a production build:

```bash
npm run build
npm start
```

## Deploy to Vercel

**Option A — Git (recommended)**

1. Push this folder to a GitHub repo.
2. Go to vercel.com → New Project → import the repo.
3. Framework preset auto-detects **Next.js**. No env vars, no config needed.
4. Deploy. Every push to `main` redeploys automatically.

**Option B — CLI**

```bash
npm i -g vercel
vercel          # first run links/creates the project
vercel --prod   # promote to production
```

## Structure

```
app/
  layout.jsx      # fonts + metadata
  page.jsx        # nav, hero, sections, footer (static content)
  globals.css     # all styles + design tokens
components/
  Hero.jsx        # 'use client' — the generative canvas + redraw
  ScrollEffects.jsx  # 'use client' — nav shadow + scroll reveal
  BeyondCode.tsx  # typed reading, interests, and "Currently" dashboard
```

## Customize

- **Content** — edit `app/page.jsx` (projects, timeline, links) and the About
  copy. The personal cards and current-focus list live in `components/BeyondCode.tsx`.
  Contact links are in the `#contact` section.
- **Colors** — the design tokens live at the top of `app/globals.css`
  (`--paper`, `--ink`, `--blue`, `--pink`). Change the two accent inks to
  re-skin the whole page.
- **The artwork** — tuning knobs are in `components/Hero.jsx`: `spacing`
  (line density), `maxSteps` (line length), `scale` (how twisty the field is),
  and the offset/alpha in `drawOne` (the riso color bleed).

## Notes

- Respects `prefers-reduced-motion` (art renders instantly, reveals disabled).
- Responsive down to mobile; keyboard focus is visible.
