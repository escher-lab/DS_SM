import { useEffect, useMemo, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { SYSTEM_SECTIONS, type SystemSectionId } from './data/designSystem';
import { ICONS, SEED_ICONS } from './data/icons';
import { IMK_ICONS } from './data/imkIcons';
import type {
  IconCategory,
  IconDefinition,
  IconRenderOptions,
  ImkIconCategory,
  ImkIconDefinition,
  LibraryMode,
} from './types/icon';
import { parseSectionFromHash } from './utils/designTokens';
import { filterIcons, groupCategoryCounts } from './utils/iconExport';
import { downloadCombinedSpriteSvg, filterImkIcons } from './utils/imkExport';
import { ColorsSection } from './components/ColorsSection';
import { ComponentsSection } from './components/ComponentsSection';
import { ExportTokensModal } from './components/ExportTokensModal';
import { IconsSection } from './components/IconsSection';
import { ImkInspectorDrawer } from './components/ImkInspectorDrawer';
import { InspectorDrawer } from './components/InspectorDrawer';
import { LayoutSection } from './components/LayoutSection';
import { ModernWebSection } from './components/ModernWebSection';
import { OverviewSection } from './components/OverviewSection';
import { TypographySection } from './components/TypographySection';

const TOTAL_ICON_COUNT = ICONS.length + IMK_ICONS.length;

export default function App() {
  const [activeSection, setActiveSection] = useState<SystemSectionId>(() =>
    typeof window !== 'undefined' ? parseSectionFromHash(window.location.hash) : 'overview',
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [exportModalOpen, setExportModalOpen] = useState(false);

  // Icon studio state (preserved across section switches)
  const [libraryFilter, setLibraryFilter] = useState<LibraryMode>('all');
  const [globalQuery, setGlobalQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<IconCategory | 'All'>('All');
  const [selectedIconId, setSelectedIconId] = useState<string | null>(null);
  const [renderOptions, setRenderOptions] = useState<IconRenderOptions>({
    accentEnabled: true,
    strokePreset: 'regular',
  });
  const [imkCategory, setImkCategory] = useState<ImkIconCategory | 'All'>('All');
  const [selectedImkName, setSelectedImkName] = useState<string | null>(null);

  // Sync section with URL hash changes (Back/Forward & deep links)
  useEffect(() => {
    const handleHashChange = () => {
      setActiveSection(parseSectionFromHash(window.location.hash));
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateToSection = (section: SystemSectionId) => {
    setActiveSection(section);
    setMobileMenuOpen(false);
    if (typeof window !== 'undefined') {
      const nextHash = `#${section}`;
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Editorial memoized data
  const categoryCounts = useMemo(() => groupCategoryCounts(ICONS), []);
  const filteredIcons = useMemo(
    () => filterIcons(ICONS, globalQuery, selectedCategory),
    [globalQuery, selectedCategory],
  );
  const selectedIcon = useMemo<IconDefinition | null>(
    () => ICONS.find((icon) => icon.id === selectedIconId) ?? null,
    [selectedIconId],
  );
  const editorialNavList = useMemo(() => {
    if (selectedIcon && filteredIcons.some((item) => item.id === selectedIcon.id)) {
      return filteredIcons;
    }
    return ICONS;
  }, [filteredIcons, selectedIcon]);
  const selectedEditorialIndex = useMemo(() => {
    if (!selectedIcon) return 0;
    const idx = editorialNavList.findIndex((item) => item.id === selectedIcon.id);
    return idx >= 0 ? idx : 0;
  }, [editorialNavList, selectedIcon]);

  // imk memoized data
  const filteredImkIcons = useMemo(
    () => filterImkIcons(IMK_ICONS, globalQuery, imkCategory),
    [globalQuery, imkCategory],
  );
  const selectedImkIcon = useMemo<ImkIconDefinition | null>(
    () => IMK_ICONS.find((icon) => icon.name === selectedImkName) ?? null,
    [selectedImkName],
  );
  const imkNavList = useMemo(() => {
    if (
      selectedImkIcon &&
      filteredImkIcons.some((item) => item.name === selectedImkIcon.name)
    ) {
      return filteredImkIcons;
    }
    return IMK_ICONS;
  }, [filteredImkIcons, selectedImkIcon]);
  const selectedImkIndex = useMemo(() => {
    if (!selectedImkIcon) return 0;
    const idx = imkNavList.findIndex((item) => item.name === selectedImkIcon.name);
    return idx >= 0 ? idx : 0;
  }, [imkNavList, selectedImkIcon]);

  const handleResetAllIcons = () => {
    setGlobalQuery('');
    setLibraryFilter('all');
    setSelectedCategory('All');
    setImkCategory('All');
  };

  const handleSelectEditorial = (id: string) => {
    setSelectedImkName(null);
    setSelectedIconId(id);
  };

  const handleSelectImk = (icon: ImkIconDefinition) => {
    setSelectedIconId(null);
    setSelectedImkName(icon.name);
  };

  const handleStepEditorial = (direction: -1 | 1) => {
    if (editorialNavList.length === 0) return;
    const nextIndex =
      (selectedEditorialIndex + direction + editorialNavList.length) %
      editorialNavList.length;
    setSelectedIconId(editorialNavList[nextIndex].id);
  };

  const handleStepImk = (direction: -1 | 1) => {
    if (imkNavList.length === 0) return;
    const nextIndex =
      (selectedImkIndex + direction + imkNavList.length) % imkNavList.length;
    setSelectedImkName(imkNavList[nextIndex].name);
  };

  const handleExportCombinedSprite = () => {
    downloadCombinedSpriteSvg(ICONS, renderOptions, IMK_ICONS, renderOptions);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#181615]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#FAF8F5]"
      >
        Skip to content
      </a>

      {/* Strict 3-Zone Swiss Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#E5DFD7] bg-[#FAF8F5]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1160px] items-center justify-between gap-6 px-5 py-3.5 sm:px-8 lg:gap-8">
          {/* Zone 1: Wordmark with subheader */}
          <button
            type="button"
            onClick={() => navigateToSection('overview')}
            className="flex min-w-0 shrink-0 flex-col items-start text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB]"
          >
            <span className="whitespace-nowrap font-display text-[16px] font-bold leading-tight tracking-tight text-[#181615]">
              Swiss Minimalism
            </span>
            <span className="whitespace-nowrap text-[11px] font-medium leading-tight tracking-[0.01em] text-[#5E5650]">
              Design System
            </span>
          </button>

          {/* Zone 2: Main menu breaking out design system elements */}
          <nav aria-label="Main menu" className="hidden items-center gap-5 lg:flex">
            {SYSTEM_SECTIONS.map((section) => {
              const isActive = activeSection === section.id;
              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => navigateToSection(section.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`whitespace-nowrap shrink-0 border-b-2 py-1 text-[13.5px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] ${
                    isActive
                      ? 'border-[#2563EB] text-[#181615]'
                      : 'border-transparent text-[#5E5650] hover:text-[#181615]'
                  }`}
                >
                  {section.navLabel}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action (+ mobile menu toggle) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setExportModalOpen(true)}
              className="flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#181615] px-4 py-2 text-[13px] font-semibold text-[#FAF8F5] transition-colors duration-150 hover:bg-[#302B28] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Export Tokens
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-system-menu"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#DFD8CE] bg-[#F1ECE4] text-[#181615] lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <nav
            id="mobile-system-menu"
            aria-label="Mobile navigation"
            className="border-t border-[#E5DFD7] bg-[#F1ECE4] px-5 py-3 lg:hidden"
          >
            <div className="flex flex-col divide-y divide-[#E5DFD7]">
              {SYSTEM_SECTIONS.map((section) => {
                const isActive = activeSection === section.id;
                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => navigateToSection(section.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center justify-between py-3 text-left text-[14px] focus-visible:outline-2 focus-visible:outline-[#2563EB] ${
                      isActive
                        ? 'font-semibold text-[#2563EB]'
                        : 'font-medium text-[#181615]'
                    }`}
                  >
                    <span>{section.label}</span>
                    <span className="font-mono text-[11px] text-[#5E5650]">
                      {section.metric}
                    </span>
                  </button>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      <main id="main-content" className="mx-auto max-w-[1160px] px-5 sm:px-8">
        {activeSection === 'overview' && (
          <OverviewSection
            seedIcons={SEED_ICONS}
            totalIconCount={TOTAL_ICON_COUNT}
            editorialCount={ICONS.length}
            imkCount={IMK_ICONS.length}
            renderOptions={renderOptions}
            onNavigate={navigateToSection}
            onInspectSeed={handleSelectEditorial}
            onOpenExport={() => setExportModalOpen(true)}
          />
        )}

        {activeSection === 'colors' && <ColorsSection />}

        {activeSection === 'typography' && <TypographySection />}

        {activeSection === 'layout' && <LayoutSection />}

        {activeSection === 'components' && <ComponentsSection />}

        {activeSection === 'standards' && (
          <ModernWebSection onOpenExportDialog={() => setExportModalOpen(true)} />
        )}

        {activeSection === 'icons' && (
          <IconsSection
            libraryFilter={libraryFilter}
            onLibraryFilterChange={setLibraryFilter}
            globalQuery={globalQuery}
            onGlobalQueryChange={setGlobalQuery}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            imkCategory={imkCategory}
            onImkCategoryChange={setImkCategory}
            renderOptions={renderOptions}
            onRenderOptionsChange={setRenderOptions}
            categoryCounts={categoryCounts}
            filteredIcons={filteredIcons}
            filteredImkIcons={filteredImkIcons}
            selectedIconId={selectedIconId}
            selectedImkName={selectedImkName}
            onSelectEditorial={handleSelectEditorial}
            onSelectImk={handleSelectImk}
            onResetAll={handleResetAllIcons}
            onExportSprite={handleExportCombinedSprite}
          />
        )}
      </main>

      {/* Minimal Swiss Footer */}
      <footer className="mt-6 border-t border-[#E5DFD7] bg-[#FAF8F5]">
        <div className="mx-auto flex max-w-[1160px] flex-col items-start justify-between gap-4 px-5 py-7 sm:flex-row sm:items-center sm:px-8">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] text-[#433D39]">
            <span className="font-display font-bold text-[#181615]">
              Swiss Minimalism
            </span>
            <span aria-hidden="true">·</span>
            <span>Design System</span>
            <span aria-hidden="true">·</span>
            <span>Light-only</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-[12px] text-[#5E5650] tabular-nums">
              6 sections · {TOTAL_ICON_COUNT} icons ({ICONS.length} editorial ·{' '}
              {IMK_ICONS.length} imk)
            </span>
          </div>

          <button
            type="button"
            onClick={() => setExportModalOpen(true)}
            className="flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#DFD8CE] bg-[#F1ECE4] px-3.5 py-2 text-[12.5px] font-medium text-[#181615] transition-colors duration-150 hover:border-[#181615]/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Export Tokens
          </button>
        </div>
      </footer>

      {/* Active Inspector Drawers (mutually exclusive) */}
      <InspectorDrawer
        icon={selectedIcon}
        options={renderOptions}
        onOptionsChange={setRenderOptions}
        onClose={() => setSelectedIconId(null)}
        onStep={handleStepEditorial}
        positionIndex={selectedEditorialIndex}
        totalCount={editorialNavList.length}
      />
      <ImkInspectorDrawer
        icon={selectedImkIcon}
        renderOptions={renderOptions}
        onRenderOptionsChange={setRenderOptions}
        onClose={() => setSelectedImkName(null)}
        onStep={handleStepImk}
        positionIndex={selectedImkIndex}
        totalCount={imkNavList.length}
      />
      <ExportTokensModal
        open={exportModalOpen}
        onClose={() => setExportModalOpen(false)}
        renderOptions={renderOptions}
      />
    </div>
  );
}
