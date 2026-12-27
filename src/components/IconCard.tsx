import type { IconDefinition, IconRenderOptions } from '../types/icon';
import { IconGlyph } from './IconGlyph';

interface IconCardProps {
  icon: IconDefinition;
  options: IconRenderOptions;
  isSelected: boolean;
  onSelect: (icon: IconDefinition) => void;
}

export function IconCard({
  icon,
  options,
  isSelected,
  onSelect,
}: IconCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(icon)}
      aria-label={`Inspect ${icon.name} icon`}
      aria-pressed={isSelected}
      data-testid={`icon-card-${icon.id}`}
      className={`group flex h-full w-full flex-col rounded-[12px] border bg-[#FAF8F5] p-5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
        isSelected
          ? 'border-[#2563EB] bg-[#F1ECE4]/40'
          : 'border-[#DFD8CE] hover:border-[#181615]/45 hover:bg-[#F1ECE4]/35'
      }`}
    >
      {/* Dual 40px and 64px specimen preview */}
      <div className="flex w-full items-end justify-between gap-4 border-b border-[#E5DFD7] pb-5">
        <div className="flex items-end gap-5">
          <div className="flex flex-col items-center gap-2">
            <div className="flex h-16 w-16 items-center justify-center transition-transform duration-150 group-hover:scale-[1.03]">
              <IconGlyph icon={icon} size={64} options={options} />
            </div>
            <span className="font-mono text-[11px] text-[#5E5650] tabular-nums">
              64px
            </span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center">
              <IconGlyph icon={icon} size={40} options={options} />
            </div>
            <span className="font-mono text-[11px] text-[#5E5650] tabular-nums">
              40px
            </span>
          </div>
        </div>
        {icon.isSeed && (
          <span className="self-start text-[11px] font-medium text-[#2563EB]">
            Seed
          </span>
        )}
      </div>

      {/* Unboxed quiet Swiss metadata */}
      <div className="mt-4 flex flex-1 flex-col">
        <h3 className="font-display text-[15px] font-semibold leading-snug tracking-tight text-[#181615]">
          {icon.name}
        </h3>
        <p className="mt-1 text-[12px] text-[#433D39]">{icon.category}</p>
        <p className="mt-2.5 truncate text-[12px] text-[#5E5650]">
          {icon.keywords.slice(0, 3).join(' · ')}
        </p>
      </div>
    </button>
  );
}
