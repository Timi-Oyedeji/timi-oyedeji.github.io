# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal website of Timileyin Oyedeji (computational and simulation engineer), built with Astro and Tailwind CSS v4, deployed to GitHub Pages at timileyinoyedeji.com. Originally based on the DevPortfolio template (MIT, see LICENSE.md), since redesigned with its own brand.

## Tech Stack

- **Astro**: Static site generator
- **Tailwind CSS v4**: via the @tailwindcss/vite plugin
- **TypeScript**: type-safe content configuration
- **Tabler Icons** (outline) and one Simple Icons mark (Google Scholar), inlined as SVG paths in `src/lib/icons.ts`

## Development Commands

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm run preview   # Preview production build
```

Do not change the deployment workflow (`.github/workflows/deploy.yml`), dependency versions or domain settings.

## Architecture

- **Content** (`src/config.ts`): single source of truth for all text, links and data. Strings marked "highlightable" accept `[[phrase]]`, rendered by `Rich.astro` as the site's one highlight (a pale accent band, `.highlight`).
- **Derived state** (`src/lib/site.ts`): which sections/nav links show (`hasSection`, `navSections`), profile links, CV availability (checked on disk at build time) and its file size.
- **Design tokens** (`src/styles/global.css`): colours (named by job: `bg`, `surface`, `fg`, `fg-muted`, `accent`, …), fonts, type scale, radii, the `.highlight` band and `.text-link`. Tailwind's default palette and type scale are switched off, so use only token utilities (`text-fg-muted`, `bg-surface`, `text-md`, `rounded-md`). Contrast ratios are documented there; recalculate if a colour changes.
- **Layout** (`src/layouts/Layout.astro`): head metadata (self-referencing canonical from `Astro.site` + pathname, Open Graph, Person JSON-LD on the home page; `noindex` prop for the 404 page), header, footer; used by `index.astro` and `404.astro`.
- **SEO endpoints**: `src/pages/sitemap.xml.ts` (lists every `.astro` page except 404, no anchors) and `src/pages/robots.txt.ts` (allows all, points to the sitemap). No sitemap dependency.
- **Components** (`src/components/`): `Section` (shared frame: heading in the left margin, sections separated by background tone), `Hero`, `About`, `Research`, `Projects`, `Publications`, `CV` (with `Experience`, `Education`, `CvEntry`), `Contact`, `Header`, `Footer`, `ProfileLinks`, `Icon`, `Mark` (brand mark), `Rich`.
- Sections and nav links hide automatically when their data is empty (Publications and CV are currently hidden).

## Design rules in force

The site follows a written brand brief. Keep to it when editing:

- Fonts: Source Serif 4 (reading, headings) and IBM Plex Mono (technical details), self-hosted in `public/fonts/` with OFL licences. No other families.
- No gradients, eyebrow labels (small uppercase text above headings), middot-separated chips/pills, thick side borders, decorative numbering or lines between sections.
- The accent colour marks only the main action on a screen and the highlight band; everything else is neutral.
- Text sizes and spacing come from the scales; every text pair must pass WCAG 2.2 AA (calculate, don't estimate).
- Interactive elements: at least 44×44px, visible `:focus-visible` ring, hover and active states. Motion 150–400ms, transform/opacity only, removed under `prefers-reduced-motion`.
- Copy: British English (except "modeling", which the owner spells with one l), sentence case, no hype words or exclamation marks.

## Assets

- `public/images/profile.webp`: portrait (600×750); `public/og.png`: social share image; `public/favicon.svg` (linked with `?v=N`; bump N when it changes, browsers cache favicons hard), `public/favicon.ico`, `public/apple-touch-icon.png`: brand mark.
- `public/documents/Oyedeji_CV.pdf`: the CV; the download button appears only when this file exists.
- `public/images/research/`: Research figures, all shown in equal 4:3 frames. `cfd-motorbike-{720,1280}.webp` is cropped from the owner's render `~/foam/Gpu_runs/gpu_pics/motorbike2.png`; `phase-field-sintering.mp4` (+ `-poster.webp`) is the left half of `~/Downloads/Media2.mp4` (made by the owner's former group; their logo in the clip is the credit), muted, zoom leader lines painted out, padded to 4:3. Clips play only while visible, never under reduced motion, and have a pause button.
