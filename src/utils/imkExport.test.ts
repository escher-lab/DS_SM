import test from 'node:test';
import assert from 'node:assert/strict';
import { ICONS } from '../data/icons';
import { IMK_CATEGORIES, IMK_ICONS, IMK_RELATED_PAIRS } from '../data/imkIcons';
import {
  buildCombinedSpriteSvg,
  buildImkBundleTsx,
  buildImkSpriteSvg,
  buildImkSvgString,
  buildImkTsxComponent,
  filterImkIcons,
  groupImkCategoryCounts,
} from './imkExport';

const EXPECTED_NAMES = [
  'LayoutDashboard',
  'Inbox',
  'CalendarDays',
  'CheckSquare',
  'BookOpen',
  'CloudSun',
  'Newspaper',
  'Blocks',
  'Globe',
  'Sparkles',
  'Search',
  'Pin',
  'PinOff',
  'ArrowUpRight',
  'Plus',
  'X',
  'Check',
  'Trash2',
  'Send',
  'Download',
  'Power',
  'BookmarkPlus',
  'Mail',
  'MailOpen',
  'FileText',
  'FilePlus2',
  'Link2',
  'Tag',
  'User',
  'Users',
  'Bookmark',
  'BookmarkCheck',
  'ShieldAlert',
  'ShieldCheck',
  'Clock',
  'MapPin',
  'Sun',
  'Cloud',
  'CloudDrizzle',
  'CloudRain',
  'CloudSnow',
  'Droplets',
  'Wind',
];

const BLUE = { accentEnabled: true, strokePreset: 'regular' as const };
const MONO = { accentEnabled: false, strokePreset: 'regular' as const };

test('imk inventory contains all 43 exact icons across 7 categories', () => {
  assert.equal(IMK_ICONS.length, 43);
  const actualNames = IMK_ICONS.map((icon) => icon.name);
  assert.deepEqual(actualNames, EXPECTED_NAMES);

  const counts = groupImkCategoryCounts(IMK_ICONS);
  assert.equal(counts['Primary Sidebar Navigation'], 10);
  assert.equal(counts['Shell, Search & Links'], 4);
  assert.equal(counts['Actions & Controls'], 8);
  assert.equal(counts['Mail, Notes & Contacts'], 8);
  assert.equal(counts['Saved States & Security'], 4);
  assert.equal(counts['Calendar Metadata'], 2);
  assert.equal(counts['Weather Conditions'], 7);
  assert.equal(IMK_CATEGORIES.length, 7);
});

test('all related silhouette pairs exist and produce distinct SVG geometry', () => {
  for (const pair of IMK_RELATED_PAIRS) {
    const svgs = pair.names.map((name) => {
      const icon = IMK_ICONS.find((item) => item.name === name);
      assert.ok(icon, `Missing pair icon: ${name}`);
      return buildImkSvgString(icon, BLUE);
    });
    assert.equal(
      new Set(svgs).size,
      pair.names.length,
      `Related pair ${pair.title} must have distinct silhouettes`,
    );
  }
});

test('buildImkSvgString follows Editorial 44x44 duotone palette and stroke spec', () => {
  const icon = IMK_ICONS.find((item) => item.name === 'LayoutDashboard');
  assert.ok(icon);

  const blueSvg = buildImkSvgString(icon, BLUE, 44);
  assert.match(blueSvg, /viewBox="0 0 44 44"/);
  assert.match(blueSvg, /#FAF8F5/);
  assert.match(blueSvg, /#DED6CA/);
  assert.match(blueSvg, /#181615/);
  assert.match(blueSvg, /#2563EB/);
  assert.match(blueSvg, /stroke-linecap="round"/);
  assert.match(blueSvg, /stroke-linejoin="round"/);

  const monoSvg = buildImkSvgString(icon, MONO, 44);
  assert.doesNotMatch(monoSvg, /#2563EB/);
  assert.match(monoSvg, /#433D39/);
});

test('buildImkTsxComponent outputs valid React JSX component with duotone palette', () => {
  const icon = IMK_ICONS.find((item) => item.name === 'PinOff');
  assert.ok(icon);

  const tsx = buildImkTsxComponent(icon, BLUE);
  assert.match(tsx, /export function PinOff/);
  assert.match(tsx, /viewBox="0 0 44 44"/);
  assert.match(tsx, /strokeWidth=\{1\.35\}/);
  assert.match(tsx, /#2563EB/);
  assert.doesNotMatch(tsx, /stroke-width=/);
  assert.doesNotMatch(tsx, /fill-opacity=/);
});

test('buildImkBundleTsx and buildImkSpriteSvg include all 43 icons', () => {
  const bundle = buildImkBundleTsx(IMK_ICONS, BLUE);
  const sprite = buildImkSpriteSvg(IMK_ICONS, BLUE);

  for (const name of EXPECTED_NAMES) {
    assert.match(bundle, new RegExp(`export function ${name}\\(`));
    assert.match(sprite, new RegExp(`id="imk-${name}"`));
  }
});

test('filterImkIcons filters accurately by category and keyword', () => {
  const weather = filterImkIcons(IMK_ICONS, '', 'Weather Conditions');
  assert.equal(weather.length, 7);

  const wiki = filterImkIcons(IMK_ICONS, 'wiki', 'All');
  assert.equal(wiki.length, 1);
  assert.equal(wiki[0].name, 'Link2');
});

test('buildCombinedSpriteSvg exports all 24 editorial and 43 imk symbols together', () => {
  const combined = buildCombinedSpriteSvg(ICONS, BLUE, IMK_ICONS, BLUE);
  for (const icon of ICONS) {
    assert.match(combined, new RegExp(`id="icon-${icon.id}"`));
  }
  for (const name of EXPECTED_NAMES) {
    assert.match(combined, new RegExp(`id="imk-${name}"`));
  }
  const symbolCount = (combined.match(/<symbol /g) ?? []).length;
  assert.equal(symbolCount, ICONS.length + IMK_ICONS.length);
  assert.equal(symbolCount, 67);
});
