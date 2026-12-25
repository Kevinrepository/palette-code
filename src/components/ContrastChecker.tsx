import { useMemo, useState } from 'react';
import { ArrowLeftRight, Check, Copy, Wand2, X } from 'lucide-react';
import {
  getContrastRatio,
  getRelativeLuminance,
  hexToHsl,
  hslToHex,
  normalizeHex,
} from '../utils/colorMath';

interface ContrastCheckerProps {
  paletteColors: string[];
  onCopy: (text: string, label: string) => Promise<boolean>;
}

function suggestAccessibleForeground(fgHex: string, bgHex: string, targetRatio: number): string {
  const bgLum = getRelativeLuminance(bgHex);
  const hsl = hexToHsl(fgHex);
  const goDarker = bgLum > 0.35;

  let bestHex = fgHex;
  for (let step = 0; step <= 100; step++) {
    const nextL = goDarker
      ? Math.max(0, hsl.l - step)
      : Math.min(100, hsl.l + step);
    const candidate = hslToHex({ ...hsl, l: nextL });
    if (getContrastRatio(candidate, bgHex) >= targetRatio) {
      return candidate;
    }
    bestHex = candidate;
  }

  // Fallback to pure dark or pure light if hue cannot reach target
  const darkAlt = '#0B0C0E';
  const lightAlt = '#FFFFFF';
  return getContrastRatio(darkAlt, bgHex) >= getContrastRatio(lightAlt, bgHex)
    ? darkAlt
    : lightAlt || bestHex;
}

export function ContrastChecker({ paletteColors, onCopy }: ContrastCheckerProps) {
  const [foreground, setForeground] = useState('#17181B');
  const [background, setBackground] = useState('#F7F7F5');
  const [fgDraft, setFgDraft] = useState('#17181B');
  const [bgDraft, setBgDraft] = useState('#F7F7F5');
  const [copiedCss, setCopiedCss] = useState(false);

  const ratio = useMemo(
    () => getContrastRatio(foreground, background),
    [foreground, background],
  );

  const checks = useMemo(
    () => [
      { id: 'aa-normal', label: '일반 텍스트 (AA)', requirement: '4.5:1 이상', pass: ratio >= 4.5 },
      { id: 'aaa-normal', label: '일반 텍스트 (AAA)', requirement: '7.0:1 이상', pass: ratio >= 7.0 },
      { id: 'aa-large', label: '큰 텍스트 (AA)', requirement: '3.0:1 이상', pass: ratio >= 3.0 },
      { id: 'aaa-large', label: '큰 텍스트 (AAA)', requirement: '4.5:1 이상', pass: ratio >= 4.5 },
      { id: 'ui-comp', label: 'UI 요소 · 아이콘 경계', requirement: '3.0:1 이상', pass: ratio >= 3.0 },
    ],
    [ratio],
  );

  const cssPair = `color: ${foreground};\nbackground-color: ${background};`;

  const applyFg = (hex: string) => {
    setForeground(hex);
    setFgDraft(hex);
  };

  const applyBg = (hex: string) => {
    setBackground(hex);
    setBgDraft(hex);
  };

  const handleSwap = () => {
    const oldFg = foreground;
    const oldBg = background;
    applyFg(oldBg);
    applyBg(oldFg);
  };

  const handleAutoFix = (target: 4.5 | 7.0) => {
    const adjusted = suggestAccessibleForeground(foreground, background, target);
    applyFg(adjusted);
  };

  const handleCopyPair = async () => {
    const ok = await onCopy(cssPair, '전경·배경 CSS 코드 복사됨');
    if (ok) {
      setCopiedCss(true);
      window.setTimeout(() => setCopiedCss(false), 1300);
    }
  };

  return (
    <div className="space-y-8">
      {/* Main Interactive Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Controls & Score */}
        <div className="lg:col-span-5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1B1D22] p-5 sm:p-6 space-y-6">
          {/* Ratio Readout */}
          <div className="pb-5 border-b border-neutral-200/80 dark:border-neutral-800 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                현재 명도 대비 비율
              </p>
              <div className="font-mono text-4xl sm:text-5xl font-semibold tabular-nums tracking-tight text-[#17181B] dark:text-[#F2F3F5] mt-1">
                {ratio.toFixed(2)}:1
              </div>
            </div>
            <div className="text-right">
              <span
                className={`text-xs font-semibold ${
                  ratio >= 7
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : ratio >= 4.5
                      ? 'text-blue-700 dark:text-blue-400'
                      : ratio >= 3
                        ? 'text-amber-700 dark:text-amber-400'
                        : 'text-red-600 dark:text-red-400'
                }`}
              >
                {ratio >= 7
                  ? 'AAA 매우 우수'
                  : ratio >= 4.5
                    ? 'AA 본문 적합'
                    : ratio >= 3
                      ? '큰 글씨만 적합'
                      : '가독성 미달'}
              </span>
            </div>
          </div>

          {/* Foreground & Background Pickers */}
          <div className="space-y-4">
            <div className="flex items-end gap-3">
              <label className="flex-1 space-y-1.5">
                <span className="text-xs font-medium text-neutral-600 dark:text-neutral-400">
                  글자색 (Foreground)
                </span>
                <div className="flex items-center gap-2 h-11 px-2.5 rounded-lg bg-[#FAF9F7] dark:bg-[#141619] border border-neutral-200 dark:border-neutral-700">
                  <input
                    type="color"
                    value={foreground}
                    aria-label="글자색 선택"
                    onChange={(e) => applyFg(e.target.value.toUpperCase())}
                    className="w-7 h-7 rounded border-0 bg-transparent cursor-pointer shrink-0 p-0"
                  />
                  <input
                    type="text"
                    value={fgDraft}
                    onChange={(e) => {
                      setFgDraft(e.target.value);
                      const norm = normalizeHex(e.target.value);
                      if (norm) setForeground(norm);
                    }}
                    onBlur={() => setFgDraft(foreground)}
                    className="w-full bg-transparent font-mono text-sm uppercase tabular-nums text-[#17181B] dark:text-[#F2F3F5] focus:outline-none"
                  />
                </div>
              </label>

              <button
                type="button"
                onClick={handleSwap}
                title="글자색과 배경색 바꾸기"
                aria-label="글자색과 배경색 전환"
                className="h-11 w-11 rounded-lg inline-flex items-center justify-center border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-[#1B1D22] text-neutral-700 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-[#23262C] transition-colors shrink-0 cursor-pointer"
              >
                <ArrowLeftRight className="w-4 h-4" />
              </button>

              <label className="flex-1 space-y-1.5">
                <span className="text-xs font-medium text-neutral-600 dark:text-neutral-400">
                  배경색 (Background)
                </span>
                <div className="flex items-center gap-2 h-11 px-2.5 rounded-lg bg-[#FAF9F7] dark:bg-[#141619] border border-neutral-200 dark:border-neutral-700">
                  <input
                    type="color"
                    value={background}
                    aria-label="배경색 선택"
                    onChange={(e) => applyBg(e.target.value.toUpperCase())}
                    className="w-7 h-7 rounded border-0 bg-transparent cursor-pointer shrink-0 p-0"
                  />
                  <input
                    type="text"
                    value={bgDraft}
                    onChange={(e) => {
                      setBgDraft(e.target.value);
                      const norm = normalizeHex(e.target.value);
                      if (norm) setBackground(norm);
                    }}
                    onBlur={() => setBgDraft(background)}
                    className="w-full bg-transparent font-mono text-sm uppercase tabular-nums text-[#17181B] dark:text-[#F2F3F5] focus:outline-none"
                  />
                </div>
              </label>
            </div>

            {/* Auto-fix buttons when below threshold */}
            <div className="flex flex-wrap gap-2">
              {ratio < 4.5 && (
                <button
                  type="button"
                  onClick={() => handleAutoFix(4.5)}
                  className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg text-xs font-semibold bg-[#17181B] text-white dark:bg-[#F2F3F5] dark:text-[#111214] hover:opacity-90 transition-opacity cursor-pointer"
                >
                  <Wand2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>AA 기준(4.5:1) 자동 보정</span>
                </button>
              )}
              {ratio < 7.0 && (
                <button
                  type="button"
                  onClick={() => handleAutoFix(7.0)}
                  className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg text-xs font-medium border border-neutral-200 dark:border-neutral-700 text-[#17181B] dark:text-[#F2F3F5] hover:bg-neutral-50 dark:hover:bg-[#23262C] transition-colors cursor-pointer"
                >
                  <Wand2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>AAA 기준(7.0:1) 자동 보정</span>
                </button>
              )}
            </div>
          </div>

          {/* Quick Pick from Active Palette */}
          {paletteColors.length > 0 && (
            <div className="space-y-2.5 pt-4 border-t border-neutral-200/80 dark:border-neutral-800">
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                현재 팔레트에서 빠르게 적용 (클릭: 글자색 · 우클릭: 배경색)
              </p>
              <div className="flex flex-wrap gap-2">
                {paletteColors.map((hex, i) => (
                  <button
                    key={`${hex}-${i}`}
                    type="button"
                    onClick={() => applyFg(hex)}
                    onContextMenu={(e) => {
                      e.preventDefault();
                      applyBg(hex);
                    }}
                    title={`${hex} (클릭: 글자색, 우클릭: 배경색)`}
                    className="w-9 h-9 rounded-lg border border-black/15 dark:border-white/15 cursor-pointer hover:scale-105 transition-transform"
                    style={{ backgroundColor: hex }}
                    aria-label={`${hex} 글자색으로 선택`}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Copy CSS */}
          <div className="pt-4 border-t border-neutral-200/80 dark:border-neutral-800 flex items-center justify-between gap-3">
            <pre className="font-mono text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed truncate">
              {`color: ${foreground}; background: ${background};`}
            </pre>
            <button
              type="button"
              onClick={handleCopyPair}
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg text-xs font-semibold bg-[#17181B] text-white dark:bg-[#F2F3F5] dark:text-[#111214] hover:opacity-90 shrink-0 cursor-pointer"
            >
              {copiedCss ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>복사됨</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>CSS 복사</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right: Live Preview + WCAG Checklist Table */}
        <div className="lg:col-span-7 space-y-6">
          <div
            className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-6 sm:p-8 space-y-5 transition-colors duration-200"
            style={{ backgroundColor: background, color: foreground }}
          >
            <p className="text-xs font-medium opacity-80">실제 가독성 미리보기</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold leading-snug">
              작은 본문과 큰 제목이 모두 선명하게 읽히나요?
            </h2>
            <p className="text-[15px] leading-relaxed max-w-2xl">
              웹 접근성 기준(WCAG 2.1)은 사용자가 밝은 야외 화면이나 어두운 실내에서도 텍스트를 무리 없이 읽을 수 있도록 최소한의 휘도 차이를 정의합니다. 이 문장은 15px 일반 본문 크기 예시입니다.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <span
                className="px-4 py-2 rounded-lg text-xs font-semibold border"
                style={{ borderColor: foreground }}
              >
                윤곽선 버튼 예시
              </span>
              <span
                className="px-4 py-2 rounded-lg text-xs font-semibold"
                style={{ backgroundColor: foreground, color: background }}
              >
                반전 버튼 예시
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1B1D22] overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-neutral-200 dark:border-neutral-800 text-xs font-medium text-neutral-500 dark:text-neutral-400">
                  <th className="py-3 px-5">검사 항목</th>
                  <th className="py-3 px-5">통과 기준</th>
                  <th className="py-3 px-5 text-right">판정</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200/70 dark:divide-neutral-800/70 text-sm">
                {checks.map((item) => (
                  <tr key={item.id}>
                    <td className="py-3.5 px-5 font-medium text-[#17181B] dark:text-[#F2F3F5]">
                      {item.label}
                    </td>
                    <td className="py-3.5 px-5 font-mono text-xs text-neutral-500 dark:text-neutral-400 tabular-nums">
                      {item.requirement}
                    </td>
                    <td className="py-3.5 px-5 text-right">
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-semibold ${
                          item.pass
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-red-600 dark:text-red-400'
                        }`}
                      >
                        {item.pass ? (
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <X className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span>{item.pass ? '통과' : '미달'}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Unique Practical Tips for Contrast Page */}
      <section className="pt-8 border-t border-neutral-200 dark:border-neutral-800 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="space-y-2">
          <h3 className="font-display text-base font-bold text-[#17181B] dark:text-[#F2F3F5]">
            01. 본문 링크와 버튼 경계
          </h3>
          <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
            링크는 본문 글자와 3:1 이상 대비되거나 밑줄이 있어야 색각 이상 사용자도 클릭 가능한 요소임을 즉시 인지할 수 있습니다.
          </p>
        </div>
        <div className="space-y-2">
          <h3 className="font-display text-base font-bold text-[#17181B] dark:text-[#F2F3F5]">
            02. 플레이스홀더 텍스트 주의
          </h3>
          <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
            입력창의 안내 문구를 지나치게 연한 회색으로 두면 읽기 어렵습니다. 최소 4.5:1에 가깝게 유지하거나 별도 라벨을 밖에 두세요.
          </p>
        </div>
        <div className="space-y-2">
          <h3 className="font-display text-base font-bold text-[#17181B] dark:text-[#F2F3F5]">
            03. 사진·그라데이션 위 텍스트
          </h3>
          <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
            배경이 변하는 이미지나 그라데이션 위에 글자를 올릴 때는 가장 불리한(명도 차가 작은) 지점의 색상을 기준으로 대비를 검사해야 안전합니다.
          </p>
        </div>
      </section>
    </div>
  );
}
