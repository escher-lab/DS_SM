import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { FONT_FAMILIES, TYPE_SCALE } from '../data/designSystem';
import { getContrastRatio } from '../utils/designTokens';
import { EscherRule } from './EscherRule';

const TABULAR_ROWS = [
  { item: 'Paper Canvas', code: '#FAF8F5', size: '1440.00' },
  { item: 'Focal Panel', code: '#F1ECE4', size: '1160.00' },
  { item: 'Primary Ink', code: '#181615', size: '0044.00' },
  { item: 'Body Ink', code: '#433D39', size: '0024.00' },
  { item: 'Blue Accent', code: '#2563EB', size: '0016.00' },
].map((row) => ({
  ...row,
  ratio: getContrastRatio(row.code, '#FAF8F5').toFixed(2).padStart(5, '0'),
}));

export function TypographySection() {
  const [sampleText, setSampleText] = useState(
    'Warm paper, crisp ink, and geometric clarity across 67 marks.',
  );
  const [activeFont, setActiveFont] = useState<'display' | 'sans' | 'mono'>('display');
  const [sizePx, setSizePx] = useState<number>(36);
  const [weight, setWeight] = useState<number>(700);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const fontClass =
    activeFont === 'display'
      ? 'font-display'
      : activeFont === 'mono'
        ? 'font-mono'
        : 'font-sans';

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 1500);
    } catch {
      // Clipboard may be blocked in sandboxed preview
    }
  };

  return (
    <div className="py-8 lg:py-10">
      {/* Header */}
      <div className="border-b border-[#E5DFD7] pb-7">
        <p className="font-mono text-[12px] text-[#5E5650] tabular-nums">
          02 · 2+1 Font Architecture
        </p>
        <h1 className="mt-1.5 font-display text-[clamp(1.85rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[#181615]">
          Typography &amp; Type Scale
        </h1>
        <p className="mt-2.5 max-w-2xl text-[15px] leading-relaxed text-[#433D39]">
          Two complementary sans families plus one monospace outlier for numeric
          precision, hex codes, and source snippets. All headlines apply balanced
          line wrapping.
        </p>
      </div>

      {/* 3 Font Family Specimen Cards */}
      <section className="grid grid-cols-1 gap-4 py-8 lg:grid-cols-3">
        {FONT_FAMILIES.map((family) => {
          const familyClass =
            family.id === 'display'
              ? 'font-display'
              : family.id === 'mono'
                ? 'font-mono'
                : 'font-sans';
          return (
            <div
              key={family.id}
              className="flex h-full flex-col justify-between rounded-[12px] border border-[#DFD8CE] bg-[#FAF8F5] p-6"
            >
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono text-[11px] text-[#5E5650]">
                    {family.cssVar}
                  </span>
                  <span className="text-[11.5px] font-medium text-[#2563EB]">
                    {family.id === 'display'
                      ? 'Display'
                      : family.id === 'sans'
                        ? 'Body'
                        : 'Mono'}
                  </span>
                </div>
                <h2
                  className={`mt-2 text-2xl font-bold tracking-tight text-[#181615] ${familyClass}`}
                >
                  {family.name}
                </h2>
                <p
                  className={`mt-3 text-[15px] leading-relaxed text-[#181615] ${familyClass}`}
                >
                  {family.sample}
                </p>
                <p
                  className={`mt-4 border-t border-[#E5DFD7] pt-3 text-[13px] tracking-wide text-[#5E5650] ${familyClass}`}
                >
                  {family.specimenGlyphs}
                </p>
              </div>
              <div className="mt-5 border-t border-[#E5DFD7] pt-3.5 text-[12.5px] text-[#433D39]">
                <p>{family.role}</p>
                <p className="mt-2 font-mono text-[11px] text-[#5E5650]">
                  Weights: {family.weights.join(' · ')}
                </p>
              </div>
            </div>
          );
        })}
      </section>

      <EscherRule variant="rhombus" />

      {/* Interactive Type Specimen Sandbox */}
      <section className="py-8">
        <div className="rounded-[12px] border border-[#DFD8CE] bg-[#F1ECE4] p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="font-display text-xl font-bold text-[#181615]">
                Live Specimen Sandbox
              </h2>
              <p className="mt-1 text-[13px] text-[#433D39]">
                Edit sample copy and adjust font family, weight, and optical size.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                className="inline-flex items-center gap-0.5 rounded-lg border border-[#DFD8CE] bg-[#FAF8F5] p-0.5"
                role="group"
                aria-label="Sandbox font family"
              >
                {FONT_FAMILIES.map((f) => {
                  const active = activeFont === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => {
                        setActiveFont(f.id);
                        if (f.id === 'mono' && weight === 700) setWeight(500);
                      }}
                      aria-pressed={active}
                      className={`whitespace-nowrap rounded-md px-3 py-1.5 text-[12px] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563EB] ${
                        active
                          ? 'bg-[#181615] text-[#FAF8F5]'
                          : 'text-[#433D39] hover:text-[#181615]'
                      }`}
                    >
                      {f.id === 'display'
                        ? 'Jakarta'
                        : f.id === 'sans'
                          ? 'DM Sans'
                          : 'Plex Mono'}
                    </button>
                  );
                })}
              </div>

              <div
                className="inline-flex items-center gap-0.5 rounded-lg border border-[#DFD8CE] bg-[#FAF8F5] p-0.5"
                role="group"
                aria-label="Sandbox font weight"
              >
                {(activeFont === 'mono' ? [400, 500] : [400, 600, 700]).map((w) => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => setWeight(w)}
                    aria-pressed={weight === w}
                    className={`rounded-md px-2.5 py-1.5 font-mono text-[11.5px] font-medium tabular-nums transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563EB] ${
                      weight === w
                        ? 'bg-[#2563EB] text-[#FAF8F5]'
                        : 'text-[#433D39] hover:text-[#181615]'
                    }`}
                  >
                    {w}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <label htmlFor="specimen-input" className="sr-only">
                Custom specimen text
              </label>
              <input
                id="specimen-input"
                type="text"
                value={sampleText}
                onChange={(e) => setSampleText(e.target.value)}
                placeholder="Type sample text…"
                className="h-11 w-full rounded-[10px] border border-[#DFD8CE] bg-[#FAF8F5] px-3.5 text-[14px] text-[#181615] placeholder:text-[#5E5650] focus:border-[#2563EB] focus:outline-none"
              />
            </div>
            <div className="flex items-center gap-3 lg:col-span-4">
              <label
                htmlFor="specimen-size"
                className="whitespace-nowrap font-mono text-[12px] text-[#433D39] tabular-nums"
              >
                Size {sizePx}px
              </label>
              <input
                id="specimen-size"
                type="range"
                min={12}
                max={64}
                step={1}
                value={sizePx}
                onChange={(e) => setSizePx(Number(e.target.value))}
                className="w-full accent-[#2563EB]"
              />
            </div>
          </div>

          <div className="mt-5 min-h-[140px] rounded-[10px] border border-[#DFD8CE] bg-[#FAF8F5] p-6">
            <p
              className={`${fontClass} break-words text-[#181615]`}
              style={{
                fontSize: `${sizePx}px`,
                fontWeight: weight,
                lineHeight: sizePx >= 32 ? 1.12 : 1.5,
                letterSpacing: sizePx >= 28 ? '-0.02em' : '0em',
              }}
            >
              {sampleText || 'Type above to preview typography.'}
            </p>
          </div>
        </div>
      </section>

      {/* Type Scale Ladder */}
      <section className="py-6">
        <div className="mb-4 flex items-baseline justify-between gap-4">
          <h2 className="font-display text-xl font-bold tracking-tight text-[#181615]">
            Type Scale Ladder
          </h2>
          <span className="font-mono text-[12px] text-[#5E5650] tabular-nums">
            8 roles · px / rem / leading
          </span>
        </div>

        <div className="divide-y divide-[#E5DFD7] rounded-[12px] border border-[#DFD8CE] bg-[#FAF8F5]">
          {TYPE_SCALE.map((step) => {
            const stepFontClass =
              step.font === 'display'
                ? 'font-display'
                : step.font === 'mono'
                  ? 'font-mono'
                  : 'font-sans';
            const cssRule = `font-family: var(--font-${step.font}); font-size: ${step.sizeRem}; line-height: ${step.lineHeight}; letter-spacing: ${step.tracking}; font-weight: ${step.weight};`;
            const isCopied = copiedId === step.id;
            return (
              <div
                key={step.id}
                className="grid grid-cols-1 gap-4 px-5 py-5 lg:grid-cols-12 lg:items-center"
              >
                <div className="lg:col-span-3">
                  <p className="font-display text-[14px] font-semibold text-[#181615]">
                    {step.name}
                  </p>
                  <p className="mt-0.5 font-mono text-[11.5px] text-[#5E5650] tabular-nums">
                    {step.sizePx}px ({step.sizeRem}) · {step.weight}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-[#5E5650] tabular-nums">
                    lh {step.lineHeight} · track {step.tracking}
                  </p>
                </div>
                <div className="min-w-0 lg:col-span-7">
                  <p
                    className={`${stepFontClass} truncate text-[#181615]`}
                    style={{
                      fontSize: `${Math.min(step.sizePx, 36)}px`,
                      fontWeight: step.weight,
                      lineHeight: step.lineHeight,
                      letterSpacing: step.tracking,
                    }}
                  >
                    {step.sample}
                  </p>
                  <p className="mt-1 text-[12px] text-[#5E5650]">{step.usage}</p>
                </div>
                <div className="lg:col-span-2 lg:text-right">
                  <button
                    type="button"
                    onClick={() => handleCopy(step.id, cssRule)}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#DFD8CE] bg-[#F1ECE4] px-3 py-1.5 text-[12px] font-medium text-[#181615] transition-colors duration-150 hover:border-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy CSS
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <EscherRule variant="steps" />

      {/* Tabular Numerals & Reading Measure */}
      <section className="grid grid-cols-1 items-stretch gap-6 py-8 lg:grid-cols-12">
        <div className="rounded-[12px] border border-[#DFD8CE] bg-[#FAF8F5] p-6 lg:col-span-6">
          <h2 className="font-display text-lg font-bold text-[#181615]">
            Tabular Numeral Discipline
          </h2>
          <p className="mt-1 text-[13.5px] text-[#433D39]">
            All dimensions, ratios, and counts render in aligned fixed-width
            digits using <span className="font-mono text-[12px]">tabular-nums</span>.
          </p>

          <table className="mt-4 w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[#E5DFD7] text-[12px] font-medium text-[#5E5650]">
                <th className="py-2 pr-3">Token</th>
                <th className="px-3 py-2">Hex</th>
                <th className="px-3 py-2 text-right">Dimension</th>
                <th className="py-2 pl-3 text-right">vs Paper</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5DFD7] font-mono text-[12.5px] tabular-nums">
              {TABULAR_ROWS.map((row) => (
                <tr key={row.item}>
                  <td className="py-2.5 pr-3 font-sans text-[13px] font-medium text-[#181615]">
                    {row.item}
                  </td>
                  <td className="px-3 py-2.5 text-[#5E5650]">{row.code}</td>
                  <td className="px-3 py-2.5 text-right text-[#433D39]">{row.size}</td>
                  <td className="py-2.5 pl-3 text-right font-medium text-[#2563EB]">
                    {row.ratio}:1
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="rounded-[12px] border border-[#DFD8CE] bg-[#F1ECE4] p-6 lg:col-span-6">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="font-display text-lg font-bold text-[#181615]">
              Editorial Reading Measure
            </h2>
            <span className="font-mono text-[11.5px] text-[#5E5650] tabular-nums">
              65ch max · 1.65 lh
            </span>
          </div>
          <div className="mt-4 rounded-[10px] border border-[#DFD8CE] bg-[#FAF8F5] p-5">
            <p className="max-w-[65ch] text-[15px] leading-[1.65] text-[#433D39]">
              Swiss broadsheet typography favors short, comfortable horizontal
              sweeps so the eye returns effortlessly to the next line. Pair
              balanced display headlines with calm 14–15.5px prose, avoid
              shouting uppercase micro-labels, and separate captions quietly with
              whitespace and subtle middle dots instead of rounded badge pills.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
