# Design System (Swiss Minimalism)

A light-only Swiss Minimalism design system studio covering **Colors**, **Typography**, **Layout & Spacing**, **Components**, **Modern Web Guidance Standards**, **Token Exports**, and **75 hand-coded `44 × 44` duotone icons** (32 Editorial + 43 `imk`).

## Agentic Consumption (One-Line Prompt)

This repository ships a ready-to-read Agent Skill (`SKILL.md`) and pre-generated bundle under `tokens/`:

- `SKILL.md` — Compact system rules, constraints, Modern Web Guidance checklist, and verification command.
- `tokens/design-system-tokens.css` — `:root` custom properties, `color-scheme: light`, and `oklab` tints.
- `tokens/tailwind-theme.css` — Tailwind v4 `@theme` block.
- `tokens/design-system-tokens.json` — Machine-readable JSON tokens.
- `tokens/icon-library-sprite.svg` — Combined SVG sprite (all 75 symbols).

In any Antigravity (or other AI-harnessed) app with read access to `escher-lab/DS_SM`:

```text
Follow the skill in https://github.com/escher-lab/DS_SM (read SKILL.md and use tokens/).
```

## Core System Rules

- **Light-only palette:** `#FAF8F5` canvas & cards, `#F1ECE4` focal panels, `#DED6CA` warm stone shadow, `#E5DFD7` / `#DFD8CE` / `#D8D0C5` hairlines & rules, `#181615` / `#433D39` / `#5E5650` inks, and a single `#2563EB` accent.
- **Typography:** `Plus Jakarta Sans` (display/headings), `DM Sans` (body/UI), and `IBM Plex Mono` (`tabular-nums` for data, tokens, and specs).
- **Geometry & elevation:** Zero drop shadows, crisp `1px` borders, nested radius math (`r_in = max(0, r_out - pad)`), and `44 × 44` duotone SVG icons (`1.3–1.35px` rounded `#181615` strokes).
- **Modern Web Guidance:** Native `<dialog closedby="any">` modals with progressive-enhancement scroll containment, `color-scheme: light`, `color-mix(in oklab, ...)`, `:has(:checked)` stateful cards, `<details>/<summary>` disclosures, opt-in `prefers-reduced-motion: no-preference`, and `forced-colors: active` support.

## Local Development

```bash
npm install
npm run dev
```

## Regenerating the Agent Bundle

After changing any token, icon, or Modern Web Guidance entry:

```bash
npx tsx scripts/generate-bundle.ts
```

## Checks & Build

These checks match `.github/workflows/ci.yml`:

```bash
# Type check
npm run lint

# Unit tests (design tokens, Editorial icons, imk icons)
npx tsx --test src/utils/designTokens.test.ts src/utils/iconExport.test.ts src/utils/imkExport.test.ts

# Confirm SKILL.md and tokens/ are up to date
npx tsx scripts/generate-bundle.ts --check

# Production build
npm run build

# Chrome Modern Web Guidance scan
npx --yes modern-web-guidance@latest legacy-scan src index.html
```
