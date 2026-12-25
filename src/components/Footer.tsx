import { LegalModalType, MainTab } from '../types/color';
import { routeToPath } from '../utils/seo';

interface FooterProps {
  onNavigate: (route: MainTab) => void;
  onOpenLegal: (type: Exclude<LegalModalType, null>) => void;
}

const TOOL_LINKS: { route: MainTab; label: string }[] = [
  { route: 'palette', label: '색상 팔레트 생성기' },
  { route: 'gradient', label: 'CSS 그라데이션 생성기' },
  { route: 'contrast', label: 'WCAG 명도 대비 검사기' },
  { route: 'guide', label: '실무 컬러 가이드' },
];

export function Footer({ onNavigate, onOpenLegal }: FooterProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, route: MainTab) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="mt-20 border-t border-neutral-200 dark:border-neutral-800 bg-white/60 dark:bg-[#141619]/70">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 sm:grid-cols-12 gap-8">
        <div className="sm:col-span-5 space-y-2">
          <a
            href="/"
            onClick={(e) => handleLink(e, 'palette')}
            className="font-display text-base font-bold text-[#17181B] dark:text-[#F2F3F5] inline-block"
          >
            TintGrid
          </a>
          <p className="text-xs leading-relaxed text-neutral-500 dark:text-neutral-400 max-w-sm">
            디자이너와 프론트엔드 개발자를 위한 무료 색상 팔레트, CSS 그라데이션, 웹 접근성 명도 대비 스튜디오.
          </p>
          <p className="text-xs text-neutral-400 dark:text-neutral-500 pt-1">
            © 2026 TintGrid
          </p>
        </div>

        <nav aria-label="주요 도구" className="sm:col-span-4 space-y-2.5">
          <p className="text-xs font-semibold text-[#17181B] dark:text-[#F2F3F5]">
            도구 및 가이드
          </p>
          <ul className="space-y-2 text-xs text-neutral-600 dark:text-neutral-400">
            {TOOL_LINKS.map((item) => (
              <li key={item.route}>
                <a
                  href={routeToPath(item.route)}
                  onClick={(e) => handleLink(e, item.route)}
                  className="hover:text-[#17181B] dark:hover:text-[#F2F3F5] transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="사이트 정보" className="sm:col-span-3 space-y-2.5">
          <p className="text-xs font-semibold text-[#17181B] dark:text-[#F2F3F5]">
            안내 및 정책
          </p>
          <ul className="space-y-2 text-xs text-neutral-600 dark:text-neutral-400">
            <li>
              <button
                type="button"
                onClick={() => onOpenLegal('about')}
                className="hover:text-[#17181B] dark:hover:text-[#F2F3F5] transition-colors cursor-pointer"
              >
                서비스 소개
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onOpenLegal('privacy')}
                className="hover:text-[#17181B] dark:hover:text-[#F2F3F5] transition-colors cursor-pointer"
              >
                개인정보처리방침
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onOpenLegal('terms')}
                className="hover:text-[#17181B] dark:hover:text-[#F2F3F5] transition-colors cursor-pointer"
              >
                이용약관
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
