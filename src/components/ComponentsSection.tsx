import { useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Download,
  Info,
  Search,
  X,
} from 'lucide-react';
import { EscherRule } from './EscherRule';

const BUTTON_JSX = `<button className="rounded-lg bg-[#181615] px-4 py-2 text-[13px] font-semibold text-[#FAF8F5] transition-colors duration-150 hover:bg-[#302B28] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]">
  Primary Action
</button>`;

const SEGMENTED_JSX = `<div className="inline-flex gap-0.5 rounded-lg border border-[#DFD8CE] bg-[#F1ECE4] p-0.5" role="group">
  <button aria-pressed={true} className="rounded-md bg-[#181615] px-3 py-1.5 text-[12px] font-semibold text-[#FAF8F5]">
    All
  </button>
  <button aria-pressed={false} className="rounded-md px-3 py-1.5 text-[12px] font-medium text-[#433D39] hover:text-[#181615]">
    Active
  </button>
</div>`;

export function ComponentsSection() {
  const [segment, setSegment] = useState<'all' | 'editorial' | 'imk'>('all');
  const [searchValue, setSearchValue] = useState('ledger');
  const [emailValue, setEmailValue] = useState('studio@example.com');
  const [checkedA, setCheckedA] = useState(true);
  const [checkedB, setCheckedB] = useState(false);
  const [toggleOn, setToggleOn] = useState(true);
  const [radioChoice, setRadioChoice] = useState<'regular' | 'bold'>('regular');
  const [actionCount, setActionCount] = useState(0);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue.trim());

  const handleCopy = async (key: string, snippet: string) => {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 1500);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="py-8 lg:py-10">
      {/* Header */}
      <div className="border-b border-[#E5DFD7] pb-7">
        <p className="font-mono text-[12px] text-[#5E5650] tabular-nums">
          04 · Interactive Pattern Library
        </p>
        <h1 className="mt-1.5 font-display text-[clamp(1.85rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[#181615]">
          Components &amp; Controls
        </h1>
        <p className="mt-2.5 max-w-2xl text-[15px] leading-relaxed text-[#433D39]">
          Live UI primitives built strictly with flat 1px borders, warm surfaces,
          single-line labels, unboxed metadata, and keyboard focus rings.
        </p>
      </div>

      {/* 1. Buttons & Actions */}
      <section className="py-8">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-bold tracking-tight text-[#181615]">
              Buttons &amp; Actions
            </h2>
            <p className="mt-0.5 text-[13px] text-[#433D39]">
              Horizontal padding is roughly 2× vertical padding with crisp 8px corners.
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleCopy('buttons', BUTTON_JSX)}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#DFD8CE] bg-[#F1ECE4] px-3 py-1.5 text-[12px] font-medium text-[#181615] hover:border-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            {copiedKey === 'buttons' ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                Copied JSX
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                Copy JSX
              </>
            )}
          </button>
        </div>

        <div className="rounded-[12px] border border-[#DFD8CE] bg-[#FAF8F5] p-6">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setActionCount((c) => c + 1)}
              className="whitespace-nowrap rounded-lg bg-[#181615] px-4 py-2 text-[13px] font-semibold text-[#FAF8F5] transition-colors duration-150 hover:bg-[#302B28] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              Primary Action
            </button>
            <button
              type="button"
              onClick={() => setActionCount((c) => c + 1)}
              className="flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#2563EB] px-4 py-2 text-[13px] font-semibold text-[#FAF8F5] transition-colors duration-150 hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Accent Export
            </button>
            <button
              type="button"
              onClick={() => setActionCount((c) => c + 1)}
              className="whitespace-nowrap rounded-lg border border-[#DFD8CE] bg-[#F1ECE4] px-4 py-2 text-[13px] font-semibold text-[#181615] transition-colors duration-150 hover:border-[#181615]/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              Secondary
            </button>
            <button
              type="button"
              onClick={() => setActionCount((c) => c + 1)}
              className="whitespace-nowrap rounded-lg px-4 py-2 text-[13px] font-medium text-[#2563EB] transition-colors duration-150 hover:bg-[#2563EB]/[0.08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              Quiet Link
            </button>
            <button
              type="button"
              disabled
              className="cursor-not-allowed whitespace-nowrap rounded-lg border border-[#E5DFD7] bg-[#F1ECE4]/60 px-4 py-2 text-[13px] font-medium text-[#5E5650]/65"
            >
              Disabled
            </button>
          </div>
          <p className="mt-4 border-t border-[#E5DFD7] pt-3 font-mono text-[12px] text-[#5E5650] tabular-nums">
            Interactive click count: {actionCount} · focus-visible ring: 2px solid #2563EB
          </p>
        </div>
      </section>

      <EscherRule variant="rhombus" />

      {/* 2. Form Inputs & Selection Controls */}
      <section className="grid grid-cols-1 gap-6 py-8 lg:grid-cols-12">
        <div className="rounded-[12px] border border-[#DFD8CE] bg-[#FAF8F5] p-6 lg:col-span-6">
          <h2 className="font-display text-lg font-bold text-[#181615]">
            Search &amp; Text Inputs
          </h2>
          <p className="mt-1 text-[13px] text-[#433D39]">
            Warm panel fill shifts to pure paper on focus with explicit text validation.
          </p>

          <div className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="demo-search"
                className="mb-1.5 block text-[12px] font-medium text-[#433D39]"
              >
                Clearable Search Input
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5E5650]"
                  aria-hidden="true"
                />
                <input
                  id="demo-search"
                  type="search"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  placeholder="Search tokens or icons…"
                  className="h-11 w-full rounded-[10px] border border-[#DFD8CE] bg-[#F1ECE4] pl-10 pr-10 text-[14px] text-[#181615] placeholder:text-[#5E5650] focus:border-[#2563EB] focus:bg-[#FAF8F5] focus:outline-none [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden"
                />
                {searchValue && (
                  <button
                    type="button"
                    onClick={() => setSearchValue('')}
                    aria-label="Clear demo search"
                    className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-[#5E5650] hover:bg-[#FAF8F5] hover:text-[#181615]"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="demo-email"
                className="mb-1.5 block text-[12px] font-medium text-[#433D39]"
              >
                Validated Field
              </label>
              <input
                id="demo-email"
                type="email"
                value={emailValue}
                onChange={(e) => setEmailValue(e.target.value)}
                aria-invalid={!isEmailValid}
                className={`h-11 w-full rounded-[10px] border bg-[#FAF8F5] px-3.5 text-[14px] text-[#181615] focus:outline-none ${
                  isEmailValid
                    ? 'border-[#DFD8CE] focus:border-[#2563EB]'
                    : 'border-[#B42318] focus:border-[#B42318]'
                }`}
              />
              <p
                className={`mt-1.5 flex items-center gap-1.5 text-[12px] ${
                  isEmailValid ? 'text-[#433D39]' : 'text-[#B42318]'
                }`}
              >
                {isEmailValid ? (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                    Valid email address format
                  </>
                ) : (
                  <>
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    Enter a valid email address (for example name@domain.com)
                  </>
                )}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-[12px] border border-[#DFD8CE] bg-[#F1ECE4] p-6 lg:col-span-6">
          <h2 className="font-display text-lg font-bold text-[#181615]">
            Selection &amp; Toggle Controls
          </h2>
          <p className="mt-1 text-[13px] text-[#433D39]">
            Native accessible checkboxes, radios, and switch toggles.
          </p>

          <div className="mt-5 space-y-5">
            <div className="space-y-2">
              <label className="mwg-check-card flex cursor-pointer items-center gap-2.5 rounded-[10px] border border-[#DFD8CE] bg-[#FAF8F5] px-4 py-3 text-[13.5px] text-[#181615] transition-colors duration-150">
                <input
                  type="checkbox"
                  checked={checkedA}
                  onChange={(e) => setCheckedA(e.target.checked)}
                  className="h-4 w-4 rounded accent-[#2563EB]"
                />
                Include CSS custom properties
              </label>
              <label className="mwg-check-card flex cursor-pointer items-center gap-2.5 rounded-[10px] border border-[#DFD8CE] bg-[#FAF8F5] px-4 py-3 text-[13.5px] text-[#181615] transition-colors duration-150">
                <input
                  type="checkbox"
                  checked={checkedB}
                  onChange={(e) => setCheckedB(e.target.checked)}
                  className="h-4 w-4 rounded accent-[#2563EB]"
                />
                Include monochrome sprite variant
              </label>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 rounded-[10px] border border-[#DFD8CE] bg-[#FAF8F5] p-4">
              <fieldset className="flex items-center gap-4">
                <legend className="sr-only">Default stroke preset</legend>
                <label className="flex cursor-pointer items-center gap-2 text-[13px] text-[#181615]">
                  <input
                    type="radio"
                    name="demo-stroke"
                    checked={radioChoice === 'regular'}
                    onChange={() => setRadioChoice('regular')}
                    className="accent-[#2563EB]"
                  />
                  Regular 1.35px
                </label>
                <label className="flex cursor-pointer items-center gap-2 text-[13px] text-[#181615]">
                  <input
                    type="radio"
                    name="demo-stroke"
                    checked={radioChoice === 'bold'}
                    onChange={() => setRadioChoice('bold')}
                    className="accent-[#2563EB]"
                  />
                  Bold 1.69px
                </label>
              </fieldset>

              <button
                type="button"
                role="switch"
                aria-checked={toggleOn}
                onClick={() => setToggleOn((v) => !v)}
                className="flex items-center gap-2.5 text-[13px] font-medium text-[#181615] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <span>Blue accent</span>
                <span
                  className={`relative inline-flex h-6 w-10 items-center rounded-full border transition-colors duration-150 ${
                    toggleOn
                      ? 'border-[#2563EB] bg-[#2563EB]'
                      : 'border-[#DFD8CE] bg-[#DED6CA]'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 rounded-full bg-[#FAF8F5] transition-transform duration-150 ${
                      toggleOn ? 'translate-x-5' : 'translate-x-1'
                    }`}
                  />
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <EscherRule variant="steps" />

      {/* 3. Segmented Controls & Zero-Pill Metadata */}
      <section className="grid grid-cols-1 gap-6 py-8 lg:grid-cols-12">
        <div className="rounded-[12px] border border-[#DFD8CE] bg-[#FAF8F5] p-6 lg:col-span-6">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="font-display text-lg font-bold text-[#181615]">
              Segmented Filter &amp; Metadata
            </h2>
            <button
              type="button"
              onClick={() => handleCopy('segmented', SEGMENTED_JSX)}
              className="font-mono text-[11.5px] text-[#2563EB] hover:underline"
            >
              {copiedKey === 'segmented' ? 'Copied' : 'Copy JSX'}
            </button>
          </div>
          <p className="mt-1 text-[13px] text-[#433D39]">
            Interactive filters use segmented tracks; static metadata stays
            unboxed with middle-dot separators.
          </p>

          <div className="mt-5">
            <div
              className="inline-flex items-center gap-0.5 rounded-lg border border-[#DFD8CE] bg-[#F1ECE4] p-0.5"
              role="group"
              aria-label="Demo collection filter"
            >
              {(
                [
                  { id: 'all', label: 'All Items', count: 67 },
                  { id: 'editorial', label: 'Editorial', count: 24 },
                  { id: 'imk', label: 'imk Set', count: 43 },
                ] as const
              ).map((tab) => {
                const active = segment === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSegment(tab.id)}
                    aria-pressed={active}
                    className={`flex items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-1.5 text-[12.5px] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563EB] ${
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
          </div>

          <div className="mt-5 rounded-[10px] border border-[#DFD8CE] bg-[#F1ECE4]/45 p-4">
            <h3 className="font-display text-[15px] font-semibold text-[#181615]">
              Money Ledger
            </h3>
            <p className="mt-1 text-[12.5px] text-[#5E5650]">
              Finance · 44×44 · 1.35px stroke · Seed motif
            </p>
          </div>
        </div>

        {/* 4. Notices & Specification List */}
        <div className="rounded-[12px] border border-[#DFD8CE] bg-[#FAF8F5] p-6 lg:col-span-6">
          <h2 className="font-display text-lg font-bold text-[#181615]">
            Feedback Callouts &amp; Spec List
          </h2>
          <p className="mt-1 text-[13px] text-[#433D39]">
            State is always signaled with an explicit icon and label—never color alone.
          </p>

          <div className="mt-4 space-y-2.5">
            <div className="flex items-start gap-2.5 rounded-[10px] border border-[#DFD8CE] bg-[#F1ECE4] px-4 py-3 text-[13px] text-[#433D39]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
              <span>
                <strong className="font-semibold text-[#181615]">Notice:</strong>{' '}
                Exported SVGs use rounded caps and joins at 44×44.
              </span>
            </div>
            <div className="flex items-start gap-2.5 rounded-[10px] border border-[#2563EB]/30 bg-[#2563EB]/[0.06] px-4 py-3 text-[13px] text-[#181615]">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
              <span>
                <strong className="font-semibold">Ready:</strong> Combined sprite
                packages both icon sets cleanly.
              </span>
            </div>
          </div>

          <dl className="mt-5 divide-y divide-[#E5DFD7] border-t border-[#E5DFD7] text-[13px]">
            <div className="flex justify-between py-2.5">
              <dt className="text-[#5E5650]">Elevation</dt>
              <dd className="font-mono text-[#181615] tabular-nums">0 shadows · 1px border</dd>
            </div>
            <div className="flex justify-between py-2.5">
              <dt className="text-[#5E5650]">Routine Motion</dt>
              <dd className="font-mono text-[#181615] tabular-nums">150ms ease-swiss</dd>
            </div>
            <div className="flex justify-between py-2.5">
              <dt className="text-[#5E5650]">Default Theme</dt>
              <dd className="font-mono text-[#181615]">Light-only (#FAF8F5)</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* 4. Native Disclosure Accordion (<details>/<summary>) */}
      <section className="py-4">
        <div className="rounded-[12px] border border-[#DFD8CE] bg-[#F1ECE4] p-6">
          <h2 className="font-display text-lg font-bold text-[#181615]">
            Native Disclosure Accordion
          </h2>
          <p className="mt-1 text-[13px] text-[#433D39]">
            Uses semantic <span className="font-mono text-[12px]">&lt;details&gt;</span> /{' '}
            <span className="font-mono text-[12px]">&lt;summary&gt;</span> elements with zero JavaScript state.
          </p>

          <div className="mwg-accordion mt-4 divide-y divide-[#DFD8CE] rounded-[10px] border border-[#DFD8CE] bg-[#FAF8F5]">
            <details>
              <summary className="flex items-center justify-between gap-3 px-4 py-3.5 text-[13.5px] font-semibold text-[#181615] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#2563EB]">
                <span>Keyboard &amp; screen reader behavior</span>
                <ChevronDown className="mwg-chevron h-4 w-4 shrink-0 text-[#5E5650]" aria-hidden="true" />
              </summary>
              <div className="px-4 pb-4 text-[13px] leading-relaxed text-[#433D39]">
                Space and Enter toggle disclosure natively while arrow keys scroll long content safely.
              </div>
            </details>
            <details>
              <summary className="flex items-center justify-between gap-3 px-4 py-3.5 text-[13.5px] font-semibold text-[#181615] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#2563EB]">
                <span>Browser find-in-page support</span>
                <ChevronDown className="mwg-chevron h-4 w-4 shrink-0 text-[#5E5650]" aria-hidden="true" />
              </summary>
              <div className="px-4 pb-4 text-[13px] leading-relaxed text-[#433D39]">
                Collapsed <span className="font-mono text-[12px]">&lt;details&gt;</span> panels auto-expand during native browser search in supporting engines.
              </div>
            </details>
          </div>
        </div>
      </section>
    </div>
  );
}
