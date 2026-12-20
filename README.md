# Studio Forme: Fashion Brand Landing Page Template

An editorial landing page for a clothing brand: giant condensed type, a black-and-cream palette and scroll-driven reveals.

Built with **React 19, Vite, Tailwind CSS v4, GSAP ScrollTrigger and Lenis**.

## Features

- Giant display words that stretch to fit the full width of the page (`Stretch` component)
- Scroll-filled headlines, text reveals and image parallax, all driven by `data-reveal` and `data-parallax` attributes
- A new-collection product grid, a category list, a point-of-view section and a lookbook
- Pill buttons with an animated arrow
- A fluid layout scaled from a 1440px design
- Self-hosted fonts through `@fontsource` (Anton, Inter Tight, Archivo), with no external CDN
- Respects `prefers-reduced-motion`

## Sections

Hero → Collection → Story → Categories → Point of View → Fashion POV → Lookbook → Footer

## Tech stack

| | |
|---|---|
| Framework | React 19 + TypeScript, Vite |
| Styling | Tailwind CSS v4 (tokens in `src/index.css`) |
| Animation | GSAP 3 + ScrollTrigger (`@gsap/react`) |
| Smooth scroll | Lenis |
| Fonts | Anton, Inter Tight, Archivo |

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the build locally
```

## Customize

- **All content** (copy, products, categories, looks, image paths): `src/data/content.ts`
- **Colours, fonts and the fluid scale:** `src/index.css`
- **Sections:** `src/sections/`
- **Scroll reveals:** `src/components/useRevealAnimations.ts`
- **Images:** `public/images/`. A missing image shows a grey placeholder with the expected file name (in dev only).

## Project structure

```
src/
  App.tsx            section order
  sections/          Hero, Collection, Story, Categories, ...
  components/        PillButton, Stretch, Photo, Lines, Icons
  data/content.ts    all page content
  lib/               GSAP and smooth scroll setup
public/images/       product, category and lookbook photos
```

## Deploy

`npm run build` writes a static site to `dist/`, so it runs on any static host.

**Cloudflare Pages:**

| Setting | Value |
|---|---|
| Framework preset | React (Vite) |
| Build command | `npm run build` |
| Build output directory | `dist` |

It also works on Vercel and Netlify with the same build command and output folder.

**Cloudflare Workers** (Workers Builds, deploy command `npx wrangler deploy`): use build command `npm run build`. [wrangler.jsonc](wrangler.jsonc) already points Wrangler at the build folder. If your Worker has a different name, change `name` in that file to match it.
