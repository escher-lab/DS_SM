import { useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  ExternalLink,
} from 'lucide-react';
import {
  MODERN_WEB_CATEGORIES,
  MODERN_WEB_CLI_COMMANDS,
  MODERN_WEB_GUIDES,
  type ModernWebCategory,
} from '../data/designSystem';
import { filterModernWebGuides } from '../utils/designTokens';
import { EscherRule } from './EscherRule';

interface ModernWebSectionProps {
  onOpenExportDialog: () => void;
}

const OKLAB_MIX_STEPS = [100, 65, 35, 18, 8];

export function ModernWebSection({ onOpenExportDialog }: ModernWebSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ModernWebCategory>('All');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const filteredGuides = useMemo(
    () => filterModernWebGuides(MODERN_WEB_GUIDES, selectedCategory),
    [selectedCategory],
  );

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 1500);
    } catch {
      // Clipboard may be unavailable in restricted frames
    }
  };

  return (
    <div className="py-8 lg:py-10">
      {/* Header */}
      <div className="flex flex-col gap-5 border-b border-[#E5DFD7] pb-7 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="font-mono text-[12px] text-[#5E5650] tabular-nums">
            05 · Google Chrome Standards
          </p>
          <h1 className="mt-1.5 font-display text-[clamp(1.85rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[#181615]">
            Modern Web Guidance
          </h1>
          <p className="mt-2.5 text-[15px] leading-relaxed text-[#433D39]">
            Baseline-aware HTML, CSS, accessibility, and motion practices from
            Google&apos;s Modern Web Guidance—replacing legacy JS workarounds
            with native platform features across this design system.
          </p>
        </div>

        <a
          href="https://developer.chrome.com/docs/modern-web-guidance"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 self-start whitespace-nowrap rounded-lg border border-[#DFD8CE] bg-[#F1ECE4] px-4 py-2 text-[13px] font-semibold text-[#181615] transition-colors duration-150 hover:border-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] lg:self-auto"
        >
          Chrome Docs
          <ExternalLink className="h-3.5 w-3.5 text-[#5E5650]" aria-hidden="true" />
        </a>
      </div>

      {/* Live Audit Summary Strip */}
      <section className="grid grid-cols-1 gap-4 py-7 sm:grid-cols-3">
        <div className="rounded-[12px] border border-[#DFD8CE] bg-[#F1ECE4] p-5">
          <p className="text-[12px] font-medium text-[#5E5650]">Legacy Scan Audit</p>
          <p className="mt-1 flex items-center gap-2 font-display text-2xl font-bold text-[#181615] tabular-nums">
            <CheckCircle2 className="h-5 w-5 text-[#2563EB]" aria-hidden="true" />
            0 findings
          </p>
          <p className="mt-1 text-[12.5px] text-[#433D39]">
            Checked across 38 qualified guides on <span className="font-mono text-[11.5px]">src</span> and <span className="font-mono text-[11.5px]">index.html</span>.
          </p>
        </div>

        <div className="rounded-[12px] border border-[#DFD8CE] bg-[#FAF8F5] p-5">
          <p className="text-[12px] font-medium text-[#5E5650]">Native Top Layer</p>
          <p className="mt-1 font-display text-2xl font-bold text-[#181615]">
            &lt;dialog&gt; modal
          </p>
          <p className="mt-1 text-[12.5px] text-[#433D39]">
            Uses <span className="font-mono text-[11.5px]">closedby=&quot;any&quot;</span>, Safari hit-test fallback, and scroll containment.
          </p>
        </div>

        <div className="rounded-[12px] border border-[#DFD8CE] bg-[#FAF8F5] p-5">
          <p className="text-[12px] font-medium text-[#5E5650]">Motion Strategy</p>
          <p className="mt-1 font-display text-2xl font-bold text-[#181615]">
            Opt-in spatial
          </p>
          <p className="mt-1 text-[12.5px] text-[#433D39]">
            Removed global <span className="font-mono text-[11.5px]">0.01ms !important</span> override; preserves color feedback.
          </p>
        </div>
      </section>

      <EscherRule variant="rhombus" />

      {/* Filterable Guide Matrix */}
      <section className="py-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-bold tracking-tight text-[#181615]">
              Adopted Guidance Patterns
            </h2>
            <p className="mt-0.5 text-[13.5px] text-[#433D39]">
              Compare legacy patterns against modern native web platform APIs and their fallback rules.
            </p>
          </div>
          <span className="font-mono text-[12px] text-[#5E5650] tabular-nums">
            {filteredGuides.length} {filteredGuides.length === 1 ? 'guide' : 'guides'}
          </span>
        </div>

        <div
          className="mt-5 flex flex-wrap items-center gap-1.5 border-b border-[#E5DFD7] pb-4"
          role="group"
          aria-label="Filter Modern Web Guidance categories"
        >
          {MODERN_WEB_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={active}
                className={`whitespace-nowrap shrink-0 rounded-lg border px-3 py-1.5 text-[12.5px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                  active
                    ? 'border-[#181615] bg-[#181615] text-[#FAF8F5]'
                    : 'border-[#DFD8CE] bg-[#F1ECE4] text-[#433D39] hover:border-[#181615]/40 hover:text-[#181615]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {filteredGuides.map((guide) => (
            <article
              key={guide.id}
              className="flex h-full flex-col justify-between rounded-[12px] border border-[#DFD8CE] bg-[#FAF8F5] p-5"
            >
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-[12px] font-medium text-[#2563EB]">
                    {guide.category}
                  </span>
                  <span className="font-mono text-[11px] text-[#5E5650]">
                    {guide.baseline}
                  </span>
                </div>
                <h3 className="mt-1.5 font-display text-[17px] font-semibold tracking-tight text-[#181615]">
                  {guide.title}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#433D39]">
                  {guide.summary}
                </p>

                <div className="mt-4 space-y-2 rounded-[10px] border border-[#E5DFD7] bg-[#F1ECE4]/65 p-3.5 font-mono text-[11.5px] leading-relaxed">
                  <div>
                    <span className="text-[#5E5650]">Avoid: </span>
                    <span className="text-[#433D39]">{guide.legacyPattern}</span>
                  </div>
                  <div className="border-t border-[#DFD8CE] pt-2">
                    <span className="text-[#2563EB]">Use: </span>
                    <span className="text-[#181615]">{guide.modernPattern}</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 border-t border-[#E5DFD7] pt-3 text-[12px] text-[#433D39]">
                <p>
                  <span className="font-semibold text-[#181615]">Fallback:</span>{' '}
                  {guide.fallback}
                </p>
                <p className="mt-1.5 font-mono text-[11px] text-[#5E5650]">
                  Applied in: {guide.adoptedInApp} · guide: {guide.guideSlug}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <EscherRule variant="steps" />

      {/* Live Native Platform Playground */}
      <section className="grid grid-cols-1 items-stretch gap-6 py-8 lg:grid-cols-12">
        {/* Left: Native <details> Accordion + Native <dialog> trigger */}
        <div className="flex flex-col justify-between rounded-[12px] border border-[#DFD8CE] bg-[#F1ECE4] p-6 lg:col-span-6">
          <div>
            <h2 className="font-display text-lg font-bold text-[#181615]">
              Live Native Disclosures &amp; Top Layer
            </h2>
            <p className="mt-1 text-[13px] text-[#433D39]">
              Built with semantic <span className="font-mono text-[12px]">&lt;details&gt;</span> and <span className="font-mono text-[12px]">&lt;summary&gt;</span> (zero headings inside summary) plus native modal <span className="font-mono text-[12px]">&lt;dialog&gt;</span>.
            </p>

            <div className="mwg-accordion mt-4 divide-y divide-[#DFD8CE] rounded-[10px] border border-[#DFD8CE] bg-[#FAF8F5]">
              <details open className="group">
                <summary className="flex items-center justify-between gap-3 px-4 py-3.5 text-[13.5px] font-semibold text-[#181615] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#2563EB]">
                  <span>Why no heading tags inside summary?</span>
                  <ChevronDown className="mwg-chevron h-4 w-4 shrink-0 text-[#5E5650]" aria-hidden="true" />
                </summary>
                <div className="px-4 pb-4 text-[13px] leading-relaxed text-[#433D39]">
                  Screen readers such as JAWS and TalkBack expose{' '}
                  <span className="font-mono text-[12px]">summary</span> as a
                  button role and suppress any nested heading, preventing users
                  from navigating sections by heading.
                </div>
              </details>
              <details>
                <summary className="flex items-center justify-between gap-3 px-4 py-3.5 text-[13.5px] font-semibold text-[#181615] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#2563EB]">
                  <span>Why skip exclusive name=&quot;...&quot; groups?</span>
                  <ChevronDown className="mwg-chevron h-4 w-4 shrink-0 text-[#5E5650]" aria-hidden="true" />
                </summary>
                <div className="px-4 pb-4 text-[13px] leading-relaxed text-[#433D39]">
                  Allowing multiple items to stay open lets readers compare
                  notes side by side and avoids sudden content shifts that
                  disorient screen-magnifier users.
                </div>
              </details>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#DFD8CE] pt-4">
            <span className="text-[12.5px] text-[#433D39]">
              Try light-dismiss, Esc, and scroll containment live:
            </span>
            <button
              type="button"
              onClick={onOpenExportDialog}
              className="whitespace-nowrap rounded-lg bg-[#181615] px-4 py-2 text-[13px] font-semibold text-[#FAF8F5] transition-colors duration-150 hover:bg-[#302B28] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              Open Native &lt;dialog&gt;
            </button>
          </div>
        </div>

        {/* Right: CSS :has(:checked) + color-mix(in oklab) */}
        <div className="flex flex-col justify-between rounded-[12px] border border-[#DFD8CE] bg-[#FAF8F5] p-6 lg:col-span-6">
          <div>
            <h2 className="font-display text-lg font-bold text-[#181615]">
              CSS :has(:checked) &amp; color-mix(in oklab)
            </h2>
            <p className="mt-1 text-[13px] text-[#433D39]">
              Parent cards react purely in CSS via <span className="font-mono text-[12px]">:has(:checked)</span> without JS state classes.
            </p>

            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <label className="mwg-check-card flex cursor-pointer items-start gap-2.5 rounded-[10px] border border-[#DFD8CE] bg-[#FAF8F5] p-3.5 transition-colors duration-150">
                <input
                  type="checkbox"
                  defaultChecked
                  className="mt-0.5 h-4 w-4 accent-[#2563EB]"
                />
                <span>
                  <span className="block text-[13px] font-semibold text-[#181615]">
                    color-scheme: light
                  </span>
                  <span className="mt-0.5 block text-[12px] text-[#5E5650]">
                    Native light controls
                  </span>
                </span>
              </label>
              <label className="mwg-check-card flex cursor-pointer items-start gap-2.5 rounded-[10px] border border-[#DFD8CE] bg-[#FAF8F5] p-3.5 transition-colors duration-150">
                <input
                  type="checkbox"
                  className="mt-0.5 h-4 w-4 accent-[#2563EB]"
                />
                <span>
                  <span className="block text-[13px] font-semibold text-[#181615]">
                    forced-colors: active
                  </span>
                  <span className="mt-0.5 block text-[12px] text-[#5E5650]">
                    High-contrast safe edges
                  </span>
                </span>
              </label>
            </div>
          </div>

          <div className="mt-5 border-t border-[#E5DFD7] pt-4">
            <div className="mb-2 flex items-baseline justify-between gap-2">
              <span className="text-[12.5px] font-semibold text-[#181615]">
                Gamut-safe oklab tint ramp
              </span>
              <span className="font-mono text-[11px] text-[#5E5650]">
                color-mix(in oklab, #2563EB %, #FAF8F5)
              </span>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {OKLAB_MIX_STEPS.map((pct) => (
                <div key={pct} className="text-center">
                  <div
                    className="h-10 rounded-[6px] border border-[#DFD8CE]"
                    style={{
                      backgroundColor: `color-mix(in oklab, #2563EB ${pct}%, #FAF8F5)`,
                    }}
                    aria-hidden="true"
                  />
                  <span className="mt-1 block font-mono text-[11px] text-[#5E5650] tabular-nums">
                    {pct}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CLI Reference */}
      <section className="py-4">
        <div className="rounded-[12px] border border-[#DFD8CE] bg-[#FAF8F5] p-6">
          <h2 className="font-display text-lg font-bold text-[#181615]">
            Modern Web Guidance CLI
          </h2>
          <p className="mt-1 text-[13.5px] text-[#433D39]">
            Run the official Chrome toolset locally to scan for legacy patterns
            or pull Baseline-aware guides.
          </p>

          <div className="mt-4 divide-y divide-[#E5DFD7]">
            {MODERN_WEB_CLI_COMMANDS.map((item) => {
              const isCopied = copiedKey === item.label;
              return (
                <div
                  key={item.label}
                  className="flex flex-col gap-3 py-3.5 first:pt-1 last:pb-1 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <p className="text-[13.5px] font-semibold text-[#181615]">
                      {item.label}
                    </p>
                    <p className="mt-0.5 truncate font-mono text-[12px] text-[#2563EB]">
                      {item.command}
                    </p>
                    <p className="mt-0.5 text-[12.5px] text-[#5E5650]">{item.note}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(item.label, item.command)}
                    className="inline-flex shrink-0 items-center gap-1.5 self-start whitespace-nowrap rounded-lg border border-[#DFD8CE] bg-[#F1ECE4] px-3 py-1.5 text-[12px] font-medium text-[#181615] transition-colors duration-150 hover:border-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] sm:self-center"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
