# Mansa landing page

Redesign of the mymansa.ai homepage. Built with Next.js (App Router) and statically exported. Styling uses CSS Modules on top of a token-based global cascade. There is no CSS framework.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export to ./out
npm start          # serve ./out on :3000
npm run check      # screenshots, axe, CLS and keyboard checks (needs `npm start` running; uses installed Edge)
```

`npm run check` writes to `./.shots` by default. Set `SHOTS_DIR` to write elsewhere and `BASE_URL` to test another server.

## Deployment

Every push to `main` builds the site and publishes it to GitHub Pages at https://anitaojoneogu-creator.github.io/mansa-landing-redesign/ (see `.github/workflows/pages.yml`). Pages serves it from a subfolder, so the workflow sets `SITE_FOLDER` to the repo name. Leave `SITE_FOLDER` unset when hosting at the root of a domain.

## Where things live

| Path | What |
|---|---|
| `content/site.ts` | **All copy, links and data.** Each item notes its source page. Edit content here, not in components. |
| `styles/tokens.css` | Design tokens. Tier 1 holds raw brand values; tier 2 holds semantic tokens (via `light-dark()`). Components use only tier 2. |
| `styles/base.css` | Reset, base typography, focus styles, utilities and the scroll-linked `.reveal` enhancement. |
| `app/globals.css` | Declares the cascade-layer order: `reset, tokens, base, components, utilities`. |
| `components/ui/` | Primitives: `ButtonLink`, `Icon`, `Logo`, `Meander`, `SectionHeader`, `DeviceShot`. |
| `components/*/` | One folder per page section, each with a co-located `.module.css`. |
| `scripts/check.mjs` | Verification script (Playwright with Edge, plus axe-core). |

Client-side JavaScript is limited to four small islands: the mobile menu (`<dialog>`), the ribbon's pause toggle, the use-case tabs and the copy button. Everything else is server-rendered HTML.

### Conventions
- Any subtree can flip theme with `color-scheme: dark`. The Developers section does this. Use semantic tokens and it works automatically.
- Motion uses only `--ease-*` and `--duration-*` tokens and animates only `transform`, `opacity` and `clip-path`. Every animation has a reduced-motion fallback.
- Hover styles go inside `@media (hover: hover) and (pointer: fine)`. Press feedback (`:active`) is not gated.
- Single-column grids are declared as `minmax(0, 1fr)` so intrinsic content can't force horizontal overflow on phones.

## Before launch (open items)
- [ ] **Logo:** replace the raster `public/brand/nav-logo-lockup.webp` with an SVG lockup.
- [ ] **Screenshots:** supply 2× product screenshots. The current 394px-wide images are soft on high-DPI screens.
- [ ] **Language names:** have native speakers review each name in `content/site.ts → languages`.
- [ ] **"100B+ tokens":** publish a source or remove it (marked `needsSource`).
- [ ] **"74+":** explain how it relates to the 29 named languages (the API docs list 31).
- [ ] **Social links:** add LinkedIn and Instagram profile URLs. The old footer linked to individual posts.
- [ ] **Links:** switch `SITE` in `content/site.ts` to `""` once the page is served from mymansa.ai.
