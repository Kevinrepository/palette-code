import { MainTab } from '../types/color';

export type GuideCategory = 'all' | 'theory' | 'accessibility' | 'css' | 'darkmode';

export interface GuideSectionBlock {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
  code?: string;
}

export interface GuideArticle {
  id: string;
  number: string;
  category: Exclude<GuideCategory, 'all'>;
  categoryLabel: string;
  title: string;
  summary: string;
  readingTime: string;
  updatedAt: string;
  swatches?: string[];
  sections: GuideSectionBlock[];
  relatedTool?: {
    label: string;
    route: MainTab;
    presetColors?: string[];
  };
}

export const GUIDE_CATEGORIES: { value: GuideCategory; label: string }[] = [
  { value: 'all', label: '전체' },
  { value: 'theory', label: '배색 이론' },
  { value: 'accessibility', label: '접근성' },
  { value: 'css', label: 'CSS 기술' },
  { value: 'darkmode', label: '다크모드' },
];

export const GUIDE_ARTICLES: GuideArticle[] = [
  {
    id: 'rule-60-30-10',
    number: '01',
    category: 'theory',
    categoryLabel: '배색 이론',
    title: '60-30-10 색상 배분 원칙과 실무 UI 적용법',
    summary:
      '화면이 산만해 보이는 가장 흔한 원인은 색의 개수가 아니라 면적 비율의 실패입니다. 중립 배경과 강조 색상을 명확히 분리하면 전환 버튼의 가시성이 높아집니다.',
    readingTime: '4분 읽기',
    updatedAt: '2026.12.25',
    swatches: ['#F7F7F5', '#1E293B', '#2563EB'],
    sections: [
      {
        heading: '왜 색상이 많아질수록 가독성이 떨어질까?',
        paragraphs: [
          '웹페이지의 모든 카드와 배너가 비슷한 채도로 경쟁하면 사용자는 어디를 먼저 읽어야 할지 판단하지 못합니다. 60-30-10 법칙은 인테리어 디자인에서 시작되었지만, 정보가 밀집된 대시보드와 서비스 랜딩 페이지에서 특히 효과적입니다.',
          '핵심은 세 가지 색을 기계적으로 나누는 것이 아니라, 시각적 무게가 큰 배경과 구조 요소를 조용하게 누르고 행동 유도 영역에만 채도를 집중하는 것입니다.',
        ],
      },
      {
        heading: '영역별 권장 역할표',
        paragraphs: ['실제 웹 서비스 화면을 구성할 때 각 비율이 담당하는 대표적인 UI 요소는 다음과 같습니다.'],
        table: {
          headers: ['비율', '권장 색상 성향', '적용 UI 요소'],
          rows: [
            ['60%', '채도 5% 미만의 중립 배경', '페이지 캔버스, 본문 바탕, 여백 영역'],
            ['30%', '배경과 명도 차가 작은 표면색', '카드 배경, 구분선, 내비게이션, 보조 텍스트'],
            ['10%', '명확한 대비를 갖는 브랜드 포인트', '주요 CTA 버튼, 활성 탭 표시, 핵심 링크'],
          ],
        },
      },
      {
        heading: 'CSS 변수로 비율을 고정하는 방법',
        paragraphs: [
          '프로젝트 초기에 색상 이름 대신 역할 기반 변수로 정의해 두면, 페이지가 늘어나도 배분 비율이 무너지지 않습니다.',
        ],
        code: `:root {
  --surface-canvas: #F7F7F5;   /* 60% */
  --surface-card: #FFFFFF;     /* 30% */
  --border-subtle: #E5E5E0;    /* 30% */
  --text-primary: #17181B;     /* 30% */
  --accent-action: #2563EB;    /* 10% */
}`,
      },
    ],
    relatedTool: {
      label: '이 비율로 팔레트 조합하기',
      route: 'palette',
      presetColors: ['#17181B', '#1E3A8A', '#2563EB', '#CBD5E1', '#F7F7F5'],
    },
  },
  {
    id: 'wcag-contrast-guide',
    number: '02',
    category: 'accessibility',
    categoryLabel: '접근성',
    title: 'WCAG 2.1 명도 대비 기준과 색각 이상 대응 전략',
    summary:
      '야외 스마트폰 화면, 노안 사용자, 적록 색각 이상자 모두가 막힘없이 정보를 읽으려면 감각이 아닌 수치로 대비를 검증해야 합니다.',
    readingTime: '5분 읽기',
    updatedAt: '2026.12.25',
    swatches: ['#111827', '#FFFFFF', '#B91C1C'],
    sections: [
      {
        heading: 'AA와 AAA 등급의 정확한 기준',
        paragraphs: [
          'W3C가 정의하는 명도 대비 비율은 두 색상의 상대 휘도 차이를 1:1(동일한 색)에서 21:1(순흑과 순백) 사이로 계산합니다. 글자 크기와 굵기에 따라 통과 기준이 달라집니다.',
        ],
        table: {
          headers: ['텍스트 구분', 'AA 최소 기준', 'AAA 권장 기준'],
          rows: [
            ['일반 본문 (18pt 미만)', '4.5 : 1 이상', '7.0 : 1 이상'],
            ['큰 텍스트 (18pt 이상 또는 굵은 14pt 이상)', '3.0 : 1 이상', '4.5 : 1 이상'],
            ['UI 경계·아이콘·포커스 링', '3.0 : 1 이상', '4.5 : 1 이상'],
          ],
        },
      },
      {
        heading: '색상만으로 상태를 전달하지 않는 원칙',
        paragraphs: [
          '입력 폼 오류를 빨간 테두리만으로 표시하거나, 성공·실패 상태를 초록·빨강 점으로만 구분하면 적록 색각 이상 사용자가 상태를 판별하기 어렵습니다. 반드시 짧은 텍스트 라벨 또는 직관적인 아이콘을 함께 배치하세요.',
        ],
        bullets: [
          '오류 입력창: 테두리 색상 변경 + "올바른 형식이 아닙니다" 문구 병기',
          '차트 범례: 색상 차이 외에 패턴, 실선·점선, 직접 데이터 라벨 활용',
          '링크 텍스트: 본문과 색만 다르게 두기보다 밑줄 또는 hover 상태 변화 제공',
        ],
      },
    ],
    relatedTool: {
      label: '명도 대비 검사기로 직접 확인',
      route: 'contrast',
    },
  },
  {
    id: 'dark-mode-design',
    number: '03',
    category: 'darkmode',
    categoryLabel: '다크모드',
    title: '눈이 편안한 다크모드 표면과 채도 설계',
    summary:
      '라이트모드 색상을 단순히 반전시키면 글자가 번지고 채도가 과하게 튀어 보입니다. 단계별 명도 차이와 채도 보정으로 완성도를 높이는 법을 정리했습니다.',
    readingTime: '4분 읽기',
    updatedAt: '2026.12.25',
    swatches: ['#111214', '#1B1D22', '#60A5FA'],
    sections: [
      {
        heading: '순검정(#000000)과 순백색(#FFFFFF)을 피해야 하는 이유',
        paragraphs: [
          '완전한 검정 배경에 순백색 글자를 올리면 명도 대비가 21:1까지 치솟아 어두운 환경에서 글자 테두리가 빛나듯 번지는 할레이션(halation) 현상이 나타납니다. 장시간 글을 읽는 서비스에서는 눈의 피로도가 빠르게 누적됩니다.',
          '배경 캔버스는 #111214 ~ #16181C, 카드 표면은 #1B1D22 ~ #22252B처럼 미세한 단계를 두고, 본문 텍스트는 #ECEDF0 ~ #F2F3F5 정도로 한 톤 누르면 훨씬 안정적입니다.',
        ],
      },
      {
        heading: '그림자 대신 표면 명도로 계층 표현하기',
        paragraphs: [
          '어두운 배경 위에서는 일반적인 드롭 섀도가 거의 보이지 않습니다. 대신 위로 올라올수록 표면 배경색을 약 3~6% 더 밝게 설정하고, 1px의 얇은 테두리(border-neutral-800)로 경계를 정리하세요.',
        ],
        code: `.dark {
  --bg-canvas: #111214;   /* 기본 바탕 */
  --bg-surface: #1B1D22;  /* 카드·패널 */
  --bg-elevated: #23262C; /* 호버·모달 */
  --ink-primary: #F2F3F5; /* 주요 텍스트 */
  --ink-muted: #9CA3AF;   /* 보조 설명 */
}`,
      },
    ],
    relatedTool: {
      label: '딥 톤 팔레트로 연습하기',
      route: 'palette',
      presetColors: ['#0F172A', '#1E293B', '#334155', '#60A5FA', '#E2E8F0'],
    },
  },
  {
    id: 'gradient-banding-guide',
    number: '04',
    category: 'css',
    categoryLabel: 'CSS 기술',
    title: 'CSS 그라데이션 색 띠(밴딩) 완화 및 최적화',
    summary:
      '넓은 히어로 배너에 그라데이션을 적용하면 계단처럼 줄이 생기는 밴딩 현상이 나타납니다. 중간 스톱 배치와 폴백 처리로 실무 품질을 확보하세요.',
    readingTime: '4분 읽기',
    updatedAt: '2026.12.25',
    swatches: ['#0F2A47', '#2B6CB0', '#90CDF4'],
    sections: [
      {
        heading: '밴딩 현상이 생기는 구조적 원인',
        paragraphs: [
          '대부분의 일반 모니터는 색상 채널당 8비트(0~255)만 표현할 수 있습니다. 비슷한 어두운 색 사이를 1000px 이상 길게 이어 붙이면 인접 픽셀이 같은 정수 값으로 묶이며 줄무늬가 드러납니다.',
        ],
      },
      {
        heading: '바로 적용할 수 있는 3가지 해결책',
        paragraphs: [
          '1) 두 색 사이의 정중앙에 명도·채도가 조금 다른 중간 컬러 스톱을 추가해 전환 속도에 변화를 줍니다.',
          '2) 135°나 118°처럼 대각선 각도를 사용하면 수평·수직 방향보다 픽셀 경계가 덜 도드라집니다.',
          '3) 미세한 SVG 노이즈(그레인) 패턴을 overlay 모드로 아주 얇게 얹으면 색 경계가 시각적으로 부드럽게 섞입니다.',
        ],
        code: `.hero-surface {
  /* 구형 브라우저·로딩 직후 폴백 */
  background-color: #0F2A47;
  background-image: linear-gradient(
    135deg,
    #0F2A47 0%,
    #2B6CB0 52%,
    #90CDF4 100%
  );
}`,
      },
    ],
    relatedTool: {
      label: '그라데이션 생성기 열기',
      route: 'gradient',
    },
  },
  {
    id: 'oklch-color-space',
    number: '05',
    category: 'css',
    categoryLabel: 'CSS 기술',
    title: 'HEX·RGB·HSL 다음 세대, OKLCH 색공간 이해하기',
    summary:
      'HSL에서 같은 명도(L=50%)를 주어도 노란색은 눈부시고 파란색은 어둡게 보입니다. OKLCH는 사람이 느끼는 밝기를 일정하게 유지해 디자인 시스템 구축에 유리합니다.',
    readingTime: '5분 읽기',
    updatedAt: '2026.12.25',
    swatches: ['#1D4ED8', '#059669', '#D97706'],
    sections: [
      {
        heading: 'HSL과 OKLCH의 핵심 차이',
        paragraphs: [
          'HSL은 수학적 원기둥 모델이라 인간의 시각 민감도를 반영하지 못합니다. 반면 OKLCH는 지각 균일성(perceptual uniformity)을 목표로 설계되어, L(명도)과 C(채도)를 고정하고 H(색상)만 바꾸어도 버튼·배지의 읽힘 강도가 일정하게 유지됩니다.',
        ],
        table: {
          headers: ['포맷', '장점', '추천 사용처'],
          rows: [
            ['HEX', '짧고 직관적이며 모든 툴에서 기본 지원', '시안 공유, 기본 브랜드 토큰 정의'],
            ['RGB / RGBA', '투명도(alpha) 조절이 간편함', '반투명 오버레이, 그림자, 그라데이션 스톱'],
            ['HSL', '색상·채도·명도 직관적 변경 가능', '호버·비활성 상태 파생 컬러 계산'],
            ['OKLCH', '색상이 바뀌어도 체감 밝기가 일정함', '최신 디자인 시스템, 접근성 중심 팔레트'],
          ],
        },
      },
      {
        heading: 'Tailwind v4 @theme 블록에서 바로 활용하기',
        paragraphs: [
          'TintGrid의 팔레트 내보내기에서 OKLCH 표시 또는 Tailwind v4 포맷을 선택하면 최신 CSS 변수 구조를 복사해 바로 프로젝트에 붙여 넣을 수 있습니다.',
        ],
        code: `@theme {
  --color-brand-primary: oklch(48.8% 0.217 264);
  --color-brand-hover: oklch(43.2% 0.205 264);
  --color-brand-soft: oklch(93.5% 0.032 264);
}`,
      },
    ],
    relatedTool: {
      label: 'OKLCH 코드 변환해 보기',
      route: 'palette',
    },
  },
  {
    id: 'harmony-selection-guide',
    number: '06',
    category: 'theory',
    categoryLabel: '배색 이론',
    title: '브랜드 성격에 맞는 색상 조화 규칙 고르는 법',
    summary:
      '유사색·보색·삼각 배색·분할 보색 중 어떤 규칙을 골라야 할지 망설여진다면 서비스의 감정 톤과 정보 밀도로 먼저 범위를 좁혀 보세요.',
    readingTime: '4분 읽기',
    updatedAt: '2026.12.25',
    swatches: ['#14281D', '#2D5A43', '#6A937D'],
    sections: [
      {
        heading: '목적별 추천 조화 규칙',
        paragraphs: ['조화 규칙은 정답을 강제하는 공식이 아니라, 시행착오를 줄여 주는 출발점입니다.'],
        table: {
          headers: ['조화 규칙', '분위기 특징', '잘 어울리는 서비스'],
          rows: [
            ['유사색 (Analogous)', '차분하고 자연스러운 연결감', '웰니스, 아키텍처, 문서형 플랫폼'],
            ['보색 (Complementary)', '강한 시선 집중과 에너지', '캠페인 랜딩, 스포츠, 할인 배너'],
            ['분할 보색 (Split)', '생동감을 살리면서 충돌 완화', 'SaaS 프로덕트, 에듀테크, 포트폴리오'],
            ['단색 명암 (Monochrome)', '절제되고 정교한 위계', '금융, B2B 대시보드, 에디토리얼 매거진'],
          ],
        },
      },
      {
        heading: '조화 규칙을 망가뜨리지 않고 개성 더하기',
        paragraphs: [
          '색상환의 각도를 맞춘 뒤에도 모든 색을 똑같은 채도로 쓰면 촌스러워 보이기 쉽습니다. 주색 1~2개만 선명하게 남기고, 보조색은 채도를 낮추거나 명도를 크게 벌려 리듬감을 만들어 주세요.',
        ],
      },
    ],
    relatedTool: {
      label: '조화 규칙별 팔레트 생성',
      route: 'palette',
    },
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'commercial-use',
    question: '생성한 색상 팔레트와 CSS 그라데이션은 상업적으로 사용할 수 있나요?',
    answer:
      '네. TintGrid에서 생성하거나 편집한 모든 색상 값, CSS 변수, Tailwind 코드, PNG/SVG 이미지는 개인 포트폴리오뿐 아니라 상업용 웹사이트, 앱 UI, 인쇄물, 브랜드 가이드에 별도 출처 표기 없이 자유롭게 활용할 수 있습니다.',
  },
  {
    id: 'local-storage',
    question: '저장한 팔레트와 그라데이션은 어디에 보관되나요?',
    answer:
      '로그인 없이 바로 사용할 수 있도록 모든 즐겨찾기 데이터는 사용자 브라우저의 로컬 스토리지(localStorage)에만 저장됩니다. 기기를 변경하거나 브라우저 캐시를 지우기 전에는 저장함의 JSON 내보내기 기능으로 백업해 두시는 것을 권장합니다.',
  },
  {
    id: 'contrast-tool',
    question: '명도 대비 검사기에서 기준을 통과하지 못하면 어떻게 해결하나요?',
    answer:
      '상단 메뉴의 [명도 대비] 페이지에서 전경색과 배경색을 입력한 뒤 [AA 기준 자동 보정] 또는 [AAA 기준 자동 보정] 버튼을 누르면 원래 색상의 느낌을 최대한 유지하면서 통과 기준을 만족하는 명도로 자동 조정해 줍니다.',
  },
  {
    id: 'color-formats',
    question: 'HEX, RGB, HSL, OKLCH 포맷은 각각 언제 쓰면 좋을까요?',
    answer:
      'HEX는 디자이너와의 협업 및 CSS 변수 정의에 가장 보편적입니다. 투명도가 필요하면 RGB(rgba), 명도·채도를 규칙적으로 변형해 버튼 호버 상태를 만들 때는 HSL이 유리합니다. 최신 브라우저 환경에서 사람이 느끼는 밝기 균일도가 중요하다면 OKLCH를 추천합니다.',
  },
  {
    id: 'keyboard-shortcuts',
    question: '빠르게 팔레트를 탐색하는 단축키가 있나요?',
    answer:
      '팔레트 화면에서 입력 필드에 포커스가 없을 때 스페이스바(Space)를 누르면 잠그지 않은 색상만 즉시 새로운 조화로 교체됩니다. 마음에 드는 색상은 자물쇠 버튼으로 고정한 뒤 스페이스바를 반복해 조합을 좁혀 나갈 수 있습니다.',
  },
  {
    id: 'ads-privacy',
    question: '무료로 운영되는 서비스인가요? 광고 및 개인정보 정책이 궁금합니다.',
    answer:
      'TintGrid의 모든 핵심 기능은 무료로 제공됩니다. 안정적인 운영과 업데이트를 위해 향후 Google AdSense 광고가 표시될 수 있으며, 광고는 정보성 콘텐츠 페이지에만 균형 있게 배치하고 저장함·오류 페이지 등에는 게재하지 않습니다. 자세한 내용은 하단 개인정보처리방침에서 확인하실 수 있습니다.',
  },
];
