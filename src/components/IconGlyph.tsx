import type { IconDefinition, IconRenderOptions } from '../types/icon';
import {
  CANVAS_SIZE,
  formatStrokeWidth,
  resolveColorToken,
  resolvePalette,
} from '../utils/iconExport';

interface IconGlyphProps {
  icon: IconDefinition;
  size: number;
  options: IconRenderOptions;
  className?: string;
  decorative?: boolean;
}

export function IconGlyph({
  icon,
  size,
  options,
  className,
  decorative = true,
}: IconGlyphProps) {
  const palette = resolvePalette(options);
  const baseStroke = formatStrokeWidth(icon.baseStrokeWidth, palette.strokeScale);

  return (
    <svg
      viewBox={`0 0 ${CANVAS_SIZE} ${CANVAS_SIZE}`}
      width={size}
      height={size}
      fill="none"
      className={className}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : icon.name}
    >
      <g
        fill="none"
        stroke={palette.ink}
        strokeWidth={baseStroke}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {icon.primitives.map((primitive, index) => {
          const { attrs } = primitive;
          const commonProps = {
            fill: resolveColorToken(attrs.fill, palette),
            fillOpacity: attrs.fillOpacity,
            stroke: resolveColorToken(attrs.stroke, palette),
            strokeOpacity: attrs.strokeOpacity,
            strokeWidth:
              attrs.strokeWidth !== undefined
                ? formatStrokeWidth(attrs.strokeWidth, palette.strokeScale)
                : undefined,
            strokeLinecap: attrs.strokeLinecap,
            strokeLinejoin: attrs.strokeLinejoin,
            strokeDasharray: attrs.strokeDasharray,
          };

          switch (primitive.tag) {
            case 'rect':
              return (
                <rect
                  key={index}
                  x={attrs.x}
                  y={attrs.y}
                  width={attrs.width}
                  height={attrs.height}
                  rx={attrs.rx}
                  ry={attrs.ry}
                  {...commonProps}
                />
              );
            case 'circle':
              return (
                <circle
                  key={index}
                  cx={attrs.cx}
                  cy={attrs.cy}
                  r={attrs.r}
                  {...commonProps}
                />
              );
            case 'ellipse':
              return (
                <ellipse
                  key={index}
                  cx={attrs.cx}
                  cy={attrs.cy}
                  rx={attrs.rx}
                  ry={attrs.ry}
                  {...commonProps}
                />
              );
            case 'line':
              return (
                <line
                  key={index}
                  x1={attrs.x1}
                  y1={attrs.y1}
                  x2={attrs.x2}
                  y2={attrs.y2}
                  {...commonProps}
                />
              );
            case 'polyline':
              return (
                <polyline
                  key={index}
                  points={attrs.points}
                  {...commonProps}
                />
              );
            case 'polygon':
              return (
                <polygon
                  key={index}
                  points={attrs.points}
                  {...commonProps}
                />
              );
            case 'path':
              return <path key={index} d={attrs.d} {...commonProps} />;
            default:
              return null;
          }
        })}
      </g>
    </svg>
  );
}
