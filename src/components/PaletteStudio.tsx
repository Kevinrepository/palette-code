import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  Copy,
  Download,
  Lock,
  Minus,
  Plus,
  Redo2,
  Shuffle,
  SlidersHorizontal,
  Trash2,
  Undo2,
  Unlock,
  X,
} from 'lucide-react';
import { CURATED_PALETTES, HARMONY_MODES, VISION_MODES } from '../data/presets';
import {
  ColorFormat,
  HarmonyMode,
  PaletteSwatch,
  VisionMode,
} from '../types/color';
import {
  formatColor,
  getContrastRatio,
  getReadableTextColor,
  getSuggestedColorName,
  getWcagLabel,
  hexToHsl,
  hslToHex,
  normalizeHex,
  simulateColorVision,
} from '../utils/colorMath';
import {
  downloadPalettePng,
  exportPaletteCode,
  PaletteExportFormat,
} from '../utils/exporters';

interface PaletteStudioProps {
  swatches: PaletteSwatch[];
  harmonyMode: HarmonyMode;
  seedHex: string;
  canUndo: boolean;
  canRedo: boolean;
  onChangeHarmonyMode: (mode: HarmonyMode) => void;
  onChangeSeedHex: (hex: string) => void;
  onRegenerate: () => void;
  onUndo: () => void;
  onRedo: () => void;
  onToggleLock: (id: string) => void;
  onUpdateColor: (id: string, hex: string) => void;
  onMoveSwatch: (index: number, direction: -1 | 1) => void;
  onAddSwatch: () => void;
  onRemoveSwatch: (id: string) => void;
  onApplyColors: (colors: string[], name?: string) => void;
  onSendToGradient: (colors: string[]) => void;
  onSavePalette: (name: string) => void;
  onCopy: (text: string, label: string) => Promise<boolean>;
}

type InspectorTab = 'export' | 'contrast' | 'preview';

const EXPORT_TABS: { value: PaletteExportFormat; label: string }[] = [
  { value: 'css', label: 'CSS 변수' },
  { value: 'tailwind', label: 'Tailwind v4' },
  { value: 'scss', label: 'SCSS' },
  { value: 'json', label: 'JSON' },
  { value: 'svg', label: 'SVG' },
];

const COLOR_FORMATS: { value: ColorFormat; label: string }[] = [
  { value: 'hex', label: 'HEX' },
  { value: 'rgb', label: 'RGB' },
  { value: 'hsl', label: 'HSL' },
  { value: 'oklch', label: 'OKLCH' },
];

export function PaletteStudio({
  swatches,
  harmonyMode,
  seedHex,
  canUndo,
  canRedo,
  onChangeHarmonyMode,
  onChangeSeedHex,
  onRegenerate,
  onUndo,
  onRedo,
  onToggleLock,
  onUpdateColor,
  onMoveSwatch,
  onAddSwatch,
  onRemoveSwatch,
  onApplyColors,
  onSendToGradient,
  onSavePalette,
  onCopy,
}: PaletteStudioProps) {
  const [format, setFormat] = useState<ColorFormat>('hex');
  const [visionMode, setVisionMode] = useState<VisionMode>('normal');
  const [inspectorTab, setInspectorTab] = useState<InspectorTab>('export');
  const [exportFormat, setExportFormat] = useState<PaletteExportFormat>('css');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [saveOpen, setSaveOpen] = useState(false);
  const [saveName, setSaveName] = useState('');
  const [seedInput, setSeedInput] = useState(seedHex);

  const exportedCode = useMemo(
    () => exportPaletteCode(swatches, exportFormat),
    [swatches, exportFormat],
  );

  const editingSwatch = swatches.find((s) => s.id === editingId) ?? null;

  const handleCopySwatch = async (swatch: PaletteSwatch) => {
    const displayedHex = simulateColorVision(swatch.hex, visionMode);
    const value = formatColor(displayedHex, format);
    const ok = await onCopy(value, `${value} 복사됨`);
    if (ok) {
      setCopiedId(swatch.id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === swatch.id ? null : prev));
      }, 1300);
    }
  };

  const handleCopyExport = async () => {
    const label = EXPORT_TABS.find((t) => t.value === exportFormat)?.label ?? '코드';
    const ok = await onCopy(exportedCode, `${label} 코드 복사됨`);
    if (ok) {
      setCopiedId('export-block');
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === 'export-block' ? null : prev));
      }, 1300);
    }
  };

  const handleSeedCommit = (raw: string) => {
    setSeedInput(raw);
    if (!raw.trim()) {
      onChangeSeedHex('');
      return;
    }
    const norm = normalizeHex(raw);
    if (norm) {
      onChangeSeedHex(norm);
    }
  };

  const handleSubmitSave = (e: React.FormEvent) => {
    e.preventDefault();
    const fallbackName = `${getSuggestedColorName(swatches[1]?.hex ?? swatches[0].hex)} 조합`;
    onSavePalette(saveName.trim() || fallbackName);
    setSaveName('');
    setSaveOpen(false);
  };

  // Colors mapped for live UI preview
  const p0 = swatches[0]?.hex ?? '#111827';
  const p1 = swatches[1]?.hex ?? '#2563EB';
  const p2 = swatches[2]?.hex ?? '#60A5FA';
  const p3 = swatches[3]?.hex ?? '#CBD5E1';
  const p4 = swatches[4]?.hex ?? swatches[swatches.length - 1]?.hex ?? '#F4F6F8';

  const previewBg = getRelativeLightest(swatches);
  const previewDark = getRelativeDarkest(swatches);
  const previewAccent = p1 === previewDark || p1 === previewBg ? p2 : p1;

  return (
    <div className="space-y-8">
      {/* Control Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-neutral-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-3">
          {/* Harmony Mode */}
          <label className="inline-flex items-center gap-2 text-xs text-neutral-600 dark:text-neutral-400">
            <span className="font-medium whitespace-nowrap">조화 규칙</span>
            <select
              value={harmonyMode}
              onChange={(e) => onChangeHarmonyMode(e.target.value as HarmonyMode)}
              className="h-10 px-3 rounded-lg bg-white dark:bg-[#1B1D22] text-[#17181B] dark:text-[#F2F3F5] border border-neutral-200 dark:border-neutral-700/80 text-sm font-medium cursor-pointer"
            >
              {HARMONY_MODES.map((m) => (
                <option key={m.value} value={m.value}>
                  {m.label}
                </option>
              ))}
            </select>
          </label>

          {/* Optional Seed Color */}
          <div className="inline-flex items-center gap-2 h-10 px-2.5 rounded-lg bg-white dark:bg-[#1B1D22] border border-neutral-200 dark:border-neutral-700/80">
            <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400 whitespace-nowrap">
              기준색
            </span>
            <input
              type="color"
              aria-label="기준 색상 선택"
              value={normalizeHex(seedHex) ?? swatches[1]?.hex ?? '#2563EB'}
              onChange={(e) => {
                const up = e.target.value.toUpperCase();
                setSeedInput(up);
                onChangeSeedHex(up);
              }}
              className="w-6 h-6 rounded border-0 bg-transparent cursor-pointer p-0"
            />
            <input
              type="text"
              value={seedInput}
              onChange={(e) => handleSeedCommit(e.target.value)}
              placeholder="자동"
              aria-label="기준 HEX 코드 입력"
              className="w-[74px] bg-transparent font-mono text-xs text-[#17181B] dark:text-[#F2F3F5] placeholder:text-neutral-400 focus:outline-none uppercase tabular-nums"
            />
            {seedHex && (
              <button
                type="button"
                onClick={() => {
                  setSeedInput('');
                  onChangeSeedHex('');
                }}
                aria-label="기준색 초기화"
                className="text-neutral-400 hover:text-[#17181B] dark:hover:text-[#F2F3F5] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Count adjuster */}
          <div className="inline-flex items-center h-10 rounded-lg bg-white dark:bg-[#1B1D22] border border-neutral-200 dark:border-neutral-700/80 overflow-hidden">
            <button
              type="button"
              disabled={swatches.length <= 3}
              onClick={() => onRemoveSwatch(swatches[swatches.length - 1].id)}
              aria-label="색상 개수 줄이기"
              className="h-full px-2.5 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-colors"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="px-2.5 text-xs font-mono tabular-nums text-[#17181B] dark:text-[#F2F3F5] border-x border-neutral-200 dark:border-neutral-700/80 h-full inline-flex items-center">
              {swatches.length}색
            </span>
            <button
              type="button"
              disabled={swatches.length >= 6}
              onClick={onAddSwatch}
              aria-label="색상 개수 늘리기"
              className="h-full px-2.5 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Right Primary Actions */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center rounded-lg border border-neutral-200 dark:border-neutral-700/80 bg-white dark:bg-[#1B1D22] overflow-hidden">
            <button
              type="button"
              onClick={onUndo}
              disabled={!canUndo}
              title="실행 취소"
              aria-label="이전 팔레트로 되돌리기"
              className="h-10 px-3 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-colors border-r border-neutral-200 dark:border-neutral-700/80"
            >
              <Undo2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onRedo}
              disabled={!canRedo}
              title="다시 실행"
              aria-label="다음 팔레트로 복원"
              className="h-10 px-3 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-colors"
            >
              <Redo2 className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={onRegenerate}
            className="inline-flex items-center gap-2 h-10 px-4 rounded-lg text-sm font-semibold bg-[#17181B] text-white dark:bg-[#F2F3F5] dark:text-[#111214] hover:opacity-90 active:scale-[0.99] transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Shuffle className="w-4 h-4" aria-hidden="true" />
            <span>새 팔레트</span>
            <span className="hidden sm:inline font-mono text-[11px] opacity-65 ml-0.5">Space</span>
          </button>
        </div>
      </div>

      {/* Dominant Focal Swatch Strip */}
      <div className="rounded-xl overflow-hidden border border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-[#1B1D22]">
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:flex min-h-[300px] sm:min-h-[340px] lg:h-[380px]"
        >
          {swatches.map((swatch, index) => {
            const visualHex = simulateColorVision(swatch.hex, visionMode);
            const ink = getReadableTextColor(visualHex);
            const isLightInk = ink === '#FFFFFF';
            const displayValue = formatColor(visualHex, format);
            const colorName = getSuggestedColorName(swatch.hex);
            const isCopied = copiedId === swatch.id;
            const isEditing = editingId === swatch.id;

            const iconBtnClass = isLightInk
              ? 'hover:bg-white/18 text-white/90'
              : 'hover:bg-black/10 text-[#141518]/85';

            return (
              <div
                key={swatch.id}
                style={{ backgroundColor: visualHex }}
                className="group relative flex-1 min-h-[112px] lg:min-h-0 flex flex-col justify-between p-5 transition-[background-color] duration-200"
              >
                {/* Top Swatch Controls */}
                <div className="flex items-center justify-between gap-2">
                  <span
                    style={{ color: ink }}
                    className="font-mono text-xs opacity-60 tabular-nums"
                  >
                    0{index + 1}
                  </span>

                  <div className="flex items-center gap-0.5">
                    {index > 0 && (
                      <button
                        type="button"
                        onClick={() => onMoveSwatch(index, -1)}
                        aria-label="왼쪽으로 이동"
                        title="왼쪽으로 이동"
                        className={`w-8 h-8 rounded-md inline-flex items-center justify-center transition-colors cursor-pointer sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 ${iconBtnClass}`}
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                      </button>
                    )}
                    {index < swatches.length - 1 && (
                      <button
                        type="button"
                        onClick={() => onMoveSwatch(index, 1)}
                        aria-label="오른쪽으로 이동"
                        title="오른쪽으로 이동"
                        className={`w-8 h-8 rounded-md inline-flex items-center justify-center transition-colors cursor-pointer sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 ${iconBtnClass}`}
                      >
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setEditingId(isEditing ? null : swatch.id)}
                      aria-label="색상 미세 조정"
                      title="색상 미세 조정"
                      className={`w-8 h-8 rounded-md inline-flex items-center justify-center transition-colors cursor-pointer ${
                        isEditing
                          ? isLightInk
                            ? 'bg-white/25 text-white'
                            : 'bg-black/15 text-[#141518]'
                          : iconBtnClass
                      }`}
                    >
                      <SlidersHorizontal className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleLock(swatch.id)}
                      aria-label={swatch.locked ? '색상 잠금 해제' : '색상 잠금'}
                      title={swatch.locked ? '잠금 해제' : '잠금'}
                      className={`w-8 h-8 rounded-md inline-flex items-center justify-center transition-colors cursor-pointer ${iconBtnClass}`}
                    >
                      {swatch.locked ? (
                        <Lock className="w-3.5 h-3.5" />
                      ) : (
                        <Unlock className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
                      )}
                    </button>
                    {swatches.length > 3 && (
                      <button
                        type="button"
                        onClick={() => {
                          if (editingId === swatch.id) setEditingId(null);
                          onRemoveSwatch(swatch.id);
                        }}
                        aria-label="색상 삭제"
                        title="색상 삭제"
                        className={`w-8 h-8 rounded-md inline-flex items-center justify-center transition-colors cursor-pointer sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 ${iconBtnClass}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Bottom Color Readout & One-Click Copy */}
                <div className="pt-8">
                  <button
                    type="button"
                    onClick={() => handleCopySwatch(swatch)}
                    className={`group/copy inline-flex flex-col items-start text-left rounded-lg -mx-2 px-2 py-1.5 transition-colors cursor-pointer ${
                      isLightInk ? 'hover:bg-white/12' : 'hover:bg-black/8'
                    }`}
                  >
                    <span
                      style={{ color: ink }}
                      className="inline-flex items-center gap-2 font-mono text-base xl:text-lg font-semibold tracking-tight tabular-nums break-all"
                    >
                      {displayValue}
                      {isCopied ? (
                        <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <Copy
                          className="w-3.5 h-3.5 shrink-0 opacity-0 group-hover/copy:opacity-80 transition-opacity"
                          aria-hidden="true"
                        />
                      )}
                    </span>
                    <span
                      style={{ color: ink }}
                      className="text-xs opacity-75 mt-0.5"
                    >
                      {isCopied
                        ? '클립보드에 복사됨'
                        : swatch.locked
                          ? `${colorName} · 잠김`
                          : colorName}
                    </span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Inline Fine-Tune Panel (only opens when user clicks slider button) */}
        {editingSwatch && (
          <div className="p-5 border-t border-neutral-200 dark:border-neutral-800 bg-[#FAF9F7] dark:bg-[#16181C]">
            <SwatchEditor
              key={editingSwatch.id}
              swatch={editingSwatch}
              onChangeHex={(hex) => onUpdateColor(editingSwatch.id, hex)}
              onClose={() => setEditingId(null)}
            />
          </div>
        )}

        {/* Secondary Action Strip directly inside the bottom edge of the workspace */}
        <div className="px-5 py-3.5 border-t border-neutral-200 dark:border-neutral-800 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {/* Format Segmented Control */}
            <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-neutral-100 dark:bg-[#111214]">
              {COLOR_FORMATS.map((f) => (
                <button
                  key={f.value}
                  type="button"
                  onClick={() => setFormat(f.value)}
                  className={`px-2.5 py-1 text-xs font-mono font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    format === f.value
                      ? 'bg-white dark:bg-[#23262C] text-[#17181B] dark:text-[#F2F3F5] shadow-xs'
                      : 'text-neutral-500 dark:text-neutral-400 hover:text-[#17181B] dark:hover:text-[#F2F3F5]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {/* Color Vision Simulator */}
            <label className="inline-flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
              <span className="whitespace-nowrap">시각 검증</span>
              <select
                value={visionMode}
                onChange={(e) => setVisionMode(e.target.value as VisionMode)}
                className="h-8 px-2.5 rounded-md bg-neutral-100 dark:bg-[#111214] text-[#17181B] dark:text-[#F2F3F5] text-xs font-medium cursor-pointer border-0"
              >
                {VISION_MODES.map((v) => (
                  <option key={v.value} value={v.value}>
                    {v.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onSendToGradient(swatches.map((s) => s.hex))}
              className="h-9 px-3 rounded-lg text-xs font-medium text-neutral-700 dark:text-neutral-200 border border-neutral-200 dark:border-neutral-700/80 hover:bg-neutral-50 dark:hover:bg-[#23262C] transition-colors cursor-pointer whitespace-nowrap"
            >
              그라데이션으로 변환
            </button>
            <button
              type="button"
              onClick={() => setSaveOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg text-xs font-medium text-neutral-700 dark:text-neutral-200 border border-neutral-200 dark:border-neutral-700/80 hover:bg-neutral-50 dark:hover:bg-[#23262C] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
              <span>저장</span>
            </button>
            <button
              type="button"
              onClick={() => downloadPalettePng(swatches)}
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg text-xs font-medium text-neutral-700 dark:text-neutral-200 border border-neutral-200 dark:border-neutral-700/80 hover:bg-neutral-50 dark:hover:bg-[#23262C] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>PNG</span>
            </button>
            <button
              type="button"
              onClick={() =>
                onCopy(
                  exportPaletteCode(swatches, 'css'),
                  'CSS 변수 코드가 클립보드에 복사되었습니다',
                )
              }
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg text-xs font-semibold bg-[#17181B] text-white dark:bg-[#F2F3F5] dark:text-[#111214] hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
            >
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              <span>CSS 복사</span>
            </button>
          </div>
        </div>

        {/* Inline Save Form */}
        {saveOpen && (
          <form
            onSubmit={handleSubmitSave}
            className="px-5 py-3.5 border-t border-neutral-200 dark:border-neutral-800 bg-[#FAF9F7] dark:bg-[#16181C] flex flex-col sm:flex-row sm:items-center gap-3"
          >
            <input
              type="text"
              value={saveName}
              onChange={(e) => setSaveName(e.target.value)}
              placeholder="팔레트 이름 (예: 메인 대시보드 컬러)"
              className="flex-1 h-9 px-3 rounded-lg bg-white dark:bg-[#1B1D22] border border-neutral-200 dark:border-neutral-700 text-sm text-[#17181B] dark:text-[#F2F3F5]"
              autoFocus
            />
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="submit"
                className="h-9 px-4 rounded-lg text-xs font-semibold bg-[#17181B] text-white dark:bg-[#F2F3F5] dark:text-[#111214] cursor-pointer"
              >
                저장함에 추가
              </button>
              <button
                type="button"
                onClick={() => setSaveOpen(false)}
                className="h-9 px-3 rounded-lg text-xs font-medium text-neutral-500 hover:text-[#17181B] dark:hover:text-[#F2F3F5] cursor-pointer"
              >
                취소
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Vision Simulation Notice when active */}
      {visionMode !== 'normal' && (
        <p className="text-xs text-neutral-500 dark:text-neutral-400">
          현재{' '}
          <strong className="font-semibold text-[#17181B] dark:text-[#F2F3F5]">
            {VISION_MODES.find((v) => v.value === visionMode)?.label}
          </strong>{' '}
          시뮬레이션으로 표시 중입니다. 코드 내보내기와 PNG 저장은 원본 색상을 유지합니다.
        </p>
      )}

      {/* Inspector Section: Code Export / Contrast Matrix / Live UI Preview */}
      <section aria-label="팔레트 상세 도구" className="pt-2">
        <div className="flex items-center gap-6 border-b border-neutral-200 dark:border-neutral-800 mb-6 overflow-x-auto">
          {(
            [
              { id: 'export', label: '코드 내보내기' },
              { id: 'contrast', label: '명도 대비 검사 (WCAG)' },
              { id: 'preview', label: 'UI 적용 미리보기' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setInspectorTab(tab.id)}
              className={`pb-3 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                inspectorTab === tab.id
                  ? 'border-[#17181B] dark:border-[#F2F3F5] text-[#17181B] dark:text-[#F2F3F5]'
                  : 'border-transparent text-neutral-500 dark:text-neutral-400 hover:text-[#17181B] dark:hover:text-[#F2F3F5]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {inspectorTab === 'export' && (
          <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1B1D22] overflow-hidden">
            <div className="px-4 py-3 border-b border-neutral-200 dark:border-neutral-800 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1 flex-wrap">
                {EXPORT_TABS.map((t) => (
                  <button
                    key={t.value}
                    type="button"
                    onClick={() => setExportFormat(t.value)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      exportFormat === t.value
                        ? 'bg-[#17181B] text-white dark:bg-[#F2F3F5] dark:text-[#111214]'
                        : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-[#23262C]'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={handleCopyExport}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium text-[#17181B] dark:text-[#F2F3F5] border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-[#23262C] transition-colors cursor-pointer whitespace-nowrap"
              >
                {copiedId === 'export-block' ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>복사됨</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>전체 복사</span>
                  </>
                )}
              </button>
            </div>
            <pre className="p-5 font-mono text-[13px] leading-relaxed text-[#17181B] dark:text-[#E5E7EB] overflow-x-auto bg-[#FAF9F7] dark:bg-[#141619]">
              <code>{exportedCode}</code>
            </pre>
          </div>
        )}

        {inspectorTab === 'contrast' && (
          <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1B1D22] overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="border-b border-neutral-200 dark:border-neutral-800 text-xs font-medium text-neutral-500 dark:text-neutral-400">
                  <th className="py-3 px-4">색상</th>
                  <th className="py-3 px-4">흰 배경 (#FFFFFF) 대비</th>
                  <th className="py-3 px-4">다크 배경 (#111214) 대비</th>
                  <th className="py-3 px-4">권장 글자색</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200/70 dark:divide-neutral-800/70 text-sm">
                {swatches.map((s) => {
                  const whiteRatio = getContrastRatio(s.hex, '#FFFFFF');
                  const darkRatio = getContrastRatio(s.hex, '#111214');
                  const whiteGrade = getWcagLabel(whiteRatio);
                  const darkGrade = getWcagLabel(darkRatio);
                  const bestText = getReadableTextColor(s.hex);

                  return (
                    <tr
                      key={s.id}
                      className="hover:bg-neutral-50/70 dark:hover:bg-[#21242A]/60 transition-colors"
                    >
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <span
                            className="w-7 h-7 rounded-md border border-black/10 dark:border-white/10 shrink-0"
                            style={{ backgroundColor: s.hex }}
                            aria-hidden="true"
                          />
                          <div>
                            <div className="font-mono text-xs font-semibold tabular-nums text-[#17181B] dark:text-[#F2F3F5]">
                              {s.hex}
                            </div>
                            <div className="text-xs text-neutral-500 dark:text-neutral-400">
                              {getSuggestedColorName(s.hex)}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-mono text-xs font-semibold tabular-nums text-[#17181B] dark:text-[#F2F3F5]">
                          {whiteRatio.toFixed(2)}:1
                        </div>
                        <div
                          className={`text-xs mt-0.5 ${
                            whiteGrade.level === 'Fail'
                              ? 'text-red-600 dark:text-red-400'
                              : 'text-emerald-700 dark:text-emerald-400'
                          }`}
                        >
                          {whiteGrade.koreanLabel}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-mono text-xs font-semibold tabular-nums text-[#17181B] dark:text-[#F2F3F5]">
                          {darkRatio.toFixed(2)}:1
                        </div>
                        <div
                          className={`text-xs mt-0.5 ${
                            darkGrade.level === 'Fail'
                              ? 'text-red-600 dark:text-red-400'
                              : 'text-emerald-700 dark:text-emerald-400'
                          }`}
                        >
                          {darkGrade.koreanLabel}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium"
                          style={{ backgroundColor: s.hex, color: bestText }}
                        >
                          {bestText === '#FFFFFF' ? '밝은 텍스트' : '어두운 텍스트'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {inspectorTab === 'preview' && (
          <div
            className="rounded-xl border border-neutral-200 dark:border-neutral-800 overflow-hidden"
            style={{ backgroundColor: previewBg, color: getReadableTextColor(previewBg) }}
          >
            {/* Mock Navigation */}
            <div
              className="px-6 py-4 flex items-center justify-between border-b"
              style={{ borderColor: `${getReadableTextColor(previewBg)}18` }}
            >
              <span className="font-display font-bold text-base">Brand Studio</span>
              <div className="flex items-center gap-5 text-xs opacity-75">
                <span>서비스</span>
                <span>가격 안내</span>
                <span>고객 사례</span>
              </div>
              <span
                className="px-3.5 py-1.5 rounded-md text-xs font-semibold"
                style={{
                  backgroundColor: previewAccent,
                  color: getReadableTextColor(previewAccent),
                }}
              >
                시작하기
              </span>
            </div>

            {/* Mock Content */}
            <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <p className="text-xs font-medium opacity-70">실제 인터페이스 배색 시뮬레이션</p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold leading-tight">
                  현재 팔레트가 웹 화면에 적용되었을 때의 균형을 확인하세요
                </h3>
                <p className="text-sm leading-relaxed opacity-75 max-w-xl">
                  배경(60%)과 구조 표면(30%), 강조 버튼(10%)의 비율이 자연스러운지 텍스트 가독성과 함께 바로 점검할 수 있습니다.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <span
                    className="px-5 py-2.5 rounded-lg text-sm font-semibold"
                    style={{
                      backgroundColor: previewDark,
                      color: getReadableTextColor(previewDark),
                    }}
                  >
                    주요 행동 버튼
                  </span>
                  <span
                    className="px-5 py-2.5 rounded-lg text-sm font-medium border"
                    style={{
                      borderColor: `${getReadableTextColor(previewBg)}30`,
                      color: getReadableTextColor(previewBg),
                    }}
                  >
                    보조 버튼
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-3">
                <div
                  className="p-5 rounded-xl"
                  style={{
                    backgroundColor: previewDark,
                    color: getReadableTextColor(previewDark),
                  }}
                >
                  <p className="text-xs opacity-70">월간 활성 프로젝트</p>
                  <p className="font-mono text-3xl font-semibold tabular-nums mt-1">1,284</p>
                  <div className="mt-4 h-2 rounded-full overflow-hidden bg-white/15">
                    <div
                      className="h-full rounded-full"
                      style={{ width: '72%', backgroundColor: previewAccent }}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div
                    className="p-4 rounded-xl border"
                    style={{
                      backgroundColor: p3,
                      color: getReadableTextColor(p3),
                      borderColor: `${getReadableTextColor(previewBg)}14`,
                    }}
                  >
                    <p className="text-xs opacity-75">서브 컬러</p>
                    <p className="font-mono text-xs font-semibold mt-1">{p3}</p>
                  </div>
                  <div
                    className="p-4 rounded-xl border"
                    style={{
                      backgroundColor: p4,
                      color: getReadableTextColor(p4),
                      borderColor: `${getReadableTextColor(previewBg)}14`,
                    }}
                  >
                    <p className="text-xs opacity-75">라이트 표면</p>
                    <p className="font-mono text-xs font-semibold mt-1">{p4}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Curated Starter Palettes */}
      <section aria-label="추천 색상 팔레트" className="pt-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
          <div>
            <h2 className="font-display text-xl font-bold text-[#17181B] dark:text-[#F2F3F5]">
              추천 색상 팔레트
            </h2>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
              실무 웹·브랜드 프로젝트에 바로 적용할 수 있는 검증된 조합입니다. 클릭하면 편집기에 불러옵니다.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CURATED_PALETTES.map((item) => (
            <div
              key={item.id}
              className="group rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1B1D22] overflow-hidden transition-colors hover:border-neutral-400 dark:hover:border-neutral-600"
            >
              <button
                type="button"
                onClick={() => onApplyColors(item.colors, item.name)}
                className="w-full h-24 flex cursor-pointer"
                aria-label={`${item.name} 팔레트 적용하기`}
              >
                {item.colors.map((hex) => (
                  <span
                    key={hex}
                    className="flex-1 h-full transition-transform duration-150"
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </button>
              <div className="px-3.5 py-3 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onApplyColors(item.colors, item.name)}
                  className="text-left min-w-0 cursor-pointer"
                >
                  <div className="text-sm font-semibold text-[#17181B] dark:text-[#F2F3F5] truncate">
                    {item.name}
                  </div>
                  <div className="text-xs text-neutral-500 dark:text-neutral-400 truncate mt-0.5">
                    {item.category}
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onCopy(
                      item.colors.join(', '),
                      `${item.name} HEX 목록 복사됨`,
                    )
                  }
                  aria-label={`${item.name} 색상 코드 복사`}
                  title="HEX 코드 복사"
                  className="w-8 h-8 rounded-md inline-flex items-center justify-center text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-[#23262C] hover:text-[#17181B] dark:hover:text-[#F2F3F5] transition-colors shrink-0 cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

interface SwatchEditorProps {
  swatch: PaletteSwatch;
  onChangeHex: (hex: string) => void;
  onClose: () => void;
}

function SwatchEditor({ swatch, onChangeHex, onClose }: SwatchEditorProps) {
  const hsl = hexToHsl(swatch.hex);
  const [hexDraft, setHexDraft] = useState(swatch.hex);

  const handleHexChange = (val: string) => {
    setHexDraft(val);
    const norm = normalizeHex(val);
    if (norm) onChangeHex(norm);
  };

  return (
    <div className="flex flex-col lg:flex-row lg:items-center gap-5">
      <div className="flex items-center gap-3 shrink-0">
        <input
          type="color"
          aria-label="색상 선택기"
          value={swatch.hex}
          onChange={(e) => {
            const up = e.target.value.toUpperCase();
            setHexDraft(up);
            onChangeHex(up);
          }}
          className="w-10 h-10 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent cursor-pointer p-0.5"
        />
        <input
          type="text"
          value={hexDraft}
          onChange={(e) => handleHexChange(e.target.value)}
          onBlur={() => setHexDraft(swatch.hex)}
          aria-label="HEX 직접 입력"
          className="w-24 h-10 px-3 rounded-lg bg-white dark:bg-[#1B1D22] border border-neutral-200 dark:border-neutral-700 font-mono text-sm uppercase tabular-nums text-[#17181B] dark:text-[#F2F3F5]"
        />
      </div>

      <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <label className="space-y-1.5">
          <div className="flex justify-between text-xs text-neutral-600 dark:text-neutral-400">
            <span>색상 (H)</span>
            <span className="font-mono tabular-nums">{hsl.h}°</span>
          </div>
          <input
            type="range"
            min={0}
            max={360}
            value={hsl.h}
            onChange={(e) => {
              const next = hslToHex({ ...hsl, h: Number(e.target.value) });
              setHexDraft(next);
              onChangeHex(next);
            }}
            className="w-full studio-range"
            style={{
              background:
                'linear-gradient(to right, #ef4444, #f59e0b, #22c55e, #06b6d4, #3b82f6, #a855f7, #ef4444)',
            }}
          />
        </label>

        <label className="space-y-1.5">
          <div className="flex justify-between text-xs text-neutral-600 dark:text-neutral-400">
            <span>채도 (S)</span>
            <span className="font-mono tabular-nums">{hsl.s}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={hsl.s}
            onChange={(e) => {
              const next = hslToHex({ ...hsl, s: Number(e.target.value) });
              setHexDraft(next);
              onChangeHex(next);
            }}
            className="w-full studio-range"
            style={{
              background: `linear-gradient(to right, ${hslToHex({ ...hsl, s: 0 })}, ${hslToHex({ ...hsl, s: 100 })})`,
            }}
          />
        </label>

        <label className="space-y-1.5">
          <div className="flex justify-between text-xs text-neutral-600 dark:text-neutral-400">
            <span>명도 (L)</span>
            <span className="font-mono tabular-nums">{hsl.l}%</span>
          </div>
          <input
            type="range"
            min={5}
            max={96}
            value={hsl.l}
            onChange={(e) => {
              const next = hslToHex({ ...hsl, l: Number(e.target.value) });
              setHexDraft(next);
              onChangeHex(next);
            }}
            className="w-full studio-range"
            style={{
              background: `linear-gradient(to right, ${hslToHex({ ...hsl, l: 8 })}, ${hslToHex({ ...hsl, l: 50 })}, ${hslToHex({ ...hsl, l: 96 })})`,
            }}
          />
        </label>
      </div>

      <button
        type="button"
        onClick={onClose}
        className="h-9 px-3 rounded-lg text-xs font-medium text-neutral-600 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-[#23262C] cursor-pointer shrink-0 self-end lg:self-center"
      >
        완료
      </button>
    </div>
  );
}

function getRelativeLightest(swatches: PaletteSwatch[]): string {
  return [...swatches]
    .sort((a, b) => hexToHsl(b.hex).l - hexToHsl(a.hex).l)[0]?.hex ?? '#F7F7F5';
}

function getRelativeDarkest(swatches: PaletteSwatch[]): string {
  return [...swatches]
    .sort((a, b) => hexToHsl(a.hex).l - hexToHsl(b.hex).l)[0]?.hex ?? '#111827';
}
