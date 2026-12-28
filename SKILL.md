---
name: swiss-minimalism-design-system
description: Warm, light-only Swiss Minimalism design system (Design System (Swiss Minimalism) / escher-lab/DS_SM) with tokens, 67 44x44 duotone SVG icons, and Chrome Modern Web Guidance standards. Use when building or restyling web apps to match this system.
---

# Design System (Swiss Minimalism)

Strictly light-only warm-paper editorial UI system. Never add dark mode, drop shadows, static pill badges, or thick left accent borders (`border-l-4`).

## Ready-to-Use Bundle Files

- `tokens/design-system-tokens.css` — `:root` CSS custom properties, `color-scheme: light`, `oklab` tints, scrollbar tokens, spacing, radii, and motion.
- `tokens/tailwind-theme.css` — Tailwind v4 `@import "tailwindcss";` + `@theme` block.
- `tokens/design-system-tokens.json` — Machine-readable JSON tokens for tooling.
- `tokens/icon-library-sprite.svg` — Combined SVG sprite (67 symbols: 24 editorial + 43 `imk`).
- `src/index.css` — Reference CSS rules for native `<dialog>`, `:has(:checked)`, `<details>/<summary>`, opt-in `prefers-reduced-motion`, and `forced-colors: active`.

## Palette (60 / 30 / 10 Light-Only)

- **60%** `#FAF8F5` paper canvas & cards · **30%** `#F1ECE4` / `#DED6CA` surfaces & `#181615` inks · **10%** `#2563EB` single accent.
- `#FAF8F5` (`--canvas`): Paper Canvas — Primary background field, standard cards, and illuminated icon faces.
- `#F1ECE4` (`--panel`): Focal Panel — Inspector drawers, utility toolbars, segmented tracks, and specimen frames.
- `#DED6CA` (`--stone`): Warm Stone Shadow — Offset depth plates inside icons, shaded fills, and structural bars.
- `#E5DFD7` (`--border-subtle`): Subtle Hairline — Section rules, header/footer dividers, and table row separators.
- `#DFD8CE` (`--border-card`): Card Border — 1px flat boundary replacing drop shadows on cards, inputs, and controls.
- `#D8D0C5` (`--rule-ornament`): Drafting Rule — Geometric SVG dividers (rhombus and steps patterns) between chapters.
- `#181615` (`--ink`): Primary Ink — Headlines, primary buttons, icon strokes (1.3–1.35px), and high-contrast text.
- `#433D39` (`--ink-secondary`): Body Ink — Readable prose, inactive control labels, and monochrome icon accents.
- `#5E5650` (`--ink-muted`): Muted Metadata Ink — Captions, placeholders, unboxed inline metadata, and monospace indices.
- `#2563EB` (`--accent`): Single Blue Accent — Active states, focus rings, selected outlines, links, and icon focal planes.

## Typography

- **Plus Jakarta Sans** (`--font-display`): 600 SemiBold, 700 Bold — Headlines, wordmark, card titles, and section anchors with balanced wrapping.
- **DM Sans** (`--font-sans`): 400 Regular, 500 Medium, 600 SemiBold — Interface labels, body prose (65–75ch measure), controls, and captions.
- **IBM Plex Mono** (`--font-mono`): 400 Regular, 500 Medium — Hex codes, dimensions, SVG/TSX source, counts, and tabular-numeral tables.
- Always apply `font-variant-numeric: tabular-nums` to numeric readouts, tables, ratios, and counters.
- Keep prose measure between `65ch` and `75ch`.

## Geometry, Elevation & Layout

- **Corner radii:** Sharp `0px` · Inner Control `6px` · Button / Track `8px` · Inset Panel `10px` · Card Surface `12px`.
- **Nested radius math:** `r_in = max(0, r_out - padding)` (e.g., `12px` card - `2px` = `10px` inset, `8px` track - `2px` = `6px` active tab).
- **Elevation:** Zero drop shadows (`box-shadow: none`). Separate layers strictly with subtle background steps and `1px` borders (`#DFD8CE`, `#E5DFD7`).
- **Spacing:** 4px base grid (`4, 8, 12, 16, 20, 24, 28, 32, 40, 48, 64px`).

## Icons (67 Total · 44×44 Duotone)

- Canvas: `viewBox="0 0 44 44"`, rounded caps/joins, `#181615` strokes (`1.3–1.35px`).
- Fills: `#FAF8F5` highlight face, `#DED6CA` warm stone shadow plate, `#2563EB` focal accent (solid or `12–25%` tints).
- Use `tokens/icon-library-sprite.svg` or source definitions in `src/data/icons.ts` (24 Editorial) and `src/data/imkIcons.ts` (43 `imk`).

## Modern Web Guidance Standards

- **Native <dialog> & Light-Dismiss:** Avoid `<div role="dialog" class="fixed inset-0 z-50"> + keydown Esc listener`; use `<dialog closedby="any" aria-labelledby="title"> + dialog.showModal()`.
- **Modal Scroll Containment:** Avoid `document.body.style.overflow = "hidden" (causes scrollbar layout shift)`; use `dialog:modal { overscroll-behavior: contain; } dialog::backdrop { overflow: hidden; overscroll-behavior: contain; }`.
- **Semantic <details> / <summary> Accordion:** Avoid `<button aria-expanded> + custom JS height animation & roving tabindex`; use `<details><summary>Question</summary><div>Answer</div></details>`.
- **Parent State Styling with :has():** Avoid `className={checked ? "card card--checked" : "card"}`; use `.mwg-check-card:has(:checked) { border-color: var(--accent); }`.
- **Explicit color-scheme & Thin Scrollbars:** Avoid `::-webkit-scrollbar vendor overrides with no standard color-scheme hint`; use `:root { color-scheme: light; scrollbar-color: var(--stone) transparent; scrollbar-width: thin; }`.
- **Gamut-Safe Tints with color-mix(in oklab):** Avoid `color-mix(in oklch, var(--accent) 8%, #FAF8F5)`; use `color-mix(in oklab, var(--accent) 8%, var(--canvas))`.
- **Forced Colors Mode Resilience:** Avoid `Using box-shadow alone to show card edges or active states`; use `@media (forced-colors: active) { :focus-visible { outline: 2px solid Highlight; } }`.
- **Targeted Reduced Motion & @starting-style:** Avoid `*, *::before, *::after { animation-duration: 0.01ms !important; }`; use `@media (prefers-reduced-motion: no-preference) { @starting-style { opacity: 0; } }`.

## Verification

Run after building or updating any consumer UI:

```bash
npx --yes modern-web-guidance@latest legacy-scan src index.html
```
