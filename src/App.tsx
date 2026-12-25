import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { AdSlot } from './components/AdSlot';
import { ContrastChecker } from './components/ContrastChecker';
import { EditorialSections } from './components/EditorialSections';
import { Footer } from './components/Footer';
import { GradientStudio } from './components/GradientStudio';
import { GuideLibrary } from './components/GuideLibrary';
import { Header } from './components/Header';
import { LegalModal } from './components/LegalModal';
import { NotFoundView } from './components/NotFoundView';
import { PaletteStudio } from './components/PaletteStudio';
import { SavedLibrary } from './components/SavedLibrary';
import { Toast, ToastMessage } from './components/Toast';
import { ADSENSE_CONFIG } from './config/adsense';
import { CURATED_GRADIENTS, INITIAL_PALETTE } from './data/presets';
import {
  AppRoute,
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
import { applyRouteSeo, pathToRoute, routeToPath } from './utils/seo';

const STORAGE_THEME_KEY = 'tintgrid-theme';
const STORAGE_PALETTES_KEY = 'tintgrid-saved-palettes';
const STORAGE_GRADIENTS_KEY = 'tintgrid-saved-gradients';

const ROUTE_META_HEADINGS: Record<
  Exclude<AppRoute, 'notfound'>,
  { breadcrumb: string; title: string; subtitle: string }
> = {
  palette: {
    breadcrumb: '팔레트 생성기',
    title: '색상 팔레트 생성기',
    subtitle:
      '조화 규칙과 기준색으로 컬러 조합을 설계하고 HEX · RGB · HSL · OKLCH · Tailwind 코드로 즉시 복사하세요.',
  },
  gradient: {
    breadcrumb: 'CSS 그라데이션',
    title: 'CSS 그라데이션 생성기',
    subtitle:
      '선형 · 원형 · 원뿔 그라데이션을 실시간으로 편집하고 폴백 포함 CSS 코드와 고해상도 PNG 배경 이미지로 저장하세요.',
  },
  contrast: {
    breadcrumb: '명도 대비 검사기',
    title: 'WCAG 명도 대비 검사기',
    subtitle:
      '전경색과 배경색의 접근성 비율(AA · AAA)을 실시간 검증하고 기준을 통과하는 색상을 한 번의 클릭으로 보정하세요.',
  },
  guide: {
    breadcrumb: '컬러 가이드',
    title: '실무 컬러 디자인 가이드',
    subtitle:
      '60-30-10 배색 비율, 웹 접근성, 다크모드 표면 설계, OKLCH 색공간, 그라데이션 밴딩 완화 등 실전 원칙을 정리했습니다.',
  },
  saved: {
    breadcrumb: '저장함',
    title: '저장한 컬렉션',
    subtitle:
      '브라우저 로컬 저장소에 보관한 팔레트와 그라데이션입니다. 필요 시 JSON 파일로 백업하거나 복원할 수 있습니다.',
  },
};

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

  const [activeRoute, setActiveRoute] = useState<AppRoute>(() =>
    typeof window === 'undefined' ? 'palette' : pathToRoute(window.location.pathname),
  );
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

  // Sync browser history navigation
  useEffect(() => {
    const onPopState = () => {
      setActiveRoute(pathToRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Update per-route SEO title, meta description, robots, and canonical URL
  useEffect(() => {
    applyRouteSeo(activeRoute);
  }, [activeRoute]);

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

  const navigate = useCallback((route: MainTab, anchorId?: string) => {
    const targetPath = routeToPath(route);
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
    setActiveRoute(route);

    if (anchorId) {
      window.setTimeout(() => {
        const el = document.getElementById(anchorId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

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
      showToast(
        ok ? label : '복사에 실패했습니다. 직접 선택해 복사해 주세요.',
        ok ? 'success' : 'info',
      );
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
      if (activeRoute !== 'palette' || legalModal !== null) return;
      if (e.code !== 'Space') return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || tag === 'button' || tag === 'a') {
        return;
      }
      e.preventDefault();
      handleRegenerate();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeRoute, legalModal, handleRegenerate]);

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
    navigate('palette');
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
    navigate('gradient');
    showToast('현재 팔레트를 그라데이션으로 변환했습니다', 'info');
  };

  const handleOpenToolFromGuide = (route: MainTab, presetColors?: string[]) => {
    if (presetColors && presetColors.length > 0 && route === 'palette') {
      handleApplyColors(presetColors, '가이드 예시');
      return;
    }
    navigate(route);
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

  const savedCount = savedPalettes.length + savedGradients.length;
  // AdSense Part 2 Policy: never serve ads on non-content / utility-only empty / error pages
  const isAdEligible =
    activeRoute === 'palette' ||
    activeRoute === 'gradient' ||
    activeRoute === 'contrast' ||
    activeRoute === 'guide';

  const headingMeta = activeRoute !== 'notfound' ? ROUTE_META_HEADINGS[activeRoute] : null;

  return (
    <div id="top" className="min-h-screen flex flex-col">
      <Header
        activeRoute={activeRoute}
        onNavigate={(r) => navigate(r)}
        savedCount={savedCount}
        isDark={isDark}
        onToggleTheme={() => setIsDark((d) => !d)}
      />

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 pb-12">
        {/* Route Heading & Breadcrumb Trail */}
        {headingMeta && (
          <section className="space-y-3 mb-8 max-w-3xl">
            {activeRoute !== 'palette' && (
              <nav aria-label="현재 위치" className="flex items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400">
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('palette');
                  }}
                  className="hover:text-[#17181B] dark:hover:text-[#F2F3F5] transition-colors"
                >
                  홈
                </a>
                <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
                <span className="text-[#17181B] dark:text-[#F2F3F5] font-medium">
                  {headingMeta.breadcrumb}
                </span>
              </nav>
            )}

            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#17181B] dark:text-[#F2F3F5] leading-[1.15]">
              {headingMeta.title}
            </h1>
            <p className="text-sm sm:text-[15px] text-neutral-600 dark:text-neutral-400 leading-relaxed">
              {headingMeta.subtitle}
            </p>
          </section>
        )}

        {/* Active Page View */}
        {activeRoute === 'palette' && (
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

        {activeRoute === 'gradient' && (
          <GradientStudio
            gradient={gradient}
            paletteColors={swatches.map((s) => s.hex)}
            onChangeGradient={setGradient}
            onSaveGradient={handleSaveGradient}
            onCopy={handleCopy}
          />
        )}

        {activeRoute === 'contrast' && (
          <ContrastChecker
            paletteColors={swatches.map((s) => s.hex)}
            onCopy={handleCopy}
          />
        )}

        {activeRoute === 'guide' && (
          <GuideLibrary
            onOpenTool={handleOpenToolFromGuide}
            onCopy={handleCopy}
          />
        )}

        {activeRoute === 'saved' && (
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
              navigate('gradient');
              showToast('그라데이션을 편집기에 불러왔습니다', 'info');
            }}
            onDeleteGradient={(id) => {
              setSavedGradients((prev) => prev.filter((g) => g.id !== id));
              showToast('그라데이션을 삭제했습니다', 'info');
            }}
            onGoToPalette={() => navigate('palette')}
            onGoToGradient={() => navigate('gradient')}
            onExportBackup={handleExportBackup}
            onImportBackup={handleImportBackup}
            onCopy={handleCopy}
          />
        )}

        {activeRoute === 'notfound' && <NotFoundView onNavigate={(r) => navigate(r)} />}

        {/* Policy-guarded AdSense slot (hidden until env vars set; never shown on /saved or 404) */}
        <AdSlot
          slot={ADSENSE_CONFIG.slots.belowStudio}
          contentEligible={isAdEligible}
        />

        {/* Home page only: concise guide index (no duplicate full articles) + FAQ */}
        {activeRoute === 'palette' && (
          <div className="mt-16">
            <EditorialSections onNavigate={navigate} />
          </div>
        )}

        {activeRoute === 'palette' && (
          <AdSlot
            slot={ADSENSE_CONFIG.slots.midGuide}
            contentEligible={isAdEligible}
          />
        )}
      </main>

      <Footer onNavigate={(r) => navigate(r)} onOpenLegal={setLegalModal} />
      <LegalModal type={legalModal} onClose={() => setLegalModal(null)} />
      <Toast toast={toast} />
    </div>
  );
}
