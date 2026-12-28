import { Download, RotateCcw, Search, X } from 'lucide-react';
import { ICON_CATEGORIES, ICONS, SEED_ICONS } from '../data/icons';
import { IMK_ICONS } from '../data/imkIcons';
import type {
  IconCategory,
  IconDefinition,
  IconRenderOptions,
  ImkIconCategory,
  ImkIconDefinition,
  LibraryMode,
  StrokePreset,
} from '../types/icon';
import { EscherRule } from './EscherRule';
import { IconCard } from './IconCard';
import { IconGlyph } from './IconGlyph';
import { ImkPreviewSheet } from './ImkPreviewSheet';

const SEED_SHORT_LABELS: Record<string, string> = {
  'money-ledger': 'Ledger',
  'caravel-ship': 'Caravel',
  'profile-dossier': 'Dossier',
  'penrose-tribar': 'Tribar',
  'isometric-cube': 'Cube',
};

const STROKE_OPTIONS: Array<{ value: StrokePreset; label: string }> = [
  { value: 'light', label: 'Light' },
  { value: 'regular', label: 'Regular' },
  { value: 'bold', label: 'Bold' },
];

const TOTAL_ICON_COUNT = ICONS.length + IMK_ICONS.length;

interface IconsSectionProps {
  libraryFilter: LibraryMode;
  onLibraryFilterChange: (mode: LibraryMode) => void;
  globalQuery: string;
  onGlobalQueryChange: (query: string) => void;
  selectedCategory: IconCategory | 'All';
  onCategoryChange: (cat: IconCategory | 'All') => void;
  imkCategory: ImkIconCategory | 'All';
  onImkCategoryChange: (cat: ImkIconCategory | 'All') => void;
  renderOptions: IconRenderOptions;
  onRenderOptionsChange: (options: IconRenderOptions) => void;
  categoryCounts: Record<string, number>;
  filteredIcons: IconDefinition[];
  filteredImkIcons: ImkIconDefinition[];
  selectedIconId: string | null;
  selectedImkName: string | null;
  onSelectEditorial: (id: string) => void;
  onSelectImk: (icon: ImkIconDefinition) => void;
  onResetAll: () => void;
  onExportSprite: () => void;
}

export function IconsSection({
  libraryFilter,
  onLibraryFilterChange,
  globalQuery,
  onGlobalQueryChange,
  selectedCategory,
  onCategoryChange,
  imkCategory,
  onImkCategoryChange,
  renderOptions,
  onRenderOptionsChange,
  categoryCounts,
  filteredIcons,
  filteredImkIcons,
  selectedIconId,
  selectedImkName,
  onSelectEditorial,
  onSelectImk,
  onResetAll,
  onExportSprite,
}: IconsSectionProps) {
  const hasQuery = globalQuery.trim().length > 0;
  const hasAnyFilter =
    hasQuery ||
    libraryFilter !== 'all' ||
    selectedCategory !== 'All' ||
    imkCategory !== 'All';

  const showEditorialSection =
    libraryFilter === 'editorial' ||
    (libraryFilter === 'all' && (!hasQuery || filteredIcons.length > 0));

  const showImkSection =
    libraryFilter === 'imk' ||
    (libraryFilter === 'all' && (!hasQuery || filteredImkIcons.length > 0));

  const visibleTotalCount =
    (showEditorialSection ? filteredIcons.length : 0) +
    (showImkSection ? filteredImkIcons.length : 0);

  const nothingMatchedAll =
    libraryFilter === 'all' &&
    hasQuery &&
    filteredIcons.length === 0 &&
    filteredImkIcons.length === 0;

  return (
    <div className="py-8 lg:py-10">
      {/* Header & Seed Library */}
      <section className="border-b border-[#E5DFD7] pb-7">
        <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="font-mono text-[12px] text-[#5E5650] tabular-nums">
              06 · 44×44 Duotone Library
            </p>
            <h1 className="mt-1.5 font-display text-[clamp(1.85rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[#181615]">
              Icons &amp; Preview Sheet
            </h1>
            <p className="mt-2.5 max-w-lg text-[15px] leading-relaxed text-[#433D39]">
              {ICONS.length} preserved editorial icons paired with{' '}
              {IMK_ICONS.length} imk duotone icons on one shared 44×44 grid in
              #FAF8F5 paper, #DED6CA stone shadow, and #2563EB accent.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExportSprite}
                className="flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#181615] px-4 py-2 text-[13px] font-semibold text-[#FAF8F5] transition-colors duration-150 hover:bg-[#302B28] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Export Sprite ({TOTAL_ICON_COUNT})
              </button>
              <span className="font-mono text-[12px] text-[#5E5650] tabular-nums">
                {SEED_ICONS.length} seeds · {TOTAL_ICON_COUNT} total
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[12px] border border-[#DFD8CE] bg-[#F1ECE4] p-5 lg:col-span-6">
            <div className="mb-3 flex items-baseline justify-between gap-4">
              <h2 className="font-display text-[13.5px] font-semibold text-[#181615]">
                Seed Library
              </h2>
              <span className="font-mono text-[11px] text-[#5E5650] tabular-nums">
                44 × 44 · preserved craft
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
              {SEED_ICONS.map((seed, index) => (
                <button
                  key={seed.id}
                  type="button"
                  onClick={() => onSelectEditorial(seed.id)}
                  aria-label={`Inspect seed icon ${seed.name}`}
                  className={`flex flex-col items-center justify-center gap-2 rounded-[10px] border border-[#DFD8CE] bg-[#FAF8F5] px-2 py-3 text-center transition-colors duration-150 hover:border-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                    index === SEED_ICONS.length - 1 ? 'col-span-2 sm:col-span-1' : ''
                  }`}
                >
                  <IconGlyph icon={seed} size={40} options={renderOptions} />
                  <span className="text-[11px] font-medium leading-tight text-[#433D39]">
                    {SEED_SHORT_LABELS[seed.id] ?? seed.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Unified Global Search & Collection Filter */}
      <section aria-label="Search and filter icon collections" className="pt-7 pb-3">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-[440px]">
            <label htmlFor="global-icon-search" className="sr-only">
              Search all {TOTAL_ICON_COUNT} icons by name, category, or keyword
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5E5650]"
              aria-hidden="true"
            />
            <input
              id="global-icon-search"
              type="search"
              value={globalQuery}
              onChange={(event) => onGlobalQueryChange(event.target.value)}
              placeholder={`Search all ${TOTAL_ICON_COUNT} icons (e.g. ledger, PinOff, rain, cube)…`}
              className="h-11 w-full rounded-[10px] border border-[#DFD8CE] bg-[#F1ECE4] pl-10 pr-10 text-[14px] text-[#181615] placeholder:text-[#5E5650] transition-colors duration-150 focus:border-[#2563EB] focus:bg-[#FAF8F5] focus:outline-none [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden"
            />
            {globalQuery && (
              <button
                type="button"
                onClick={() => onGlobalQueryChange('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-[#5E5650] hover:bg-[#FAF8F5] hover:text-[#181615] focus-visible:outline-2 focus-visible:outline-[#2563EB]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[#DFD8CE] bg-[#F1ECE4] p-1"
              role="group"
              aria-label="Show icon collection"
            >
              {(
                [
                  { value: 'all', label: 'All Icons', count: TOTAL_ICON_COUNT },
                  { value: 'editorial', label: 'Editorial 44×44', count: ICONS.length },
                  { value: 'imk', label: 'imk 44×44', count: IMK_ICONS.length },
                ] as const
              ).map((tab) => {
                const active = libraryFilter === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => onLibraryFilterChange(tab.value)}
                    aria-pressed={active}
                    className={`flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-[12.5px] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563EB] ${
                      active
                        ? 'bg-[#181615] text-[#FAF8F5]'
                        : 'text-[#433D39] hover:text-[#181615]'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        active ? 'text-[#FAF8F5]/75' : 'text-[#5E5650]'
                      }`}
                    >
                      {tab.count}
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
                {visibleTotalCount} {visibleTotalCount === 1 ? 'icon' : 'icons'}
              </span>
              {hasAnyFilter && (
                <button
                  type="button"
                  onClick={onResetAll}
                  className="flex items-center gap-1 whitespace-nowrap text-[12px] font-medium text-[#2563EB] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  Reset
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {nothingMatchedAll && (
        <div className="my-8 flex flex-col items-center justify-center rounded-[12px] border border-[#DFD8CE] bg-[#F1ECE4] px-6 py-16 text-center">
          <p className="font-display text-lg font-semibold text-[#181615]">
            No icons matched &ldquo;{globalQuery.trim()}&rdquo;
          </p>
          <p className="mt-1.5 max-w-md text-[14px] text-[#433D39]">
            Try searching across both sets for{' '}
            <span className="font-mono text-[13px]">ledger</span>,{' '}
            <span className="font-mono text-[13px]">cube</span>,{' '}
            <span className="font-mono text-[13px]">PinOff</span>, or{' '}
            <span className="font-mono text-[13px]">rain</span>.
          </p>
          <button
            type="button"
            onClick={onResetAll}
            className="mt-5 rounded-lg bg-[#181615] px-4 py-2 text-[13px] font-semibold text-[#FAF8F5] transition-colors duration-150 hover:bg-[#302B28] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            Reset filters
          </button>
        </div>
      )}

      {/* Collection 1: Editorial 44×44 Duotone Catalog (32 icons) */}
      {showEditorialSection && (
        <section id="catalog" className="scroll-mt-16 py-7">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h2 className="font-display text-2xl font-bold tracking-tight text-[#181615]">
                  Editorial 44×44 Duotone
                </h2>
                <span className="font-mono text-[12px] text-[#5E5650] tabular-nums">
                  44×44 · 1.3–1.35px · #FAF8F5 / #DED6CA / #2563EB
                </span>
              </div>
              <p className="mt-1 max-w-2xl text-[14px] text-[#433D39]">
                32 custom inline SVG icons — including the 5 preserved seed
                motifs, Swiss Minimalism mark, and Golf menu set — across 7 categories.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-[12px] font-medium text-[#5E5650]">Accent</span>
                <div
                  className="flex items-center gap-0.5 rounded-lg border border-[#DFD8CE] bg-[#F1ECE4] p-0.5"
                  role="group"
                  aria-label="Catalog accent mode"
                >
                  <button
                    type="button"
                    onClick={() =>
                      onRenderOptionsChange({ ...renderOptions, accentEnabled: true })
                    }
                    aria-pressed={renderOptions.accentEnabled}
                    className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-[12px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563EB] ${
                      renderOptions.accentEnabled
                        ? 'bg-[#2563EB] text-[#FAF8F5]'
                        : 'text-[#433D39] hover:text-[#181615]'
                    }`}
                  >
                    Blue
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onRenderOptionsChange({ ...renderOptions, accentEnabled: false })
                    }
                    aria-pressed={!renderOptions.accentEnabled}
                    className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-[12px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563EB] ${
                      !renderOptions.accentEnabled
                        ? 'bg-[#181615] text-[#FAF8F5]'
                        : 'text-[#433D39] hover:text-[#181615]'
                    }`}
                  >
                    Mono
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[12px] font-medium text-[#5E5650]">Stroke</span>
                <div
                  className="flex items-center gap-0.5 rounded-lg border border-[#DFD8CE] bg-[#F1ECE4] p-0.5"
                  role="group"
                  aria-label="Catalog stroke weight"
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
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-b border-[#E5DFD7] pb-4">
            <div
              className="flex flex-wrap items-center gap-1.5"
              role="group"
              aria-label="Filter editorial icons by category"
            >
              {(['All', ...ICON_CATEGORIES] as const).map((cat) => {
                const active = selectedCategory === cat;
                const count = categoryCounts[cat] ?? 0;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => onCategoryChange(cat)}
                    aria-pressed={active}
                    className={`flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border px-3 py-1.5 text-[12.5px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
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

            <span className="font-mono text-[12px] text-[#5E5650] tabular-nums">
              {filteredIcons.length} {filteredIcons.length === 1 ? 'icon' : 'icons'}
            </span>
          </div>

          {filteredIcons.length > 0 ? (
            <div
              className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              data-testid="icon-grid"
            >
              {filteredIcons.map((icon) => (
                <IconCard
                  key={icon.id}
                  icon={icon}
                  options={renderOptions}
                  isSelected={selectedIconId === icon.id}
                  onSelect={(item) => onSelectEditorial(item.id)}
                />
              ))}
            </div>
          ) : (
            <div className="mt-6 flex flex-col items-center justify-center rounded-[12px] border border-[#DFD8CE] bg-[#F1ECE4] px-6 py-12 text-center">
              <p className="font-display text-base font-semibold text-[#181615]">
                No Editorial 44×44 icons matched your filters
              </p>
              <button
                type="button"
                onClick={() => {
                  onCategoryChange('All');
                  onGlobalQueryChange('');
                }}
                className="mt-4 rounded-lg bg-[#181615] px-4 py-2 text-[13px] font-semibold text-[#FAF8F5] transition-colors duration-150 hover:bg-[#302B28] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                Reset Editorial filters
              </button>
            </div>
          )}
        </section>
      )}

      {showEditorialSection && showImkSection && <EscherRule variant="rhombus" />}

      {/* Collection 2: imk 44×44 Duotone Icons (43 icons) */}
      {showImkSection && (
        <section id="imk-set" className="scroll-mt-16 py-7">
          <ImkPreviewSheet
            searchQuery={globalQuery}
            onSearchChange={onGlobalQueryChange}
            selectedCategory={imkCategory}
            onCategoryChange={onImkCategoryChange}
            renderOptions={renderOptions}
            onRenderOptionsChange={onRenderOptionsChange}
            selectedIconName={selectedImkName}
            onSelectIcon={onSelectImk}
            hideSearch
          />
        </section>
      )}
    </div>
  );
}
