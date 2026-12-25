import { useRef } from 'react';
import { Copy, Download, Trash2, Upload } from 'lucide-react';
import { GradientState, SavedGradient, SavedPalette } from '../types/color';
import { buildGradientValue } from '../utils/colorMath';

interface SavedLibraryProps {
  savedPalettes: SavedPalette[];
  savedGradients: SavedGradient[];
  onLoadPalette: (colors: string[]) => void;
  onDeletePalette: (id: string) => void;
  onLoadGradient: (gradient: GradientState) => void;
  onDeleteGradient: (id: string) => void;
  onGoToPalette: () => void;
  onGoToGradient: () => void;
  onExportBackup: () => void;
  onImportBackup: (file: File) => void;
  onCopy: (text: string, label: string) => Promise<boolean>;
}

function formatDate(iso: string): string {
  try {
    const d = new Date(iso);
    return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`;
  } catch {
    return '';
  }
}

export function SavedLibrary({
  savedPalettes,
  savedGradients,
  onLoadPalette,
  onDeletePalette,
  onLoadGradient,
  onDeleteGradient,
  onGoToPalette,
  onGoToGradient,
  onExportBackup,
  onImportBackup,
  onCopy,
}: SavedLibraryProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const totalCount = savedPalettes.length + savedGradients.length;

  return (
    <div className="space-y-10">
      {/* Header & JSON Backup Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-neutral-200 dark:border-neutral-800">
        <div>
          <h2 className="font-display text-xl font-bold text-[#17181B] dark:text-[#F2F3F5]">
            저장한 컬렉션 ({totalCount})
          </h2>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
            모든 항목은 현재 브라우저에만 안전하게 보관됩니다. 기기를 옮길 때는 JSON 백업을 이용하세요.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) onImportBackup(file);
              e.target.value = '';
            }}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg text-xs font-medium bg-white dark:bg-[#1B1D22] text-neutral-700 dark:text-neutral-200 border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-[#23262C] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Upload className="w-3.5 h-3.5" aria-hidden="true" />
            <span>JSON 불러오기</span>
          </button>
          <button
            type="button"
            disabled={totalCount === 0}
            onClick={onExportBackup}
            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg text-xs font-medium bg-white dark:bg-[#1B1D22] text-neutral-700 dark:text-neutral-200 border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-[#23262C] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>JSON 백업</span>
          </button>
        </div>
      </div>

      {/* Saved Palettes */}
      <section aria-label="저장한 팔레트" className="space-y-4">
        <h3 className="text-sm font-semibold text-[#17181B] dark:text-[#F2F3F5]">
          색상 팔레트 · {savedPalettes.length}개
        </h3>

        {savedPalettes.length === 0 ? (
          <div className="rounded-xl border border-dashed border-neutral-300 dark:border-neutral-700 p-8 text-center">
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              아직 저장한 색상 팔레트가 없습니다.
            </p>
            <button
              type="button"
              onClick={onGoToPalette}
              className="mt-4 h-9 px-4 rounded-lg text-xs font-semibold bg-[#17181B] text-white dark:bg-[#F2F3F5] dark:text-[#111214] cursor-pointer"
            >
              팔레트 만들러 가기
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {savedPalettes.map((palette) => (
              <div
                key={palette.id}
                className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1B1D22] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => onLoadPalette(palette.colors)}
                  className="w-full h-24 flex cursor-pointer"
                  aria-label={`${palette.name} 팔레트 열기`}
                >
                  {palette.colors.map((hex, i) => (
                    <span
                      key={`${palette.id}-${i}`}
                      className="flex-1 h-full"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </button>
                <div className="px-4 py-3 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onLoadPalette(palette.colors)}
                    className="text-left min-w-0 cursor-pointer"
                  >
                    <div className="text-sm font-semibold text-[#17181B] dark:text-[#F2F3F5] truncate">
                      {palette.name}
                    </div>
                    <div className="text-xs font-mono text-neutral-500 dark:text-neutral-400 mt-0.5 tabular-nums">
                      {palette.colors.length}색 · {formatDate(palette.createdAt)}
                    </div>
                  </button>
                  <div className="flex items-center gap-0.5 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        onCopy(
                          palette.colors.map((c, i) => `--color-${i + 1}: ${c};`).join('\n'),
                          `${palette.name} CSS 변수 복사됨`,
                        )
                      }
                      aria-label={`${palette.name} 복사`}
                      title="CSS 복사"
                      className="w-8 h-8 rounded-md inline-flex items-center justify-center text-neutral-500 hover:bg-neutral-100 dark:hover:bg-[#23262C] hover:text-[#17181B] dark:hover:text-[#F2F3F5] cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeletePalette(palette.id)}
                      aria-label={`${palette.name} 삭제`}
                      title="삭제"
                      className="w-8 h-8 rounded-md inline-flex items-center justify-center text-neutral-400 hover:bg-neutral-100 dark:hover:bg-[#23262C] hover:text-red-600 dark:hover:text-red-400 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Saved Gradients */}
      <section aria-label="저장한 그라데이션" className="space-y-4">
        <h3 className="text-sm font-semibold text-[#17181B] dark:text-[#F2F3F5]">
          CSS 그라데이션 · {savedGradients.length}개
        </h3>

        {savedGradients.length === 0 ? (
          <div className="rounded-xl border border-dashed border-neutral-300 dark:border-neutral-700 p-8 text-center">
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              아직 저장한 그라데이션이 없습니다.
            </p>
            <button
              type="button"
              onClick={onGoToGradient}
              className="mt-4 h-9 px-4 rounded-lg text-xs font-semibold bg-[#17181B] text-white dark:bg-[#F2F3F5] dark:text-[#111214] cursor-pointer"
            >
              그라데이션 만들러 가기
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {savedGradients.map((item) => {
              const value = buildGradientValue(item.gradient);
              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1B1D22] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => onLoadGradient(item.gradient)}
                    className="w-full h-28 block cursor-pointer"
                    style={{ backgroundImage: value }}
                    aria-label={`${item.name} 그라데이션 열기`}
                  />
                  <div className="px-4 py-3 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onLoadGradient(item.gradient)}
                      className="text-left min-w-0 cursor-pointer"
                    >
                      <div className="text-sm font-semibold text-[#17181B] dark:text-[#F2F3F5] truncate">
                        {item.name}
                      </div>
                      <div className="text-xs font-mono text-neutral-500 dark:text-neutral-400 mt-0.5 tabular-nums">
                        {item.gradient.type} · {formatDate(item.createdAt)}
                      </div>
                    </button>
                    <div className="flex items-center gap-0.5 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          onCopy(`background: ${value};`, `${item.name} CSS 복사됨`)
                        }
                        aria-label={`${item.name} CSS 복사`}
                        title="CSS 복사"
                        className="w-8 h-8 rounded-md inline-flex items-center justify-center text-neutral-500 hover:bg-neutral-100 dark:hover:bg-[#23262C] hover:text-[#17181B] dark:hover:text-[#F2F3F5] cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteGradient(item.id)}
                        aria-label={`${item.name} 삭제`}
                        title="삭제"
                        className="w-8 h-8 rounded-md inline-flex items-center justify-center text-neutral-400 hover:bg-neutral-100 dark:hover:bg-[#23262C] hover:text-red-600 dark:hover:text-red-400 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
