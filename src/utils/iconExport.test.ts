import test from 'node:test';
import assert from 'node:assert/strict';
import { ICONS, SEED_ICONS } from '../data/icons';
import {
  buildSpriteSvg,
  buildSvgString,
  buildTsxComponent,
  filterIcons,
  groupCategoryCounts,
  toPascalCase,
} from './iconExport';

test('seed library includes all 5 preserved icons', () => {
  const seedIds = SEED_ICONS.map((icon) => icon.id).sort();
  assert.deepEqual(seedIds, [
    'caravel-ship',
    'isometric-cube',
    'money-ledger',
    'penrose-tribar',
    'profile-dossier',
  ]);
});

test('all icons have unique ids, metadata, and valid primitives', () => {
  const seen = new Set<string>();
  for (const icon of ICONS) {
    assert.equal(seen.has(icon.id), false, `Duplicate icon id: ${icon.id}`);
    seen.add(icon.id);
    assert.ok(icon.name.trim().length > 0, `Empty name on ${icon.id}`);
    assert.ok(icon.keywords.length > 0, `Missing keywords on ${icon.id}`);
    assert.ok(icon.primitives.length > 0, `Missing primitives on ${icon.id}`);
    assert.ok(
      icon.baseStrokeWidth >= 1.25 && icon.baseStrokeWidth <= 1.4,
      `Stroke width outside 1.3-1.35 grammar on ${icon.id}: ${icon.baseStrokeWidth}`,
    );
  }
});

test('buildSvgString enforces 44x44 viewBox and toggles accent color', () => {
  const cube = ICONS.find((icon) => icon.id === 'isometric-cube');
  assert.ok(cube);

  const coloredSvg = buildSvgString(cube, { accentEnabled: true, strokePreset: 'regular' }, 64);
  assert.match(coloredSvg, /xmlns="http:\/\/www\.w3\.org\/2000\/svg"/);
  assert.match(coloredSvg, /viewBox="0 0 44 44"/);
  assert.match(coloredSvg, /width="64" height="64"/);
  assert.match(coloredSvg, /#2563EB/);
  assert.match(coloredSvg, /#181615/);
  assert.match(coloredSvg, /stroke-linecap="round"/);
  assert.match(coloredSvg, /stroke-linejoin="round"/);

  const monoSvg = buildSvgString(cube, { accentEnabled: false, strokePreset: 'regular' }, 64);
  assert.doesNotMatch(monoSvg, /#2563EB/);
  assert.match(monoSvg, /#433D39/);
});

test('buildSvgString scales stroke weight cleanly across presets', () => {
  const ledger = ICONS.find((icon) => icon.id === 'money-ledger');
  assert.ok(ledger);

  const lightSvg = buildSvgString(ledger, { accentEnabled: true, strokePreset: 'light' });
  const regularSvg = buildSvgString(ledger, { accentEnabled: true, strokePreset: 'regular' });
  const boldSvg = buildSvgString(ledger, { accentEnabled: true, strokePreset: 'bold' });

  assert.match(lightSvg, /stroke-width="1\.1"/);
  assert.match(regularSvg, /stroke-width="1\.3"/);
  assert.match(boldSvg, /stroke-width="1\.63"/);
});

test('buildTsxComponent generates valid PascalCase React JSX component', () => {
  assert.equal(toPascalCase('money-ledger'), 'MoneyLedger');
  assert.equal(toPascalCase('penrose-tribar'), 'PenroseTribar');

  const dossier = ICONS.find((icon) => icon.id === 'profile-dossier');
  assert.ok(dossier);

  const tsx = buildTsxComponent(dossier, { accentEnabled: true, strokePreset: 'regular' });
  assert.match(tsx, /export function ProfileDossierIcon/);
  assert.match(tsx, /strokeWidth=\{1\.35\}/);
  assert.match(tsx, /fillOpacity=\{0\.12\}/);
  assert.match(tsx, /strokeLinecap="round"/);
  assert.doesNotMatch(tsx, /fill-opacity=/);
  assert.doesNotMatch(tsx, /stroke-width=/);
});

test('buildSpriteSvg emits symbols for every icon', () => {
  const sprite = buildSpriteSvg(ICONS, { accentEnabled: true, strokePreset: 'regular' });
  for (const icon of ICONS) {
    assert.match(sprite, new RegExp(`id="icon-${icon.id}"`));
  }
});

test('filterIcons searches by name, keyword, and category accurately', () => {
  assert.equal(filterIcons(ICONS, '', 'All').length, ICONS.length);

  const finance = filterIcons(ICONS, '', 'Finance & Ledger');
  assert.equal(finance.length, 4);
  assert.ok(finance.every((icon) => icon.category === 'Finance & Ledger'));

  const cubeMatch = filterIcons(ICONS, 'favicon', 'All');
  assert.equal(cubeMatch.length, 1);
  assert.equal(cubeMatch[0].id, 'isometric-cube');

  const empty = filterIcons(ICONS, 'zzz-no-match-zzz', 'All');
  assert.equal(empty.length, 0);
});

test('groupCategoryCounts sums to total icon count', () => {
  const counts = groupCategoryCounts(ICONS);
  assert.equal(counts.All, ICONS.length);
  const sum = Object.entries(counts)
    .filter(([key]) => key !== 'All')
    .reduce((acc, [, value]) => acc + value, 0);
  assert.equal(sum, ICONS.length);
});
