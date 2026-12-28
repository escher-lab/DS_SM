import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Copy, Download, X } from 'lucide-react';
import {
  COLOR_TOKENS,
  FONT_FAMILIES,
  MODERN_WEB_GUIDES,
  RADIUS_SCALE,
  SPACING_SCALE,
} from '../data/designSystem';
import { ICONS } from '../data/icons';
import { IMK_ICONS } from '../data/imkIcons';
import type { IconRenderOptions } from '../types/icon';
import {
  buildAgentSkillMd,
  buildCssTokens,
  buildJsonTokens,
  buildTailwindThemeBlock,
} from '../utils/designTokens';
import { triggerDownload } from '../utils/iconExport';
import { buildCombinedSpriteSvg, downloadCombinedSpriteSvg } from '../utils/imkExport';

type ExportTab = 'css' | 'tailwind' | 'json' | 'sprite' | 'skill';

interface ExportTokensModalProps {
  open: boolean;
  onClose: () => void;
  renderOptions: IconRenderOptions;
}

const TOTAL_ICONS = ICONS.length + IMK_ICONS.length;

export function ExportTokensModal({
  open,
  onClose,
  renderOptions,
}: ExportTokensModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeTab, setActiveTab] = useState<ExportTab>('css');
  const [copied, setCopied] = useState(false);

  // Sync native <dialog> showModal() / close() with React open state
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Modern Web Guidance light-dismiss fallback for browsers without <dialog closedby>
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const handleBackdropClick = (event: MouseEvent) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const isInsideDialog =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!isInsideDialog) {
        dialog.close();
      }
    };

    dialog.addEventListener('click', handleBackdropClick);
    return () => dialog.removeEventListener('click', handleBackdropClick);
  }, []);

  const contents = useMemo<
    Record<ExportTab, { filename: string; mime: string; code: string }>
  >(
    () => ({
      css: {
        filename: 'design-system-tokens.css',
        mime: 'text/css;charset=utf-8',
        code: buildCssTokens(COLOR_TOKENS, FONT_FAMILIES, SPACING_SCALE, RADIUS_SCALE),
      },
      tailwind: {
        filename: 'tailwind-theme.css',
        mime: 'text/css;charset=utf-8',
        code: buildTailwindThemeBlock(COLOR_TOKENS, FONT_FAMILIES, RADIUS_SCALE),
      },
      json: {
        filename: 'design-system-tokens.json',
        mime: 'application/json;charset=utf-8',
        code: buildJsonTokens(COLOR_TOKENS, FONT_FAMILIES, SPACING_SCALE, RADIUS_SCALE),
      },
      sprite: {
        filename: 'icon-library-sprite.svg',
        mime: 'image/svg+xml;charset=utf-8',
        code: buildCombinedSpriteSvg(ICONS, renderOptions, IMK_ICONS, renderOptions),
      },
      skill: {
        filename: 'SKILL.md',
        mime: 'text/markdown;charset=utf-8',
        code: buildAgentSkillMd(
          COLOR_TOKENS,
          FONT_FAMILIES,
          RADIUS_SCALE,
          MODERN_WEB_GUIDES,
          ICONS.length,
          IMK_ICONS.length,
        ),
      },
    }),
    [renderOptions],
  );

  const current = contents[activeTab];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(current.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard may be unavailable
    }
  };

  const handleDownload = () => {
    if (activeTab === 'sprite') {
      downloadCombinedSpriteSvg(ICONS, renderOptions, IMK_ICONS, renderOptions);
      return;
    }
    const blob = new Blob([current.code], { type: current.mime });
    triggerDownload(blob, current.filename);
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="export-tokens-title"
      onClose={() => {
        if (open) onClose();
      }}
      className="open:flex open:flex-col overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4 border-b border-[#DFD8CE] px-6 py-5">
        <div>
          <h2
            id="export-tokens-title"
            className="font-display text-lg font-bold text-[#181615]"
          >
            Export Design System Tokens
          </h2>
          <p className="mt-0.5 text-[13px] text-[#433D39]">
            Native modal dialog with light-dismiss, Esc support, and scroll
            containment. Copy or download tokens or all {TOTAL_ICONS} icons.
          </p>
        </div>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close export dialog"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#DFD8CE] bg-[#FAF8F5] text-[#433D39] transition-colors duration-150 hover:border-[#181615]/40 hover:text-[#181615] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Format Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DFD8CE] px-6 py-3.5">
        <div
          className="inline-flex flex-wrap items-center gap-0.5 rounded-lg border border-[#DFD8CE] bg-[#FAF8F5] p-0.5"
          role="tablist"
          aria-label="Export token format"
        >
          {(
            [
              { id: 'css', label: 'CSS Variables' },
              { id: 'tailwind', label: 'Tailwind v4' },
              { id: 'json', label: 'JSON Tokens' },
              { id: 'sprite', label: `SVG Sprite (${TOTAL_ICONS})` },
              { id: 'skill', label: 'SKILL.md' },
            ] as const
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveTab(tab.id);
                  setCopied(false);
                }}
                className={`whitespace-nowrap rounded-md px-3 py-1.5 text-[12px] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563EB] ${
                  active
                    ? 'bg-[#181615] text-[#FAF8F5]'
                    : 'text-[#433D39] hover:text-[#181615]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <span className="font-mono text-[11.5px] text-[#5E5650]">
          {current.filename}
        </span>
      </div>

      {/* Code Preview */}
      <div className="min-h-0 flex-1 overflow-auto bg-[#FAF8F5] px-6 py-4">
        <pre className="whitespace-pre-wrap break-words font-mono text-[12px] leading-relaxed text-[#181615]">
          <code>{current.code}</code>
        </pre>
      </div>

      {/* Footer Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DFD8CE] px-6 py-4">
        <p className="font-mono text-[11.5px] text-[#5E5650] tabular-nums">
          {current.code.split('\n').length} lines · native &lt;dialog closedby=&quot;any&quot;&gt;
        </p>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#DFD8CE] bg-[#FAF8F5] px-4 py-2 text-[13px] font-semibold text-[#181615] transition-colors duration-150 hover:border-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            {copied ? (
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
          <button
            type="button"
            onClick={handleDownload}
            className="flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#181615] px-4 py-2 text-[13px] font-semibold text-[#FAF8F5] transition-colors duration-150 hover:bg-[#302B28] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Download{' '}
            {activeTab === 'sprite'
              ? 'SVG'
              : activeTab === 'skill'
                ? 'SKILL.md'
                : activeTab.toUpperCase()}
          </button>
        </div>
      </div>
    </dialog>
  );
}
