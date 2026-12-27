import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Copy,
  Download,
  Image as ImageIcon,
  X,
} from 'lucide-react';
import type {
  IconDefinition,
  IconRenderOptions,
  PngSize,
  StrokePreset,
} from '../types/icon';
import {
  buildSvgString,
  buildTsxComponent,
  downloadIconPng,
  downloadIconSvg,
  formatStrokeWidth,
} from '../utils/iconExport';
import { IconGlyph } from './IconGlyph';

interface InspectorDrawerProps {
  icon: IconDefinition | null;
  options: IconRenderOptions;
  onOptionsChange: (next: IconRenderOptions) => void;
  onClose: () => void;
  onStep: (direction: -1 | 1) => void;
  positionIndex: number;
  totalCount: number;
}

const PREVIEW_SIZES = [24, 40, 64, 128] as const;
const PNG_SIZES: PngSize[] = [64, 256, 512];
const STROKE_PRESETS: Array<{ value: StrokePreset; label: string }> = [
  { value: 'light', label: 'Light' },
  { value: 'regular', label: 'Regular' },
  { value: 'bold', label: 'Bold' },
];

export function InspectorDrawer({
  icon,
  options,
  onOptionsChange,
  onClose,
  onStep,
  positionIndex,
  totalCount,
}: InspectorDrawerProps) {
  const [codeTab, setCodeTab] = useState<'svg' | 'tsx'>('svg');
  const [pngSize, setPngSize] = useState<PngSize>(256);
  const [copiedKey, setCopiedKey] = useState<'svg' | 'tsx' | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);
  const [downloadingPng, setDownloadingPng] = useState<boolean>(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!icon) return;
    setExportError(null);
    setCopiedKey(null);
    closeButtonRef.current?.focus();
  }, [icon?.id]);

  useEffect(() => {
    if (!icon) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && totalCount > 1) {
        onStep(1);
      } else if (event.key === 'ArrowLeft' && totalCount > 1) {
        onStep(-1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [icon, onClose, onStep, totalCount]);

  useEffect(() => {
    if (!icon) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [icon]);

  const svgMarkup = useMemo(
    () => (icon ? buildSvgString(icon, options, 44) : ''),
    [icon, options],
  );

  const tsxMarkup = useMemo(
    () => (icon ? buildTsxComponent(icon, options) : ''),
    [icon, options],
  );

  if (!icon) return null;

  const computedStroke = formatStrokeWidth(
    icon.baseStrokeWidth,
    options.strokePreset === 'light'
      ? 0.85
      : options.strokePreset === 'bold'
        ? 1.25
        : 1,
  );

  const handleCopy = async (kind: 'svg' | 'tsx') => {
    const content = kind === 'svg' ? svgMarkup : tsxMarkup;
    setExportError(null);
    try {
      await navigator.clipboard.writeText(content);
      setCopiedKey(kind);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === kind ? null : current));
      }, 1800);
    } catch {
      setExportError('Clipboard access was unavailable. Select the source code below to copy manually.');
    }
  };

  const handleDownloadPng = async () => {
    setExportError(null);
    setDownloadingPng(true);
    try {
      await downloadIconPng(icon, options, pngSize);
    } catch (err) {
      setExportError(
        err instanceof Error ? err.message : 'Unable to export PNG.',
      );
    } finally {
      setDownloadingPng(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#181615]/30 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inspector-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="flex h-full w-full max-w-[600px] flex-col border-l border-[#DFD8CE] bg-[#F1ECE4] text-[#181615]">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#DFD8CE] px-6 py-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12px] text-[#5E5650]">
              <span>{icon.category}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">44×44</span>
              {icon.isSeed && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-[#2563EB]">Seed motif</span>
                </>
              )}
            </div>
            <h2
              id="inspector-title"
              className="mt-0.5 font-display text-[22px] font-bold tracking-tight text-[#181615]"
            >
              {icon.name}
            </h2>
            <p className="mt-1 text-[13px] leading-snug text-[#433D39]">
              {icon.description}
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close inspector"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#DFD8CE] bg-[#FAF8F5] text-[#181615] transition-colors duration-150 hover:border-[#181615]/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable inspector body */}
        <div className="flex-1 space-y-4 overflow-y-auto px-6 py-4">
          {/* Preview Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DFD8CE] pb-3.5">
            <div className="flex items-center gap-2.5">
              <span className="text-[12px] font-medium text-[#433D39]">
                Accent
              </span>
              <div
                className="flex items-center gap-1 rounded-lg border border-[#DFD8CE] bg-[#FAF8F5] p-1"
                role="group"
                aria-label="Accent color mode"
              >
                <button
                  type="button"
                  onClick={() =>
                    onOptionsChange({ ...options, accentEnabled: true })
                  }
                  aria-pressed={options.accentEnabled}
                  className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1 text-[12px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563EB] ${
                    options.accentEnabled
                      ? 'bg-[#2563EB] text-[#FAF8F5]'
                      : 'text-[#433D39] hover:text-[#181615]'
                  }`}
                >
                  Blue
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOptionsChange({ ...options, accentEnabled: false })
                  }
                  aria-pressed={!options.accentEnabled}
                  className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1 text-[12px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563EB] ${
                    !options.accentEnabled
                      ? 'bg-[#181615] text-[#FAF8F5]'
                      : 'text-[#433D39] hover:text-[#181615]'
                  }`}
                >
                  Mono
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="text-[12px] font-medium text-[#433D39]">
                Stroke
              </span>
              <div
                className="flex items-center gap-1 rounded-lg border border-[#DFD8CE] bg-[#FAF8F5] p-1"
                role="group"
                aria-label="Stroke weight"
              >
                {STROKE_PRESETS.map((preset) => {
                  const active = options.strokePreset === preset.value;
                  return (
                    <button
                      key={preset.value}
                      type="button"
                      onClick={() =>
                        onOptionsChange({
                          ...options,
                          strokePreset: preset.value,
                        })
                      }
                      aria-pressed={active}
                      className={`whitespace-nowrap shrink-0 rounded-md px-2.5 py-1 text-[12px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563EB] ${
                        active
                          ? 'bg-[#181615] text-[#FAF8F5]'
                          : 'text-[#433D39] hover:text-[#181615]'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
              <span className="font-mono text-[11px] text-[#5E5650] tabular-nums">
                {computedStroke}px
              </span>
            </div>
          </div>

          {/* Dual-surface size previews: #FAF8F5 and #F1ECE4 */}
          <section aria-label="Size previews">
            <div className="mb-2 flex items-baseline justify-between">
              <h3 className="font-display text-[13px] font-semibold text-[#181615]">
                Size &amp; Surface Specimen
              </h3>
              <span className="font-mono text-[11px] text-[#5E5650] tabular-nums">
                24 · 40 · 64 · 128px
              </span>
            </div>

            <div className="overflow-hidden rounded-[12px] border border-[#DFD8CE]">
              {/* Surface 1: Paper #FAF8F5 */}
              <div className="border-b border-[#E5DFD7] bg-[#FAF8F5] px-5 py-3.5">
                <p className="mb-2.5 font-mono text-[11px] text-[#5E5650]">
                  On #FAF8F5 (Canvas &amp; Card)
                </p>
                <div className="flex flex-wrap items-end justify-between gap-4">
                  {PREVIEW_SIZES.map((sz) => (
                    <div key={sz} className="flex flex-col items-center gap-1.5">
                      <IconGlyph icon={icon} size={sz} options={options} />
                      <span className="font-mono text-[11px] text-[#5E5650] tabular-nums">
                        {sz}px
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Surface 2: Focal Panel #F1ECE4 */}
              <div className="bg-[#F1ECE4] px-5 py-3.5">
                <p className="mb-2.5 font-mono text-[11px] text-[#5E5650]">
                  On #F1ECE4 (Focal Panel)
                </p>
                <div className="flex flex-wrap items-end justify-between gap-4">
                  {PREVIEW_SIZES.map((sz) => (
                    <div key={sz} className="flex flex-col items-center gap-1.5">
                      <IconGlyph icon={icon} size={sz} options={options} />
                      <span className="font-mono text-[11px] text-[#5E5650] tabular-nums">
                        {sz}px
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* One-click Copy & Download Actions */}
          <section aria-label="Export actions" className="space-y-3">
            <h3 className="font-display text-[13px] font-semibold text-[#181615]">
              Export
            </h3>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              <button
                type="button"
                onClick={() => handleCopy('svg')}
                className="flex items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#181615] px-4 py-2.5 text-[13px] font-semibold text-[#FAF8F5] transition-colors duration-150 hover:bg-[#302B28] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                {copiedKey === 'svg' ? (
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {copiedKey === 'svg' ? 'Copied SVG' : 'Copy SVG'}
              </button>

              <button
                type="button"
                onClick={() => handleCopy('tsx')}
                className="flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#DFD8CE] bg-[#FAF8F5] px-4 py-2.5 text-[13px] font-semibold text-[#181615] transition-colors duration-150 hover:border-[#181615]/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                {copiedKey === 'tsx' ? (
                  <Check className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                ) : (
                  <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {copiedKey === 'tsx' ? 'Copied TSX' : 'Copy TSX'}
              </button>

              <button
                type="button"
                onClick={() => downloadIconSvg(icon, options)}
                className="flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#DFD8CE] bg-[#FAF8F5] px-4 py-2.5 text-[13px] font-semibold text-[#181615] transition-colors duration-150 hover:border-[#181615]/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Download SVG
              </button>
            </div>

            {/* Transparent PNG export row */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-[#DFD8CE] bg-[#FAF8F5] px-4 py-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-[12px] font-medium text-[#433D39]">
                  Transparent PNG
                </span>
                <div
                  className="flex items-center gap-1 rounded-md bg-[#F1ECE4] p-0.5"
                  role="group"
                  aria-label="PNG export size"
                >
                  {PNG_SIZES.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setPngSize(sz)}
                      aria-pressed={pngSize === sz}
                      className={`whitespace-nowrap rounded px-2.5 py-1 font-mono text-[11px] tabular-nums transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563EB] ${
                        pngSize === sz
                          ? 'bg-[#181615] text-[#FAF8F5]'
                          : 'text-[#433D39] hover:text-[#181615]'
                      }`}
                    >
                      {sz}px
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={handleDownloadPng}
                disabled={downloadingPng}
                className="flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#2563EB] px-3.5 py-2 text-[12px] font-semibold text-[#FAF8F5] transition-colors duration-150 hover:bg-[#1D4ED8] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                {downloadingPng ? 'Rendering…' : `Download PNG (${pngSize}px)`}
              </button>
            </div>

            {exportError && (
              <p className="text-[12px] text-[#B91C1C]" role="alert">
                {exportError}
              </p>
            )}
          </section>

          {/* Source Code Preview */}
          <section aria-label="Source code">
            <div className="mb-2.5 flex items-center justify-between gap-4">
              <div
                className="flex items-center gap-4 border-b border-[#DFD8CE]"
                role="tablist"
                aria-label="Code output format"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={codeTab === 'svg'}
                  onClick={() => setCodeTab('svg')}
                  className={`-mb-px border-b-2 pb-1.5 text-[12px] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                    codeTab === 'svg'
                      ? 'border-[#2563EB] text-[#181615]'
                      : 'border-transparent text-[#5E5650] hover:text-[#181615]'
                  }`}
                >
                  SVG Markup
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={codeTab === 'tsx'}
                  onClick={() => setCodeTab('tsx')}
                  className={`-mb-px border-b-2 pb-1.5 text-[12px] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                    codeTab === 'tsx'
                      ? 'border-[#2563EB] text-[#181615]'
                      : 'border-transparent text-[#5E5650] hover:text-[#181615]'
                  }`}
                >
                  React Component (TSX)
                </button>
              </div>
              <span className="font-mono text-[11px] text-[#5E5650] tabular-nums">
                {icon.id}.{codeTab}
              </span>
            </div>

            <pre className="max-h-[260px] overflow-auto rounded-[12px] border border-[#DFD8CE] bg-[#FAF8F5] p-4 font-mono text-[11.5px] leading-relaxed text-[#433D39]">
              <code>{codeTab === 'svg' ? svgMarkup : tsxMarkup}</code>
            </pre>
          </section>

          {/* Quiet Keywords Metadata */}
          <div className="border-t border-[#DFD8CE] pt-3.5 text-[12px] text-[#5E5650]">
            <span className="font-medium text-[#433D39]">Keywords: </span>
            <span>{icon.keywords.join(' · ')}</span>
            {icon.originNote && (
              <span>{` · ${icon.originNote}`}</span>
            )}
          </div>
        </div>

        {/* Footer step navigation */}
        <div className="flex items-center justify-between border-t border-[#DFD8CE] px-6 py-3.5">
          <button
            type="button"
            onClick={() => onStep(-1)}
            disabled={totalCount <= 1}
            className="flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-[13px] font-medium text-[#433D39] transition-colors duration-150 hover:bg-[#FAF8F5] hover:text-[#181615] disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            Previous
          </button>

          <span className="font-mono text-[12px] text-[#5E5650] tabular-nums">
            {positionIndex + 1} / {totalCount}
          </span>

          <button
            type="button"
            onClick={() => onStep(1)}
            disabled={totalCount <= 1}
            className="flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-[13px] font-medium text-[#433D39] transition-colors duration-150 hover:bg-[#FAF8F5] hover:text-[#181615] disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            Next
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
