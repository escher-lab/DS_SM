import type {
  IconCategory,
  IconDefinition,
  IconRenderOptions,
  PngSize,
  ResolvedIconPalette,
  StrokePreset,
  SvgColorToken,
  SvgPrimitive,
} from '../types/icon';

export const CANVAS_SIZE = 44;

export function getStrokeMultiplier(preset: StrokePreset): number {
  switch (preset) {
    case 'light':
      return 0.85;
    case 'bold':
      return 1.25;
    case 'regular':
    default:
      return 1;
  }
}

export function resolvePalette(options: IconRenderOptions): ResolvedIconPalette {
  return {
    ink: '#181615',
    paper: '#FAF8F5',
    stone: '#DED6CA',
    // Monochrome stays strictly on the warm ink system (#433D39 preserves cube cutout separation)
    accent: options.accentEnabled ? '#2563EB' : '#433D39',
    strokeScale: getStrokeMultiplier(options.strokePreset),
  };
}

export function resolveColorToken(
  token: SvgColorToken | undefined,
  palette: ResolvedIconPalette,
): string | undefined {
  if (!token) return undefined;
  if (token === 'none') return 'none';
  return palette[token];
}

export function formatStrokeWidth(rawWidth: number, scale: number): number {
  return Number((rawWidth * scale).toFixed(2));
}

export function toPascalCase(id: string): string {
  return id
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((segment) => segment.charAt(0).toUpperCase() + segment.slice(1).toLowerCase())
    .join('');
}

function serializeAttrPairs(
  primitive: SvgPrimitive,
  palette: ResolvedIconPalette,
  baseStrokeWidth: number,
  jsxMode: boolean,
): Array<[string, string | number]> {
  const { attrs } = primitive;
  const pairs: Array<[string, string | number]> = [];
  const k = (htmlKey: string, jsxKey: string) => (jsxMode ? jsxKey : htmlKey);

  const pushIfDefined = (key: string, value: string | number | undefined) => {
    if (value !== undefined) {
      pairs.push([key, value]);
    }
  };

  pushIfDefined('x', attrs.x);
  pushIfDefined('y', attrs.y);
  pushIfDefined('width', attrs.width);
  pushIfDefined('height', attrs.height);
  pushIfDefined('rx', attrs.rx);
  pushIfDefined('ry', attrs.ry);
  pushIfDefined('cx', attrs.cx);
  pushIfDefined('cy', attrs.cy);
  pushIfDefined('r', attrs.r);
  pushIfDefined('x1', attrs.x1);
  pushIfDefined('y1', attrs.y1);
  pushIfDefined('x2', attrs.x2);
  pushIfDefined('y2', attrs.y2);
  pushIfDefined('points', attrs.points);
  pushIfDefined('d', attrs.d);

  const fill = resolveColorToken(attrs.fill, palette);
  pushIfDefined('fill', fill);
  pushIfDefined(k('fill-opacity', 'fillOpacity'), attrs.fillOpacity);

  const stroke = resolveColorToken(attrs.stroke, palette);
  pushIfDefined('stroke', stroke);
  pushIfDefined(k('stroke-opacity', 'strokeOpacity'), attrs.strokeOpacity);

  if (attrs.strokeWidth !== undefined) {
    pushIfDefined(
      k('stroke-width', 'strokeWidth'),
      formatStrokeWidth(attrs.strokeWidth, palette.strokeScale),
    );
  } else if (stroke && stroke !== 'none' && attrs.strokeWidth === undefined) {
    // Inherited from outer <g>; only emit when explicitly overridden
    void baseStrokeWidth;
  }

  pushIfDefined(k('stroke-linecap', 'strokeLinecap'), attrs.strokeLinecap);
  pushIfDefined(k('stroke-linejoin', 'strokeLinejoin'), attrs.strokeLinejoin);
  pushIfDefined(k('stroke-dasharray', 'strokeDasharray'), attrs.strokeDasharray);

  return pairs;
}

export function buildSvgString(
  icon: IconDefinition,
  options: IconRenderOptions,
  size?: number,
): string {
  const palette = resolvePalette(options);
  const strokeWidth = formatStrokeWidth(icon.baseStrokeWidth, palette.strokeScale);
  const dimensionAttrs = size ? ` width="${size}" height="${size}"` : '';

  const bodyLines = icon.primitives.map((primitive) => {
    const attrs = serializeAttrPairs(primitive, palette, icon.baseStrokeWidth, false)
      .map(([key, value]) => `${key}="${value}"`)
      .join(' ');
    return `    <${primitive.tag} ${attrs} />`;
  });

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${CANVAS_SIZE} ${CANVAS_SIZE}"${dimensionAttrs} fill="none" role="img" aria-label="${icon.name}">`,
    `  <g fill="none" stroke="${palette.ink}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">`,
    ...bodyLines,
    '  </g>',
    '</svg>',
  ].join('\n');
}

export function buildTsxComponent(
  icon: IconDefinition,
  options: IconRenderOptions,
): string {
  const palette = resolvePalette(options);
  const componentName = `${toPascalCase(icon.id)}Icon`;
  const strokeWidth = formatStrokeWidth(icon.baseStrokeWidth, palette.strokeScale);

  const bodyLines = icon.primitives.map((primitive) => {
    const attrs = serializeAttrPairs(primitive, palette, icon.baseStrokeWidth, true)
      .map(([key, value]) =>
        typeof value === 'number' ? `${key}={${value}}` : `${key}="${value}"`,
      )
      .join(' ');
    return `        <${primitive.tag} ${attrs} />`;
  });

  return [
    `export interface ${componentName}Props {`,
    '  size?: number;',
    '  className?: string;',
    '  title?: string;',
    '}',
    '',
    `export function ${componentName}({`,
    '  size = 44,',
    '  className,',
    `  title = '${icon.name}',`,
    `}: ${componentName}Props) {`,
    '  return (',
    '    <svg',
    `      viewBox="0 0 ${CANVAS_SIZE} ${CANVAS_SIZE}"`,
    '      width={size}',
    '      height={size}',
    '      fill="none"',
    '      className={className}',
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
    ...bodyLines,
    '      </g>',
    '    </svg>',
    '  );',
    '}',
  ].join('\n');
}

export function buildSpriteSvg(
  icons: IconDefinition[],
  options: IconRenderOptions,
): string {
  const palette = resolvePalette(options);
  const symbols = icons.map((icon) => {
    const strokeWidth = formatStrokeWidth(icon.baseStrokeWidth, palette.strokeScale);
    const body = icon.primitives
      .map((primitive) => {
        const attrs = serializeAttrPairs(primitive, palette, icon.baseStrokeWidth, false)
          .map(([key, value]) => `${key}="${value}"`)
          .join(' ');
        return `      <${primitive.tag} ${attrs} />`;
      })
      .join('\n');

    return [
      `  <symbol id="icon-${icon.id}" viewBox="0 0 ${CANVAS_SIZE} ${CANVAS_SIZE}">`,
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

export function filterIcons(
  icons: IconDefinition[],
  query: string,
  category: IconCategory | 'All',
): IconDefinition[] {
  const normalizedQuery = query.trim().toLowerCase();

  return icons.filter((icon) => {
    const matchesCategory = category === 'All' || icon.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;

    const haystack = [
      icon.name,
      icon.id,
      icon.category,
      icon.description,
      ...icon.keywords,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export function groupCategoryCounts(
  icons: IconDefinition[],
): Record<string, number> {
  const counts: Record<string, number> = { All: icons.length };
  for (const icon of icons) {
    counts[icon.category] = (counts[icon.category] ?? 0) + 1;
  }
  return counts;
}

export function triggerDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadIconSvg(
  icon: IconDefinition,
  options: IconRenderOptions,
): void {
  const svg = buildSvgString(icon, options, CANVAS_SIZE);
  const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
  triggerDownload(blob, `${icon.id}.svg`);
}

export function downloadSpriteSvg(
  icons: IconDefinition[],
  options: IconRenderOptions,
): void {
  const sprite = buildSpriteSvg(icons, options);
  const blob = new Blob([sprite], { type: 'image/svg+xml;charset=utf-8' });
  triggerDownload(blob, 'icon-sprite.svg');
}

export async function downloadIconPng(
  icon: IconDefinition,
  options: IconRenderOptions,
  size: PngSize,
): Promise<void> {
  const svgMarkup = buildSvgString(icon, options, size);
  const svgBlob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
  const svgUrl = URL.createObjectURL(svgBlob);

  try {
    const image = await new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('Could not rasterize SVG icon to PNG.'));
      img.src = svgUrl;
    });

    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Canvas 2D context is unavailable.');
    }

    ctx.clearRect(0, 0, size, size);
    ctx.drawImage(image, 0, 0, size, size);

    const pngBlob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (blob) {
          resolve(blob);
        } else {
          reject(new Error('Failed to encode PNG file.'));
        }
      }, 'image/png');
    });

    triggerDownload(pngBlob, `${icon.id}-${size}px.png`);
  } finally {
    URL.revokeObjectURL(svgUrl);
  }
}
