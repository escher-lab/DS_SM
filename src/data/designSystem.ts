export type SystemSectionId =
  | 'overview'
  | 'colors'
  | 'typography'
  | 'layout'
  | 'components'
  | 'standards'
  | 'icons';

export type ModernWebCategory =
  | 'All'
  | 'HTML & Top Layer'
  | 'CSS Architecture'
  | 'Color & A11y'
  | 'Motion';

export interface ModernWebGuideItem {
  id: string;
  title: string;
  category: Exclude<ModernWebCategory, 'All'>;
  guideSlug: string;
  baseline: string;
  summary: string;
  legacyPattern: string;
  modernPattern: string;
  fallback: string;
  adoptedInApp: string;
}

export interface ModernWebCliCommand {
  label: string;
  command: string;
  note: string;
}

export interface SystemSectionMeta {
  id: SystemSectionId;
  label: string;
  navLabel: string;
  summary: string;
  metric: string;
}

export interface ColorToken {
  id: string;
  name: string;
  hex: string;
  cssVar: string;
  tailwindBg: string;
  tailwindText: string;
  group: 'surface' | 'border' | 'ink' | 'accent';
  role: string;
  needsBorder: boolean;
}

export interface AccentTint {
  label: string;
  opacity: number;
  rgba: string;
  usage: string;
}

export interface BalanceSegment {
  label: string;
  percent: number;
  color: string;
  textColor: string;
  description: string;
}

export interface FontFamilySpec {
  id: 'display' | 'sans' | 'mono';
  name: string;
  cssVar: string;
  fallback: string;
  weights: string[];
  role: string;
  sample: string;
  specimenGlyphs: string;
}

export interface TypeScaleStep {
  id: string;
  name: string;
  font: 'display' | 'sans' | 'mono';
  sizePx: number;
  sizeRem: string;
  lineHeight: string;
  tracking: string;
  weight: number;
  sample: string;
  usage: string;
}

export interface SpacingToken {
  step: string;
  px: number;
  rem: string;
  tailwind: string;
  usage: string;
}

export interface RadiusToken {
  name: string;
  px: number;
  cssVar: string;
  tailwind: string;
  usage: string;
}

export interface MotionToken {
  name: string;
  value: string;
  usage: string;
}

export const SYSTEM_SECTIONS: SystemSectionMeta[] = [
  {
    id: 'overview',
    label: 'Overview',
    navLabel: 'Overview',
    summary: 'Design language principles, seed craft, and system index.',
    metric: '5 modules · light-only',
  },
  {
    id: 'colors',
    label: 'Colors',
    navLabel: 'Colors',
    summary: 'Warm paper surfaces, ink hierarchy, accent tints, and WCAG contrast.',
    metric: '10 tokens · 5 tints',
  },
  {
    id: 'typography',
    label: 'Typography',
    navLabel: 'Fonts',
    summary: 'Plus Jakarta Sans, DM Sans, IBM Plex Mono, and live type specimens.',
    metric: '3 families · 8 scale steps',
  },
  {
    id: 'layout',
    label: 'Layout & Spacing',
    navLabel: 'Layout',
    summary: 'Spacing rhythm, nested corner math, hairline borders, and drafting rules.',
    metric: '11 steps · 12-col grid',
  },
  {
    id: 'components',
    label: 'Components',
    navLabel: 'Components',
    summary: 'Buttons, inputs, segmented controls, cards, lists, and feedback patterns.',
    metric: '6 live pattern sets',
  },
  {
    id: 'standards',
    label: 'Web Standards',
    navLabel: 'Standards',
    summary: 'Google Modern Web Guidance patterns, Baseline support, and live native demos.',
    metric: '8 guides · 0 scan findings',
  },
  {
    id: 'icons',
    label: 'Icons',
    navLabel: 'Icons',
    summary: 'Complete 44×44 duotone studio: 24 Editorial marks and 43 imk icons.',
    metric: '67 icons · SVG / TSX / PNG',
  },
];

export const COLOR_TOKENS: ColorToken[] = [
  {
    id: 'canvas',
    name: 'Paper Canvas',
    hex: '#FAF8F5',
    cssVar: '--canvas',
    tailwindBg: 'bg-[#FAF8F5]',
    tailwindText: 'text-[#FAF8F5]',
    group: 'surface',
    role: 'Primary background field, standard cards, and illuminated icon faces.',
    needsBorder: true,
  },
  {
    id: 'panel',
    name: 'Focal Panel',
    hex: '#F1ECE4',
    cssVar: '--panel',
    tailwindBg: 'bg-[#F1ECE4]',
    tailwindText: 'text-[#F1ECE4]',
    group: 'surface',
    role: 'Inspector drawers, utility toolbars, segmented tracks, and specimen frames.',
    needsBorder: true,
  },
  {
    id: 'stone',
    name: 'Warm Stone Shadow',
    hex: '#DED6CA',
    cssVar: '--stone',
    tailwindBg: 'bg-[#DED6CA]',
    tailwindText: 'text-[#DED6CA]',
    group: 'surface',
    role: 'Offset depth plates inside icons, shaded fills, and structural bars.',
    needsBorder: true,
  },
  {
    id: 'border-subtle',
    name: 'Subtle Hairline',
    hex: '#E5DFD7',
    cssVar: '--border-subtle',
    tailwindBg: 'bg-[#E5DFD7]',
    tailwindText: 'text-[#E5DFD7]',
    group: 'border',
    role: 'Section rules, header/footer dividers, and table row separators.',
    needsBorder: true,
  },
  {
    id: 'border-card',
    name: 'Card Border',
    hex: '#DFD8CE',
    cssVar: '--border-card',
    tailwindBg: 'bg-[#DFD8CE]',
    tailwindText: 'text-[#DFD8CE]',
    group: 'border',
    role: '1px flat boundary replacing drop shadows on cards, inputs, and controls.',
    needsBorder: true,
  },
  {
    id: 'rule-ornament',
    name: 'Drafting Rule',
    hex: '#D8D0C5',
    cssVar: '--rule-ornament',
    tailwindBg: 'bg-[#D8D0C5]',
    tailwindText: 'text-[#D8D0C5]',
    group: 'border',
    role: 'Geometric SVG dividers (rhombus and steps patterns) between chapters.',
    needsBorder: true,
  },
  {
    id: 'ink',
    name: 'Primary Ink',
    hex: '#181615',
    cssVar: '--ink',
    tailwindBg: 'bg-[#181615]',
    tailwindText: 'text-[#181615]',
    group: 'ink',
    role: 'Headlines, primary buttons, icon strokes (1.3–1.35px), and high-contrast text.',
    needsBorder: false,
  },
  {
    id: 'ink-secondary',
    name: 'Body Ink',
    hex: '#433D39',
    cssVar: '--ink-secondary',
    tailwindBg: 'bg-[#433D39]',
    tailwindText: 'text-[#433D39]',
    group: 'ink',
    role: 'Readable prose, inactive control labels, and monochrome icon accents.',
    needsBorder: false,
  },
  {
    id: 'ink-muted',
    name: 'Muted Metadata Ink',
    hex: '#5E5650',
    cssVar: '--ink-muted',
    tailwindBg: 'bg-[#5E5650]',
    tailwindText: 'text-[#5E5650]',
    group: 'ink',
    role: 'Captions, placeholders, unboxed inline metadata, and monospace indices.',
    needsBorder: false,
  },
  {
    id: 'accent',
    name: 'Single Blue Accent',
    hex: '#2563EB',
    cssVar: '--accent',
    tailwindBg: 'bg-[#2563EB]',
    tailwindText: 'text-[#2563EB]',
    group: 'accent',
    role: 'Active states, focus rings, selected outlines, links, and icon focal planes.',
    needsBorder: false,
  },
];

export const ACCENT_TINTS: AccentTint[] = [
  {
    label: '100% Solid',
    opacity: 1,
    rgba: 'rgba(37, 99, 235, 1)',
    usage: 'Focus rings, active nav underlines, primary accent icons, inline links.',
  },
  {
    label: '25% Tint',
    opacity: 0.25,
    rgba: 'rgba(37, 99, 235, 0.25)',
    usage: 'Icon foreground highlight plates and emphasized geometric facets.',
  },
  {
    label: '18% Tint',
    opacity: 0.18,
    rgba: 'rgba(37, 99, 235, 0.18)',
    usage: 'Secondary icon fills, active chart regions, and subtle callout surfaces.',
  },
  {
    label: '12% Tint',
    opacity: 0.12,
    rgba: 'rgba(37, 99, 235, 0.12)',
    usage: 'Delicate window panes, water/air glyphs, and muted selection tints.',
  },
  {
    label: '8% Tint',
    opacity: 0.08,
    rgba: 'rgba(37, 99, 235, 0.08)',
    usage: 'Gentle hover washes over neutral paper surfaces.',
  },
];

export const COLOR_BALANCE_SEGMENTS: BalanceSegment[] = [
  {
    label: 'Canvas & Paper',
    percent: 60,
    color: '#FAF8F5',
    textColor: '#181615',
    description: 'Calm light reading field and open whitespace.',
  },
  {
    label: 'Structural Surfaces & Ink',
    percent: 30,
    color: '#DED6CA',
    textColor: '#181615',
    description: 'Focal panels, hairline borders, and charcoal typography.',
  },
  {
    label: 'Accent Focus',
    percent: 10,
    color: '#2563EB',
    textColor: '#FAF8F5',
    description: 'Reserved strictly for active intent, selection, and focal cues.',
  },
];

export const FONT_FAMILIES: FontFamilySpec[] = [
  {
    id: 'display',
    name: 'Plus Jakarta Sans',
    cssVar: '--font-display',
    fallback: 'ui-sans-serif, system-ui, sans-serif',
    weights: ['600 SemiBold', '700 Bold'],
    role: 'Headlines, wordmark, card titles, and section anchors with balanced wrapping.',
    sample: 'Precision without noise.',
    specimenGlyphs: 'Aa Bb Cc Gg Qq Rr 0123456789',
  },
  {
    id: 'sans',
    name: 'DM Sans',
    cssVar: '--font-sans',
    fallback: 'ui-sans-serif, system-ui, sans-serif',
    weights: ['400 Regular', '500 Medium', '600 SemiBold'],
    role: 'Interface labels, body prose (65–75ch measure), controls, and captions.',
    sample: 'Calm geometric typography tuned for warm paper contrast and effortless reading.',
    specimenGlyphs: 'Aa Bb Cc Gg Kk Rr 0123456789',
  },
  {
    id: 'mono',
    name: 'IBM Plex Mono',
    cssVar: '--font-mono',
    fallback: 'ui-monospace, SFMono-Regular, monospace',
    weights: ['400 Regular', '500 Medium'],
    role: 'Hex codes, dimensions, SVG/TSX source, counts, and tabular-numeral tables.',
    sample: 'viewBox="0 0 44 44" · #FAF8F5 · 1.35px',
    specimenGlyphs: '0123456789 {} [] <> / = · ×',
  },
];

export const TYPE_SCALE: TypeScaleStep[] = [
  {
    id: 'display',
    name: 'Display Hero',
    font: 'display',
    sizePx: 48,
    sizeRem: '3rem',
    lineHeight: '1.08',
    tracking: '-0.025em',
    weight: 700,
    sample: 'Warm geometric clarity.',
    usage: 'Primary page title (clamped 32px–48px across viewports).',
  },
  {
    id: 'h2',
    name: 'Section Heading',
    font: 'display',
    sizePx: 28,
    sizeRem: '1.75rem',
    lineHeight: '1.18',
    tracking: '-0.02em',
    weight: 700,
    sample: 'Editorial broadsheet structure',
    usage: 'Chapter headings introducing major system views.',
  },
  {
    id: 'h3',
    name: 'Panel / Card Title',
    font: 'display',
    sizePx: 17,
    sizeRem: '1.0625rem',
    lineHeight: '1.3',
    tracking: '-0.015em',
    weight: 600,
    sample: 'Blueprint specimen frame',
    usage: 'Wordmark, drawer headers, and grouped card titles.',
  },
  {
    id: 'body-lead',
    name: 'Lead Copy',
    font: 'sans',
    sizePx: 15.5,
    sizeRem: '0.9688rem',
    lineHeight: '1.6',
    tracking: '0em',
    weight: 400,
    sample: 'Every surface, rule, and icon operates on one shared warm-paper vocabulary.',
    usage: 'Hero and section intro decks.',
  },
  {
    id: 'body',
    name: 'Body Prose',
    font: 'sans',
    sizePx: 14,
    sizeRem: '0.875rem',
    lineHeight: '1.6',
    tracking: '0em',
    weight: 400,
    sample: 'Keep column widths between 65 and 75 characters for calm scanning without eye fatigue.',
    usage: 'Descriptions, documentation notes, and drawer guidance.',
  },
  {
    id: 'control',
    name: 'UI Control Label',
    font: 'sans',
    sizePx: 13,
    sizeRem: '0.8125rem',
    lineHeight: '1.2',
    tracking: '0em',
    weight: 600,
    sample: 'Export Tokens · Blue Accent',
    usage: 'Single-line buttons, navigation tabs, and segmented filters.',
  },
  {
    id: 'caption',
    name: 'Metadata Caption',
    font: 'sans',
    sizePx: 12,
    sizeRem: '0.75rem',
    lineHeight: '1.4',
    tracking: '0em',
    weight: 400,
    sample: 'Finance · 44×44 · preserved seed craft',
    usage: 'Unboxed inline metadata separated by quiet middle dots.',
  },
  {
    id: 'mono',
    name: 'Token / Spec Mono',
    font: 'mono',
    sizePx: 12,
    sizeRem: '0.75rem',
    lineHeight: '1.45',
    tracking: '0em',
    weight: 400,
    sample: '#2563EB · stroke-width: 1.35 · 16.4:1',
    usage: 'Hex codes, dimensions, ratios, counts, and tabular tables.',
  },
];

export const SPACING_SCALE: SpacingToken[] = [
  { step: '1', px: 4, rem: '0.25rem', tailwind: 'p-1 / gap-1', usage: 'Segmented track padding & hairline nudges.' },
  { step: '2', px: 8, rem: '0.5rem', tailwind: 'p-2 / gap-2', usage: 'Icon-to-label pairing and compact button gaps.' },
  { step: '3', px: 12, rem: '0.75rem', tailwind: 'p-3 / gap-3', usage: 'Toolbar items and dense control rows.' },
  { step: '4', px: 16, rem: '1rem', tailwind: 'p-4 / gap-4', usage: 'Default card grid gutter and minimum outer padding.' },
  { step: '5', px: 20, rem: '1.25rem', tailwind: 'p-5 / gap-5', usage: 'Standard card interior padding.' },
  { step: '6', px: 24, rem: '1.5rem', tailwind: 'p-6 / gap-6', usage: 'Focal panel padding and column spacing.' },
  { step: '7', px: 28, rem: '1.75rem', tailwind: 'py-7 / gap-7', usage: 'Catalog section vertical breathing room.' },
  { step: '8', px: 32, rem: '2rem', tailwind: 'px-8 / gap-8', usage: 'Desktop container horizontal margins and top bar zones.' },
  { step: '10', px: 40, rem: '2.5rem', tailwind: 'py-10 / gap-10', usage: 'Hero bottom rhythm and major split spacing.' },
  { step: '12', px: 48, rem: '3rem', tailwind: 'py-12', usage: 'Chapter transitions between documentation bands.' },
  { step: '16', px: 64, rem: '4rem', tailwind: 'py-16', usage: 'Empty state padding and spacious showcase frames.' },
];

export const RADIUS_SCALE: RadiusToken[] = [
  { name: 'Sharp', px: 0, cssVar: '--radius-none', tailwind: 'rounded-none', usage: 'Full-width hairline dividers and drafting rules.' },
  { name: 'Inner Control', px: 6, cssVar: '--radius-sm', tailwind: 'rounded-md', usage: 'Active segmented tabs inside an 8px outer track (8 - 2 = 6).' },
  { name: 'Button / Track', px: 8, cssVar: '--radius-md', tailwind: 'rounded-lg', usage: 'Primary buttons, swatch previews, and filter tracks.' },
  { name: 'Inset Panel', px: 10, cssVar: '--radius-lg', tailwind: 'rounded-[10px]', usage: 'Search inputs, blueprint frames, and seed buttons inside 12px cards.' },
  { name: 'Card Surface', px: 12, cssVar: '--radius-xl', tailwind: 'rounded-[12px]', usage: 'Top-level catalog cards, focal drawers, and modal containers.' },
];

export const MOTION_TOKENS: MotionToken[] = [
  { name: 'Routine Transition', value: '150ms', usage: 'Hover colors, border accents, focus highlights, and active tab swaps.' },
  { name: 'Easing Curve', value: 'cubic-bezier(0.16, 1, 0.3, 1)', usage: 'Crisp settling curve without elastic bounce or lag.' },
  { name: 'Compositor Properties', value: 'transform, opacity', usage: 'Never animate width, height, padding, or layout offsets.' },
  { name: 'Reduced Motion', value: 'Opt-in no-preference', usage: 'Spatial motion gated behind prefers-reduced-motion: no-preference; color feedback stays active.' },
];

export const MODERN_WEB_CATEGORIES: ModernWebCategory[] = [
  'All',
  'HTML & Top Layer',
  'CSS Architecture',
  'Color & A11y',
  'Motion',
];

export const MODERN_WEB_GUIDES: ModernWebGuideItem[] = [
  {
    id: 'native-dialog-light-dismiss',
    title: 'Native <dialog> & Light-Dismiss',
    category: 'HTML & Top Layer',
    guideSlug: 'light-dismiss-a-dialog',
    baseline: 'Limited (Chrome 134, Edge 134, Firefox 141)',
    summary: 'Use semantic <dialog> with showModal() and closedby="any" for top-layer focus trapping, native Esc handling, and backdrop click dismissal.',
    legacyPattern: '<div role="dialog" class="fixed inset-0 z-50"> + keydown Esc listener',
    modernPattern: '<dialog closedby="any" aria-labelledby="title"> + dialog.showModal()',
    fallback: 'Guard with !("closedBy" in HTMLDialogElement.prototype) and check click coords against getBoundingClientRect().',
    adoptedInApp: 'ExportTokensModal',
  },
  {
    id: 'dialog-scroll-containment',
    title: 'Modal Scroll Containment',
    category: 'HTML & Top Layer',
    guideSlug: 'prevent-page-scroll-under-modal-dialog',
    baseline: 'Limited (Chrome 144, Edge 144, Firefox 150)',
    summary: 'Prevent background page scrolling beneath open modals in pure CSS without mutating body overflow or breaking sticky headers.',
    legacyPattern: 'document.body.style.overflow = "hidden" (causes scrollbar layout shift)',
    modernPattern: 'dialog:modal { overscroll-behavior: contain; } dialog::backdrop { overflow: hidden; overscroll-behavior: contain; }',
    fallback: 'Treat as progressive enhancement; never feature-detect overscroll-behavior with @supports.',
    adoptedInApp: 'src/index.css + ExportTokensModal',
  },
  {
    id: 'native-accordion',
    title: 'Semantic <details> / <summary> Accordion',
    category: 'HTML & Top Layer',
    guideSlug: 'accordion',
    baseline: 'Widely available',
    summary: 'Build disclosure accordions with native <details> and <summary>. Never nest headings inside <summary> so screen readers preserve navigation.',
    legacyPattern: '<button aria-expanded> + custom JS height animation & roving tabindex',
    modernPattern: '<details><summary>Question</summary><div>Answer</div></details>',
    fallback: 'Avoid exclusive name="..." groups unless single-open is required so readers can compare items.',
    adoptedInApp: 'ComponentsSection & Web Standards',
  },
  {
    id: 'parent-state-has',
    title: 'Parent State Styling with :has()',
    category: 'CSS Architecture',
    guideSlug: 'css',
    baseline: 'Widely available',
    summary: 'Style wrapper cards and rows directly from native input states like :checked or :focus-visible instead of synchronizing extra JS classes.',
    legacyPattern: 'className={checked ? "card card--checked" : "card"}',
    modernPattern: '.mwg-check-card:has(:checked) { border-color: var(--accent); }',
    fallback: 'Keep rules flat: never nest :has() inside another :has() or include pseudo-elements.',
    adoptedInApp: 'src/index.css + ComponentsSection',
  },
  {
    id: 'color-scheme-scrollbars',
    title: 'Explicit color-scheme & Thin Scrollbars',
    category: 'CSS Architecture',
    guideSlug: 'css',
    baseline: 'Widely available',
    summary: 'Declare color-scheme: light so browser-rendered inputs, selects, and scrollbars match warm paper, paired with scrollbar-color tokens.',
    legacyPattern: '::-webkit-scrollbar vendor overrides with no standard color-scheme hint',
    modernPattern: ':root { color-scheme: light; scrollbar-color: var(--stone) transparent; scrollbar-width: thin; }',
    fallback: 'Browsers without scrollbar-color gracefully retain native light-scheme scrollbars.',
    adoptedInApp: 'src/index.css',
  },
  {
    id: 'color-mix-oklab',
    title: 'Gamut-Safe Tints with color-mix(in oklab)',
    category: 'Color & A11y',
    guideSlug: 'color',
    baseline: 'Widely available',
    summary: 'Prefer explicit palette tokens first. For derived washes, mix in oklab—never oklch with neutrals (avoids low-chroma magenta hue shift in Chromium).',
    legacyPattern: 'color-mix(in oklch, var(--accent) 8%, #FAF8F5)',
    modernPattern: 'color-mix(in oklab, var(--accent) 8%, var(--canvas))',
    fallback: 'Pair color cues with explicit text labels and icons (WCAG 1.4.1).',
    adoptedInApp: 'src/index.css + Web Standards ramp',
  },
  {
    id: 'forced-colors-support',
    title: 'Forced Colors Mode Resilience',
    category: 'Color & A11y',
    guideSlug: 'color',
    baseline: 'Widely available',
    summary: 'Ensure boundaries and focus indicators remain visible in Windows High Contrast Mode using real borders and system color keywords.',
    legacyPattern: 'Using box-shadow alone to show card edges or active states',
    modernPattern: '@media (forced-colors: active) { :focus-visible { outline: 2px solid Highlight; } }',
    fallback: 'Reserve forced-color-adjust: none strictly for essential color swatches.',
    adoptedInApp: 'src/index.css',
  },
  {
    id: 'targeted-reduced-motion',
    title: 'Targeted Reduced Motion & @starting-style',
    category: 'Motion',
    guideSlug: 'motion',
    baseline: 'Baseline 2024+ / Progressive',
    summary: 'Opt into smooth scroll and spatial transforms inside prefers-reduced-motion: no-preference instead of forcing 0.01ms !important globally.',
    legacyPattern: '*, *::before, *::after { animation-duration: 0.01ms !important; }',
    modernPattern: '@media (prefers-reduced-motion: no-preference) { @starting-style { opacity: 0; } }',
    fallback: 'Non-spatial color and background feedback remains active for clear interaction response.',
    adoptedInApp: 'src/index.css',
  },
];

export const MODERN_WEB_CLI_COMMANDS: ModernWebCliCommand[] = [
  {
    label: 'Install Skill Pack',
    command: 'npx modern-web-guidance@latest install',
    note: 'Embed Chrome web platform expertise and Baseline targets into your coding agent.',
  },
  {
    label: 'Scan Codebase',
    command: 'npx modern-web-guidance@latest legacy-scan src index.html',
    note: 'Local static analysis across 38 qualified guides with zero token cost.',
  },
  {
    label: 'Search Guides',
    command: 'npx modern-web-guidance@latest search "animate a dialog modal backdrop"',
    note: 'Find curated patterns for HTML, CSS, DOM, motion, and accessibility.',
  },
  {
    label: 'Retrieve Guide',
    command: 'npx modern-web-guidance@latest retrieve "light-dismiss-a-dialog"',
    note: 'Print complete implementation rules, constraints, and fallback code.',
  },
];

export const DESIGN_PRINCIPLES = [
  {
    index: '01',
    title: 'Warm Paper, Never Pure Glare',
    body: 'Ground every screen on #FAF8F5 paper with #F1ECE4 structural panels and #DED6CA stone depth. Reserve #181615 ink for clarity without harsh stark-white contrast fatigue.',
  },
  {
    index: '02',
    title: 'One Accent With Restraint',
    body: 'Blue (#2563EB) holds strictly 10% of the visual budget—signaling active intent, keyboard focus, inline links, and geometric focal planes rather than decorating static labels.',
  },
  {
    index: '03',
    title: 'Flat Hairlines Over Shadows',
    body: 'Zero drop shadows appear anywhere in the system. Depth comes strictly from subtle brightness steps and crisp 1px borders (#DFD8CE and #E5DFD7) paired with generous whitespace.',
  },
];
