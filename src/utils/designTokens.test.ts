import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COLOR_TOKENS,
  FONT_FAMILIES,
  MODERN_WEB_GUIDES,
  RADIUS_SCALE,
  SPACING_SCALE,
} from '../data/designSystem';
import {
  buildAgentSkillMd,
  buildCssTokens,
  buildJsonTokens,
  buildTailwindThemeBlock,
  computeNestedRadius,
  filterModernWebGuides,
  getContrastRatio,
  getRelativeLuminance,
  getWcagGrade,
  hexToRgb,
  parseSectionFromHash,
} from './designTokens';

test('hexToRgb converts valid 6-digit hex strings', () => {
  assert.deepEqual(hexToRgb('#FAF8F5'), { r: 250, g: 248, b: 245 });
  assert.deepEqual(hexToRgb('181615'), { r: 24, g: 22, b: 21 });
  assert.throws(() => hexToRgb('#FFF'));
});

test('relative luminance and contrast ratio match WCAG reference math', () => {
  assert.ok(getRelativeLuminance('#FFFFFF') > 0.99);
  assert.ok(getRelativeLuminance('#000000') < 0.001);
  assert.equal(getContrastRatio('#000000', '#FFFFFF'), 21);

  const inkOnPaper = getContrastRatio('#181615', '#FAF8F5');
  assert.ok(inkOnPaper >= 15, `expected AAA contrast >= 15, got ${inkOnPaper}`);
  assert.equal(getWcagGrade(inkOnPaper), 'AAA');

  const mutedOnPaper = getContrastRatio('#5E5650', '#FAF8F5');
  assert.ok(mutedOnPaper >= 6, `expected strong AA contrast, got ${mutedOnPaper}`);
  assert.equal(getWcagGrade(mutedOnPaper), 'AA');

  const accentOnPaper = getContrastRatio('#2563EB', '#FAF8F5');
  assert.ok(accentOnPaper >= 4.5, `expected accent AA contrast, got ${accentOnPaper}`);
  assert.equal(getWcagGrade(accentOnPaper), 'AA');
});

test('WCag grade thresholds distinguish normal vs large text', () => {
  assert.equal(getWcagGrade(7.5), 'AAA');
  assert.equal(getWcagGrade(5.0), 'AA');
  assert.equal(getWcagGrade(3.5), 'AA Large');
  assert.equal(getWcagGrade(2.1), 'Fail');
  assert.equal(getWcagGrade(3.5, true), 'AA');
  assert.equal(getWcagGrade(4.6, true), 'AAA');
});

test('computeNestedRadius clamps negative inner radius to zero', () => {
  assert.equal(computeNestedRadius(12, 4), 8);
  assert.equal(computeNestedRadius(10, 4), 6);
  assert.equal(computeNestedRadius(8, 12), 0);
});

test('parseSectionFromHash supports canonical sections and legacy anchors', () => {
  assert.equal(parseSectionFromHash('#colors'), 'colors');
  assert.equal(parseSectionFromHash('#typography'), 'typography');
  assert.equal(parseSectionFromHash('#fonts'), 'typography');
  assert.equal(parseSectionFromHash('#layout'), 'layout');
  assert.equal(parseSectionFromHash('#components'), 'components');
  assert.equal(parseSectionFromHash('#icons'), 'icons');
  assert.equal(parseSectionFromHash('#imk-set'), 'icons');
  assert.equal(parseSectionFromHash('#palette'), 'colors');
  assert.equal(parseSectionFromHash('#standards'), 'standards');
  assert.equal(parseSectionFromHash('#modern-web'), 'standards');
  assert.equal(parseSectionFromHash('#guidance'), 'standards');
  assert.equal(parseSectionFromHash('#unknown'), 'overview');
  assert.equal(parseSectionFromHash(''), 'overview');
});

test('filterModernWebGuides filters by category and returns all guides', () => {
  const all = filterModernWebGuides(MODERN_WEB_GUIDES, 'All');
  assert.equal(all.length, MODERN_WEB_GUIDES.length);
  const html = filterModernWebGuides(MODERN_WEB_GUIDES, 'HTML & Top Layer');
  assert.ok(html.length >= 2);
  assert.ok(html.every((g) => g.category === 'HTML & Top Layer'));
  const motion = filterModernWebGuides(MODERN_WEB_GUIDES, 'Motion');
  assert.equal(motion.length, 1);
  assert.equal(motion[0].guideSlug, 'motion');
});

test('token export builders produce valid CSS, Tailwind, and JSON output', () => {
  const css = buildCssTokens(COLOR_TOKENS, FONT_FAMILIES, SPACING_SCALE, RADIUS_SCALE);
  assert.match(css, /:root \{/);
  assert.match(css, /color-scheme: light;/);
  assert.match(css, /color-mix\(in oklab/);
  assert.match(css, /--canvas: #FAF8F5;/);
  assert.match(css, /--accent: #2563EB;/);
  assert.match(css, /--font-display: "Plus Jakarta Sans"/);

  const tw = buildTailwindThemeBlock(COLOR_TOKENS, FONT_FAMILIES, RADIUS_SCALE);
  assert.match(tw, /@theme \{/);
  assert.match(tw, /--color-canvas: #FAF8F5;/);
  assert.match(tw, /--color-accent: #2563EB;/);

  const jsonText = buildJsonTokens(COLOR_TOKENS, FONT_FAMILIES, SPACING_SCALE, RADIUS_SCALE);
  const parsed = JSON.parse(jsonText);
  assert.equal(parsed.color.canvas.value, '#FAF8F5');
  assert.equal(parsed.fontFamily.mono.value, 'IBM Plex Mono');
  assert.equal(parsed.spacing['4'].value, '16px');
  assert.equal(parsed.radius['card-surface'].value, '12px');
});

test('buildAgentSkillMd emits valid frontmatter, bundle pointers, and system constraints', () => {
  const md = buildAgentSkillMd(
    COLOR_TOKENS,
    FONT_FAMILIES,
    RADIUS_SCALE,
    MODERN_WEB_GUIDES,
    24,
    43,
  );
  assert.match(md, /^---\nname: swiss-minimalism-design-system\n/);
  assert.match(md, /tokens\/design-system-tokens\.css/);
  assert.match(md, /tokens\/tailwind-theme\.css/);
  assert.match(md, /tokens\/design-system-tokens\.json/);
  assert.match(md, /tokens\/icon-library-sprite\.svg/);
  assert.match(md, /67 symbols: 24 editorial \+ 43 `imk`/);
  assert.match(md, /#FAF8F5/);
  assert.match(md, /#2563EB/);
  assert.match(md, /modern-web-guidance@latest legacy-scan/);
});
