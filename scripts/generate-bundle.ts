import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import {
  COLOR_TOKENS,
  FONT_FAMILIES,
  MODERN_WEB_GUIDES,
  RADIUS_SCALE,
  SPACING_SCALE,
} from '../src/data/designSystem';
import { ICONS } from '../src/data/icons';
import { IMK_ICONS } from '../src/data/imkIcons';
import {
  buildAgentSkillMd,
  buildCssTokens,
  buildJsonTokens,
  buildTailwindThemeBlock,
} from '../src/utils/designTokens';
import { buildCombinedSpriteSvg } from '../src/utils/imkExport';

const DEFAULT_RENDER_OPTIONS = {
  accentEnabled: true,
  strokePreset: 'regular' as const,
};

const checkOnly = process.argv.includes('--check');

const outputs: Record<string, string> = {
  'SKILL.md': buildAgentSkillMd(
    COLOR_TOKENS,
    FONT_FAMILIES,
    RADIUS_SCALE,
    MODERN_WEB_GUIDES,
    ICONS.length,
    IMK_ICONS.length,
  ),
  'tokens/design-system-tokens.css': `${buildCssTokens(
    COLOR_TOKENS,
    FONT_FAMILIES,
    SPACING_SCALE,
    RADIUS_SCALE,
  )}\n`,
  'tokens/tailwind-theme.css': `${buildTailwindThemeBlock(
    COLOR_TOKENS,
    FONT_FAMILIES,
    RADIUS_SCALE,
  )}\n`,
  'tokens/design-system-tokens.json': `${buildJsonTokens(
    COLOR_TOKENS,
    FONT_FAMILIES,
    SPACING_SCALE,
    RADIUS_SCALE,
  )}\n`,
  'tokens/icon-library-sprite.svg': `${buildCombinedSpriteSvg(
    ICONS,
    DEFAULT_RENDER_OPTIONS,
    IMK_ICONS,
    DEFAULT_RENDER_OPTIONS,
  )}\n`,
};

const root = process.cwd();
let drifted = 0;

for (const [relativePath, expected] of Object.entries(outputs)) {
  const fullPath = resolve(root, relativePath);
  if (checkOnly) {
    let actual: string | null = null;
    try {
      actual = readFileSync(fullPath, 'utf8');
    } catch {
      actual = null;
    }
    if (actual !== expected) {
      console.error(`Out of date: ${relativePath}`);
      drifted += 1;
    } else {
      console.log(`Up to date: ${relativePath}`);
    }
  } else {
    mkdirSync(dirname(fullPath), { recursive: true });
    writeFileSync(fullPath, expected, 'utf8');
    console.log(`Wrote ${relativePath}`);
  }
}

if (checkOnly && drifted > 0) {
  console.error(
    `\n${drifted} generated file(s) out of date. Run: npx tsx scripts/generate-bundle.ts`,
  );
  process.exit(1);
}
