import type {
  ColorToken,
  FontFamilySpec,
  ModernWebCategory,
  ModernWebGuideItem,
  RadiusToken,
  SpacingToken,
  SystemSectionId,
} from '../data/designSystem';

export interface RgbColor {
  r: number;
  g: number;
  b: number;
}

export type WcagGrade = 'AAA' | 'AA' | 'AA Large' | 'Fail';

const VALID_SECTIONS: SystemSectionId[] = [
  'overview',
  'colors',
  'typography',
  'layout',
  'components',
  'standards',
  'icons',
];

export function parseSectionFromHash(hash: string): SystemSectionId {
  const cleaned = hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (cleaned === 'palette') return 'colors';
  if (cleaned === 'fonts') return 'typography';
  if (cleaned === 'spacing' || cleaned === 'grammar') return 'layout';
  if (cleaned === 'modern-web' || cleaned === 'guidance' || cleaned === 'web-standards') {
    return 'standards';
  }
  if (cleaned === 'seeds' || cleaned === 'catalog' || cleaned === 'imk-set') return 'icons';
  if (VALID_SECTIONS.includes(cleaned as SystemSectionId)) {
    return cleaned as SystemSectionId;
  }
  return 'overview';
}

export function filterModernWebGuides(
  guides: ModernWebGuideItem[],
  category: ModernWebCategory,
): ModernWebGuideItem[] {
  if (category === 'All') return guides;
  return guides.filter((guide) => guide.category === category);
}

export function hexToRgb(hex: string): RgbColor {
  const normalized = hex.replace('#', '').trim();
  if (!/^[0-9a-fA-F]{6}$/.test(normalized)) {
    throw new Error(`Invalid 6-digit hex color: ${hex}`);
  }
  return {
    r: parseInt(normalized.slice(0, 2), 16),
    g: parseInt(normalized.slice(2, 4), 16),
    b: parseInt(normalized.slice(4, 6), 16),
  };
}

function linearizeChannel(channel255: number): number {
  const srgb = channel255 / 255;
  return srgb <= 0.03928 ? srgb / 12.92 : Math.pow((srgb + 0.055) / 1.055, 2.4);
}

export function getRelativeLuminance(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  const rl = linearizeChannel(r);
  const gl = linearizeChannel(g);
  const bl = linearizeChannel(b);
  return 0.2126 * rl + 0.7152 * gl + 0.0722 * bl;
}

export function getContrastRatio(foregroundHex: string, backgroundHex: string): number {
  const l1 = getRelativeLuminance(foregroundHex);
  const l2 = getRelativeLuminance(backgroundHex);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(2));
}

export function getWcagGrade(ratio: number, isLargeText = false): WcagGrade {
  if (isLargeText) {
    if (ratio >= 4.5) return 'AAA';
    if (ratio >= 3) return 'AA';
    return 'Fail';
  }
  if (ratio >= 7) return 'AAA';
  if (ratio >= 4.5) return 'AA';
  if (ratio >= 3) return 'AA Large';
  return 'Fail';
}

export function computeNestedRadius(outerRadiusPx: number, paddingPx: number): number {
  return Math.max(0, Math.round(outerRadiusPx - paddingPx));
}

export function buildCssTokens(
  colors: ColorToken[],
  fonts: FontFamilySpec[],
  spacing: SpacingToken[],
  radii: RadiusToken[],
): string {
  const fontLines = fonts.map(
    (font) => `  ${font.cssVar}: "${font.name}", ${font.fallback};`,
  );
  const colorLines = colors.map((color) => `  ${color.cssVar}: ${color.hex};`);
  const spacingLines = spacing.map(
    (item) => `  --space-${item.step}: ${item.px}px; /* ${item.rem} */`,
  );
  const radiusLines = radii.map(
    (radius) => `  ${radius.cssVar}: ${radius.px}px;`,
  );

  return [
    '/* Swiss Minimalism Design System Tokens (Modern Web Guidance compliant) */',
    ':root {',
    '  color-scheme: light;',
    '',
    '  /* Typography */',
    ...fontLines,
    '',
    '  /* Light-only Warm Paper Palette */',
    ...colorLines,
    '  /* Gamut-safe tints: use oklab (avoid oklch with neutrals) */',
    '  --accent-tint-25: color-mix(in oklab, var(--accent) 25%, var(--canvas));',
    '  --accent-tint-18: color-mix(in oklab, var(--accent) 18%, var(--canvas));',
    '  --accent-tint-12: color-mix(in oklab, var(--accent) 12%, var(--canvas));',
    '  --accent-tint-08: color-mix(in oklab, var(--accent) 8%, var(--canvas));',
    '',
    '  /* Scrollbar Styling */',
    '  scrollbar-color: var(--stone) transparent;',
    '  scrollbar-width: thin;',
    '',
    '  /* Spacing Scale (4px base) */',
    ...spacingLines,
    '',
    '  /* Corner Radii */',
    ...radiusLines,
    '',
    '  /* Motion & Elevation */',
    '  --duration-routine: 150ms;',
    '  --ease-swiss: cubic-bezier(0.16, 1, 0.3, 1);',
    '  --shadow-none: none;',
    '}',
  ].join('\n');
}

export function buildTailwindThemeBlock(
  colors: ColorToken[],
  fonts: FontFamilySpec[],
  radii: RadiusToken[],
): string {
  const colorLines = colors.map((color) => `  --color-${color.id}: ${color.hex};`);
  const fontLines = fonts.map(
    (font) => `  ${font.cssVar}: "${font.name}", ${font.fallback};`,
  );
  const radiusLines = radii
    .filter((r) => r.px > 0)
    .map((radius) => `  ${radius.cssVar}: ${radius.px}px;`);

  return [
    '@import "tailwindcss";',
    '',
    '@theme {',
    '  /* Colors */',
    ...colorLines,
    '',
    '  /* Font Families */',
    ...fontLines,
    '',
    '  /* Radii */',
    ...radiusLines,
    '}',
  ].join('\n');
}

export function buildJsonTokens(
  colors: ColorToken[],
  fonts: FontFamilySpec[],
  spacing: SpacingToken[],
  radii: RadiusToken[],
): string {
  const colorObj: Record<string, { value: string; type: string; description: string }> = {};
  for (const c of colors) {
    colorObj[c.id] = {
      value: c.hex,
      type: 'color',
      description: c.role,
    };
  }

  const fontObj: Record<string, { value: string; weights: string[]; type: string }> = {};
  for (const f of fonts) {
    fontObj[f.id] = {
      value: f.name,
      weights: f.weights,
      type: 'fontFamily',
    };
  }

  const spacingObj: Record<string, { value: string; rem: string; type: string }> = {};
  for (const s of spacing) {
    spacingObj[s.step] = {
      value: `${s.px}px`,
      rem: s.rem,
      type: 'dimension',
    };
  }

  const radiusObj: Record<string, { value: string; type: string }> = {};
  for (const r of radii) {
    radiusObj[r.name.toLowerCase().replace(/\s+/g, '-')] = {
      value: `${r.px}px`,
      type: 'dimension',
    };
  }

  return JSON.stringify(
    {
      $description: 'Swiss Minimalism warm light-only design system tokens.',
      color: colorObj,
      fontFamily: fontObj,
      spacing: spacingObj,
      radius: radiusObj,
      motion: {
        durationRoutine: { value: '150ms', type: 'duration' },
        easeSwiss: { value: 'cubic-bezier(0.16, 1, 0.3, 1)', type: 'cubicBezier' },
      },
    },
    null,
    2,
  );
}
