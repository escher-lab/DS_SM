import type {
  IconDefinition,
  IconRenderOptions,
  ImkIconCategory,
  ImkIconDefinition,
  PngSize,
  ResolvedIconPalette,
  SvgPrimitive,
} from '../types/icon';
import { IMK_CANVAS_SIZE } from '../data/imkIcons';
import {
  buildSpriteSvg,
  formatStrokeWidth,
  resolveColorToken,
  resolvePalette,
  triggerDownload,
} from './iconExport';

const DEFAULT_IMK_OPTIONS: IconRenderOptions = {
  accentEnabled: true,
  strokePreset: 'regular',
};

function serializeDuotoneAttrs(
  primitive: SvgPrimitive,
  palette: ResolvedIconPalette,
  jsxMode: boolean,
): Array<[string, string | number]> {
  const { attrs } = primitive;
  const pairs: Array<[string, string | number]> = [];
  const k = (htmlKey: string, jsxKey: string) => (jsxMode ? jsxKey : htmlKey);

  const push = (key: string, value: string | number | undefined) => {
    if (value !== undefined) pairs.push([key, value]);
  };

  push('x', attrs.x);
  push('y', attrs.y);
  push('width', attrs.width);
  push('height', attrs.height);
  push('rx', attrs.rx);
  push('ry', attrs.ry);
  push('cx', attrs.cx);
  push('cy', attrs.cy);
  push('r', attrs.r);
  push('x1', attrs.x1);
  push('y1', attrs.y1);
  push('x2', attrs.x2);
  push('y2', attrs.y2);
  push('points', attrs.points);
  push('d', attrs.d);

  push('fill', resolveColorToken(attrs.fill, palette));
  push(k('fill-opacity', 'fillOpacity'), attrs.fillOpacity);
  push('stroke', resolveColorToken(attrs.stroke, palette));
  push(k('stroke-opacity', 'strokeOpacity'), attrs.strokeOpacity);

  if (attrs.strokeWidth !== undefined) {
    push(
      k('stroke-width', 'strokeWidth'),
      formatStrokeWidth(attrs.strokeWidth, palette.strokeScale),
    );
  }

  push(k('stroke-linecap', 'strokeLinecap'), attrs.strokeLinecap);
  push(k('stroke-linejoin', 'strokeLinejoin'), attrs.strokeLinejoin);
  push(k('stroke-dasharray', 'strokeDasharray'), attrs.strokeDasharray);

  return pairs;
}

export function buildImkSvgString(
  icon: ImkIconDefinition,
  options: IconRenderOptions = DEFAULT_IMK_OPTIONS,
  size?: number,
): string {
  const palette = resolvePalette(options);
  const strokeWidth = formatStrokeWidth(icon.baseStrokeWidth, palette.strokeScale);
  const dim = size ? ` width="${size}" height="${size}"` : '';

  const body = icon.primitives.map((primitive) => {
    const attrs = serializeDuotoneAttrs(primitive, palette, false)
      .map(([k, v]) => `${k}="${v}"`)
      .join(' ');
    return `    <${primitive.tag} ${attrs} />`;
  });

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${IMK_CANVAS_SIZE} ${IMK_CANVAS_SIZE}"${dim} fill="none" role="img" aria-label="${icon.name}">`,
    `  <g fill="none" stroke="${palette.ink}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">`,
    ...body,
    '  </g>',
    '</svg>',
  ].join('\n');
}

export function buildImkTsxComponent(
  icon: ImkIconDefinition,
  options: IconRenderOptions = DEFAULT_IMK_OPTIONS,
): string {
  const palette = resolvePalette(options);
  const strokeWidth = formatStrokeWidth(icon.baseStrokeWidth, palette.strokeScale);

  const body = icon.primitives.map((primitive) => {
    const attrs = serializeDuotoneAttrs(primitive, palette, true)
      .map(([k, v]) => (typeof v === 'number' ? `${k}={${v}}` : `${k}="${v}"`))
      .join(' ');
    return `        <${primitive.tag} ${attrs} />`;
  });

  return [
    "import type { CSSProperties } from 'react';",
    '',
    'export interface ImkIconProps {',
    '  size?: number;',
    '  className?: string;',
    '  style?: CSSProperties;',
    '  title?: string;',
    '}',
    '',
    `export function ${icon.name}({`,
    `  size = ${IMK_CANVAS_SIZE},`,
    '  className,',
    '  style,',
    `  title = '${icon.name}',`,
    '}: ImkIconProps) {',
    '  return (',
    '    <svg',
    `      viewBox="0 0 ${IMK_CANVAS_SIZE} ${IMK_CANVAS_SIZE}"`,
    '      width={size}',
    '      height={size}',
    '      fill="none"',
    '      className={className}',
    '      style={style}',
    '      role="img"',
    '      aria-label={title}',
    '    >',
    '      <g',
    '        fill="none"',
    `        stroke="${palette.ink}"`,
    `        strokeWidth={${strokeWidth}}`,
    '        strokeLinecap="round"',
    '        strokeLinejoin="round"',
    '      >',
    ...body,
    '      </g>',
    '    </svg>',
    '  );',
    '}',
  ].join('\n');
}

export function buildImkBundleTsx(
  icons: ImkIconDefinition[],
  options: IconRenderOptions = DEFAULT_IMK_OPTIONS,
): string {
  const palette = resolvePalette(options);
  const header = [
    "import type { CSSProperties } from 'react';",
    '',
    'export interface ImkIconProps {',
    '  size?: number;',
    '  className?: string;',
    '  style?: CSSProperties;',
    '  title?: string;',
    '}',
    '',
  ];

  const components = icons.map((icon) => {
    const strokeWidth = formatStrokeWidth(icon.baseStrokeWidth, palette.strokeScale);
    const body = icon.primitives.map((primitive) => {
      const attrs = serializeDuotoneAttrs(primitive, palette, true)
        .map(([k, v]) => (typeof v === 'number' ? `${k}={${v}}` : `${k}="${v}"`))
        .join(' ');
      return `        <${primitive.tag} ${attrs} />`;
    });

    return [
      `export function ${icon.name}({ size = ${IMK_CANVAS_SIZE}, className, style, title = '${icon.name}' }: ImkIconProps) {`,
      '  return (',
      `    <svg viewBox="0 0 ${IMK_CANVAS_SIZE} ${IMK_CANVAS_SIZE}" width={size} height={size} fill="none" className={className} style={style} role="img" aria-label={title}>`,
      `      <g fill="none" stroke="${palette.ink}" strokeWidth={${strokeWidth}} strokeLinecap="round" strokeLinejoin="round">`,
      ...body,
      '      </g>',
      '    </svg>',
      '  );',
      '}',
    ].join('\n');
  });

  return [...header, ...components.map((block) => `${block}\n`)].join('\n');
}

export function buildImkSpriteSvg(
  icons: ImkIconDefinition[],
  options: IconRenderOptions = DEFAULT_IMK_OPTIONS,
): string {
  const palette = resolvePalette(options);
  const symbols = icons.map((icon) => {
    const strokeWidth = formatStrokeWidth(icon.baseStrokeWidth, palette.strokeScale);
    const body = icon.primitives
      .map((primitive) => {
        const attrs = serializeDuotoneAttrs(primitive, palette, false)
          .map(([k, v]) => `${k}="${v}"`)
          .join(' ');
        return `      <${primitive.tag} ${attrs} />`;
      })
      .join('\n');

    return [
      `  <symbol id="imk-${icon.name}" viewBox="0 0 ${IMK_CANVAS_SIZE} ${IMK_CANVAS_SIZE}">`,
      `    <g fill="none" stroke="${palette.ink}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">`,
      body,
      '    </g>',
      '  </symbol>',
    ].join('\n');
  });

  return [
    '<svg xmlns="http://www.w3.org/2000/svg" style="display:none">',
    ...symbols,
    '</svg>',
  ].join('\n');
}

export function buildCombinedSpriteSvg(
  editorialIcons: IconDefinition[],
  editorialOptions: IconRenderOptions,
  imkIcons: ImkIconDefinition[],
  imkOptions: IconRenderOptions = editorialOptions,
): string {
  const editorialBody = buildSpriteSvg(editorialIcons, editorialOptions)
    .replace(/^<svg[^>]*>\n/, '')
    .replace(/\n<\/svg>$/, '');
  const imkBody = buildImkSpriteSvg(imkIcons, imkOptions)
    .replace(/^<svg[^>]*>\n/, '')
    .replace(/\n<\/svg>$/, '');

  return [
    '<svg xmlns="http://www.w3.org/2000/svg" style="display:none">',
    editorialBody,
    imkBody,
    '</svg>',
  ]
    .filter(Boolean)
    .join('\n');
}

export function filterImkIcons(
  icons: ImkIconDefinition[],
  query: string,
  category: ImkIconCategory | 'All',
): ImkIconDefinition[] {
  const normalized = query.trim().toLowerCase();
  return icons.filter((icon) => {
    if (category !== 'All' && icon.category !== category) return false;
    if (!normalized) return true;
    const haystack = [icon.name, icon.category, icon.description, ...icon.keywords]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalized);
  });
}

export function groupImkCategoryCounts(
  icons: ImkIconDefinition[],
): Record<string, number> {
  const counts: Record<string, number> = { All: icons.length };
  for (const icon of icons) {
    counts[icon.category] = (counts[icon.category] ?? 0) + 1;
  }
  return counts;
}

export function downloadImkSvg(
  icon: ImkIconDefinition,
  options: IconRenderOptions = DEFAULT_IMK_OPTIONS,
): void {
  const svg = buildImkSvgString(icon, options, IMK_CANVAS_SIZE);
  const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
  triggerDownload(blob, `imk-${icon.name}.svg`);
}

export function downloadImkBundleTsx(
  icons: ImkIconDefinition[],
  options: IconRenderOptions = DEFAULT_IMK_OPTIONS,
): void {
  const tsx = buildImkBundleTsx(icons, options);
  const blob = new Blob([tsx], { type: 'text/typescript;charset=utf-8' });
  triggerDownload(blob, 'imkIcons.tsx');
}

export function downloadImkSpriteSvg(
  icons: ImkIconDefinition[],
  options: IconRenderOptions = DEFAULT_IMK_OPTIONS,
): void {
  const sprite = buildImkSpriteSvg(icons, options);
  const blob = new Blob([sprite], { type: 'image/svg+xml;charset=utf-8' });
  triggerDownload(blob, 'imk-sprite.svg');
}

export function downloadCombinedSpriteSvg(
  editorialIcons: IconDefinition[],
  editorialOptions: IconRenderOptions,
  imkIcons: ImkIconDefinition[],
  imkOptions: IconRenderOptions = editorialOptions,
): void {
  const sprite = buildCombinedSpriteSvg(
    editorialIcons,
    editorialOptions,
    imkIcons,
    imkOptions,
  );
  const blob = new Blob([sprite], { type: 'image/svg+xml;charset=utf-8' });
  triggerDownload(blob, 'icon-library-sprite.svg');
}

export async function downloadImkPng(
  icon: ImkIconDefinition,
  options: IconRenderOptions,
  size: PngSize,
): Promise<void> {
  const svgMarkup = buildImkSvgString(icon, options, size);
  const svgBlob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
  const svgUrl = URL.createObjectURL(svgBlob);

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Could not rasterize imk SVG to PNG.'));
      el.src = svgUrl;
    });

    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D context is unavailable.');

    ctx.clearRect(0, 0, size, size);
    ctx.drawImage(img, 0, 0, size, size);

    const pngBlob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (blob) resolve(blob);
        else reject(new Error('Failed to encode PNG.'));
      }, 'image/png');
    });

    triggerDownload(pngBlob, `imk-${icon.name}-${size}px.png`);
  } finally {
    URL.revokeObjectURL(svgUrl);
  }
}
