import type { IconDefinition, IconRenderOptions } from '../types/icon';
import { IconGlyph } from './IconGlyph';

interface GrammarSectionProps {
  cubeIcon: IconDefinition;
  options: IconRenderOptions;
  onInspectCube: () => void;
}

const PALETTE_SWATCHES = [
  {
    name: 'Paper Highlight',
    hex: '#FAF8F5',
    role: 'Primary canvas, card surface, and illuminated icon faces',
    border: true,
  },
  {
    name: 'Focal Panel',
    hex: '#F1ECE4',
    role: 'Inspector drawer, seed specimen frame, and utility controls',
    border: true,
  },
  {
    name: 'Warm Stone Shadow',
    hex: '#DED6CA',
    role: 'Offset depth plates, secondary fills, and shaded planes',
    border: true,
  },
  {
    name: 'Primary Ink',
    hex: '#181615',
    role: '1.3–1.35px rounded strokes, titles, and inverted cutouts',
    border: false,
  },
  {
    name: 'Single Blue Accent',
    hex: '#2563EB',
    role: 'Focal trend lines, active planes, and 12–25% tinted highlights',
    border: false,
  },
];

const CONSTRUCTION_SPECS = [
  { label: 'Canvas Grid', value: '44 × 44 viewBox', note: 'Cube scaled from 64×64' },
  { label: 'Stroke Weight', value: '1.3 – 1.35 px', note: 'Rounded caps & joins' },
  { label: 'Accent Tint', value: '12 – 25% opacity', note: 'Single #2563EB channel' },
  { label: 'Elevation', value: '0 drop shadows', note: '1px #DFD8CE hairline' },
];

export function GrammarSection({
  cubeIcon,
  options,
  onInspectCube,
}: GrammarSectionProps) {
  return (
    <section id="grammar" className="py-14">
      <div className="mb-8 max-w-2xl">
        <h2 className="font-display text-2xl font-bold tracking-tight text-[#181615] sm:text-[28px]">
          Visual Grammar &amp; Construction
        </h2>
        <p className="mt-2 text-[15px] leading-relaxed text-[#433D39]">
          Every mark in the catalog shares one strict geometric system so icons
          pair seamlessly across ledgers, windows, diagrams, and documentation.
        </p>
      </div>

      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        {/* Left: Construction Rules + Blueprint Specimen */}
        <div className="flex flex-col justify-between rounded-[12px] border border-[#DFD8CE] bg-[#F1ECE4] p-6 lg:col-span-5">
          <div>
            <div className="mb-4 flex items-center justify-between gap-4">
              <span className="font-display text-[14px] font-semibold text-[#181615]">
                Blueprint Specimen
              </span>
              <span className="font-mono text-[11px] text-[#5E5650] tabular-nums">
                viewBox 0 0 44 44
              </span>
            </div>

            <button
              type="button"
              onClick={onInspectCube}
              aria-label="Inspect Isometric Cube blueprint"
              className="drafting-grid-bg flex h-[220px] w-full items-center justify-center rounded-[10px] border border-[#DFD8CE] bg-[#FAF8F5] transition-colors duration-150 hover:border-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              <IconGlyph icon={cubeIcon} size={148} options={options} />
            </button>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-[#DFD8CE] pt-5">
            {CONSTRUCTION_SPECS.map((spec) => (
              <div key={spec.label}>
                <p className="text-[11px] font-medium text-[#5E5650]">
                  {spec.label}
                </p>
                <p className="mt-0.5 font-mono text-[13px] font-medium text-[#181615] tabular-nums">
                  {spec.value}
                </p>
                <p className="mt-0.5 text-[11.5px] text-[#433D39]">
                  {spec.note}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Palette Tokens */}
        <div
          id="palette"
          className="flex flex-col rounded-[12px] border border-[#DFD8CE] bg-[#FAF8F5] p-6 lg:col-span-7"
        >
          <div className="mb-5 flex items-baseline justify-between gap-4 border-b border-[#E5DFD7] pb-3.5">
            <h3 className="font-display text-[15px] font-semibold text-[#181615]">
              Light-Only Palette Tokens
            </h3>
            <span className="font-mono text-[11px] text-[#5E5650]">
              Plus Jakarta Sans · DM Sans · IBM Plex Mono
            </span>
          </div>

          <div className="flex flex-1 flex-col divide-y divide-[#E5DFD7]">
            {PALETTE_SWATCHES.map((swatch) => (
              <div
                key={swatch.hex}
                className="flex items-center gap-4 py-3.5 first:pt-1 last:pb-1"
              >
                <div
                  className={`h-11 w-11 shrink-0 rounded-lg ${
                    swatch.border ? 'border border-[#DFD8CE]' : ''
                  }`}
                  style={{ backgroundColor: swatch.hex }}
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-2.5">
                    <span className="font-display text-[14px] font-semibold text-[#181615]">
                      {swatch.name}
                    </span>
                    <span className="font-mono text-[12px] text-[#5E5650] tabular-nums">
                      {swatch.hex}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[13px] text-[#433D39]">
                    {swatch.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
