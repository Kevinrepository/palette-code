import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { AppRoute, MainTab } from '../types/color';
import { routeToPath } from '../utils/seo';

interface HeaderProps {
  activeRoute: AppRoute;
  onNavigate: (route: MainTab) => void;
  savedCount: number;
  isDark: boolean;
  onToggleTheme: () => void;
}

const NAV_ITEMS: { route: MainTab; label: string }[] = [
  { route: 'palette', label: '팔레트' },
  { route: 'gradient', label: '그라데이션' },
  { route: 'contrast', label: '명도 대비' },
  { route: 'guide', label: '컬러 가이드' },
  { route: 'saved', label: '저장함' },
];

export function Header({
  activeRoute,
  onNavigate,
  savedCount,
  isDark,
  onToggleTheme,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, route: MainTab) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-30 h-16 bg-[#F7F7F5]/95 dark:bg-[#111214]/95 backdrop-blur-md border-b border-neutral-200/80 dark:border-neutral-800/80">
      <div className="max-w-[1280px] mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element brand wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, 'palette')}
          className="font-display text-lg font-bold tracking-tight text-[#17181B] dark:text-[#F2F3F5] whitespace-nowrap shrink-0"
        >
          TintGrid
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="주요 메뉴"
          className="hidden md:flex items-center gap-6 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeRoute === item.route;
            const label =
              item.route === 'saved' && savedCount > 0
                ? `${item.label} (${savedCount})`
                : item.label;
            return (
              <a
                key={item.route}
                href={routeToPath(item.route)}
                onClick={(e) => handleLinkClick(e, item.route)}
                aria-current={isActive ? 'page' : undefined}
                className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b ${
                  isActive
                    ? 'text-[#17181B] dark:text-[#F2F3F5] border-[#17181B] dark:border-[#F2F3F5]'
                    : 'text-neutral-500 dark:text-neutral-400 border-transparent hover:text-[#17181B] dark:hover:text-[#F2F3F5]'
                }`}
              >
                {label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary action (Light/Dark theme toggle + mobile menu trigger) */}
        <div className="flex items-center gap-2 shrink-0">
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

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-[38px] h-[38px] rounded-lg bg-white dark:bg-[#1B1D22] text-[#17181B] dark:text-[#F2F3F5] border border-neutral-200 dark:border-neutral-700/80 cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <nav
          aria-label="모바일 메뉴"
          className="md:hidden bg-[#F7F7F5] dark:bg-[#111214] border-b border-neutral-200 dark:border-neutral-800 px-4 py-3 space-y-1 shadow-lg"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeRoute === item.route;
            const label =
              item.route === 'saved' && savedCount > 0
                ? `${item.label} (${savedCount})`
                : item.label;
            return (
              <a
                key={item.route}
                href={routeToPath(item.route)}
                onClick={(e) => handleLinkClick(e, item.route)}
                className={`block px-3 py-2.5 rounded-lg text-sm font-medium ${
                  isActive
                    ? 'bg-neutral-200/80 dark:bg-[#1F2228] text-[#17181B] dark:text-[#F2F3F5]'
                    : 'text-neutral-600 dark:text-neutral-400'
                }`}
              >
                {label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
