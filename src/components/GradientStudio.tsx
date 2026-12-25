import { useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  Bookmark,
  Check,
  Copy,
  Download,
  Maximize2,
  Minimize2,
  Palette,
  Plus,
  Shuffle,
  Trash2,
} from 'lucide-react';
import {
  CURATED_GRADIENTS,
  GRADIENT_CATEGORIES,
  GradientPresetCategory,
} from '../data/presets';
import { GradientState, GradientStop, GradientType } from '../types/color';
import {
  buildGradientCssBlock,
  buildGradientValue,
  createId,
  generateHarmonyHexList,
  getReadableTextColor,
  normalizeHex,
  sortStops,
} from '../utils/colorMath';
import { downloadGradientPng } from '../utils/exporters';

interface GradientStudioProps {
  gradient: GradientState;
  paletteColors: string[];
  onChangeGradient: (next: GradientState) => void;
  onSaveGradient: (name: string) => void;
  onCopy: (text: string, label: string) => Promise<boolean>;
}

const ANGLE_PRESETS = [0, 45, 90, 135, 180, 225, 270, 315];

const RADIAL_POSITIONS = [
  { value: 'center', label: '중앙' },
  { value: 'top left', label: '좌상단' },
  { value: 'top center', label: '상단' },
  { value: 'top right', label: '우상단' },
  { value: 'bottom left', label: '좌하단' },
  { value: 'bottom center', label: '하단' },
  { value: 'bottom right', label: '우하단' },
];

export function GradientStudio({
  gradient,
  paletteColors,
  onChangeGradient,
  onSaveGradient,
  onCopy,
}: GradientStudioProps) {
  const [presetCategory, setPresetCategory] = useState<GradientPresetCategory>('all');
  const [includeFallback, setIncludeFallback] = useState(true);
  const [multiline, setMultiline] = useState(true);
  const [tailwindMode, setTailwindMode] = useState(false);
  const [showSampleText, setShowSampleText] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [copiedCss, setCopiedCss] = useState(false);
  const [saveOpen, setSaveOpen] = useState(false);
  const [saveName, setSaveName] = useState('');

  const gradientValue = useMemo(() => buildGradientValue(gradient), [gradient]);
  const cssCode = useMemo(
    () =>
      buildGradientCssBlock(gradient, {
        includeFallback,
        multiline,
        tailwind: tailwindMode,
      }),
    [gradient, includeFallback, multiline, tailwindMode],
  );

  const filteredPresets = useMemo(() => {
    if (presetCategory === 'all') return CURATED_GRADIENTS;
    return CURATED_GRADIENTS.filter((p) => p.category === presetCategory);
  }, [presetCategory]);

  const sortedStops = useMemo(() => sortStops(gradient.stops), [gradient.stops]);
  const firstColorInk = getReadableTextColor(sortedStops[0]?.hex ?? '#111214');

  const handleCopyCss = async () => {
    const ok = await onCopy(
      cssCode,
      tailwindMode ? 'Tailwind 클래스 복사됨' : 'CSS 그라데이션 코드 복사됨',
    );
    if (ok) {
      setCopiedCss(true);
      window.setTimeout(() => setCopiedCss(false), 1400);
    }
  };

  const handleRandomize = () => {
    const count = Math.random() > 0.45 ? 3 : 2;
    const colors = generateHarmonyHexList(count, Math.random() > 0.5 ? 'analogous' : 'balanced');
    const stops: GradientStop[] = colors.map((hex, i) => ({
      id: createId('stop'),
      hex,
      position: Math.round((i / (colors.length - 1)) * 100),
      opacity: 1,
    }));
    onChangeGradient({
      ...gradient,
      angle: ANGLE_PRESETS[Math.floor(Math.random() * ANGLE_PRESETS.length)],
      stops,
    });
  };

  const handleReverseStops = () => {
    const reversed = gradient.stops.map((s) => ({
      ...s,
      position: Math.max(0, Math.min(100, 100 - s.position)),
    }));
    onChangeGradient({ ...gradient, stops: sortStops(reversed) });
  };

  const handleDistributeStops = () => {
    const ordered = sortStops(gradient.stops);
    const redistributed = ordered.map((s, idx) => ({
      ...s,
      position: ordered.length === 1 ? 50 : Math.round((idx / (ordered.length - 1)) * 100),
    }));
    onChangeGradient({ ...gradient, stops: redistributed });
  };

  const handleAddStop = () => {
    if (gradient.stops.length >= 6) return;
    const last = sortedStops[sortedStops.length - 1];
    const prev = sortedStops[sortedStops.length - 2];
    const midPos = prev ? Math.round((prev.position + last.position) / 2) : 50;
    const newStop: GradientStop = {
      id: createId('stop'),
      hex: last ? last.hex : '#3B82F6',
      position: midPos === last?.position ? Math.min(100, midPos + 10) : midPos,
      opacity: 1,
    };
    onChangeGradient({
      ...gradient,
      stops: sortStops([...gradient.stops, newStop]),
    });
  };

  const handleRemoveStop = (id: string) => {
    if (gradient.stops.length <= 2) return;
    onChangeGradient({
      ...gradient,
      stops: gradient.stops.filter((s) => s.id !== id),
    });
  };

  const handleUpdateStop = (id: string, patch: Partial<GradientStop>) => {
    onChangeGradient({
      ...gradient,
      stops: gradient.stops.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    });
  };

  const handleImportPalette = () => {
    const pick = paletteColors.slice(0, 4);
    const stops: GradientStop[] = pick.map((hex, i) => ({
      id: createId('stop'),
      hex,
      position: pick.length === 1 ? 0 : Math.round((i / (pick.length - 1)) * 100),
      opacity: 1,
    }));
    onChangeGradient({ ...gradient, stops });
  };

  const handleSubmitSave = (e: React.FormEvent) => {
    e.preventDefault();
    const fallbackName = `${gradient.type === 'linear' ? '선형' : gradient.type === 'radial' ? '원형' : '원뿔'} 그라데이션`;
    onSaveGradient(saveName.trim() || fallbackName);
    setSaveName('');
    setSaveOpen(false);
  };

  return (
    <div className="space-y-8">
      {/* Top Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-neutral-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-3">
          {/* Type switcher */}
          <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-neutral-200/70 dark:bg-[#1B1D22]">
            {(
              [
                { value: 'linear', label: '선형' },
                { value: 'radial', label: '원형' },
                { value: 'conic', label: '원뿔' },
              ] as { value: GradientType; label: string }[]
            ).map((t) => (
              <button
                key={t.value}
                type="button"
                onClick={() => onChangeGradient({ ...gradient, type: t.value })}
                className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  gradient.type === t.value
                    ? 'bg-white dark:bg-[#2A2E36] text-[#17181B] dark:text-[#F2F3F5] shadow-xs'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-[#17181B] dark:hover:text-[#F2F3F5]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onChangeGradient({ ...gradient, repeating: !gradient.repeating })}
            className={`h-9 px-3 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
              gradient.repeating
                ? 'bg-[#17181B] text-white border-[#17181B] dark:bg-[#F2F3F5] dark:text-[#111214] dark:border-[#F2F3F5]'
                : 'bg-white dark:bg-[#1B1D22] text-neutral-700 dark:text-neutral-300 border-neutral-200 dark:border-neutral-700/80'
            }`}
          >
            반복 패턴
          </button>

          <button
            type="button"
            onClick={() => onChangeGradient({ ...gradient, grain: !gradient.grain })}
            className={`h-9 px-3 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
              gradient.grain
                ? 'bg-[#17181B] text-white border-[#17181B] dark:bg-[#F2F3F5] dark:text-[#111214] dark:border-[#F2F3F5]'
                : 'bg-white dark:bg-[#1B1D22] text-neutral-700 dark:text-neutral-300 border-neutral-200 dark:border-neutral-700/80'
            }`}
          >
            질감 노이즈
          </button>

          <button
            type="button"
            onClick={() => setShowSampleText((v) => !v)}
            className={`h-9 px-3 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
              showSampleText
                ? 'bg-[#17181B] text-white border-[#17181B] dark:bg-[#F2F3F5] dark:text-[#111214] dark:border-[#F2F3F5]'
                : 'bg-white dark:bg-[#1B1D22] text-neutral-700 dark:text-neutral-300 border-neutral-200 dark:border-neutral-700/80'
            }`}
          >
            텍스트 올리기
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleImportPalette}
            className="inline-flex items-center gap-1.5 h-10 px-3 rounded-lg text-xs font-medium bg-white dark:bg-[#1B1D22] text-neutral-700 dark:text-neutral-200 border border-neutral-200 dark:border-neutral-700/80 hover:bg-neutral-50 dark:hover:bg-[#23262C] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Palette className="w-3.5 h-3.5" aria-hidden="true" />
            <span>팔레트 불러오기</span>
          </button>
          <button
            type="button"
            onClick={handleReverseStops}
            title="방향 반전"
            aria-label="그라데이션 색상 순서 반전"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white dark:bg-[#1B1D22] text-neutral-700 dark:text-neutral-200 border border-neutral-200 dark:border-neutral-700/80 hover:bg-neutral-50 dark:hover:bg-[#23262C] transition-colors cursor-pointer"
          >
            <ArrowLeftRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleRandomize}
            className="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg text-sm font-semibold bg-[#17181B] text-white dark:bg-[#F2F3F5] dark:text-[#111214] hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
          >
            <Shuffle className="w-4 h-4" aria-hidden="true" />
            <span>랜덤 조합</span>
          </button>
        </div>
      </div>

      {/* Live Preview Stage */}
      <div className="rounded-xl overflow-hidden border border-neutral-200/90 dark:border-neutral-800 bg-checkerboard">
        <div
          className={`relative w-full transition-all duration-200 ${
            expanded ? 'h-[480px] sm:h-[560px]' : 'h-[260px] sm:h-[320px] lg:h-[360px]'
          }`}
          style={{ backgroundImage: gradientValue }}
        >
          {gradient.grain && (
            <div
              className="absolute inset-0 pointer-events-none gradient-grain-overlay"
              aria-hidden="true"
            />
          )}

          {showSampleText && (
            <div
              className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pointer-events-none"
              style={{ color: firstColorInk }}
            >
              <p className="text-xs font-medium opacity-80 mb-2">헤드라인 대비 미리보기</p>
              <h3 className="font-display text-3xl sm:text-5xl font-bold tracking-tight max-w-2xl">
                빛과 색이 자연스럽게 이어지는 배경
              </h3>
            </div>
          )}

          {/* Subtle corner action bar */}
          <div className="absolute bottom-4 right-4 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSaveOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg text-xs font-medium bg-black/45 hover:bg-black/60 text-white backdrop-blur-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
              <span>저장</span>
            </button>
            <button
              type="button"
              onClick={() => downloadGradientPng(gradient, 1920, 1080)}
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg text-xs font-medium bg-black/45 hover:bg-black/60 text-white backdrop-blur-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>PNG (1080p)</span>
            </button>
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-label={expanded ? '미리보기 축소' : '미리보기 확대'}
              className="w-9 h-9 rounded-lg inline-flex items-center justify-center bg-black/45 hover:bg-black/60 text-white backdrop-blur-sm transition-colors cursor-pointer"
            >
              {expanded ? (
                <Minimize2 className="w-3.5 h-3.5" />
              ) : (
                <Maximize2 className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        {saveOpen && (
          <form
            onSubmit={handleSubmitSave}
            className="px-5 py-3.5 border-t border-neutral-200 dark:border-neutral-800 bg-[#FAF9F7] dark:bg-[#16181C] flex flex-col sm:flex-row sm:items-center gap-3"
          >
            <input
              type="text"
              value={saveName}
              onChange={(e) => setSaveName(e.target.value)}
              placeholder="그라데이션 이름 (예: 히어로 배경 블루)"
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

      {/* Editor Controls + Live CSS Output */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Geometry & Color Stops */}
        <div className="lg:col-span-7 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1B1D22] p-5 sm:p-6 space-y-6">
          {/* Angle or Radial Position Controls */}
          <div className="space-y-4 pb-5 border-b border-neutral-200/80 dark:border-neutral-800">
            {(gradient.type === 'linear' || gradient.type === 'conic') && (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="text-neutral-600 dark:text-neutral-400">
                    {gradient.type === 'conic' ? '시작 각도' : '진행 각도'}
                  </span>
                  <span className="font-mono font-semibold tabular-nums text-[#17181B] dark:text-[#F2F3F5]">
                    {gradient.angle}°
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={360}
                  value={gradient.angle}
                  onChange={(e) =>
                    onChangeGradient({ ...gradient, angle: Number(e.target.value) })
                  }
                  className="w-full studio-range bg-neutral-200 dark:bg-neutral-700"
                />
                <div className="flex flex-wrap gap-1.5">
                  {ANGLE_PRESETS.map((deg) => (
                    <button
                      key={deg}
                      type="button"
                      onClick={() => onChangeGradient({ ...gradient, angle: deg })}
                      className={`px-2.5 py-1 rounded-md text-xs font-mono tabular-nums transition-colors cursor-pointer ${
                        gradient.angle === deg
                          ? 'bg-[#17181B] text-white dark:bg-[#F2F3F5] dark:text-[#111214]'
                          : 'bg-neutral-100 dark:bg-[#111214] text-neutral-600 dark:text-neutral-400 hover:text-[#17181B] dark:hover:text-[#F2F3F5]'
                      }`}
                    >
                      {deg}°
                    </button>
                  ))}
                </div>
              </div>
            )}

            {(gradient.type === 'radial' || gradient.type === 'conic') && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {gradient.type === 'radial' && (
                  <label className="space-y-1.5 text-xs">
                    <span className="font-medium text-neutral-600 dark:text-neutral-400">형태</span>
                    <select
                      value={gradient.radialShape}
                      onChange={(e) =>
                        onChangeGradient({
                          ...gradient,
                          radialShape: e.target.value as 'circle' | 'ellipse',
                        })
                      }
                      className="w-full h-9 px-3 rounded-lg bg-neutral-50 dark:bg-[#111214] border border-neutral-200 dark:border-neutral-700 text-sm text-[#17181B] dark:text-[#F2F3F5]"
                    >
                      <option value="circle">정원 (circle)</option>
                      <option value="ellipse">타원 (ellipse)</option>
                    </select>
                  </label>
                )}

                <label className="space-y-1.5 text-xs">
                  <span className="font-medium text-neutral-600 dark:text-neutral-400">기준 위치</span>
                  <select
                    value={gradient.radialPosition}
                    onChange={(e) =>
                      onChangeGradient({ ...gradient, radialPosition: e.target.value })
                    }
                    className="w-full h-9 px-3 rounded-lg bg-neutral-50 dark:bg-[#111214] border border-neutral-200 dark:border-neutral-700 text-sm text-[#17181B] dark:text-[#F2F3F5]"
                  >
                    {RADIAL_POSITIONS.map((pos) => (
                      <option key={pos.value} value={pos.value}>
                        {pos.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            )}
          </div>

          {/* Color Stops Editor */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-[#17181B] dark:text-[#F2F3F5]">
                컬러 스톱 ({gradient.stops.length}/6)
              </h3>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleDistributeStops}
                  className="text-xs font-medium text-neutral-500 dark:text-neutral-400 hover:text-[#17181B] dark:hover:text-[#F2F3F5] cursor-pointer"
                >
                  균등 배치
                </button>
                <span aria-hidden="true" className="text-neutral-300 dark:text-neutral-700">·</span>
                <button
                  type="button"
                  disabled={gradient.stops.length >= 6}
                  onClick={handleAddStop}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#17181B] dark:text-[#F2F3F5] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>스톱 추가</span>
                </button>
              </div>
            </div>

            {/* Linear ribbon track */}
            <div className="relative h-5 rounded-md border border-neutral-200 dark:border-neutral-700 bg-checkerboard overflow-hidden">
              <div
                className="w-full h-full"
                style={{
                  backgroundImage: `linear-gradient(90deg, ${sortedStops
                    .map((s) => `${s.hex} ${s.position}%`)
                    .join(', ')})`,
                }}
              />
              {sortedStops.map((s) => (
                <span
                  key={s.id}
                  style={{ left: `${s.position}%` }}
                  className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_2px_rgba(0,0,0,0.65)] -translate-x-1/2 pointer-events-none"
                />
              ))}
            </div>

            {/* Stop rows */}
            <div className="divide-y divide-neutral-200/70 dark:divide-neutral-800/70">
              {sortedStops.map((stop, idx) => (
                <StopRow
                  key={stop.id}
                  index={idx}
                  stop={stop}
                  canDelete={gradient.stops.length > 2}
                  onUpdate={(patch) => handleUpdateStop(stop.id, patch)}
                  onDelete={() => handleRemoveStop(stop.id)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right: CSS Code Output */}
        <div className="lg:col-span-5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1B1D22] overflow-hidden lg:sticky lg:top-20">
          <div className="px-5 py-4 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-[#17181B] dark:text-[#F2F3F5]">
              CSS 코드
            </h3>
            <div className="flex items-center gap-1 p-0.5 rounded-md bg-neutral-100 dark:bg-[#111214]">
              <button
                type="button"
                onClick={() => setTailwindMode(false)}
                className={`px-2.5 py-1 rounded text-xs font-medium cursor-pointer transition-colors ${
                  !tailwindMode
                    ? 'bg-white dark:bg-[#23262C] text-[#17181B] dark:text-[#F2F3F5] shadow-xs'
                    : 'text-neutral-500 dark:text-neutral-400'
                }`}
              >
                CSS
              </button>
              <button
                type="button"
                onClick={() => setTailwindMode(true)}
                className={`px-2.5 py-1 rounded text-xs font-medium cursor-pointer transition-colors ${
                  tailwindMode
                    ? 'bg-white dark:bg-[#23262C] text-[#17181B] dark:text-[#F2F3F5] shadow-xs'
                    : 'text-neutral-500 dark:text-neutral-400'
                }`}
              >
                Tailwind
              </button>
            </div>
          </div>

          <pre className="p-5 font-mono text-[13px] leading-relaxed text-[#17181B] dark:text-[#E5E7EB] bg-[#FAF9F7] dark:bg-[#141619] overflow-x-auto whitespace-pre-wrap break-all">
            <code>{cssCode}</code>
          </pre>

          <div className="px-5 py-4 border-t border-neutral-200 dark:border-neutral-800 space-y-4">
            {!tailwindMode && (
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-neutral-600 dark:text-neutral-400">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeFallback}
                    onChange={(e) => setIncludeFallback(e.target.checked)}
                    className="rounded accent-[#17181B] dark:accent-[#F2F3F5]"
                  />
                  <span>폴백 색상 포함</span>
                </label>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={multiline}
                    onChange={(e) => setMultiline(e.target.checked)}
                    className="rounded accent-[#17181B] dark:accent-[#F2F3F5]"
                  />
                  <span>여러 줄 보기</span>
                </label>
              </div>
            )}

            {gradient.grain && (
              <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                질감 노이즈 효과는 PNG 저장 시에는 깔끔한 벡터 그라데이션으로 출력되며, CSS에서는 SVG 노이즈 오버레이 레이어를 함께 얹어 재현할 수 있습니다.
              </p>
            )}

            <button
              type="button"
              onClick={handleCopyCss}
              className="w-full h-11 rounded-lg inline-flex items-center justify-center gap-2 text-sm font-semibold bg-[#17181B] text-white dark:bg-[#F2F3F5] dark:text-[#111214] hover:opacity-90 transition-opacity cursor-pointer"
            >
              {copiedCss ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>클립보드에 복사되었습니다</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>{tailwindMode ? 'Tailwind 클래스 복사' : 'CSS 코드 복사'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Filterable Gradient Preset Gallery */}
      <section aria-label="추천 CSS 그라데이션 프리셋" className="pt-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
          <div>
            <h2 className="font-display text-xl font-bold text-[#17181B] dark:text-[#F2F3F5]">
              그라데이션 프리셋
            </h2>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
              분위기별로 엄선한 그라데이션을 클릭해 편집기에 불러오거나 코드를 바로 복사하세요.
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-lg bg-neutral-200/60 dark:bg-[#1B1D22] overflow-x-auto">
            {GRADIENT_CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                type="button"
                onClick={() => setPresetCategory(cat.value)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  presetCategory === cat.value
                    ? 'bg-white dark:bg-[#2A2E36] text-[#17181B] dark:text-[#F2F3F5] shadow-xs'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-[#17181B] dark:hover:text-[#F2F3F5]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredPresets.map((preset) => {
            const val = buildGradientValue(preset.gradient);
            return (
              <div
                key={preset.id}
                className="group rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1B1D22] overflow-hidden hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors"
              >
                <button
                  type="button"
                  onClick={() =>
                    onChangeGradient({
                      ...preset.gradient,
                      stops: preset.gradient.stops.map((s) => ({ ...s, id: createId('stop') })),
                    })
                  }
                  className="w-full h-32 block cursor-pointer"
                  style={{ backgroundImage: val }}
                  aria-label={`${preset.name} 그라데이션 적용하기`}
                />
                <div className="px-4 py-3 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onChangeGradient({
                        ...preset.gradient,
                        stops: preset.gradient.stops.map((s) => ({ ...s, id: createId('stop') })),
                      })
                    }
                    className="text-left min-w-0 cursor-pointer"
                  >
                    <div className="text-sm font-semibold text-[#17181B] dark:text-[#F2F3F5] truncate">
                      {preset.name}
                    </div>
                    <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5 truncate">
                      {preset.categoryLabel} · {preset.gradient.stops.length}색
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onCopy(`background: ${val};`, `${preset.name} CSS 복사됨`)
                    }
                    aria-label={`${preset.name} CSS 복사`}
                    title="CSS 복사"
                    className="w-8 h-8 rounded-md inline-flex items-center justify-center text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-[#23262C] hover:text-[#17181B] dark:hover:text-[#F2F3F5] transition-colors shrink-0 cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

interface StopRowProps {
  index: number;
  stop: GradientStop;
  canDelete: boolean;
  onUpdate: (patch: Partial<GradientStop>) => void;
  onDelete: () => void;
}

function StopRow({ index, stop, canDelete, onUpdate, onDelete }: StopRowProps) {
  const [hexDraft, setHexDraft] = useState(stop.hex);

  return (
    <div className="py-3 flex flex-wrap sm:flex-nowrap items-center gap-3">
      <span className="font-mono text-xs text-neutral-400 w-5 shrink-0 tabular-nums">
        {index + 1}
      </span>

      <input
        type="color"
        value={stop.hex}
        aria-label={`스톱 ${index + 1} 색상`}
        onChange={(e) => {
          const up = e.target.value.toUpperCase();
          setHexDraft(up);
          onUpdate({ hex: up });
        }}
        className="w-8 h-8 rounded-md border border-neutral-200 dark:border-neutral-700 bg-transparent cursor-pointer shrink-0 p-0.5"
      />

      <input
        type="text"
        value={hexDraft}
        aria-label={`스톱 ${index + 1} HEX`}
        onChange={(e) => {
          setHexDraft(e.target.value);
          const norm = normalizeHex(e.target.value);
          if (norm) onUpdate({ hex: norm });
        }}
        onBlur={() => setHexDraft(stop.hex)}
        className="w-[82px] h-8 px-2 rounded-md bg-neutral-50 dark:bg-[#111214] border border-neutral-200 dark:border-neutral-700 font-mono text-xs uppercase tabular-nums text-[#17181B] dark:text-[#F2F3F5] shrink-0"
      />

      <div className="flex-1 min-w-[110px] flex items-center gap-2">
        <span className="text-[11px] text-neutral-500 dark:text-neutral-400 shrink-0">위치</span>
        <input
          type="range"
          min={0}
          max={100}
          value={stop.position}
          onChange={(e) => onUpdate({ position: Number(e.target.value) })}
          className="w-full studio-range bg-neutral-200 dark:bg-neutral-700"
        />
        <span className="font-mono text-xs tabular-nums text-neutral-700 dark:text-neutral-300 w-9 text-right shrink-0">
          {Math.round(stop.position)}%
        </span>
      </div>

      <div className="w-[108px] flex items-center gap-2 shrink-0">
        <span className="text-[11px] text-neutral-500 dark:text-neutral-400 shrink-0">투명</span>
        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(stop.opacity * 100)}
          onChange={(e) => onUpdate({ opacity: Number(e.target.value) / 100 })}
          className="w-full studio-range bg-neutral-200 dark:bg-neutral-700"
        />
      </div>

      <button
        type="button"
        disabled={!canDelete}
        onClick={onDelete}
        aria-label={`스톱 ${index + 1} 삭제`}
        className="w-8 h-8 rounded-md inline-flex items-center justify-center text-neutral-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-neutral-100 dark:hover:bg-[#23262C] disabled:opacity-25 disabled:cursor-not-allowed cursor-pointer shrink-0 transition-colors"
      >
        <Trash2 className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
