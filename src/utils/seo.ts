import { AppRoute } from '../types/color';

interface RouteSeoMeta {
  title: string;
  description: string;
  robots: string;
  canonicalPath: string;
}

export const ROUTE_SEO: Record<AppRoute, RouteSeoMeta> = {
  palette: {
    title: 'TintGrid – 색상 팔레트 & CSS 그라데이션 생성기',
    description:
      '무료 색상 팔레트 생성기와 조화 규칙 도구. HEX·RGB·HSL·OKLCH 변환, 색각 이상 시뮬레이션, Tailwind v4 및 CSS 변수 원클릭 복사를 지원합니다.',
    robots: 'index, follow',
    canonicalPath: '/',
  },
  gradient: {
    title: 'CSS 그라데이션 생성기 – Linear·Radial·Conic | TintGrid',
    description:
      '선형·원형·원뿔 CSS 그라데이션을 실시간으로 편집하고 폴백 색상 포함 CSS·Tailwind 코드와 고해상도 PNG 배경 이미지로 바로 저장하세요.',
    robots: 'index, follow',
    canonicalPath: '/gradient',
  },
  contrast: {
    title: 'WCAG 명도 대비 검사기 – AA·AAA 접근성 확인 | TintGrid',
    description:
      '전경색과 배경색의 WCAG 2.1 명도 대비 비율을 실시간으로 계산하고, 기준 통과 추천 색상 자동 보정과 텍스트 가독성 미리보기를 제공합니다.',
    robots: 'index, follow',
    canonicalPath: '/contrast',
  },
  guide: {
    title: '컬러 디자인 가이드 – 배색 이론·다크모드·CSS | TintGrid',
    description:
      '60-30-10 배색 비율, WCAG 명도 대비 기준, 다크모드 표면 설계, OKLCH 색공간, 그라데이션 밴딩 완화 등 실무 컬러 디자인 아티클을 제공합니다.',
    robots: 'index, follow',
    canonicalPath: '/guide',
  },
  saved: {
    title: '저장한 컬렉션 | TintGrid',
    description: '브라우저 로컬 저장소에 보관한 색상 팔레트와 CSS 그라데이션 컬렉션입니다.',
    robots: 'noindex, follow',
    canonicalPath: '/saved',
  },
  notfound: {
    title: '페이지를 찾을 수 없습니다 | TintGrid',
    description: '요청하신 경로를 찾을 수 없습니다. TintGrid의 주요 도구로 이동해 주세요.',
    robots: 'noindex, nofollow',
    canonicalPath: '/',
  },
};

export function pathToRoute(pathname: string): AppRoute {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  switch (normalized) {
    case '/':
    case '/palette':
      return 'palette';
    case '/gradient':
      return 'gradient';
    case '/contrast':
      return 'contrast';
    case '/guide':
      return 'guide';
    case '/saved':
      return 'saved';
    default:
      return 'notfound';
  }
}

export function routeToPath(route: AppRoute): string {
  switch (route) {
    case 'palette':
    case 'notfound':
      return '/';
    case 'gradient':
      return '/gradient';
    case 'contrast':
      return '/contrast';
    case 'guide':
      return '/guide';
    case 'saved':
      return '/saved';
  }
}

export function applyRouteSeo(route: AppRoute, customTitle?: string): void {
  const meta = ROUTE_SEO[route];
  const finalTitle = customTitle ? `${customTitle} | TintGrid` : meta.title;
  document.title = finalTitle;

  const setMeta = (selector: string, attr: string, value: string) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute(attr, value);
  };

  setMeta('meta[name="description"]', 'content', meta.description);
  setMeta('meta[name="robots"]', 'content', meta.robots);
  setMeta('meta[property="og:title"]', 'content', finalTitle);
  setMeta('meta[property="og:description"]', 'content', meta.description);
  setMeta('meta[name="twitter:title"]', 'content', finalTitle);
  setMeta('meta[name="twitter:description"]', 'content', meta.description);

  const canonicalUrl = `${window.location.origin}${meta.canonicalPath}`;
  let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', canonicalUrl);
  setMeta('meta[property="og:url"]', 'content', canonicalUrl);
}
