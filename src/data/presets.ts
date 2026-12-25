import { GradientState, HarmonyMode, VisionMode } from '../types/color';

export const HARMONY_MODES: { value: HarmonyMode; label: string; description: string }[] = [
  { value: 'balanced', label: '균형 조화', description: '어두운 앵커, 메인 컬러, 밝은 배경이 자연스럽게 배분됩니다.' },
  { value: 'analogous', label: '유사색', description: '색상환에서 인접한 색을 조합해 차분한 흐름을 만듭니다.' },
  { value: 'complementary', label: '보색', description: '반대편 색을 대비시켜 시선을 끄는 포인트를 형성합니다.' },
  { value: 'triadic', label: '삼각 배색', description: '120° 간격의 세 가지 축으로 생동감 있는 구성을 만듭니다.' },
  { value: 'split', label: '분할 보색', description: '보색 양옆의 색을 활용해 부드러운 대비를 줍니다.' },
  { value: 'monochromatic', label: '단색 명암', description: '하나의 색상에서 명도와 채도만 변형해 통일감을 높입니다.' },
  { value: 'pastel', label: '파스텔', description: '높은 명도의 부드러운 톤으로 친근한 화면에 어울립니다.' },
  { value: 'deep', label: '딥 톤', description: '낮은 명도의 묵직한 색감으로 다크모드와 고급 브랜드에 적합합니다.' },
];

export const VISION_MODES: { value: VisionMode; label: string }[] = [
  { value: 'normal', label: '일반 시각' },
  { value: 'protanopia', label: '적색맹' },
  { value: 'deuteranopia', label: '녹색맹' },
  { value: 'tritanopia', label: '청색맹' },
];

export interface CuratedPalette {
  id: string;
  name: string;
  category: string;
  colors: string[];
}

export const CURATED_PALETTES: CuratedPalette[] = [
  {
    id: 'curated-slate-cobalt',
    name: '스튜디오 코발트',
    category: '프로덕트 · SaaS',
    colors: ['#111827', '#1E3A8A', '#2563EB', '#93C5FD', '#F1F5F9'],
  },
  {
    id: 'curated-nordic-pine',
    name: '노르딕 파인',
    category: '에디토리얼 · 아키텍처',
    colors: ['#14281D', '#2D5A43', '#6A937D', '#C9D6CD', '#F4F6F4'],
  },
  {
    id: 'curated-warm-stone',
    name: '모던 스톤',
    category: '브랜딩 · 라이프스타일',
    colors: ['#262320', '#5A5047', '#A29282', '#DDD5CC', '#F6F4F1'],
  },
  {
    id: 'curated-sea-glass',
    name: '딥 오션 글라스',
    category: '핀테크 · 대시보드',
    colors: ['#0C2434', '#16526A', '#2B8FA3', '#8CCAD3', '#EDF5F6'],
  },
  {
    id: 'curated-autumn-ink',
    name: '어텀 잉크',
    category: '매거진 · 콘텐츠',
    colors: ['#1E1B18', '#7C3221', '#C85A32', '#E5B28B', '#F7F1EB'],
  },
  {
    id: 'curated-botanical-sage',
    name: '보태니컬 세이지',
    category: '웰니스 · 코스메틱',
    colors: ['#2B3328', '#5B6C54', '#94A68B', '#D5DDD0', '#F5F7F3'],
  },
  {
    id: 'curated-midnight-amber',
    name: '미드나잇 앰버',
    category: '다크모드 · 개발툴',
    colors: ['#0F172A', '#1E293B', '#475569', '#D97706', '#FDE68A'],
  },
  {
    id: 'curated-ink-crimson',
    name: '그래파이트 크림슨',
    category: '스포츠 · 미디어',
    colors: ['#171717', '#404040', '#B91C1C', '#F87171', '#F5F5F5'],
  },
];

export type GradientPresetCategory = 'all' | 'dawn' | 'ocean' | 'forest' | 'mono' | 'warm';

export interface CuratedGradient {
  id: string;
  name: string;
  category: Exclude<GradientPresetCategory, 'all'>;
  categoryLabel: string;
  gradient: GradientState;
}

export const GRADIENT_CATEGORIES: { value: GradientPresetCategory; label: string }[] = [
  { value: 'all', label: '전체' },
  { value: 'dawn', label: '새벽 · 노을' },
  { value: 'ocean', label: '오션 · 스카이' },
  { value: 'forest', label: '포레스트' },
  { value: 'warm', label: '웜 뉴트럴' },
  { value: 'mono', label: '모노톤' },
];

export const CURATED_GRADIENTS: CuratedGradient[] = [
  {
    id: 'grad-coastal-dawn',
    name: '코스탈 던',
    category: 'ocean',
    categoryLabel: '오션 · 스카이',
    gradient: {
      type: 'linear',
      angle: 135,
      radialShape: 'circle',
      radialPosition: 'center',
      repeating: false,
      grain: false,
      stops: [
        { id: 'cd-1', hex: '#0F2A47', position: 0, opacity: 1 },
        { id: 'cd-2', hex: '#2B6CB0', position: 52, opacity: 1 },
        { id: 'cd-3', hex: '#90CDF4', position: 100, opacity: 1 },
      ],
    },
  },
  {
    id: 'grad-amber-horizon',
    name: '앰버 호라이즌',
    category: 'dawn',
    categoryLabel: '새벽 · 노을',
    gradient: {
      type: 'linear',
      angle: 120,
      radialShape: 'circle',
      radialPosition: 'center',
      repeating: false,
      grain: false,
      stops: [
        { id: 'ah-1', hex: '#3B1D36', position: 0, opacity: 1 },
        { id: 'ah-2', hex: '#C05640', position: 55, opacity: 1 },
        { id: 'ah-3', hex: '#F3C98B', position: 100, opacity: 1 },
      ],
    },
  },
  {
    id: 'grad-alpine-mist',
    name: '알파인 미스트',
    category: 'forest',
    categoryLabel: '포레스트',
    gradient: {
      type: 'linear',
      angle: 145,
      radialShape: 'circle',
      radialPosition: 'center',
      repeating: false,
      grain: false,
      stops: [
        { id: 'am-1', hex: '#133128', position: 0, opacity: 1 },
        { id: 'am-2', hex: '#2D6A5B', position: 50, opacity: 1 },
        { id: 'am-3', hex: '#A7D7C5', position: 100, opacity: 1 },
      ],
    },
  },
  {
    id: 'grad-soft-linen',
    name: '소프트 리넨',
    category: 'warm',
    categoryLabel: '웜 뉴트럴',
    gradient: {
      type: 'linear',
      angle: 160,
      radialShape: 'circle',
      radialPosition: 'center',
      repeating: false,
      grain: false,
      stops: [
        { id: 'sl-1', hex: '#E6DDD3', position: 0, opacity: 1 },
        { id: 'sl-2', hex: '#F4EFE9', position: 50, opacity: 1 },
        { id: 'sl-3', hex: '#D8C8B8', position: 100, opacity: 1 },
      ],
    },
  },
  {
    id: 'grad-graphite-beam',
    name: '그래파이트 빔',
    category: 'mono',
    categoryLabel: '모노톤',
    gradient: {
      type: 'linear',
      angle: 135,
      radialShape: 'circle',
      radialPosition: 'center',
      repeating: false,
      grain: false,
      stops: [
        { id: 'gb-1', hex: '#0E0F12', position: 0, opacity: 1 },
        { id: 'gb-2', hex: '#2A2D34', position: 55, opacity: 1 },
        { id: 'gb-3', hex: '#5B616E', position: 100, opacity: 1 },
      ],
    },
  },
  {
    id: 'grad-sunset-terrace',
    name: '선셋 테라스',
    category: 'dawn',
    categoryLabel: '새벽 · 노을',
    gradient: {
      type: 'linear',
      angle: 105,
      radialShape: 'circle',
      radialPosition: 'center',
      repeating: false,
      grain: false,
      stops: [
        { id: 'st-1', hex: '#8E3B46', position: 0, opacity: 1 },
        { id: 'st-2', hex: '#E07A5F', position: 48, opacity: 1 },
        { id: 'st-3', hex: '#F2CC8F', position: 100, opacity: 1 },
      ],
    },
  },
  {
    id: 'grad-arctic-radial',
    name: '아크틱 라디얼',
    category: 'ocean',
    categoryLabel: '오션 · 스카이',
    gradient: {
      type: 'radial',
      angle: 90,
      radialShape: 'ellipse',
      radialPosition: 'top left',
      repeating: false,
      grain: false,
      stops: [
        { id: 'ar-1', hex: '#7DD3FC', position: 0, opacity: 1 },
        { id: 'ar-2', hex: '#0369A1', position: 52, opacity: 1 },
        { id: 'ar-3', hex: '#082F49', position: 100, opacity: 1 },
      ],
    },
  },
  {
    id: 'grad-moss-shadow',
    name: '모스 섀도우',
    category: 'forest',
    categoryLabel: '포레스트',
    gradient: {
      type: 'linear',
      angle: 130,
      radialShape: 'circle',
      radialPosition: 'center',
      repeating: false,
      grain: false,
      stops: [
        { id: 'ms-1', hex: '#283618', position: 0, opacity: 1 },
        { id: 'ms-2', hex: '#606C38', position: 55, opacity: 1 },
        { id: 'ms-3', hex: '#DDE5B6', position: 100, opacity: 1 },
      ],
    },
  },
  {
    id: 'grad-sand-copper',
    name: '샌드 코퍼',
    category: 'warm',
    categoryLabel: '웜 뉴트럴',
    gradient: {
      type: 'linear',
      angle: 135,
      radialShape: 'circle',
      radialPosition: 'center',
      repeating: false,
      grain: false,
      stops: [
        { id: 'sc-1', hex: '#3D2C26', position: 0, opacity: 1 },
        { id: 'sc-2', hex: '#8F5B42', position: 52, opacity: 1 },
        { id: 'sc-3', hex: '#E3C3AD', position: 100, opacity: 1 },
      ],
    },
  },
  {
    id: 'grad-silver-studio',
    name: '실버 스튜디오',
    category: 'mono',
    categoryLabel: '모노톤',
    gradient: {
      type: 'linear',
      angle: 150,
      radialShape: 'circle',
      radialPosition: 'center',
      repeating: false,
      grain: false,
      stops: [
        { id: 'ss-1', hex: '#F3F4F6', position: 0, opacity: 1 },
        { id: 'ss-2', hex: '#D1D5DB', position: 58, opacity: 1 },
        { id: 'ss-3', hex: '#9CA3AF', position: 100, opacity: 1 },
      ],
    },
  },
  {
    id: 'grad-prism-conic',
    name: '코닉 스펙트럼',
    category: 'ocean',
    categoryLabel: '오션 · 스카이',
    gradient: {
      type: 'conic',
      angle: 180,
      radialShape: 'circle',
      radialPosition: 'center',
      repeating: false,
      grain: false,
      stops: [
        { id: 'pc-1', hex: '#0F172A', position: 0, opacity: 1 },
        { id: 'pc-2', hex: '#0284C7', position: 38, opacity: 1 },
        { id: 'pc-3', hex: '#93C5FD', position: 68, opacity: 1 },
        { id: 'pc-4', hex: '#0F172A', position: 100, opacity: 1 },
      ],
    },
  },
  {
    id: 'grad-dusk-rose',
    name: '더스크 로즈',
    category: 'dawn',
    categoryLabel: '새벽 · 노을',
    gradient: {
      type: 'linear',
      angle: 128,
      radialShape: 'circle',
      radialPosition: 'center',
      repeating: false,
      grain: false,
      stops: [
        { id: 'dr-1', hex: '#2B2338', position: 0, opacity: 1 },
        { id: 'dr-2', hex: '#7A4D6D', position: 50, opacity: 1 },
        { id: 'dr-3', hex: '#E4B8C1', position: 100, opacity: 1 },
      ],
    },
  },
];

export const INITIAL_PALETTE = ['#111827', '#1D4ED8', '#3B82F6', '#93C5FD', '#EFF3F8'];
