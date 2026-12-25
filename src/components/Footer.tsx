import { LegalModalType } from '../types/color';

interface FooterProps {
  onOpenLegal: (type: Exclude<LegalModalType, null>) => void;
}

export function Footer({ onOpenLegal }: FooterProps) {
  return (
    <footer className="mt-20 border-t border-neutral-200 dark:border-neutral-800 bg-white/50 dark:bg-[#141619]/60">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="font-display text-base font-bold text-[#17181B] dark:text-[#F2F3F5]">
            TintGrid
          </div>
          <p className="text-xs text-neutral-500 dark:text-neutral-400">
            색상 팔레트 &amp; CSS 그라데이션 생성기 · © 2026 TintGrid
          </p>
        </div>

        <nav
          aria-label="사이트 정보"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-neutral-600 dark:text-neutral-400"
        >
          <button
            type="button"
            onClick={() => onOpenLegal('about')}
            className="hover:text-[#17181B] dark:hover:text-[#F2F3F5] transition-colors cursor-pointer"
          >
            서비스 소개
          </button>
          <button
            type="button"
            onClick={() => onOpenLegal('privacy')}
            className="hover:text-[#17181B] dark:hover:text-[#F2F3F5] transition-colors cursor-pointer"
          >
            개인정보처리방침
          </button>
          <button
            type="button"
            onClick={() => onOpenLegal('terms')}
            className="hover:text-[#17181B] dark:hover:text-[#F2F3F5] transition-colors cursor-pointer"
          >
            이용약관
          </button>
        </nav>
      </div>
    </footer>
  );
}
