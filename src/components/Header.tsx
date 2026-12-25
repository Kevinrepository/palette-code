import { Moon, Sun } from 'lucide-react';
import { MainTab } from '../types/color';

interface HeaderProps {
  activeTab: MainTab;
  onSelectTab: (tab: MainTab) => void;
  onScrollToSection: (sectionId: string) => void;
  savedCount: number;
  isDark: boolean;
  onToggleTheme: () => void;
}

export function Header({
  activeTab,
  onSelectTab,
  onScrollToSection,
  savedCount,
  isDark,
  onToggleTheme,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 h-16 bg-[#F7F7F5]/90 dark:bg-[#111214]/90 backdrop-blur-md border-b border-neutral-200/80 dark:border-neutral-800/80">
      <div className="max-w-[1280px] mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element brand wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onSelectTab('palette');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-display text-lg font-bold tracking-tight text-[#17181B] dark:text-[#F2F3F5] whitespace-nowrap shrink-0"
        >
          TintGrid
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="주요 메뉴"
          className="hidden md:flex items-center gap-6 text-sm font-medium"
        >
          <button
            type="button"
            onClick={() => {
              onSelectTab('palette');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b ${
              activeTab === 'palette'
                ? 'text-[#17181B] dark:text-[#F2F3F5] border-[#17181B] dark:border-[#F2F3F5]'
                : 'text-neutral-500 dark:text-neutral-400 border-transparent hover:text-[#17181B] dark:hover:text-[#F2F3F5]'
            }`}
          >
            팔레트
          </button>
          <button
            type="button"
            onClick={() => {
              onSelectTab('gradient');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b ${
              activeTab === 'gradient'
                ? 'text-[#17181B] dark:text-[#F2F3F5] border-[#17181B] dark:border-[#F2F3F5]'
                : 'text-neutral-500 dark:text-neutral-400 border-transparent hover:text-[#17181B] dark:hover:text-[#F2F3F5]'
            }`}
          >
            그라데이션
          </button>
          <button
            type="button"
            onClick={() => {
              onSelectTab('saved');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b ${
              activeTab === 'saved'
                ? 'text-[#17181B] dark:text-[#F2F3F5] border-[#17181B] dark:border-[#F2F3F5]'
                : 'text-neutral-500 dark:text-neutral-400 border-transparent hover:text-[#17181B] dark:hover:text-[#F2F3F5]'
            }`}
          >
            저장함{savedCount > 0 ? ` (${savedCount})` : ''}
          </button>
          <button
            type="button"
            onClick={() => onScrollToSection('color-guide')}
            className="py-1 text-neutral-500 dark:text-neutral-400 hover:text-[#17181B] dark:hover:text-[#F2F3F5] border-b border-transparent whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            컬러 가이드
          </button>
          <button
            type="button"
            onClick={() => onScrollToSection('faq')}
            className="py-1 text-neutral-500 dark:text-neutral-400 hover:text-[#17181B] dark:hover:text-[#F2F3F5] border-b border-transparent whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            FAQ
          </button>
        </nav>

        {/* Zone 3: 1 primary action (Light/Dark theme switch) */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? '라이트 모드로 전환' : '다크 모드로 전환'}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium bg-white dark:bg-[#1B1D22] text-[#17181B] dark:text-[#F2F3F5] border border-neutral-200 dark:border-neutral-700/80 hover:bg-neutral-50 dark:hover:bg-[#23262C] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[38px]"
          >
            {isDark ? (
              <>
                <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                <span>라이트</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>다크</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
