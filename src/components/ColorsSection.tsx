import { useMemo, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import {
  ACCENT_TINTS,
  COLOR_BALANCE_SEGMENTS,
  COLOR_TOKENS,
  type ColorToken,
} from '../data/designSystem';
import { getContrastRatio, getWcagGrade } from '../utils/designTokens';
import { EscherRule } from './EscherRule';

type CopyFormat = 'hex' | 'css' | 'tailwind';

const GROUP_LABELS: Array<{ key: ColorToken['group']; title: string; subtitle: string }> = [
  {
    key: 'surface',
    title: 'Surfaces',
    subtitle: 'Subtle brightness deltas replace shadows on warm light-only paper.',
  },
  {
    key: 'border',
    title: 'Borders & Hairlines',
    subtitle: '1px crisp edges establishing structure across cards, tables, and dividers.',
  },
  {
    key: 'ink',
    title: 'Ink Hierarchy',
    subtitle: 'High-contrast charcoal inks tuned to pass WCAG AA/AAA on warm paper.',
  },
  {
    key: 'accent',
    title: 'Single Accent',
    subtitle: 'Reserved for interactive intent, focus rings, links, and icon highlights.',
  },
];

function formatTokenValue(token: ColorToken, format: CopyFormat): string {
  switch (format) {
    case 'css':
      return `var(${token.cssVar})`;
    case 'tailwind':
      return token.group === 'ink' || token.group === 'accent'
        ? token.tailwindText
        : token.tailwindBg;
    case 'hex':
    default:
      return token.hex;
  }
}

export function ColorsSection() {
  const [copyFormat, setCopyFormat] = useState<CopyFormat>('hex');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [fgHex, setFgHex] = useState<string>('#181615');
  const [bgHex, setBgHex] = useState<string>('#FAF8F5');

  const fgOptions = useMemo(
    () => COLOR_TOKENS.filter((t) => t.group === 'ink' || t.group === 'accent' || t.id === 'canvas'),
    [],
  );
  const bgOptions = useMemo(
    () => COLOR_TOKENS.filter((t) => t.group === 'surface' || t.id === 'ink' || t.id === 'accent'),
    [],
  );

  const liveRatio = useMemo(() => getContrastRatio(fgHex, bgHex), [fgHex, bgHex]);
  const normalGrade = getWcagGrade(liveRatio, false);
  const largeGrade = getWcagGrade(liveRatio, true);

  const matrixForegrounds = useMemo(
    () => COLOR_TOKENS.filter((t) => t.group === 'ink' || t.group === 'accent'),
    [],
  );
  const matrixBackgrounds = useMemo(
    () => COLOR_TOKENS.filter((t) => t.group === 'surface'),
    [],
  );

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 1500);
    } catch {
      // Clipboard API may be unavailable in restricted frames
    }
  };

  return (
    <div className="py-8 lg:py-10">
      {/* Header */}
      <div className="flex flex-col gap-5 border-b border-[#E5DFD7] pb-7 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="font-mono text-[12px] text-[#5E5650] tabular-nums">
            01 · Light-Only Palette
          </p>
          <h1 className="mt-1.5 font-display text-[clamp(1.85rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[#181615]">
            Colors &amp; Contrast
          </h1>
          <p className="mt-2.5 text-[15px] leading-relaxed text-[#433D39]">
            Ten warm paper, stone, ink, and blue tokens built strictly for light
            surfaces. Click any swatch to copy its value in your preferred format.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="text-[12px] font-medium text-[#5E5650]">Copy as</span>
          <div
            className="inline-flex items-center gap-0.5 rounded-lg border border-[#DFD8CE] bg-[#F1ECE4] p-0.5"
            role="group"
            aria-label="Color token copy format"
          >
            {(
              [
                { value: 'hex', label: 'Hex' },
                { value: 'css', label: 'CSS Var' },
                { value: 'tailwind', label: 'Tailwind' },
              ] as const
            ).map((item) => {
              const active = copyFormat === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setCopyFormat(item.value)}
                  aria-pressed={active}
                  className={`whitespace-nowrap rounded-md px-3 py-1.5 text-[12px] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563EB] ${
                    active
                      ? 'bg-[#181615] text-[#FAF8F5]'
                      : 'text-[#433D39] hover:text-[#181615]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 60-30-10 Allocation Bar */}
      <section className="py-8">
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-[17px] font-semibold text-[#181615]">
            60-30-10 Color Balance
          </h2>
          <span className="font-mono text-[12px] text-[#5E5650] tabular-nums">
            60% canvas · 30% structural · 10% accent
          </span>
        </div>

        <div className="flex h-12 w-full overflow-hidden rounded-[10px] border border-[#DFD8CE]">
          {COLOR_BALANCE_SEGMENTS.map((seg) => (
            <div
              key={seg.label}
              className="flex items-center justify-center px-2 font-mono text-[12px] font-medium tabular-nums"
              style={{
                width: `${seg.percent}%`,
                backgroundColor: seg.color,
                color: seg.textColor,
              }}
            >
              {seg.percent}%
            </div>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {COLOR_BALANCE_SEGMENTS.map((seg) => (
            <div key={seg.label} className="text-[13px]">
              <p className="font-semibold text-[#181615]">
                {seg.label} ·{' '}
                <span className="font-mono font-normal text-[#5E5650] tabular-nums">
                  {seg.percent}%
                </span>
              </p>
              <p className="mt-0.5 text-[#433D39]">{seg.description}</p>
            </div>
          ))}
        </div>
      </section>

      <EscherRule variant="rhombus" />

      {/* Swatch Groups */}
      <section className="space-y-9 py-8">
        {GROUP_LABELS.map((group) => {
          const tokens = COLOR_TOKENS.filter((t) => t.group === group.key);
          return (
            <div key={group.key}>
              <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h2 className="font-display text-xl font-bold tracking-tight text-[#181615]">
                  {group.title}
                </h2>
                <p className="text-[13px] text-[#5E5650]">{group.subtitle}</p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {tokens.map((token) => {
                  const formatted = formatTokenValue(token, copyFormat);
                  const isCopied = copiedId === token.id;
                  return (
                    <button
                      key={token.id}
                      type="button"
                      onClick={() => handleCopy(token.id, formatted)}
                      aria-label={`Copy ${token.name} ${formatted}`}
                      className="group flex h-full flex-col rounded-[12px] border border-[#DFD8CE] bg-[#FAF8F5] p-4 text-left transition-colors duration-150 hover:border-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                    >
                      <div
                        className={`h-20 w-full rounded-[8px] ${
                          token.needsBorder ? 'border border-[#DFD8CE]' : ''
                        }`}
                        style={{ backgroundColor: token.hex }}
                        aria-hidden="true"
                      />
                      <div className="mt-3.5 flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-display text-[15px] font-semibold text-[#181615]">
                            {token.name}
                          </h3>
                          <p className="mt-0.5 font-mono text-[12px] text-[#5E5650] tabular-nums">
                            {formatted}
                          </p>
                        </div>
                        <span className="mt-0.5 flex items-center gap-1 whitespace-nowrap font-mono text-[11px] text-[#5E5650] group-hover:text-[#2563EB]">
                          {isCopied ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                              <span className="text-[#2563EB]">Copied</span>
                            </>
                          ) : (
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                        </span>
                      </div>
                      <p className="mt-2 text-[12.5px] leading-relaxed text-[#433D39]">
                        {token.role}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}

        {/* Blue Accent Tints */}
        <div>
          <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h2 className="font-display text-xl font-bold tracking-tight text-[#181615]">
              Blue Accent Opacity Ramp
            </h2>
            <p className="text-[13px] text-[#5E5650]">
              Single #2563EB channel layered over #FAF8F5 paper for icon facets and washes.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {ACCENT_TINTS.map((tint) => {
              const id = `tint-${tint.opacity}`;
              const isCopied = copiedId === id;
              return (
                <button
                  key={tint.label}
                  type="button"
                  onClick={() => handleCopy(id, tint.rgba)}
                  className="group flex flex-col rounded-[12px] border border-[#DFD8CE] bg-[#FAF8F5] p-3.5 text-left transition-colors duration-150 hover:border-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  <div className="h-14 w-full rounded-[8px] border border-[#E5DFD7] bg-[#FAF8F5]">
                    <div
                      className="h-full w-full rounded-[7px]"
                      style={{ backgroundColor: tint.rgba }}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <span className="font-display text-[13.5px] font-semibold text-[#181615]">
                      {tint.label}
                    </span>
                    <span className="font-mono text-[11px] text-[#2563EB]">
                      {isCopied ? 'Copied' : ''}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-[11px] text-[#5E5650] tabular-nums">
                    opacity: {tint.opacity}
                  </p>
                  <p className="mt-1.5 text-[12px] leading-snug text-[#433D39]">
                    {tint.usage}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <EscherRule variant="steps" />

      {/* Interactive WCAG Contrast Checker + Reference Matrix */}
      <section className="grid grid-cols-1 items-stretch gap-6 py-8 lg:grid-cols-12">
        <div className="flex flex-col rounded-[12px] border border-[#DFD8CE] bg-[#F1ECE4] p-6 lg:col-span-5">
          <h2 className="font-display text-lg font-bold text-[#181615]">
            Contrast Pair Checker
          </h2>
          <p className="mt-1 text-[13px] text-[#433D39]">
            Test any foreground and surface pairing directly against WCAG AA and
            AAA luminance ratios.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="contrast-fg"
                className="block text-[12px] font-medium text-[#433D39]"
              >
                Foreground
              </label>
              <select
                id="contrast-fg"
                value={fgHex}
                onChange={(e) => setFgHex(e.target.value)}
                className="mt-1.5 h-10 w-full rounded-lg border border-[#DFD8CE] bg-[#FAF8F5] px-2.5 text-[13px] text-[#181615] focus:border-[#2563EB] focus:outline-none"
              >
                {fgOptions.map((t) => (
                  <option key={t.id} value={t.hex}>
                    {t.name} ({t.hex})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="contrast-bg"
                className="block text-[12px] font-medium text-[#433D39]"
              >
                Background
              </label>
              <select
                id="contrast-bg"
                value={bgHex}
                onChange={(e) => setBgHex(e.target.value)}
                className="mt-1.5 h-10 w-full rounded-lg border border-[#DFD8CE] bg-[#FAF8F5] px-2.5 text-[13px] text-[#181615] focus:border-[#2563EB] focus:outline-none"
              >
                {bgOptions.map((t) => (
                  <option key={t.id} value={t.hex}>
                    {t.name} ({t.hex})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div
            className="mt-5 flex flex-1 flex-col justify-between rounded-[10px] border border-[#DFD8CE] p-5"
            style={{ backgroundColor: bgHex, color: fgHex }}
          >
            <div>
              <p className="font-display text-2xl font-bold leading-tight">
                Swiss Editorial
              </p>
              <p className="mt-2 text-[14px] leading-relaxed">
                Clean contrast ensures every word and icon remains legible across
                warm paper surfaces.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap items-baseline justify-between gap-3 border-t border-current/20 pt-3">
              <span className="font-mono text-2xl font-medium tabular-nums">
                {liveRatio.toFixed(2)}:1
              </span>
              <span className="font-mono text-[12px] tabular-nums">
                Normal: {normalGrade} · Large: {largeGrade}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col rounded-[12px] border border-[#DFD8CE] bg-[#FAF8F5] p-6 lg:col-span-7">
          <div className="mb-4 flex items-baseline justify-between gap-3">
            <h2 className="font-display text-lg font-bold text-[#181615]">
              Surface Contrast Matrix
            </h2>
            <span className="font-mono text-[11.5px] text-[#5E5650] tabular-nums">
              WCAG 2.1 normal text (AA ≥ 4.5:1 · AAA ≥ 7.0:1)
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[460px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#E5DFD7] text-[12px] font-medium text-[#5E5650]">
                  <th className="py-2.5 pr-4">Ink / Accent Token</th>
                  {matrixBackgrounds.map((bg) => (
                    <th key={bg.id} className="px-3 py-2.5 font-mono text-[11.5px] tabular-nums">
                      {bg.name.replace('Warm Stone Shadow', 'Stone')}
                      <span className="block font-normal text-[#5E5650]">{bg.hex}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5DFD7]">
                {matrixForegrounds.map((fg) => (
                  <tr key={fg.id}>
                    <td className="py-3.5 pr-4">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="h-4 w-4 shrink-0 rounded-[4px]"
                          style={{ backgroundColor: fg.hex }}
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-[13.5px] font-semibold text-[#181615]">
                            {fg.name}
                          </p>
                          <p className="font-mono text-[11px] text-[#5E5650] tabular-nums">
                            {fg.hex}
                          </p>
                        </div>
                      </div>
                    </td>
                    {matrixBackgrounds.map((bg) => {
                      const ratio = getContrastRatio(fg.hex, bg.hex);
                      const grade = getWcagGrade(ratio);
                      return (
                        <td key={bg.id} className="px-3 py-3.5">
                          <span
                            className="inline-block rounded-[6px] border border-[#DFD8CE] px-2.5 py-1 font-mono text-[12px] font-medium tabular-nums"
                            style={{ backgroundColor: bg.hex, color: fg.hex }}
                          >
                            {ratio.toFixed(1)}:1 · {grade}
                          </span>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
