export interface GuideArticle {
  id: string;
  number: string;
  title: string;
  summary: string;
  body: string[];
  swatches?: string[];
  codeSample?: string;
}

export const GUIDE_ARTICLES: GuideArticle[] = [
  {
    id: 'rule-60-30-10',
    number: '01',
    title: '60-30-10 색상 배분 원칙',
    summary: '시각적 피로를 줄이고 핵심 행동 버튼(CTA)에 시선을 집중시키는 가장 안정적인 비율입니다.',
    body: [
      '화면 전체 면적의 60%는 흰색, 오프화이트, 딥 슬레이트처럼 채도가 낮은 중립 배경에 할당하세요. 정보가 많은 웹서비스일수록 배경이 조용해야 콘텐츠가 선명해집니다.',
      '30%는 카드 표면, 구분선, 보조 텍스트 같은 구조적 요소로 사용합니다. 마지막 10%만 브랜드 메인 컬러와 버튼, 활성 탭 같은 강조 지점에 집중하면 자연스러운 위계가 형성됩니다.',
    ],
    swatches: ['#F7F7F5', '#1E293B', '#2563EB'],
  },
  {
    id: 'wcag-contrast',
    number: '02',
    title: 'WCAG 2.1 명도 대비 기준',
    summary: '모바일 야외 시인성과 접근성 법규를 모두 만족하기 위해 수치로 대비를 확인하세요.',
    body: [
      '본문 크기(16px 미만) 일반 텍스트는 배경과 최소 4.5:1(AA) 이상의 명도 대비를 확보해야 합니다. 공공기관이나 높은 가독성이 요구되는 금융·의료 화면은 7.0:1(AAA)을 권장합니다.',
      '색상만으로 성공·경고·오류 상태를 구분하지 말고 항상 짧은 텍스트 라벨이나 아이콘을 함께 배치하면 색각 이상 사용자도 혼동 없이 화면을 이해할 수 있습니다.',
    ],
    swatches: ['#111827', '#FFFFFF', '#B91C1C'],
  },
  {
    id: 'dark-mode-design',
    number: '03',
    title: '다크모드 컬러 설계 전략',
    summary: '순검정(#000000)과 순백색(#FFFFFF) 대신 미세한 명도 차이를 두어 눈의 피로를 줄입니다.',
    body: [
      '완전한 검정 배경 위의 순백색 텍스트는 글자가 번져 보이는 할레이션 현상을 유발할 수 있습니다. #111214 ~ #1A1D21 수준의 깊은 회색과 #ECEDF0 계열의 밝은 회색 조합이 훨씬 편안합니다.',
      '라이트모드에서 쓰던 채도 높은 원색을 그대로 올리면 과하게 튀어 보입니다. 다크모드에서는 채도를 10~20% 낮추고 명도를 약간 올려 부드러운 대비를 맞춰 주세요.',
    ],
    swatches: ['#111214', '#1B1D22', '#60A5FA'],
  },
  {
    id: 'gradient-banding',
    number: '04',
    title: 'CSS 그라데이션 밴딩 현상 완화',
    summary: '계단처럼 줄이 지는 색 띠를 줄이고 실무 웹 배경에 자연스럽게 녹여내는 방법입니다.',
    body: [
      '어두운 색에서 비슷한 어두운 색으로 길게 넘어갈 때 모니터의 8비트 표현 한계로 층이 보일 수 있습니다. 중간 지점에 채도와 명도를 미세하게 조정한 컬러 스톱을 하나 더 추가해 보세요.',
      '대형 히어로 배경에서는 투명도가 아주 낮은 노이즈(그레인) 레이어를 overlay 블렌드 모드로 얹으면 계단 현상이 사라지고 질감 있는 인쇄물 같은 완성도가 생깁니다.',
    ],
    codeSample: 'background-image: linear-gradient(\n  135deg,\n  #0F2A47 0%,\n  #2B6CB0 52%,\n  #90CDF4 100%\n);',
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
    id: 'color-formats',
    question: 'HEX, RGB, HSL, OKLCH 포맷은 각각 언제 쓰면 좋을까요?',
    answer:
      'HEX는 디자이너와의 협업 및 CSS 변수 정의에 가장 보편적입니다. 투명도가 필요하면 RGB(rgba), 명도·채도를 규칙적으로 변형해 버튼 호버 상태를 만들 때는 HSL이 유리합니다. 최신 브라우저 환경에서 사람이 느끼는 밝기 균일도가 중요하다면 OKLCH를 추천합니다.',
  },
  {
    id: 'keyboard-shortcuts',
    question: '빠르게 팔레트를 탐색하는 단축키가 있나요?',
    answer:
      '팔레트 탭에서 입력 필드에 포커스가 없을 때 스페이스바(Space)를 누르면 잠그지 않은 색상만 즉시 새로운 조화로 교체됩니다. 마음에 드는 색상은 자물쇠 버튼으로 고정한 뒤 스페이스바를 반복해 조합을 좁혀 나갈 수 있습니다.',
  },
  {
    id: 'browser-compat',
    question: '생성한 conic-gradient나 OKLCH 코드는 모든 브라우저에서 동작하나요?',
    answer:
      'linear-gradient와 radial-gradient는 사실상 모든 모던 브라우저에서 지원되며, conic-gradient 역시 최신 Chrome, Safari, Edge, Firefox에서 정상 작동합니다. 구형 환경을 고려해야 한다면 그라데이션 복사 옵션에서 폴백(background-color) 포함을 켜두세요.',
  },
  {
    id: 'ads-privacy',
    question: '무료로 운영되는 서비스인가요? 광고 및 개인정보 정책이 궁금합니다.',
    answer:
      'TintGrid의 모든 핵심 기능은 무료로 제공됩니다. 안정적인 정적 호스팅 및 지속적인 기능 업데이트를 위해 향후 Google AdSense 광고가 표시될 수 있으며, 관련 쿠키 정책과 거부 방법은 하단 개인정보처리방침에서 투명하게 안내합니다.',
  },
];
