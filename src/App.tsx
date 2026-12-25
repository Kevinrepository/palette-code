import { useCallback, useEffect, useRef, useState } from 'react';
import { AdSlot } from './components/AdSlot';
import { EditorialSections } from './components/EditorialSections';
import { Footer } from './components/Footer';
import { GradientStudio } from './components/GradientStudio';
import { Header } from './components/Header';
import { LegalModal } from './components/LegalModal';
import { PaletteStudio } from './components/PaletteStudio';
import { SavedLibrary } from './components/SavedLibrary';
import { Toast, ToastMessage } from './components/Toast';
import { ADSENSE_CONFIG } from './config/adsense';
import { CURATED_GRADIENTS, INITIAL_PALETTE } from './data/presets';
import {
  GradientState,
  HarmonyMode,
  LegalModalType,
  MainTab,
  PaletteSwatch,
  SavedGradient,
  SavedPalette,
} from './types/color';
import { copyTextToClipboard } from './utils/clipboard';
import {
  createId,
  generateHarmonyHexList,
  normalizeHex,
  regenerateSwatches,
} from './utils/colorMath';

const STORAGE_THEME_KEY = 'tintgrid-theme';
const STORAGE_PALETTES_KEY = 'tintgrid-saved-palettes';
const STORAGE_GRADIENTS_KEY = 'tintgrid-saved-gradients';

function createInitialSwatches(): PaletteSwatch[] {
  return INITIAL_PALETTE.map((hex) => ({
    id: createId('sw'),
    hex,
    locked: false,
  }));
}

function loadJsonStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return false;
    return document.documentElement.classList.contains('dark');
  });

  const [activeTab, setActiveTab] = useState<MainTab>('palette');
  const [legalModal, setLegalModal] = useState<LegalModalType>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  // Palette state + undo/redo history
  const [harmonyMode, setHarmonyMode] = useState<HarmonyMode>('balanced');
  const [seedHex, setSeedHex] = useState<string>('');
  const [history, setHistory] = useState<PaletteSwatch[][]>(() => [createInitialSwatches()]);
  const [historyIndex, setHistoryIndex] = useState<number>(0);

  const swatches = history[historyIndex];

  // Gradient state
  const [gradient, setGradient] = useState<GradientState>(() => ({
    ...CURATED_GRADIENTS[0].gradient,
    stops: CURATED_GRADIENTS[0].gradient.stops.map((s) => ({ ...s, id: createId('stop') })),
  }));

  // Saved collections (localStorage)
  const [savedPalettes, setSavedPalettes] = useState<SavedPalette[]>(() =>
    loadJsonStorage<SavedPalette[]>(STORAGE_PALETTES_KEY, []),
  );
  const [savedGradients, setSavedGradients] = useState<SavedGradient[]>(() =>
    loadJsonStorage<SavedGradient[]>(STORAGE_GRADIENTS_KEY, []),
  );

  // Sync theme class and meta theme-color
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    const meta = document.getElementById('theme-color-meta');
    if (meta) {
      meta.setAttribute('content', isDark ? '#111214' : '#f7f7f5');
    }
    try {
      localStorage.setItem(STORAGE_THEME_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage quota issues
    }
  }, [isDark]);

  // Persist saved palettes & gradients
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PALETTES_KEY, JSON.stringify(savedPalettes));
    } catch {
      // Ignore storage quota issues
    }
  }, [savedPalettes]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_GRADIENTS_KEY, JSON.stringify(savedGradients));
    } catch {
      // Ignore storage quota issues
    }
  }, [savedGradients]);

  const showToast = useCallback((text: string, tone: 'success' | 'info' = 'success') => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), text, tone });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2200);
  }, []);

  const handleCopy = useCallback(
    async (text: string, label: string) => {
      const ok = await copyTextToClipboard(text);
      showToast(ok ? label : '복사에 실패했습니다. 직접 선택해 복사해 주세요.', ok ? 'success' : 'info');
      return ok;
    },
    [showToast],
  );

  const pushHistory = useCallback(
    (nextSwatches: PaletteSwatch[]) => {
      setHistory((prev) => {
        const sliced = prev.slice(0, historyIndex + 1);
        const updated = [...sliced, nextSwatches].slice(-30);
        setHistoryIndex(updated.length - 1);
        return updated;
      });
    },
    [historyIndex],
  );

  const handleRegenerate = useCallback(() => {
    const next = regenerateSwatches(swatches, harmonyMode, seedHex || undefined);
    pushHistory(next);
  }, [swatches, harmonyMode, seedHex, pushHistory]);

  // Spacebar shortcut to regenerate unlocked palette swatches
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (activeTab !== 'palette' || legalModal !== null) return;
      if (e.code !== 'Space') return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || tag === 'button') return;
      e.preventDefault();
      handleRegenerate();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeTab, legalModal, handleRegenerate]);

  const handleUndo = () => {
    if (historyIndex > 0) setHistoryIndex((i) => i - 1);
  };

  const handleRedo = () => {
    if (historyIndex < history.length - 1) setHistoryIndex((i) => i + 1);
  };

  const handleChangeHarmonyMode = (mode: HarmonyMode) => {
    setHarmonyMode(mode);
    const next = regenerateSwatches(swatches, mode, seedHex || undefined);
    pushHistory(next);
  };

  const handleToggleLock = (id: string) => {
    setHistory((prev) =>
      prev.map((entry, idx) =>
        idx === historyIndex
          ? entry.map((s) => (s.id === id ? { ...s, locked: !s.locked } : s))
          : entry,
      ),
    );
  };

  const handleUpdateColor = (id: string, hex: string) => {
    const norm = normalizeHex(hex);
    if (!norm) return;
    setHistory((prev) =>
      prev.map((entry, idx) =>
        idx === historyIndex ? entry.map((s) => (s.id === id ? { ...s, hex: norm } : s)) : entry,
      ),
    );
  };

  const handleMoveSwatch = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= swatches.length) return;
    const copy = [...swatches];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    pushHistory(copy);
  };

  const handleAddSwatch = () => {
    if (swatches.length >= 6) return;
    const [extra] = generateHarmonyHexList(1, harmonyMode, swatches[swatches.length - 1]?.hex);
    pushHistory([...swatches, { id: createId('sw'), hex: extra, locked: false }]);
  };

  const handleRemoveSwatch = (id: string) => {
    if (swatches.length <= 3) return;
    pushHistory(swatches.filter((s) => s.id !== id));
  };

  const handleApplyColors = (colors: string[], name?: string) => {
    const next: PaletteSwatch[] = colors.map((hex) => ({
      id: createId('sw'),
      hex: normalizeHex(hex) ?? '#111827',
      locked: false,
    }));
    pushHistory(next);
    setActiveTab('palette');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (name) showToast(`${name} 팔레트를 불러왔습니다`, 'info');
  };

  const handleSendToGradient = (colors: string[]) => {
    const subset = colors.slice(0, 4);
    setGradient({
      ...gradient,
      stops: subset.map((hex, i) => ({
        id: createId('stop'),
        hex,
        position: subset.length === 1 ? 0 : Math.round((i / (subset.length - 1)) * 100),
        opacity: 1,
      })),
    });
    setActiveTab('gradient');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast('현재 팔레트를 그라데이션으로 변환했습니다', 'info');
  };

  const handleSavePalette = (name: string) => {
    const item: SavedPalette = {
      id: createId('pal'),
      name,
      colors: swatches.map((s) => s.hex),
      mode: harmonyMode,
      createdAt: new Date().toISOString(),
    };
    setSavedPalettes((prev) => [item, ...prev]);
    showToast(`"${name}" 팔레트가 저장되었습니다`);
  };

  const handleSaveGradient = (name: string) => {
    const item: SavedGradient = {
      id: createId('grd'),
      name,
      gradient: {
        ...gradient,
        stops: gradient.stops.map((s) => ({ ...s })),
      },
      createdAt: new Date().toISOString(),
    };
    setSavedGradients((prev) => [item, ...prev]);
    showToast(`"${name}" 그라데이션이 저장되었습니다`);
  };

  const handleExportBackup = () => {
    const payload = JSON.stringify(
      { version: 1, exportedAt: new Date().toISOString(), savedPalettes, savedGradients },
      null,
      2,
    );
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'tintgrid-backup.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('JSON 백업 파일을 다운로드했습니다');
  };

  const handleImportBackup = async (file: File) => {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as {
        savedPalettes?: SavedPalette[];
        savedGradients?: SavedGradient[];
      };
      let added = 0;
      if (Array.isArray(parsed.savedPalettes)) {
        const clean = parsed.savedPalettes.filter(
          (p) => p && typeof p.name === 'string' && Array.isArray(p.colors),
        );
        setSavedPalettes((prev) => [...clean, ...prev]);
        added += clean.length;
      }
      if (Array.isArray(parsed.savedGradients)) {
        const clean = parsed.savedGradients.filter(
          (g) => g && typeof g.name === 'string' && g.gradient && Array.isArray(g.gradient.stops),
        );
        setSavedGradients((prev) => [...clean, ...prev]);
        added += clean.length;
      }
      showToast(`${added}개의 항목을 불러왔습니다`);
    } catch {
      showToast('올바른 TintGrid JSON 백업 파일이 아닙니다.', 'info');
    }
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const savedCount = savedPalettes.length + savedGradients.length;

  return (
    <div id="top" className="min-h-screen flex flex-col">
      <Header
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onScrollToSection={scrollToSection}
        savedCount={savedCount}
        isDark={isDark}
        onToggleTheme={() => setIsDark((d) => !d)}
      />

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-12">
        {/* Compact Editorial Heading + Workspace Switcher */}
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="space-y-2 max-w-2xl">
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#17181B] dark:text-[#F2F3F5] leading-[1.15]">
              색상 팔레트 &amp; CSS 그라데이션 생성기
            </h1>
            <p className="text-sm sm:text-[15px] text-neutral-600 dark:text-neutral-400 leading-relaxed">
              조화로운 컬러 조합과 부드러운 그라데이션을 설계하고 HEX · RGB · HSL · Tailwind 코드로 즉시 복사하세요.
            </p>
          </div>

          {/* Interactive Workspace Tab Bar */}
          <div
            role="tablist"
            aria-label="작업 공간 전환"
            className="inline-flex items-center gap-1 p-1 rounded-lg bg-neutral-200/75 dark:bg-[#1B1D22] self-start md:self-auto shrink-0"
          >
            {(
              [
                { id: 'palette', label: '팔레트' },
                { id: 'gradient', label: '그라데이션' },
                { id: 'saved', label: savedCount > 0 ? `저장함 (${savedCount})` : '저장함' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-white dark:bg-[#2A2E36] text-[#17181B] dark:text-[#F2F3F5] shadow-xs'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-[#17181B] dark:hover:text-[#F2F3F5]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </section>

        {/* Active Tool Workspace */}
        {activeTab === 'palette' && (
          <PaletteStudio
            swatches={swatches}
            harmonyMode={harmonyMode}
            seedHex={seedHex}
            canUndo={historyIndex > 0}
            canRedo={historyIndex < history.length - 1}
            onChangeHarmonyMode={handleChangeHarmonyMode}
            onChangeSeedHex={setSeedHex}
            onRegenerate={handleRegenerate}
            onUndo={handleUndo}
            onRedo={handleRedo}
            onToggleLock={handleToggleLock}
            onUpdateColor={handleUpdateColor}
            onMoveSwatch={handleMoveSwatch}
            onAddSwatch={handleAddSwatch}
            onRemoveSwatch={handleRemoveSwatch}
            onApplyColors={handleApplyColors}
            onSendToGradient={handleSendToGradient}
            onSavePalette={handleSavePalette}
            onCopy={handleCopy}
          />
        )}

        {activeTab === 'gradient' && (
          <GradientStudio
            gradient={gradient}
            paletteColors={swatches.map((s) => s.hex)}
            onChangeGradient={setGradient}
            onSaveGradient={handleSaveGradient}
            onCopy={handleCopy}
          />
        )}

        {activeTab === 'saved' && (
          <SavedLibrary
            savedPalettes={savedPalettes}
            savedGradients={savedGradients}
            onLoadPalette={(colors) => handleApplyColors(colors)}
            onDeletePalette={(id) => {
              setSavedPalettes((prev) => prev.filter((p) => p.id !== id));
              showToast('팔레트를 삭제했습니다', 'info');
            }}
            onLoadGradient={(g) => {
              setGradient({
                ...g,
                stops: g.stops.map((s) => ({ ...s, id: createId('stop') })),
              });
              setActiveTab('gradient');
              window.scrollTo({ top: 0, behavior: 'smooth' });
              showToast('그라데이션을 편집기에 불러왔습니다', 'info');
            }}
            onDeleteGradient={(id) => {
              setSavedGradients((prev) => prev.filter((g) => g.id !== id));
              showToast('그라데이션을 삭제했습니다', 'info');
            }}
            onGoToPalette={() => setActiveTab('palette')}
            onGoToGradient={() => setActiveTab('gradient')}
            onExportBackup={handleExportBackup}
            onImportBackup={handleImportBackup}
            onCopy={handleCopy}
          />
        )}

        {/* AdSense Slot (Hidden automatically until VITE_ADSENSE_CLIENT is configured) */}
        <AdSlot slot={ADSENSE_CONFIG.slots.belowStudio} className="mt-12" />

        {/* Original Editorial Guide & FAQ (SEO + AdSense Quality Signals) */}
        <div className="mt-16">
          <EditorialSections />
        </div>

        <AdSlot slot={ADSENSE_CONFIG.slots.midGuide} className="mt-12" />
      </main>

      <Footer onOpenLegal={setLegalModal} />
      <LegalModal type={legalModal} onClose={() => setLegalModal(null)} />
      <Toast toast={toast} />
    </div>
  );
}
