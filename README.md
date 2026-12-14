# timileyinoyedeji.com

Personal website of Timileyin Oyedeji, computational and simulation engineer.

Live at [timileyinoyedeji.com](https://timileyinoyedeji.com).

## Built with

- [Astro](https://astro.build), a static site generator
- [Tailwind CSS v4](https://tailwindcss.com)
- Source Serif 4 and IBM Plex Mono, self-hosted under the SIL Open Font License
- Icons from [Tabler Icons](https://tabler.io/icons) (MIT) and [Simple Icons](https://simpleicons.org) (CC0)

## Run locally

Requires Node.js.

```bash
npm install
npm run dev       # development server at http://localhost:4321
npm run build     # production build in dist/
npm run preview   # preview the production build
```

## Editing content

All text, links and data live in `src/config.ts`. Sections hide themselves when their data is empty. Design tokens (colours, type scale, spacing) are in `src/styles/global.css`.

The CV download button appears only when `public/documents/Oyedeji_CV.pdf` exists.

## Deployment

Pushing to `master` builds the site and deploys it to GitHub Pages through `.github/workflows/deploy.yml`.

## Credits

Originally based on the [DevPortfolio](https://github.com/RyanFitzgerald/devportfolio) template by Ryan Fitzgerald (MIT, see `LICENSE.md`), since redesigned.

The sintering animation in the Research section is by the Mechanics of Functional Materials group, TuDa and is shown with their logo.
