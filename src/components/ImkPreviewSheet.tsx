import { useMemo } from 'react';
import type {
  IconRenderOptions,
  ImkIconCategory,
  ImkIconDefinition,
  StrokePreset,
} from '../types/icon';
import {
  IMK_CATEGORIES,
  IMK_COLOR_ROLES,
  IMK_ICONS,
  IMK_RELATED_PAIRS,
} from '../data/imkIcons';
import {
  downloadImkBundleTsx,
  downloadImkSpriteSvg,
  filterImkIcons,
  groupImkCategoryCounts,
} from '../utils/imkExport';
import { ImkIconGlyph } from './ImkIconGlyph';
import { Code2, Download, RotateCcw, Search, X } from 'lucide-react';

interface ImkPreviewSheetProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedCategory: ImkIconCategory | 'All';
  onCategoryChange: (cat: ImkIconCategory | 'All') => void;
  renderOptions: IconRenderOptions;
  onRenderOptionsChange: (next: IconRenderOptions) => void;
  selectedIconName: string | null;
  onSelectIcon: (icon: ImkIconDefinition) => void;
  hideSearch?: boolean;
}

const STROKE_OPTIONS: Array<{ value: StrokePreset; label: string }> = [
  { value: 'light', label: 'Light' },
  { value: 'regular', label: 'Regular' },
  { value: 'bold', label: 'Bold' },
];

export function ImkPreviewSheet({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  renderOptions,
  onRenderOptionsChange,
  selectedIconName,
  onSelectIcon,
  hideSearch = false,
}: ImkPreviewSheetProps) {
  const categoryCounts = useMemo(() => groupImkCategoryCounts(IMK_ICONS), []);

  const filteredIcons = useMemo(
    () => filterImkIcons(IMK_ICONS, searchQuery, selectedCategory),
    [searchQuery, selectedCategory],
  );

  const groupedSections = useMemo(() => {
    const sections: Array<{
      category: ImkIconCategory;
      number: number;
      icons: ImkIconDefinition[];
    }> = [];

    IMK_CATEGORIES.forEach((category, idx) => {
      const icons = filteredIcons.filter((item) => item.category === category);
      if (icons.length > 0) {
        sections.push({ category, number: idx + 1, icons });
      }
    });

    return sections;
  }, [filteredIcons]);

  const iconByName = useMemo(() => {
    const map = new Map<string, ImkIconDefinition>();
    for (const icon of IMK_ICONS) map.set(icon.name, icon);
    return map;
  }, []);

  const blueOptions: IconRenderOptions = useMemo(
    () => ({ accentEnabled: true, strokePreset: renderOptions.strokePreset }),
    [renderOptions.strokePreset],
  );

  const monoOptions: IconRenderOptions = useMemo(
    () => ({ accentEnabled: false, strokePreset: renderOptions.strokePreset }),
    [renderOptions.strokePreset],
  );

  const hasFilter = searchQuery.trim().length > 0 || selectedCategory !== 'All';

  return (
    <div className="space-y-6">
      {/* Toolbar: Header / Optional Search, Stroke Preset, Bundle Export */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        {hideSearch ? (
          <div>
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#181615]">
                imk 44×44 Duotone Set
              </h2>
              <span className="font-mono text-[12px] text-[#5E5650] tabular-nums">
                44×44 · 1.35px · #FAF8F5 / #DED6CA / #2563EB
              </span>
            </div>
            <p className="mt-1 max-w-2xl text-[14px] text-[#433D39]">
              43 icons for the imk local-first PIM and Knowledge Base, crafted
              in the same warm paper, stone shadow plate, and blue accent grammar
              as the Editorial 44×44 collection.
            </p>
          </div>
        ) : (
          <div className="relative w-full lg:max-w-[400px]">
            <label htmlFor="imk-search" className="sr-only">
              Search imk icons by name, category, or keyword
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5E5650]"
              aria-hidden="true"
            />
            <input
              id="imk-search"
              type="search"
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search 43 imk icons (e.g. PinOff, mail, rain)…"
              className="h-11 w-full rounded-[10px] border border-[#DFD8CE] bg-[#F1ECE4] pl-10 pr-10 text-[14px] text-[#181615] placeholder:text-[#5E5650] transition-colors duration-150 focus:border-[#2563EB] focus:bg-[#FAF8F5] focus:outline-none [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear imk search"
                className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-[#5E5650] hover:bg-[#FAF8F5] hover:text-[#181615] focus-visible:outline-2 focus-visible:outline-[#2563EB]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3">
          {/* Stroke Weight selector matching Editorial 44×44 */}
          <div className="flex items-center gap-2">
            <span className="text-[12px] font-medium text-[#5E5650]">
              Stroke
            </span>
            <div
              className="flex items-center gap-0.5 rounded-lg border border-[#DFD8CE] bg-[#F1ECE4] p-0.5"
              role="group"
              aria-label="imk stroke weight"
            >
              {STROKE_OPTIONS.map((stroke) => {
                const active = renderOptions.strokePreset === stroke.value;
                return (
                  <button
                    key={stroke.value}
                    type="button"
                    onClick={() =>
                      onRenderOptionsChange({
                        ...renderOptions,
                        strokePreset: stroke.value,
                      })
                    }
                    aria-pressed={active}
                    className={`whitespace-nowrap shrink-0 rounded-md px-2.5 py-1.5 text-[12px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563EB] ${
                      active
                        ? 'bg-[#181615] text-[#FAF8F5]'
                        : 'text-[#433D39] hover:text-[#181615]'
                    }`}
                  >
                    {stroke.label}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={() => downloadImkBundleTsx(IMK_ICONS, renderOptions)}
            className="flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-[#DFD8CE] bg-[#F1ECE4] px-3.5 py-2 text-[12.5px] font-semibold text-[#181615] transition-colors duration-150 hover:border-[#181615]/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
            Download TSX (43)
          </button>
        </div>
      </div>

      {/* Category Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5DFD7] pb-4">
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Filter imk icons by category"
        >
          {(['All', ...IMK_CATEGORIES] as const).map((cat) => {
            const active = selectedCategory === cat;
            const count = categoryCounts[cat] ?? 0;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onCategoryChange(cat)}
                aria-pressed={active}
                className={`flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border px-3 py-1.5 text-[12px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                  active
                    ? 'border-[#181615] bg-[#181615] text-[#FAF8F5]'
                    : 'border-[#DFD8CE] bg-[#F1ECE4] text-[#433D39] hover:border-[#181615]/40 hover:text-[#181615]'
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    active ? 'text-[#FAF8F5]/75' : 'text-[#5E5650]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <span
            className="font-mono text-[12px] text-[#5E5650] tabular-nums"
            aria-live="polite"
          >
            {filteredIcons.length} {filteredIcons.length === 1 ? 'icon' : 'icons'}
          </span>
          {((hideSearch && selectedCategory !== 'All') || (!hideSearch && hasFilter)) && (
            <button
              type="button"
              onClick={() => {
                if (!hideSearch) onSearchChange('');
                onCategoryChange('All');
              }}
              className="flex items-center gap-1 whitespace-nowrap text-[12px] font-medium text-[#2563EB] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Unified Broadsheet Preview Sheet on #FAF8F5 */}
      {groupedSections.length > 0 ? (
        <div
          id="imk-sheet"
          data-testid="imk-preview-sheet"
          className="rounded-[12px] border border-[#DFD8CE] bg-[#FAF8F5] p-5 sm:p-8"
        >
          {/* Sheet Masthead */}
          <div className="flex flex-col justify-between gap-4 border-b border-[#E5DFD7] pb-5 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-xl font-bold tracking-tight text-[#181615] sm:text-2xl">
                imk Icon Preview Sheet
              </h2>
              <p className="mt-1 text-[13.5px] text-[#433D39]">
                44×44 duotone illustrations shown at 40px and 24px in{' '}
                <span className="font-medium text-[#2563EB]">Blue Accent</span>{' '}
                alongside{' '}
                <span className="font-medium text-[#433D39]">Mono Ink</span>.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-[11.5px] text-[#5E5650]">
              {IMK_COLOR_ROLES.map((role) => (
                <div key={role.hex} className="flex items-center gap-1.5">
                  <span
                    className="h-2.5 w-2.5 rounded-[3px] border border-[#DFD8CE]"
                    style={{ backgroundColor: role.hex }}
                    aria-hidden="true"
                  />
                  <span className="font-mono tabular-nums">{role.hex}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Grouped Categories inside one unified #FAF8F5 sheet */}
          <div className="divide-y divide-[#E5DFD7]">
            {groupedSections.map((section) => (
              <section key={section.category} className="py-7 first:pt-6 last:pb-2">
                <div className="mb-4 flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-[15px] font-semibold tracking-tight text-[#181615]">
                    {section.number}. {section.category}
                  </h3>
                  <span className="font-mono text-[11px] text-[#5E5650] tabular-nums">
                    {section.icons.length}{' '}
                    {section.icons.length === 1 ? 'icon' : 'icons'} ·{' '}
                    {renderOptions.strokePreset} stroke
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {section.icons.map((icon) => {
                    const isSelected = selectedIconName === icon.name;
                    return (
                      <button
                        key={icon.name}
                        type="button"
                        onClick={() => onSelectIcon(icon)}
                        aria-label={`Inspect imk ${icon.name} icon`}
                        aria-pressed={isSelected}
                        data-testid={`imk-icon-${icon.name}`}
                        className={`group flex w-full flex-col gap-3 rounded-[12px] border p-4 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                          isSelected
                            ? 'border-[#2563EB] bg-[#F1ECE4]/75'
                            : 'border-[#DFD8CE] bg-[#FAF8F5] hover:border-[#181615]/35 hover:bg-[#F1ECE4]/45'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-3">
                          {/* Blue Accent: 40px + 24px */}
                          <div
                            className="flex items-end gap-2.5"
                            title="Blue accent at 40px and 24px"
                          >
                            <ImkIconGlyph
                              icon={icon}
                              size={40}
                              options={blueOptions}
                            />
                            <ImkIconGlyph
                              icon={icon}
                              size={24}
                              options={blueOptions}
                            />
                          </div>

                          <span
                            className="h-7 w-px bg-[#E5DFD7]"
                            aria-hidden="true"
                          />

                          {/* Mono Ink: 40px + 24px */}
                          <div
                            className="flex items-end gap-2.5"
                            title="Mono ink at 40px and 24px"
                          >
                            <ImkIconGlyph
                              icon={icon}
                              size={40}
                              options={monoOptions}
                            />
                            <ImkIconGlyph
                              icon={icon}
                              size={24}
                              options={monoOptions}
                            />
                          </div>
                        </div>

                        <div className="min-w-0 border-t border-[#E5DFD7] pt-2.5">
                          <p className="truncate font-display text-[13.5px] font-semibold text-[#181615]">
                            {icon.name}
                          </p>
                          <p className="mt-0.5 truncate text-[12px] text-[#5E5650]">
                            {icon.description}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>

          {/* Sheet Legend Footer */}
          <div className="mt-5 flex flex-col items-start justify-between gap-3 border-t border-[#E5DFD7] pt-4 text-[12px] text-[#5E5650] sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11.5px]">
              <span>Specimen order:</span>
              <span className="text-[#2563EB]">40px · 24px (Blue)</span>
              <span aria-hidden="true">/</span>
              <span className="text-[#433D39]">40px · 24px (Mono)</span>
            </div>

            <button
              type="button"
              onClick={() => downloadImkSpriteSvg(IMK_ICONS, renderOptions)}
              className="flex items-center gap-1.5 whitespace-nowrap font-medium text-[#181615] hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download imk-sprite.svg
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-[12px] border border-[#DFD8CE] bg-[#F1ECE4] px-6 py-16 text-center">
          <p className="font-display text-lg font-semibold text-[#181615]">
            No imk icons matched your filters
          </p>
          <p className="mt-1.5 text-[14px] text-[#433D39]">
            Try searching for{' '}
            <span className="font-mono text-[13px]">PinOff</span>,{' '}
            <span className="font-mono text-[13px]">mail</span>, or{' '}
            <span className="font-mono text-[13px]">cloud</span>.
          </p>
          <button
            type="button"
            onClick={() => {
              onSearchChange('');
              onCategoryChange('All');
            }}
            className="mt-5 rounded-lg bg-[#181615] px-4 py-2 text-[13px] font-semibold text-[#FAF8F5] transition-colors duration-150 hover:bg-[#302B28] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            Reset filters
          </button>
        </div>
      )}

      {/* Related Silhouette Pairs Verification Panel */}
      {!searchQuery.trim() && (
        <section
          id="imk-pairs"
          className="rounded-[12px] border border-[#DFD8CE] bg-[#F1ECE4] p-5 sm:p-7"
        >
          <div className="mb-5 flex flex-col justify-between gap-2 border-b border-[#DFD8CE] pb-4 sm:flex-row sm:items-baseline">
            <div>
              <h2 className="font-display text-lg font-bold tracking-tight text-[#181615]">
                Related Silhouette Pairs
              </h2>
              <p className="mt-0.5 text-[13px] text-[#433D39]">
                Side-by-side optical legibility check at 16px, 24px, and 40px in
                blue accent and mono ink states.
              </p>
            </div>
            <span className="font-mono text-[11px] text-[#5E5650] tabular-nums">
              16 · 24 · 40px · {renderOptions.strokePreset} stroke
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {IMK_RELATED_PAIRS.map((pair) => (
              <div
                key={pair.title}
                className={`flex flex-col rounded-[10px] border border-[#DFD8CE] bg-[#FAF8F5] p-4 ${
                  pair.names.length > 2 ? 'md:col-span-2 xl:col-span-2' : ''
                }`}
              >
                <h3 className="font-display text-[13.5px] font-semibold text-[#181615]">
                  {pair.title}
                </h3>
                <p className="mt-1 text-[12px] leading-snug text-[#5E5650]">
                  {pair.note}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-[#E5DFD7] pt-3.5">
                  {pair.names.map((name) => {
                    const icon = iconByName.get(name);
                    if (!icon) return null;
                    return (
                      <button
                        key={name}
                        type="button"
                        onClick={() => onSelectIcon(icon)}
                        aria-label={`Inspect ${name}`}
                        className="flex flex-col items-center gap-2 rounded-lg border border-[#E5DFD7] bg-[#FAF8F5] px-3 py-2.5 transition-colors duration-150 hover:border-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                      >
                        <div className="flex items-end gap-2">
                          <ImkIconGlyph icon={icon} size={16} options={blueOptions} />
                          <ImkIconGlyph icon={icon} size={24} options={blueOptions} />
                          <ImkIconGlyph icon={icon} size={40} options={blueOptions} />
                        </div>
                        <div className="flex items-end gap-2">
                          <ImkIconGlyph icon={icon} size={16} options={monoOptions} />
                          <ImkIconGlyph icon={icon} size={24} options={monoOptions} />
                          <ImkIconGlyph icon={icon} size={40} options={monoOptions} />
                        </div>
                        <span className="font-mono text-[10.5px] text-[#433D39]">
                          {name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
