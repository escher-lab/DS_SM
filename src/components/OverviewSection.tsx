import { ArrowRight, Download } from 'lucide-react';
import {
  COLOR_TOKENS,
  DESIGN_PRINCIPLES,
  RADIUS_SCALE,
  SPACING_SCALE,
  SYSTEM_SECTIONS,
  type SystemSectionId,
} from '../data/designSystem';
import type { IconDefinition, IconRenderOptions } from '../types/icon';
import { EscherRule } from './EscherRule';
import { IconGlyph } from './IconGlyph';

interface OverviewSectionProps {
  seedIcons: IconDefinition[];
  totalIconCount: number;
  editorialCount: number;
  imkCount: number;
  renderOptions: IconRenderOptions;
  onNavigate: (section: SystemSectionId) => void;
  onInspectSeed: (id: string) => void;
  onOpenExport: () => void;
}

const SEED_SHORT_LABELS: Record<string, string> = {
  'money-ledger': 'Ledger',
  'caravel-ship': 'Caravel',
  'profile-dossier': 'Dossier',
  'penrose-tribar': 'Tribar',
  'isometric-cube': 'Cube',
};

function SectionPreview({
  sectionId,
  seedIcons,
  renderOptions,
}: {
  sectionId: SystemSectionId;
  seedIcons: IconDefinition[];
  renderOptions: IconRenderOptions;
}) {
  switch (sectionId) {
    case 'colors':
      return (
        <div className="flex h-20 w-full overflow-hidden rounded-[8px] border border-[#DFD8CE]">
          {['#FAF8F5', '#F1ECE4', '#DED6CA', '#5E5650', '#181615', '#2563EB'].map(
            (hex) => (
              <div
                key={hex}
                className="h-full flex-1"
                style={{ backgroundColor: hex }}
                aria-hidden="true"
              />
            ),
          )}
        </div>
      );
    case 'typography':
      return (
        <div className="flex h-20 w-full items-end justify-between rounded-[8px] border border-[#DFD8CE] bg-[#F1ECE4] px-4 py-3">
          <span className="font-display text-[36px] font-bold leading-none tracking-tight text-[#181615]">
            Aa
          </span>
          <div className="text-right">
            <p className="text-[12.5px] font-medium text-[#433D39]">DM Sans</p>
            <p className="font-mono text-[11px] text-[#5E5650] tabular-nums">
              0123456789
            </p>
          </div>
        </div>
      );
    case 'layout':
      return (
        <div className="flex h-20 w-full flex-col justify-center gap-1.5 rounded-[8px] border border-[#DFD8CE] bg-[#F1ECE4] px-4 py-2">
          {[16, 32, 48, 64].map((px, i) => (
            <div key={px} className="flex items-center gap-2.5 leading-none">
              <div
                className={`h-1.5 rounded-[2px] ${
                  i === 3 ? 'bg-[#2563EB]' : 'bg-[#181615]/75'
                }`}
                style={{ width: `${(px / 64) * 78}%` }}
                aria-hidden="true"
              />
              <span className="font-mono text-[10px] leading-none text-[#5E5650] tabular-nums">
                {px}
              </span>
            </div>
          ))}
        </div>
      );
    case 'components':
      return (
        <div className="flex h-20 w-full flex-col justify-center gap-2.5 rounded-[8px] border border-[#DFD8CE] bg-[#F1ECE4] px-4">
          <div className="flex items-center gap-2">
            <span className="rounded-[6px] bg-[#181615] px-2.5 py-1 text-[11px] font-semibold text-[#FAF8F5]">
              Primary
            </span>
            <span className="rounded-[6px] border border-[#DFD8CE] bg-[#FAF8F5] px-2.5 py-1 text-[11px] font-medium text-[#181615]">
              Secondary
            </span>
            <span className="rounded-[6px] bg-[#2563EB] px-2 py-1 text-[11px] font-semibold text-[#FAF8F5]">
              Action
            </span>
          </div>
          <div className="h-5 w-full rounded-[6px] border border-[#DFD8CE] bg-[#FAF8F5] px-2 text-[11px] leading-5 text-[#5E5650]">
            Search input…
          </div>
        </div>
      );
    case 'standards':
      return (
        <div className="flex h-20 w-full flex-col justify-center gap-1.5 rounded-[8px] border border-[#DFD8CE] bg-[#F1ECE4] px-4 font-mono text-[10.5px] leading-snug text-[#433D39]">
          <span className="text-[#181615]">&lt;dialog closedby=&quot;any&quot;&gt;</span>
          <span className="text-[#2563EB]">color-mix(in oklab, …)</span>
          <span className="text-[#5E5650]">0 legacy-scan findings</span>
        </div>
      );
    case 'icons':
      return (
        <div className="flex h-20 w-full items-center justify-around rounded-[8px] border border-[#DFD8CE] bg-[#F1ECE4] px-3">
          {seedIcons.slice(0, 4).map((icon) => (
            <IconGlyph key={icon.id} icon={icon} size={36} options={renderOptions} />
          ))}
        </div>
      );
    default:
      return null;
  }
}

export function OverviewSection({
  seedIcons,
  totalIconCount,
  editorialCount,
  imkCount,
  renderOptions,
  onNavigate,
  onInspectSeed,
  onOpenExport,
}: OverviewSectionProps) {
  const partSections = SYSTEM_SECTIONS.filter((section) => section.id !== 'overview');

  return (
    <div>
      {/* Hero & Preserved Seed Library */}
      <section className="pt-8 pb-9 lg:pt-12 lg:pb-11">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <h1 className="max-w-xl font-display text-[clamp(2.1rem,3.8vw,3.1rem)] font-bold leading-[1.07] tracking-tight text-[#181615]">
              Warm paper, crisp ink, geometric clarity.
            </h1>
            <p className="mt-4 max-w-lg text-[15.5px] leading-relaxed text-[#433D39]">
              A standalone light-only Swiss Minimalism design system uniting
              color tokens, typography, spacing math, interactive UI patterns,
              and {totalIconCount} hand-coded 44×44 duotone icons.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('colors')}
                className="flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#181615] px-4 py-2.5 text-[13px] font-semibold text-[#FAF8F5] transition-colors duration-150 hover:bg-[#302B28] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                Explore Colors
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('icons')}
                className="flex items-center gap-2 whitespace-nowrap rounded-lg border border-[#DFD8CE] bg-[#F1ECE4] px-4 py-2.5 text-[13px] font-semibold text-[#181615] transition-colors duration-150 hover:border-[#181615]/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                Browse {totalIconCount} Icons
              </button>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-[#5E5650]">
              <span className="whitespace-nowrap font-mono tabular-nums">
                {COLOR_TOKENS.length} colors
              </span>
              <span aria-hidden="true">·</span>
              <span className="whitespace-nowrap font-mono tabular-nums">
                3 fonts
              </span>
              <span aria-hidden="true">·</span>
              <span className="whitespace-nowrap font-mono tabular-nums">
                {SPACING_SCALE.length} spaces
              </span>
              <span aria-hidden="true">·</span>
              <span className="whitespace-nowrap font-mono tabular-nums">
                {RADIUS_SCALE.length} radii
              </span>
              <span aria-hidden="true">·</span>
              <span className="whitespace-nowrap font-mono tabular-nums font-medium text-[#181615]">
                {totalIconCount} icons ({editorialCount}/{imkCount})
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[12px] border border-[#DFD8CE] bg-[#F1ECE4] p-5 sm:p-6 lg:col-span-6">
            <div className="mb-4 flex items-baseline justify-between gap-4">
              <h2 className="font-display text-[14px] font-semibold text-[#181615]">
                Seed Library
              </h2>
              <span className="font-mono text-[11px] text-[#5E5650] tabular-nums">
                44 × 44 · preserved craft
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
              {seedIcons.map((seed, index) => (
                <button
                  key={seed.id}
                  type="button"
                  onClick={() => onInspectSeed(seed.id)}
                  aria-label={`Inspect seed icon ${seed.name}`}
                  className={`flex flex-col items-center justify-center gap-2.5 rounded-[10px] border border-[#DFD8CE] bg-[#FAF8F5] px-2 py-4 text-center transition-colors duration-150 hover:border-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                    index === seedIcons.length - 1 ? 'col-span-2 sm:col-span-1' : ''
                  }`}
                >
                  <IconGlyph icon={seed} size={44} options={renderOptions} />
                  <span className="text-[11.5px] font-medium leading-tight text-[#433D39]">
                    {SEED_SHORT_LABELS[seed.id] ?? seed.name}
                  </span>
                </button>
              ))}
            </div>

            <p className="mt-4 text-[12px] leading-relaxed text-[#5E5650]">
              The five original motifs establish the stroke weight, warm stone
              shadow plates, and restrained blue focal grammar reused across the
              entire system.
            </p>
          </div>
        </div>
      </section>

      <EscherRule variant="rhombus" />

      {/* System Parts Index */}
      <section className="py-10">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#181615]">
              System Parts
            </h2>
            <p className="mt-1 max-w-2xl text-[14px] text-[#433D39]">
              Navigate each discipline directly from the main menu above or select
              a chapter below.
            </p>
          </div>
          <span className="font-mono text-[12px] text-[#5E5650] tabular-nums">
            6 sections · 1 token bundle
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {partSections.map((section, idx) => (
            <button
              key={section.id}
              type="button"
              onClick={() => onNavigate(section.id)}
              className="group flex h-full flex-col justify-between rounded-[12px] border border-[#DFD8CE] bg-[#FAF8F5] p-5 text-left transition-colors duration-150 hover:border-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              <div>
                <SectionPreview
                  sectionId={section.id}
                  seedIcons={seedIcons}
                  renderOptions={renderOptions}
                />
                <div className="mt-4 flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-[17px] font-semibold tracking-tight text-[#181615]">
                    0{idx + 1}. {section.label}
                  </h3>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-[#5E5650] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#2563EB]"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#433D39]">
                  {section.summary}
                </p>
              </div>
              <p className="mt-4 border-t border-[#E5DFD7] pt-3 font-mono text-[11.5px] text-[#5E5650] tabular-nums">
                {section.metric}
              </p>
            </button>
          ))}
        </div>

        {/* Full-width Token Bundle Exporter Bar */}
        <button
          type="button"
          onClick={onOpenExport}
          className="group mt-4 flex w-full flex-col items-start justify-between gap-4 rounded-[12px] border border-[#DFD8CE] bg-[#F1ECE4] p-5 text-left transition-colors duration-150 hover:border-[#181615] sm:flex-row sm:items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
        >
          <div className="flex flex-col gap-1">
            <h3 className="font-display text-[16px] font-semibold tracking-tight text-[#181615]">
              Export Tokens &amp; Combined Sprite
            </h3>
            <p className="text-[13.5px] text-[#433D39]">
              Copy or download CSS custom properties (<span className="font-mono text-[12px]">color-scheme: light</span> &amp; <span className="font-mono text-[12px]">color-mix(in oklab)</span>), Tailwind v4 theme blocks, JSON tokens, or all {totalIconCount} icons.
            </p>
          </div>
          <span className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#181615] px-4 py-2 text-[13px] font-semibold text-[#FAF8F5] transition-colors duration-150 group-hover:bg-[#302B28]">
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Export Bundle
          </span>
        </button>
      </section>

      <EscherRule variant="steps" />

      {/* Core Principles */}
      <section className="py-10">
        <h2 className="font-display text-2xl font-bold tracking-tight text-[#181615]">
          Design Principles
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-8 border-t border-[#E5DFD7] pt-6 md:grid-cols-3">
          {DESIGN_PRINCIPLES.map((principle) => (
            <div key={principle.index}>
              <span className="font-mono text-[12px] text-[#2563EB] tabular-nums">
                {principle.index}.
              </span>
              <h3 className="mt-1.5 font-display text-[17px] font-semibold tracking-tight text-[#181615]">
                {principle.title}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[#433D39]">
                {principle.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
