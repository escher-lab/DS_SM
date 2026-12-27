# Design System (Swiss Minimalism)

A light-only Swiss Minimalism design system studio covering **Colors**, **Typography**, **Layout & Spacing**, **Components**, **Modern Web Guidance Standards**, **Token Exports**, and **67 hand-coded `44 × 44` duotone icons** (24 Editorial + 43 `imk`).

## Core System Rules

- **Light-only palette:** `#FAF8F5` canvas & cards, `#F1ECE4` focal panels, `#DED6CA` warm stone shadow, `#E5DFD7` / `#DFD8CE` / `#D8D0C5` hairlines & rules, `#181615` / `#433D39` / `#5E5650` inks, and a single `#2563EB` accent.
- **Typography:** `Plus Jakarta Sans` (display/headings), `DM Sans` (body/UI), and `IBM Plex Mono` (`tabular-nums` for data, tokens, and specs).
- **Geometry & elevation:** Zero drop shadows, crisp `1px` borders, nested radius math (`r_in = max(0, r_out - pad)`), and `44 × 44` duotone SVG icons (`1.3–1.35px` rounded `#181615` strokes).
- **Modern Web Guidance:** Native `<dialog closedby="any">` modals with progressive-enhancement scroll containment, `color-scheme: light`, `color-mix(in oklab, ...)`, `:has(:checked)` stateful cards, `<details>/<summary>` disclosures, opt-in `prefers-reduced-motion: no-preference`, and `forced-colors: active` support.

## Exports

Open **Export Tokens** in the studio to copy or download:

- **CSS Variables** (`:root` custom properties, `color-scheme`, and `oklab` tints)
- **Tailwind v4** `@theme` block
- **JSON Tokens** for tooling and multi-platform pipelines
- **Combined SVG Sprite** (all 67 symbols)

## Local Development

```bash
npm install
npm run dev
```

## Checks & Build

These checks match `.github/workflows/ci.yml`:

```bash
# Type check
npm run lint

# Unit tests (design tokens, Editorial icons, imk icons)
npx tsx --test src/utils/designTokens.test.ts src/utils/iconExport.test.ts src/utils/imkExport.test.ts

# Production build
npm run build

# Chrome Modern Web Guidance scan
npx --yes modern-web-guidance@latest legacy-scan src index.html
```
