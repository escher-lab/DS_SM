import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { MOTION_TOKENS, RADIUS_SCALE, SPACING_SCALE } from '../data/designSystem';
import { computeNestedRadius } from '../utils/designTokens';
import { EscherRule } from './EscherRule';

export function LayoutSection() {
  const [outerRadius, setOuterRadius] = useState<number>(12);
  const [innerPadding, setInnerPadding] = useState<number>(4);
  const [showGridOverlay, setShowGridOverlay] = useState<boolean>(true);
  const [copiedToken, setCopiedToken] = useState<string | null>(null);

  const innerRadius = computeNestedRadius(outerRadius, innerPadding);

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedToken(key);
      window.setTimeout(() => {
        setCopiedToken((prev) => (prev === key ? null : prev));
      }, 1500);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="py-8 lg:py-10">
      {/* Header */}
      <div className="border-b border-[#E5DFD7] pb-7">
        <p className="font-mono text-[12px] text-[#5E5650] tabular-nums">
          03 · Grid, Rhythm &amp; Geometry
        </p>
        <h1 className="mt-1.5 font-display text-[clamp(1.85rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[#181615]">
          Layout &amp; Spacing
        </h1>
        <p className="mt-2.5 max-w-2xl text-[15px] leading-relaxed text-[#433D39]">
          A 4px spatial unit, concentric nested corner geometry, zero drop
          shadows, and geometric drafting rules framing a centered 1160px
          editorial grid.
        </p>
      </div>

      {/* Spacing Scale */}
      <section className="py-8">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-xl font-bold tracking-tight text-[#181615]">
            Spacing Scale
          </h2>
          <span className="font-mono text-[12px] text-[#5E5650] tabular-nums">
            Base unit 4px · click any row to copy CSS var
          </span>
        </div>

        <div className="divide-y divide-[#E5DFD7] rounded-[12px] border border-[#DFD8CE] bg-[#FAF8F5]">
          {SPACING_SCALE.map((token) => {
            const cssToken = `var(--space-${token.step})`;
            const isCopied = copiedToken === `space-${token.step}`;
            return (
              <button
                key={token.step}
                type="button"
                onClick={() => handleCopy(`space-${token.step}`, cssToken)}
                className="grid w-full grid-cols-12 items-center gap-3 px-4 py-3 text-left transition-colors duration-150 hover:bg-[#F1ECE4]/60 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#2563EB] sm:px-5"
              >
                <div className="col-span-3 sm:col-span-2">
                  <span className="font-mono text-[12.5px] font-medium text-[#181615] tabular-nums">
                    {token.px}px
                  </span>
                  <span className="ml-2 hidden font-mono text-[11px] text-[#5E5650] tabular-nums sm:inline">
                    {token.rem}
                  </span>
                </div>
                <div className="col-span-4 flex items-center sm:col-span-3">
                  <div
                    className={`h-3 rounded-[3px] ${
                      token.px === 16 || token.px === 32 ? 'bg-[#2563EB]' : 'bg-[#DED6CA]'
                    }`}
                    style={{ width: `${Math.max(4, (token.px / 64) * 100)}%` }}
                    aria-hidden="true"
                  />
                </div>
                <div className="col-span-3 font-mono text-[11.5px] text-[#433D39] sm:col-span-2">
                  {token.tailwind}
                </div>
                <div className="hidden text-[12.5px] text-[#5E5650] sm:col-span-4 sm:block">
                  {token.usage}
                </div>
                <div className="col-span-2 flex justify-end sm:col-span-1">
                  {isCopied ? (
                    <Check className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-[#5E5650]" aria-hidden="true" />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <EscherRule variant="rhombus" />

      {/* Nested Corner Radius Calculator + Radius Table */}
      <section className="grid grid-cols-1 items-stretch gap-6 py-8 lg:grid-cols-12">
        <div className="flex flex-col rounded-[12px] border border-[#DFD8CE] bg-[#F1ECE4] p-6 lg:col-span-5">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="font-display text-lg font-bold text-[#181615]">
              Nested Radius Math
            </h2>
            <span className="font-mono text-[11.5px] text-[#2563EB] tabular-nums">
              r_in = max(0, r_out − pad)
            </span>
          </div>
          <p className="mt-1 text-[13px] text-[#433D39]">
            Keep nested elements optically concentric by subtracting outer
            padding from the parent border radius.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-4">
            <label className="block">
              <span className="flex justify-between font-mono text-[11.5px] text-[#433D39] tabular-nums">
                <span>Outer radius</span>
                <span>{outerRadius}px</span>
              </span>
              <input
                type="range"
                min={4}
                max={24}
                value={outerRadius}
                onChange={(e) => setOuterRadius(Number(e.target.value))}
                className="mt-1.5 w-full accent-[#2563EB]"
              />
            </label>
            <label className="block">
              <span className="flex justify-between font-mono text-[11.5px] text-[#433D39] tabular-nums">
                <span>Padding</span>
                <span>{innerPadding}px</span>
              </span>
              <input
                type="range"
                min={0}
                max={16}
                value={innerPadding}
                onChange={(e) => setInnerPadding(Number(e.target.value))}
                className="mt-1.5 w-full accent-[#2563EB]"
              />
            </label>
          </div>

          <div className="mt-5 flex flex-1 items-center justify-center rounded-[10px] border border-[#DFD8CE] bg-[#FAF8F5] p-6">
            <div
              className="w-full max-w-[260px] border border-[#181615]/50 bg-[#DED6CA]/65"
              style={{
                borderRadius: `${outerRadius}px`,
                padding: `${innerPadding}px`,
              }}
            >
              <div
                className="flex h-24 w-full flex-col items-center justify-center border border-[#2563EB] bg-[#FAF8F5] text-center"
                style={{ borderRadius: `${innerRadius}px` }}
              >
                <span className="font-mono text-[13px] font-medium text-[#181615] tabular-nums">
                  {outerRadius} − {innerPadding} = {innerRadius}px
                </span>
                <span className="mt-1 text-[11.5px] text-[#5E5650]">
                  concentric inner radius
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col rounded-[12px] border border-[#DFD8CE] bg-[#FAF8F5] p-6 lg:col-span-7">
          <h2 className="font-display text-lg font-bold text-[#181615]">
            Corner Radius Tokens
          </h2>
          <div className="mt-4 divide-y divide-[#E5DFD7]">
            {RADIUS_SCALE.map((radius) => (
              <div
                key={radius.name}
                className="flex items-center gap-4 py-3.5 first:pt-1 last:pb-1"
              >
                <div
                  className="h-12 w-12 shrink-0 border border-[#181615] bg-[#F1ECE4]"
                  style={{ borderRadius: `${radius.px}px` }}
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-2.5">
                    <span className="font-display text-[14.5px] font-semibold text-[#181615]">
                      {radius.name}
                    </span>
                    <span className="font-mono text-[12px] text-[#5E5650] tabular-nums">
                      {radius.px}px · {radius.tailwind}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[13px] text-[#433D39]">{radius.usage}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12-Column Grid Preview */}
      <section className="py-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-bold tracking-tight text-[#181615]">
              12-Column Editorial Container
            </h2>
            <p className="mt-0.5 font-mono text-[12px] text-[#5E5650] tabular-nums">
              max-w-[1160px] · px-5 sm:px-8 · 16px / 24px gutters
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowGridOverlay((prev) => !prev)}
            aria-pressed={showGridOverlay}
            className={`whitespace-nowrap rounded-lg border px-3.5 py-1.5 text-[12px] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
              showGridOverlay
                ? 'border-[#2563EB] bg-[#2563EB] text-[#FAF8F5]'
                : 'border-[#DFD8CE] bg-[#F1ECE4] text-[#181615] hover:border-[#181615]/40'
            }`}
          >
            {showGridOverlay ? 'Hide Column Guides' : 'Show Column Guides'}
          </button>
        </div>

        <div className="relative overflow-hidden rounded-[12px] border border-[#DFD8CE] bg-[#FAF8F5] p-5 sm:p-8">
          {showGridOverlay && (
            <div
              className="pointer-events-none absolute inset-y-0 inset-x-5 grid grid-cols-12 gap-3 sm:inset-x-8 sm:gap-4"
              aria-hidden="true"
            >
              {Array.from({ length: 12 }).map((_, idx) => (
                <div
                  key={idx}
                  className="flex h-full items-start justify-center border-x border-[#2563EB]/20 bg-[#2563EB]/[0.06] pt-2"
                >
                  <span className="font-mono text-[10px] text-[#2563EB]/70 tabular-nums">
                    {idx + 1}
                  </span>
                </div>
              ))}
            </div>
          )}

          <div className="relative grid grid-cols-12 gap-3 py-8 sm:gap-4">
            <div className="col-span-12 rounded-[10px] border border-[#DFD8CE] bg-[#F1ECE4]/90 px-4 py-4 md:col-span-6">
              <p className="font-mono text-[11px] text-[#5E5650] tabular-nums">
                lg:col-span-6
              </p>
              <p className="mt-1 font-display text-[15px] font-semibold text-[#181615]">
                Hero Narrative Block
              </p>
            </div>
            <div className="col-span-12 rounded-[10px] border border-[#DFD8CE] bg-[#F1ECE4]/90 px-4 py-4 md:col-span-6">
              <p className="font-mono text-[11px] text-[#5E5650] tabular-nums">
                lg:col-span-6
              </p>
              <p className="mt-1 font-display text-[15px] font-semibold text-[#181615]">
                Focal Specimen Panel
              </p>
            </div>
            <div className="col-span-6 rounded-[10px] border border-[#DFD8CE] bg-[#FAF8F5] px-4 py-3 md:col-span-3">
              <span className="font-mono text-[11px] text-[#5E5650] tabular-nums">col-3</span>
            </div>
            <div className="col-span-6 rounded-[10px] border border-[#DFD8CE] bg-[#FAF8F5] px-4 py-3 md:col-span-3">
              <span className="font-mono text-[11px] text-[#5E5650] tabular-nums">col-3</span>
            </div>
            <div className="col-span-6 rounded-[10px] border border-[#DFD8CE] bg-[#FAF8F5] px-4 py-3 md:col-span-3">
              <span className="font-mono text-[11px] text-[#5E5650] tabular-nums">col-3</span>
            </div>
            <div className="col-span-6 rounded-[10px] border border-[#DFD8CE] bg-[#FAF8F5] px-4 py-3 md:col-span-3">
              <span className="font-mono text-[11px] text-[#5E5650] tabular-nums">col-3</span>
            </div>
          </div>
        </div>
      </section>

      <EscherRule variant="steps" />

      {/* Architectural Rules & Motion Tokens */}
      <section className="grid grid-cols-1 gap-6 py-8 lg:grid-cols-12">
        <div className="rounded-[12px] border border-[#DFD8CE] bg-[#FAF8F5] p-6 lg:col-span-6">
          <h2 className="font-display text-lg font-bold text-[#181615]">
            Architectural Drafting Dividers
          </h2>
          <p className="mt-1 text-[13px] text-[#433D39]">
            Two recurring SVG hairline patterns separate major chapters without
            heavy boxes or shadows.
          </p>
          <div className="mt-5 space-y-5">
            <div>
              <div className="mb-1.5 flex items-baseline justify-between font-mono text-[11px] text-[#5E5650]">
                <span>variant=&quot;rhombus&quot;</span>
                <span>#D8D0C5 · 0.9px</span>
              </div>
              <EscherRule variant="rhombus" />
            </div>
            <div>
              <div className="mb-1.5 flex items-baseline justify-between font-mono text-[11px] text-[#5E5650]">
                <span>variant=&quot;steps&quot;</span>
                <span>#D8D0C5 · 0.95px</span>
              </div>
              <EscherRule variant="steps" />
            </div>
            <div>
              <div className="mb-1.5 flex items-baseline justify-between font-mono text-[11px] text-[#5E5650]">
                <span>drafting-grid-bg</span>
                <span>16px × 16px · 5% ink</span>
              </div>
              <div className="drafting-grid-bg h-14 rounded-[8px] border border-[#DFD8CE] bg-[#FAF8F5]" />
            </div>
          </div>
        </div>

        <div className="rounded-[12px] border border-[#DFD8CE] bg-[#F1ECE4] p-6 lg:col-span-6">
          <h2 className="font-display text-lg font-bold text-[#181615]">
            Motion &amp; Elevation Discipline
          </h2>
          <div className="mt-4 divide-y divide-[#DFD8CE]">
            {MOTION_TOKENS.map((m) => (
              <div key={m.name} className="py-3 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-[13.5px] font-semibold text-[#181615]">
                    {m.name}
                  </span>
                  <span className="font-mono text-[12px] text-[#2563EB] tabular-nums">
                    {m.value}
                  </span>
                </div>
                <p className="mt-0.5 text-[12.5px] text-[#433D39]">{m.usage}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
