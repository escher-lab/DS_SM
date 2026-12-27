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
  IconRenderOptions,
  ImkIconDefinition,
  PngSize,
  StrokePreset,
} from '../types/icon';
import {
  buildImkSvgString,
  buildImkTsxComponent,
  downloadImkPng,
  downloadImkSvg,
} from '../utils/imkExport';
import { ImkIconGlyph } from './ImkIconGlyph';

interface ImkInspectorDrawerProps {
  icon: ImkIconDefinition | null;
  renderOptions: IconRenderOptions;
  onRenderOptionsChange: (next: IconRenderOptions) => void;
  onClose: () => void;
  onStep: (direction: -1 | 1) => void;
  positionIndex: number;
  totalCount: number;
}

const PREVIEW_SIZES = [16, 24, 40, 64, 128] as const;
const STROKE_OPTIONS: Array<{ value: StrokePreset; label: string }> = [
  { value: 'light', label: 'Light' },
  { value: 'regular', label: 'Regular' },
  { value: 'bold', label: 'Bold' },
];
const PNG_SIZES: PngSize[] = [64, 256, 512];

export function ImkInspectorDrawer({
  icon,
  renderOptions,
  onRenderOptionsChange,
  onClose,
  onStep,
  positionIndex,
  totalCount,
}: ImkInspectorDrawerProps) {
  const [codeTab, setCodeTab] = useState<'tsx' | 'svg'>('tsx');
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
  }, [icon?.name]);

  useEffect(() => {
    if (!icon) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      else if (event.key === 'ArrowRight' && totalCount > 1) onStep(1);
      else if (event.key === 'ArrowLeft' && totalCount > 1) onStep(-1);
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
    () => (icon ? buildImkSvgString(icon, renderOptions, 44) : ''),
    [icon, renderOptions],
  );

  const tsxMarkup = useMemo(
    () => (icon ? buildImkTsxComponent(icon, renderOptions) : ''),
    [icon, renderOptions],
  );

  if (!icon) return null;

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
      setExportError('Clipboard access was unavailable. Copy manually from the code box below.');
    }
  };

  const handleDownloadPng = async () => {
    setExportError(null);
    setDownloadingPng(true);
    try {
      await downloadImkPng(icon, renderOptions, pngSize);
    } catch (err) {
      setExportError(err instanceof Error ? err.message : 'Unable to export PNG.');
    } finally {
      setDownloadingPng(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#181615]/30 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="imk-inspector-title"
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
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">duotone</span>
            </div>
            <h2
              id="imk-inspector-title"
              className="mt-0.5 font-display text-[20px] font-bold tracking-tight text-[#181615]"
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
            aria-label="Close imk inspector"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#DFD8CE] bg-[#FAF8F5] text-[#181615] transition-colors duration-150 hover:border-[#181615]/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 space-y-4 overflow-y-auto px-6 py-4">
          {/* Accent & Stroke controls matching Editorial Inspector */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DFD8CE] pb-3.5">
            <div className="flex items-center gap-2">
              <span className="text-[12px] font-medium text-[#433D39]">
                Accent
              </span>
              <div
                className="flex items-center gap-0.5 rounded-lg border border-[#DFD8CE] bg-[#FAF8F5] p-1"
                role="group"
                aria-label="imk inspector accent mode"
              >
                <button
                  type="button"
                  onClick={() =>
                    onRenderOptionsChange({ ...renderOptions, accentEnabled: true })
                  }
                  aria-pressed={renderOptions.accentEnabled}
                  className={`whitespace-nowrap rounded-md px-2.5 py-1 text-[11.5px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563EB] ${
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
                  className={`whitespace-nowrap rounded-md px-2.5 py-1 text-[11.5px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563EB] ${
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
              <span className="text-[12px] font-medium text-[#433D39]">
                Stroke
              </span>
              <div
                className="flex items-center gap-0.5 rounded-lg border border-[#DFD8CE] bg-[#FAF8F5] p-1"
                role="group"
                aria-label="imk inspector stroke preset"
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
                      className={`whitespace-nowrap rounded-md px-2 py-1 text-[11.5px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563EB] ${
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

          {/* Dual-surface rendering check (16, 24, 40, 64, 128px) */}
          <section aria-label="imk size previews">
            <div className="mb-2 flex items-baseline justify-between">
              <h3 className="font-display text-[13px] font-semibold text-[#181615]">
                Optical Scale &amp; Surface Check
              </h3>
              <span className="font-mono text-[11px] text-[#5E5650] tabular-nums">
                {renderOptions.accentEnabled ? '#2563EB accent' : '#433D39 mono'} ·{' '}
                {renderOptions.strokePreset}
              </span>
            </div>

            <div className="overflow-hidden rounded-[12px] border border-[#DFD8CE]">
              <div className="border-b border-[#E5DFD7] bg-[#FAF8F5] px-5 py-3.5">
                <p className="mb-2.5 font-mono text-[11px] text-[#5E5650]">
                  On #FAF8F5 (Broadsheet Canvas)
                </p>
                <div className="flex flex-wrap items-end justify-between gap-3">
                  {PREVIEW_SIZES.map((sz) => (
                    <div key={sz} className="flex flex-col items-center gap-1.5">
                      <ImkIconGlyph icon={icon} size={sz} options={renderOptions} />
                      <span className="font-mono text-[10.5px] text-[#5E5650] tabular-nums">
                        {sz}px
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#F1ECE4] px-5 py-3.5">
                <p className="mb-2.5 font-mono text-[11px] text-[#5E5650]">
                  On #F1ECE4 (Sidebar &amp; Panel)
                </p>
                <div className="flex flex-wrap items-end justify-between gap-3">
                  {PREVIEW_SIZES.slice(0, 4).map((sz) => (
                    <div key={sz} className="flex flex-col items-center gap-1.5">
                      <ImkIconGlyph icon={icon} size={sz} options={renderOptions} />
                      <span className="font-mono text-[10.5px] text-[#5E5650] tabular-nums">
                        {sz}px
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Export Actions */}
          <section aria-label="imk export actions" className="space-y-2.5">
            <h3 className="font-display text-[13px] font-semibold text-[#181615]">
              Export
            </h3>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              <button
                type="button"
                onClick={() => handleCopy('tsx')}
                className="flex items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#181615] px-4 py-2.5 text-[13px] font-semibold text-[#FAF8F5] transition-colors duration-150 hover:bg-[#302B28] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                {copiedKey === 'tsx' ? (
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {copiedKey === 'tsx' ? 'Copied TSX' : 'Copy TSX'}
              </button>

              <button
                type="button"
                onClick={() => handleCopy('svg')}
                className="flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#DFD8CE] bg-[#FAF8F5] px-4 py-2.5 text-[13px] font-semibold text-[#181615] transition-colors duration-150 hover:border-[#181615]/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                {copiedKey === 'svg' ? (
                  <Check className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {copiedKey === 'svg' ? 'Copied SVG' : 'Copy SVG'}
              </button>

              <button
                type="button"
                onClick={() => downloadImkSvg(icon, renderOptions)}
                className="flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#DFD8CE] bg-[#FAF8F5] px-4 py-2.5 text-[13px] font-semibold text-[#181615] transition-colors duration-150 hover:border-[#181615]/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Download SVG
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-[#DFD8CE] bg-[#FAF8F5] px-4 py-2.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-[12px] font-medium text-[#433D39]">
                  Transparent PNG
                </span>
                <div
                  className="flex items-center gap-0.5 rounded-md bg-[#F1ECE4] p-0.5"
                  role="group"
                  aria-label="imk PNG export size"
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
          <section aria-label="imk source code">
            <div className="mb-2 flex items-center justify-between gap-4">
              <div
                className="flex items-center gap-4 border-b border-[#DFD8CE]"
                role="tablist"
                aria-label="imk code format"
              >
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
              </div>
              <span className="font-mono text-[11px] text-[#5E5650]">
                {icon.name}.{codeTab}
              </span>
            </div>

            <pre className="max-h-[190px] overflow-auto rounded-[12px] border border-[#DFD8CE] bg-[#FAF8F5] p-4 font-mono text-[11.5px] leading-relaxed text-[#433D39]">
              <code>{codeTab === 'tsx' ? tsxMarkup : svgMarkup}</code>
            </pre>
          </section>
        </div>

        {/* Footer step navigation */}
        <div className="flex items-center justify-between border-t border-[#DFD8CE] px-6 py-3">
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
