(function () {
  'use strict';

  /**
   * Google AdSense 설정 (승인 후 아래 값을 입력하면 광고가 자동 활성화됩니다)
   * 비워 두면 광고 영역이 화면에 표시되지 않습니다.
   * 저장함(#saved) 페이지에는 정책상 광고가 노출되지 않습니다.
   */
  const ADSENSE_CONFIG = {
    client: '', // 예: 'ca-pub-XXXXXXXXXXXXXXXX'
    slotBelowStudio: '',
  };

  /* -------------------- Inline SVG Icons -------------------- */
  const ICON = {
    sun: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    moon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    menu: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
    close: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    copy: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
    check: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    lock: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    unlock: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></svg>',
    sliders: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4"/></svg>',
    shuffle: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 18h1.4c1.3 0 2.5-.6 3.3-1.7l6.1-8.6c.7-1.1 2-1.7 3.3-1.7H22"/><path d="m18 2 4 4-4 4"/><path d="M2 6h1.9c1.5 0 2.9.9 3.6 2.2"/><path d="M22 18h-5.9c-1.3 0-2.6-.7-3.3-1.8l-.5-.8"/><path d="m18 14 4 4-4 4"/></svg>',
    undo: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>',
    redo: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 14 5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/></svg>',
    plus: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14M12 5v14"/></svg>',
    minus: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14"/></svg>',
    left: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',
    right: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
    arrowRight: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>',
    swap: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3 4 7l4 4M4 7h16M16 21l4-4-4-4M20 17H4"/></svg>',
    trash: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>',
    bookmark: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>',
    download: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>',
    upload: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/></svg>',
    expand: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>',
    shrink: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7"/></svg>',
    chevronDown: '<svg class="chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
    wand: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72Z"/><path d="m14 7 3 3"/></svg>',
    xSmall: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  };

  /* -------------------- Data Constants -------------------- */
  const STORAGE_THEME = 'tintgrid-theme';
  const STORAGE_PALETTES = 'tintgrid-saved-palettes';
  const STORAGE_GRADIENTS = 'tintgrid-saved-gradients';

  const HARMONY_MODES = [
    { value: 'balanced', label: '균형 조화' },
    { value: 'analogous', label: '유사색' },
    { value: 'complementary', label: '보색' },
    { value: 'triadic', label: '삼각 배색' },
    { value: 'split', label: '분할 보색' },
    { value: 'monochromatic', label: '단색 명암' },
    { value: 'pastel', label: '파스텔' },
    { value: 'deep', label: '딥 톤' },
  ];

  const VISION_MODES = [
    { value: 'normal', label: '일반 시각' },
    { value: 'protanopia', label: '적색맹' },
    { value: 'deuteranopia', label: '녹색맹' },
    { value: 'tritanopia', label: '청색맹' },
  ];

  const CURATED_PALETTES = [
    { id: 'c1', name: '스튜디오 코발트', category: '프로덕트 · SaaS', colors: ['#111827', '#1E3A8A', '#2563EB', '#93C5FD', '#F1F5F9'] },
    { id: 'c2', name: '노르딕 파인', category: '에디토리얼 · 아키텍처', colors: ['#14281D', '#2D5A43', '#6A937D', '#C9D6CD', '#F4F6F4'] },
    { id: 'c3', name: '모던 스톤', category: '브랜딩 · 라이프스타일', colors: ['#262320', '#5A5047', '#A29282', '#DDD5CC', '#F6F4F1'] },
    { id: 'c4', name: '딥 오션 글라스', category: '핀테크 · 대시보드', colors: ['#0C2434', '#16526A', '#2B8FA3', '#8CCAD3', '#EDF5F6'] },
    { id: 'c5', name: '어텀 잉크', category: '매거진 · 콘텐츠', colors: ['#1E1B18', '#7C3221', '#C85A32', '#E5B28B', '#F7F1EB'] },
    { id: 'c6', name: '보태니컬 세이지', category: '웰니스 · 코스메틱', colors: ['#2B3328', '#5B6C54', '#94A68B', '#D5DDD0', '#F5F7F3'] },
    { id: 'c7', name: '미드나잇 앰버', category: '다크모드 · 개발툴', colors: ['#0F172A', '#1E293B', '#475569', '#D97706', '#FDE68A'] },
    { id: 'c8', name: '그래파이트 크림슨', category: '스포츠 · 미디어', colors: ['#171717', '#404040', '#B91C1C', '#F87171', '#F5F5F5'] },
  ];

  const GRADIENT_CATEGORIES = [
    { value: 'all', label: '전체' },
    { value: 'dawn', label: '새벽 · 노을' },
    { value: 'ocean', label: '오션 · 스카이' },
    { value: 'forest', label: '포레스트' },
    { value: 'warm', label: '웜 뉴트럴' },
    { value: 'mono', label: '모노톤' },
  ];

  const CURATED_GRADIENTS = [
    { id: 'g1', name: '코스탈 던', category: 'ocean', label: '오션 · 스카이', type: 'linear', angle: 135, radialShape: 'circle', radialPosition: 'center', repeating: false, grain: false, stops: [{ hex: '#0F2A47', position: 0, opacity: 1 }, { hex: '#2B6CB0', position: 52, opacity: 1 }, { hex: '#90CDF4', position: 100, opacity: 1 }] },
    { id: 'g2', name: '앰버 호라이즌', category: 'dawn', label: '새벽 · 노을', type: 'linear', angle: 120, radialShape: 'circle', radialPosition: 'center', repeating: false, grain: false, stops: [{ hex: '#3B1D36', position: 0, opacity: 1 }, { hex: '#C05640', position: 55, opacity: 1 }, { hex: '#F3C98B', position: 100, opacity: 1 }] },
    { id: 'g3', name: '알파인 미스트', category: 'forest', label: '포레스트', type: 'linear', angle: 145, radialShape: 'circle', radialPosition: 'center', repeating: false, grain: false, stops: [{ hex: '#133128', position: 0, opacity: 1 }, { hex: '#2D6A5B', position: 50, opacity: 1 }, { hex: '#A7D7C5', position: 100, opacity: 1 }] },
    { id: 'g4', name: '소프트 리넨', category: 'warm', label: '웜 뉴트럴', type: 'linear', angle: 160, radialShape: 'circle', radialPosition: 'center', repeating: false, grain: false, stops: [{ hex: '#E6DDD3', position: 0, opacity: 1 }, { hex: '#F4EFE9', position: 50, opacity: 1 }, { hex: '#D8C8B8', position: 100, opacity: 1 }] },
    { id: 'g5', name: '그래파이트 빔', category: 'mono', label: '모노톤', type: 'linear', angle: 135, radialShape: 'circle', radialPosition: 'center', repeating: false, grain: false, stops: [{ hex: '#0E0F12', position: 0, opacity: 1 }, { hex: '#2A2D34', position: 55, opacity: 1 }, { hex: '#5B616E', position: 100, opacity: 1 }] },
    { id: 'g6', name: '선셋 테라스', category: 'dawn', label: '새벽 · 노을', type: 'linear', angle: 105, radialShape: 'circle', radialPosition: 'center', repeating: false, grain: false, stops: [{ hex: '#8E3B46', position: 0, opacity: 1 }, { hex: '#E07A5F', position: 48, opacity: 1 }, { hex: '#F2CC8F', position: 100, opacity: 1 }] },
    { id: 'g7', name: '아크틱 라디얼', category: 'ocean', label: '오션 · 스카이', type: 'radial', angle: 90, radialShape: 'ellipse', radialPosition: 'top left', repeating: false, grain: false, stops: [{ hex: '#7DD3FC', position: 0, opacity: 1 }, { hex: '#0369A1', position: 52, opacity: 1 }, { hex: '#082F49', position: 100, opacity: 1 }] },
    { id: 'g8', name: '모스 섀도우', category: 'forest', label: '포레스트', type: 'linear', angle: 130, radialShape: 'circle', radialPosition: 'center', repeating: false, grain: false, stops: [{ hex: '#283618', position: 0, opacity: 1 }, { hex: '#606C38', position: 55, opacity: 1 }, { hex: '#DDE5B6', position: 100, opacity: 1 }] },
    { id: 'g9', name: '샌드 코퍼', category: 'warm', label: '웜 뉴트럴', type: 'linear', angle: 135, radialShape: 'circle', radialPosition: 'center', repeating: false, grain: false, stops: [{ hex: '#3D2C26', position: 0, opacity: 1 }, { hex: '#8F5B42', position: 52, opacity: 1 }, { hex: '#E3C3AD', position: 100, opacity: 1 }] },
    { id: 'g10', name: '실버 스튜디오', category: 'mono', label: '모노톤', type: 'linear', angle: 150, radialShape: 'circle', radialPosition: 'center', repeating: false, grain: false, stops: [{ hex: '#F3F4F6', position: 0, opacity: 1 }, { hex: '#D1D5DB', position: 58, opacity: 1 }, { hex: '#9CA3AF', position: 100, opacity: 1 }] },
    { id: 'g11', name: '코닉 스펙트럼', category: 'ocean', label: '오션 · 스카이', type: 'conic', angle: 180, radialShape: 'circle', radialPosition: 'center', repeating: false, grain: false, stops: [{ hex: '#0F172A', position: 0, opacity: 1 }, { hex: '#0284C7', position: 38, opacity: 1 }, { hex: '#93C5FD', position: 68, opacity: 1 }, { hex: '#0F172A', position: 100, opacity: 1 }] },
    { id: 'g12', name: '더스크 로즈', category: 'dawn', label: '새벽 · 노을', type: 'linear', angle: 128, radialShape: 'circle', radialPosition: 'center', repeating: false, grain: false, stops: [{ hex: '#2B2338', position: 0, opacity: 1 }, { hex: '#7A4D6D', position: 50, opacity: 1 }, { hex: '#E4B8C1', position: 100, opacity: 1 }] },
  ];

  const GUIDE_CATEGORIES = [
    { value: 'all', label: '전체' },
    { value: 'theory', label: '배색 이론' },
    { value: 'accessibility', label: '접근성' },
    { value: 'css', label: 'CSS 기술' },
    { value: 'darkmode', label: '다크모드' },
  ];

  const GUIDE_ARTICLES = [
    {
      id: 'rule-60-30-10',
      number: '01',
      category: 'theory',
      categoryLabel: '배색 이론',
      title: '60-30-10 색상 배분 원칙과 실무 UI 적용법',
      summary: '화면이 산만해 보이는 가장 흔한 원인은 색의 개수가 아니라 면적 비율의 실패입니다. 중립 배경과 강조 색상을 명확히 분리하면 전환 버튼의 가시성이 높아집니다.',
      readingTime: '4분 읽기',
      updatedAt: '2026.12.25',
      swatches: ['#F7F7F5', '#1E293B', '#2563EB'],
      sections: [
        {
          heading: '왜 색상이 많아질수록 가독성이 떨어질까?',
          paragraphs: [
            '웹페이지의 모든 카드와 배너가 비슷한 채도로 경쟁하면 사용자는 어디를 먼저 읽어야 할지 판단하지 못합니다. 60-30-10 법칙은 정보가 밀집된 대시보드와 서비스 랜딩 페이지에서 특히 효과적입니다.',
            '핵심은 세 가지 색을 기계적으로 나누는 것이 아니라, 시각적 무게가 큰 배경과 구조 요소를 조용하게 누르고 행동 유도 영역에만 채도를 집중하는 것입니다.',
          ],
        },
        {
          heading: '영역별 권장 역할표',
          paragraphs: ['실제 웹 서비스 화면을 구성할 때 각 비율이 담당하는 대표적인 UI 요소입니다.'],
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
          heading: 'CSS 변수로 비율 고정하기',
          paragraphs: ['프로젝트 초기에 색상 이름 대신 역할 기반 변수로 정의해 두면 페이지가 늘어나도 배분 비율이 무너지지 않습니다.'],
          code: ':root {\n  --surface-canvas: #F7F7F5;   /* 60% */\n  --surface-card: #FFFFFF;     /* 30% */\n  --border-subtle: #E5E5E0;    /* 30% */\n  --text-primary: #17181B;     /* 30% */\n  --accent-action: #2563EB;    /* 10% */\n}',
        },
      ],
      related: { label: '이 비율로 팔레트 조합하기', route: 'palette', colors: ['#17181B', '#1E3A8A', '#2563EB', '#CBD5E1', '#F7F7F5'] },
    },
    {
      id: 'wcag-contrast-guide',
      number: '02',
      category: 'accessibility',
      categoryLabel: '접근성',
      title: 'WCAG 2.1 명도 대비 기준과 색각 이상 대응 전략',
      summary: '야외 스마트폰 화면, 노안 사용자, 적록 색각 이상자 모두가 막힘없이 정보를 읽으려면 감각이 아닌 수치로 대비를 검증해야 합니다.',
      readingTime: '5분 읽기',
      updatedAt: '2026.12.25',
      swatches: ['#111827', '#FFFFFF', '#B91C1C'],
      sections: [
        {
          heading: 'AA와 AAA 등급의 정확한 기준',
          paragraphs: ['W3C 명도 대비 비율은 두 색상의 상대 휘도 차이를 1:1에서 21:1 사이로 계산하며, 글자 크기와 굵기에 따라 기준이 다릅니다.'],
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
          paragraphs: ['오류를 빨간 테두리만으로 표시하거나 성공·실패를 초록·빨강 점으로만 구분하면 적록 색각 이상 사용자가 판별하기 어렵습니다. 항상 짧은 텍스트 라벨이나 아이콘을 함께 배치하세요.'],
        },
      ],
      related: { label: '명도 대비 검사기로 직접 확인', route: 'contrast' },
    },
    {
      id: 'dark-mode-design',
      number: '03',
      category: 'darkmode',
      categoryLabel: '다크모드',
      title: '눈이 편안한 다크모드 표면과 채도 설계',
      summary: '라이트모드 색상을 단순히 반전시키면 글자가 번지고 채도가 과하게 튀어 보입니다. 단계별 명도 차이와 채도 보정으로 완성도를 높이세요.',
      readingTime: '4분 읽기',
      updatedAt: '2026.12.25',
      swatches: ['#111214', '#1B1D22', '#60A5FA'],
      sections: [
        {
          heading: '순검정(#000000)과 순백색(#FFFFFF)을 피해야 하는 이유',
          paragraphs: [
            '완전한 검정 배경에 순백색 글자를 올리면 글자 테두리가 번져 보이는 할레이션 현상이 발생합니다. #111214 ~ #16181C 바탕과 #ECEDF0 ~ #F2F3F5 텍스트 조합이 훨씬 편안합니다.',
          ],
        },
        {
          heading: '그림자 대신 표면 명도로 계층 표현하기',
          paragraphs: ['어두운 배경 위에서는 드롭 섀도가 거의 보이지 않으므로, 위로 올라올수록 배경 명도를 3~6% 올리고 1px 테두리로 경계를 정리하세요.'],
          code: '.dark {\n  --bg-canvas: #111214;\n  --bg-surface: #1B1D22;\n  --bg-elevated: #23262C;\n  --ink-primary: #F2F3F5;\n  --ink-muted: #9399A6;\n}',
        },
      ],
      related: { label: '딥 톤 팔레트로 연습하기', route: 'palette', colors: ['#0F172A', '#1E293B', '#334155', '#60A5FA', '#E2E8F0'] },
    },
    {
      id: 'gradient-banding-guide',
      number: '04',
      category: 'css',
      categoryLabel: 'CSS 기술',
      title: 'CSS 그라데이션 색 띠(밴딩) 완화 및 최적화',
      summary: '넓은 히어로 배너에 그라데이션을 적용하면 계단처럼 줄이 생기는 밴딩 현상이 나타납니다. 중간 스톱 배치와 폴백 처리로 품질을 높이세요.',
      readingTime: '4분 읽기',
      updatedAt: '2026.12.25',
      swatches: ['#0F2A47', '#2B6CB0', '#90CDF4'],
      sections: [
        {
          heading: '바로 적용할 수 있는 3가지 해결책',
          paragraphs: [
            '1) 두 색 사이 중앙에 명도·채도가 살짝 다른 중간 컬러 스톱을 추가합니다.',
            '2) 135°나 118°처럼 대각선 각도를 사용하면 수평·수직 방향보다 픽셀 경계가 덜 도드라집니다.',
            '3) 미세한 SVG 노이즈(그레인) 패턴을 overlay 모드로 얇게 얹으면 색 경계가 부드럽게 섞입니다.',
          ],
          code: '.hero-surface {\n  background-color: #0F2A47;\n  background-image: linear-gradient(\n    135deg,\n    #0F2A47 0%,\n    #2B6CB0 52%,\n    #90CDF4 100%\n  );\n}',
        },
      ],
      related: { label: '그라데이션 생성기 열기', route: 'gradient' },
    },
    {
      id: 'oklch-color-space',
      number: '05',
      category: 'css',
      categoryLabel: 'CSS 기술',
      title: 'HEX·RGB·HSL 다음 세대, OKLCH 색공간 이해하기',
      summary: 'HSL에서 같은 명도(L=50%)를 주어도 노란색은 눈부시고 파란색은 어둡게 보입니다. OKLCH는 사람이 느끼는 밝기를 일정하게 유지합니다.',
      readingTime: '5분 읽기',
      updatedAt: '2026.12.25',
      swatches: ['#1D4ED8', '#059669', '#D97706'],
      sections: [
        {
          heading: '포맷별 장점과 추천 사용처',
          paragraphs: ['상황에 맞춰 색상 표기 형식을 선택하면 디자인과 개발 협업 효율이 크게 높아집니다.'],
          table: {
            headers: ['포맷', '장점', '추천 사용처'],
            rows: [
              ['HEX', '짧고 모든 툴에서 기본 지원', '시안 공유, 기본 브랜드 토큰 정의'],
              ['RGB / RGBA', '투명도(alpha) 조절이 간편', '반투명 오버레이, 그라데이션 스톱'],
              ['HSL', '색상·채도·명도 직관적 변경', '호버·비활성 상태 파생 컬러 계산'],
              ['OKLCH', '색상이 바뀌어도 체감 밝기 일정', '최신 디자인 시스템, 접근성 팔레트'],
            ],
          },
        },
      ],
      related: { label: 'OKLCH 코드 변환해 보기', route: 'palette' },
    },
    {
      id: 'harmony-selection-guide',
      number: '06',
      category: 'theory',
      categoryLabel: '배색 이론',
      title: '브랜드 성격에 맞는 색상 조화 규칙 고르는 법',
      summary: '유사색·보색·삼각 배색·분할 보색 중 어떤 규칙을 골라야 할지 서비스의 감정 톤과 정보 밀도로 먼저 범위를 좁혀 보세요.',
      readingTime: '4분 읽기',
      updatedAt: '2026.12.25',
      swatches: ['#14281D', '#2D5A43', '#6A937D'],
      sections: [
        {
          heading: '목적별 추천 조화 규칙',
          paragraphs: ['조화 규칙은 정답을 강제하는 공식이 아니라 시행착오를 줄여 주는 출발점입니다.'],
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
      ],
      related: { label: '조화 규칙별 팔레트 생성', route: 'palette' },
    },
  ];

  const FAQ_ITEMS = [
    { id: 'f1', q: '생성한 색상 팔레트와 CSS 그라데이션은 상업적으로 사용할 수 있나요?', a: '네. TintGrid에서 생성하거나 편집한 모든 색상 값, CSS 변수, Tailwind 코드, PNG/SVG 이미지는 개인 포트폴리오뿐 아니라 상업용 웹사이트, 앱 UI, 브랜드 가이드에 별도 출처 표기 없이 자유롭게 활용할 수 있습니다.' },
    { id: 'f2', q: '저장한 팔레트와 그라데이션은 어디에 보관되나요?', a: '로그인 없이 바로 사용할 수 있도록 모든 즐겨찾기 데이터는 사용자 브라우저의 로컬 스토리지(localStorage)에만 저장됩니다. 기기를 변경하거나 브라우저 캐시를 지우기 전에는 저장함의 JSON 백업 기능으로 내려받아 두세요.' },
    { id: 'f3', q: '명도 대비 검사기에서 기준을 통과하지 못하면 어떻게 해결하나요?', a: '상단 메뉴의 [명도 대비] 화면에서 전경색과 배경색을 지정한 뒤 [AA 기준 자동 보정] 또는 [AAA 기준 자동 보정] 버튼을 누르면 원래 색감의 인상을 유지하면서 통과 명도로 자동 조정해 줍니다.' },
    { id: 'f4', q: 'HEX, RGB, HSL, OKLCH 포맷은 각각 언제 쓰면 좋을까요?', a: 'HEX는 시안 협업과 기본 CSS 변수에 가장 보편적입니다. 투명도가 필요하면 RGB(rgba), 명도·채도를 규칙적으로 바꿀 때는 HSL, 체감 밝기 균일도가 중요하다면 OKLCH를 추천합니다.' },
    { id: 'f5', q: '빠르게 팔레트를 탐색하는 단축키가 있나요?', a: '팔레트 화면에서 입력창에 포커스가 없을 때 스페이스바(Space)를 누르면 잠그지 않은 색상만 즉시 새로운 조화로 교체됩니다. 마음에 드는 색상은 자물쇠 버튼으로 고정한 뒤 스페이스바를 반복해 조합을 좁혀 나갈 수 있습니다.' },
    { id: 'f6', q: '무료로 운영되는 서비스인가요? 광고 및 개인정보 정책이 궁금합니다.', a: '모든 핵심 기능은 무료로 제공됩니다. 향후 Google AdSense 광고가 추가될 경우 정보성 콘텐츠 화면에만 균형 있게 배치하고 저장함 등 개인 영역에는 노출하지 않습니다.' },
  ];

  const ROUTE_META = {
    palette: {
      breadcrumb: '팔레트 생성기',
      title: '색상 팔레트 생성기',
      subtitle: '조화 규칙과 기준색으로 컬러 조합을 설계하고 HEX · RGB · HSL · OKLCH · Tailwind 코드로 즉시 복사하세요.',
      docTitle: 'TintGrid – 색상 팔레트 & CSS 그라데이션 생성기',
      robots: 'index, follow',
    },
    gradient: {
      breadcrumb: 'CSS 그라데이션',
      title: 'CSS 그라데이션 생성기',
      subtitle: '선형 · 원형 · 원뿔 그라데이션을 실시간으로 편집하고 폴백 포함 CSS 코드와 고해상도 PNG 배경 이미지로 저장하세요.',
      docTitle: 'CSS 그라데이션 생성기 | TintGrid',
      robots: 'index, follow',
    },
    contrast: {
      breadcrumb: '명도 대비 검사기',
      title: 'WCAG 명도 대비 검사기',
      subtitle: '전경색과 배경색의 접근성 비율(AA · AAA)을 실시간 검증하고 기준을 통과하는 색상을 한 번의 클릭으로 보정하세요.',
      docTitle: 'WCAG 명도 대비 검사기 | TintGrid',
      robots: 'index, follow',
    },
    guide: {
      breadcrumb: '컬러 가이드',
      title: '실무 컬러 디자인 가이드',
      subtitle: '60-30-10 배색 비율, 웹 접근성, 다크모드 표면 설계, OKLCH 색공간, 그라데이션 밴딩 완화 등 실전 원칙을 정리했습니다.',
      docTitle: '실무 컬러 디자인 가이드 | TintGrid',
      robots: 'index, follow',
    },
    saved: {
      breadcrumb: '저장함',
      title: '저장한 컬렉션',
      subtitle: '브라우저 로컬 저장소에 보관한 팔레트와 그라데이션입니다. 필요 시 JSON 파일로 백업하거나 복원할 수 있습니다.',
      docTitle: '저장한 컬렉션 | TintGrid',
      robots: 'noindex, follow',
    },
  };

  /* -------------------- Utilities -------------------- */
  let uidCounter = 1;
  function createId(prefix) {
    return `${prefix}-${Date.now().toString(36)}-${uidCounter++}`;
  }

  function clamp(v, min, max) {
    return Math.min(max, Math.max(min, v));
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeHex(input) {
    if (!input) return null;
    const c = String(input).trim().replace(/^#/, '').toUpperCase();
    if (/^[0-9A-F]{3}$/.test(c)) return `#${c[0]}${c[0]}${c[1]}${c[1]}${c[2]}${c[2]}`;
    if (/^[0-9A-F]{6}$/.test(c)) return `#${c}`;
    return null;
  }

  function hexToRgb(hex) {
    const n = normalizeHex(hex) || '#000000';
    const num = parseInt(n.slice(1), 16);
    return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
  }

  function rgbToHex({ r, g, b }) {
    const f = (v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0');
    return `#${f(r)}${f(g)}${f(b)}`.toUpperCase();
  }

  function rgbToHsl({ r, g, b }) {
    const rn = r / 255, gn = g / 255, bn = b / 255;
    const max = Math.max(rn, gn, bn), min = Math.min(rn, gn, bn);
    const d = max - min;
    let h = 0, s = 0;
    const l = (max + min) / 2;
    if (d !== 0) {
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === rn) h = (gn - bn) / d + (gn < bn ? 6 : 0);
      else if (max === gn) h = (bn - rn) / d + 2;
      else h = (rn - gn) / d + 4;
      h *= 60;
    }
    return { h: Math.round((h + 360) % 360), s: Math.round(s * 100), l: Math.round(l * 100) };
  }

  function hslToRgb({ h, s, l }) {
    const hn = (((h % 360) + 360) % 360) / 360;
    const sn = clamp(s, 0, 100) / 100;
    const ln = clamp(l, 0, 100) / 100;
    if (sn === 0) {
      const val = Math.round(ln * 255);
      return { r: val, g: val, b: val };
    }
    const hue2rgb = (p, q, t) => {
      let tt = t;
      if (tt < 0) tt += 1;
      if (tt > 1) tt -= 1;
      if (tt < 1 / 6) return p + (q - p) * 6 * tt;
      if (tt < 1 / 2) return q;
      if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
      return p;
    };
    const q = ln < 0.5 ? ln * (1 + sn) : ln + sn - ln * sn;
    const p = 2 * ln - q;
    return {
      r: Math.round(hue2rgb(p, q, hn + 1 / 3) * 255),
      g: Math.round(hue2rgb(p, q, hn) * 255),
      b: Math.round(hue2rgb(p, q, hn - 1 / 3) * 255),
    };
  }

  const hexToHsl = (hex) => rgbToHsl(hexToRgb(hex));
  const hslToHex = (hsl) => rgbToHex(hslToRgb(hsl));

  function hexToRgba(hex, opacity) {
    const { r, g, b } = hexToRgb(hex);
    const a = Math.round(clamp(opacity, 0, 1) * 100) / 100;
    return a >= 1 ? (normalizeHex(hex) || hex) : `rgba(${r}, ${g}, ${b}, ${a})`;
  }

  function hexToOklch(hex) {
    const { r, g, b } = hexToRgb(hex);
    const lin = (v) => { const s = v / 255; return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4); };
    const lr = lin(r), lg = lin(g), lb = lin(b);
    const l_ = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
    const m_ = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
    const s_ = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);
    const L = 0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_;
    const a = 1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_;
    const bV = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_;
    const C = Math.sqrt(a * a + bV * bV);
    let H = (Math.atan2(bV, a) * 180) / Math.PI;
    if (H < 0) H += 360;
    return `oklch(${(L * 100).toFixed(1)}% ${C.toFixed(3)} ${Math.round(H)})`;
  }

  function formatColor(hex, fmt) {
    const n = normalizeHex(hex) || '#000000';
    if (fmt === 'rgb') { const { r, g, b } = hexToRgb(n); return `rgb(${r}, ${g}, ${b})`; }
    if (fmt === 'hsl') { const { h, s, l } = hexToHsl(n); return `hsl(${h}, ${s}%, ${l}%)`; }
    if (fmt === 'oklch') return hexToOklch(n);
    return n;
  }

  function luminance(hex) {
    const { r, g, b } = hexToRgb(hex);
    const ch = (v) => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4); };
    return 0.2126 * ch(r) + 0.7152 * ch(g) + 0.0722 * ch(b);
  }

  function contrastRatio(a, b) {
    const l1 = luminance(a), l2 = luminance(b);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }

  function wcagLabel(ratio) {
    if (ratio >= 7) return { cls: 'tone-ok', text: 'AAA 통과' };
    if (ratio >= 4.5) return { cls: 'tone-ok', text: 'AA 통과' };
    if (ratio >= 3) return { cls: 'tone-warn', text: '큰 글씨 AA' };
    return { cls: 'tone-bad', text: '미달' };
  }

  function readableInk(hex) {
    return contrastRatio(hex, '#141518') >= contrastRatio(hex, '#FFFFFF') ? '#141518' : '#FFFFFF';
  }

  function simVision(hex, mode) {
    if (mode === 'normal') return normalizeHex(hex) || hex;
    const { r, g, b } = hexToRgb(hex);
    const mats = {
      protanopia: [0.567, 0.433, 0, 0.558, 0.442, 0, 0, 0.242, 0.758],
      deuteranopia: [0.625, 0.375, 0, 0.7, 0.3, 0, 0, 0.3, 0.7],
      tritanopia: [0.95, 0.05, 0, 0, 0.433, 0.567, 0, 0.475, 0.525],
    };
    const m = mats[mode];
    return rgbToHex({ r: r * m[0] + g * m[1] + b * m[2], g: r * m[3] + g * m[4] + b * m[5], b: r * m[6] + g * m[7] + b * m[8] });
  }

  function colorName(hex) {
    const { h, s, l } = hexToHsl(hex);
    if (l >= 92) return '오프화이트';
    if (l <= 14) return '딥 블랙';
    if (s <= 10) return l >= 70 ? '라이트 그레이' : l >= 40 ? '슬레이트 그레이' : '차콜 그레이';
    const tone = l >= 72 ? '소프트 ' : l <= 30 ? '딥 ' : '';
    if (h < 18 || h >= 342) return tone + '레드';
    if (h < 42) return tone + '오렌지';
    if (h < 64) return tone + '옐로';
    if (h < 155) return tone + '그린';
    if (h < 192) return tone + '민트';
    if (h < 228) return tone + '스카이';
    if (h < 262) return tone + '블루';
    if (h < 305) return tone + '바이올렛';
    return tone + '로즈';
  }

  const rnd = (a, b) => a + Math.random() * (b - a);

  function generateHarmony(count, mode, seedHex) {
    const base = seedHex ? hexToHsl(seedHex) : { h: Math.floor(Math.random() * 360), s: Math.floor(rnd(45, 78)), l: Math.floor(rnd(38, 62)) };
    const out = [];
    for (let i = 0; i < count; i++) {
      const t = count === 1 ? 0.5 : i / (count - 1);
      let h = base.h, s = base.s, l = base.l;
      if (mode === 'analogous') {
        h = (base.h + (i - Math.floor(count / 2)) * rnd(20, 32) + 360) % 360;
        s = clamp(base.s + (i % 2 === 0 ? 6 : -8), 28, 86);
        l = clamp(24 + t * 56 + rnd(-4, 4), 18, 88);
      } else if (mode === 'complementary') {
        const comp = i >= Math.ceil(count / 2);
        h = (base.h + (comp ? 180 : 0) + rnd(-8, 8) + 360) % 360;
        s = clamp(base.s + rnd(-12, 10), 22, 85);
        l = comp ? clamp(32 + ((i - Math.ceil(count / 2)) / Math.max(1, count - 2)) * 42, 22, 86) : clamp(22 + i * 24, 18, 82);
      } else if (mode === 'triadic') {
        h = (base.h + (i % 3) * 120 + rnd(-6, 6) + 360) % 360;
        s = clamp(base.s + rnd(-12, 12), 28, 82);
        l = clamp(26 + t * 50 + rnd(-6, 6), 20, 84);
      } else if (mode === 'split') {
        const ang = [0, 150, 210, 12, 195, 345];
        h = (base.h + ang[i % ang.length] + rnd(-5, 5) + 360) % 360;
        s = clamp(base.s + rnd(-10, 8), 25, 84);
        l = clamp(25 + t * 52, 20, 86);
      } else if (mode === 'monochromatic') {
        h = base.h;
        s = clamp(base.s - 10 + (1 - Math.abs(t - 0.5) * 2) * 18, 12, 88);
        l = clamp(16 + t * 72, 14, 92);
      } else if (mode === 'pastel') {
        h = (base.h + i * rnd(28, 52) + 360) % 360;
        s = clamp(rnd(40, 68), 35, 72);
        l = clamp(rnd(74, 88), 72, 91);
      } else if (mode === 'deep') {
        h = (base.h + i * rnd(24, 48) + 360) % 360;
        s = clamp(rnd(26, 58), 22, 65);
        l = clamp(14 + t * 34, 12, 54);
      } else {
        const step = rnd(25, 58);
        if (i === 0) { h = base.h; s = clamp(rnd(22, 42), 18, 48); l = clamp(rnd(15, 26), 14, 28); }
        else if (i === count - 1) { h = (base.h + step * 0.5) % 360; s = clamp(rnd(12, 34), 10, 38); l = clamp(rnd(85, 94), 82, 95); }
        else { h = (base.h + i * step * (i % 2 === 0 ? 1 : -0.6) + 360) % 360; s = clamp(base.s + rnd(-14, 12), 28, 82); l = clamp(32 + t * 44 + rnd(-6, 6), 28, 76); }
      }
      out.push(hslToHex({ h, s, l }));
    }
    return out;
  }

  function exportPalette(swatches, fmt) {
    const colors = swatches.map((s) => s.hex.toUpperCase());
    if (fmt === 'css') return `:root {\n${colors.map((c, i) => `  --color-${i + 1}: ${c};`).join('\n')}\n}`;
    if (fmt === 'tailwind') return `@theme {\n${colors.map((c, i) => `  --color-brand-${i + 1}: ${c};`).join('\n')}\n}`;
    if (fmt === 'scss') return colors.map((c, i) => `$color-${i + 1}: ${c};`).join('\n');
    if (fmt === 'json') {
      const obj = {};
      colors.forEach((c, i) => { obj[`color-${i + 1}`] = c; });
      return JSON.stringify(obj, null, 2);
    }
    const w = colors.length * 160;
    const rects = colors.map((c, i) => `  <rect x="${i * 160}" y="0" width="160" height="240" fill="${c}" />\n  <text x="${i * 160 + 80}" y="218" fill="${readableInk(c)}" font-family="monospace" font-size="14" text-anchor="middle">${c}</text>`).join('\n');
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="240" viewBox="0 0 ${w} 240">\n${rects}\n</svg>`;
  }

  function sortStops(stops) {
    return [...stops].sort((a, b) => a.position - b.position);
  }

  function buildGradientVal(g) {
    const sorted = sortStops(g.stops);
    const list = sorted.map((s) => `${hexToRgba(s.hex, s.opacity)} ${Math.round(s.position)}%`).join(', ');
    if (g.type === 'radial') return `${g.repeating ? 'repeating-' : ''}radial-gradient(${g.radialShape} at ${g.radialPosition}, ${list})`;
    if (g.type === 'conic') return `${g.repeating ? 'repeating-' : ''}conic-gradient(from ${Math.round(g.angle)}deg at ${g.radialPosition}, ${list})`;
    return `${g.repeating ? 'repeating-' : ''}linear-gradient(${Math.round(g.angle)}deg, ${list})`;
  }

  function buildGradientCss(g) {
    const val = buildGradientVal(g);
    const first = sortStops(g.stops)[0]?.hex || '#000000';
    if (state.gradTailwind) return `className="bg-[${val.replace(/\s+/g, '_')}]"`;
    if (!state.gradMultiline) return state.gradFallback ? `background-color: ${first}; background-image: ${val};` : `background: ${val};`;
    const sorted = sortStops(g.stops);
    const lines = sorted.map((s) => `  ${hexToRgba(s.hex, s.opacity)} ${Math.round(s.position)}%`).join(',\n');
    let head = `${g.repeating ? 'repeating-' : ''}linear-gradient(\n  ${Math.round(g.angle)}deg,`;
    if (g.type === 'radial') head = `${g.repeating ? 'repeating-' : ''}radial-gradient(\n  ${g.radialShape} at ${g.radialPosition},`;
    if (g.type === 'conic') head = `${g.repeating ? 'repeating-' : ''}conic-gradient(\n  from ${Math.round(g.angle)}deg at ${g.radialPosition},`;
    return `${state.gradFallback ? `background-color: ${first};\n` : ''}background-image: ${head}\n${lines}\n);`;
  }

  function suggestFg(fgHex, bgHex, target) {
    const bgLum = luminance(bgHex);
    const hsl = hexToHsl(fgHex);
    const darker = bgLum > 0.35;
    for (let step = 0; step <= 100; step++) {
      const nextL = darker ? Math.max(0, hsl.l - step) : Math.min(100, hsl.l + step);
      const cand = hslToHex({ ...hsl, l: nextL });
      if (contrastRatio(cand, bgHex) >= target) return cand;
    }
    return contrastRatio('#0B0C0E', bgHex) >= contrastRatio('#FFFFFF', bgHex) ? '#0B0C0E' : '#FFFFFF';
  }

  function downloadCanvas(canvas, filename) {
    const a = document.createElement('a');
    a.download = filename;
    a.href = canvas.toDataURL('image/png');
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  function downloadPalettePng(swatches) {
    const canvas = document.createElement('canvas');
    canvas.width = 1200; canvas.height = 630;
    const ctx = canvas.getContext('2d');
    const bw = 1200 / swatches.length;
    swatches.forEach((s, i) => {
      ctx.fillStyle = s.hex;
      ctx.fillRect(i * bw, 0, Math.ceil(bw), 630);
      ctx.fillStyle = readableInk(s.hex);
      ctx.font = '600 28px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(s.hex.toUpperCase(), i * bw + bw / 2, 574);
    });
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.fillRect(0, 600, 1200, 30);
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.font = '500 13px sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('TintGrid', 1180, 620);
    downloadCanvas(canvas, 'tintgrid-palette.png');
  }

  function downloadGradientPng(g) {
    const w = 1920, h = 1080;
    const canvas = document.createElement('canvas');
    canvas.width = w; canvas.height = h;
    const ctx = canvas.getContext('2d');
    const sorted = sortStops(g.stops);
    let grad;
    if (g.type === 'radial') {
      grad = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, Math.max(w, h) * 0.6);
    } else if (g.type === 'conic' && typeof ctx.createConicGradient === 'function') {
      grad = ctx.createConicGradient(((g.angle - 90) * Math.PI) / 180, w / 2, h / 2);
    } else {
      const rad = ((g.angle - 90) * Math.PI) / 180;
      const half = Math.abs(w * Math.cos(rad)) / 2 + Math.abs(h * Math.sin(rad)) / 2;
      grad = ctx.createLinearGradient(w / 2 - Math.cos(rad) * half, h / 2 - Math.sin(rad) * half, w / 2 + Math.cos(rad) * half, h / 2 + Math.sin(rad) * half);
    }
    sorted.forEach((s) => grad.addColorStop(s.position / 100, hexToRgba(s.hex, s.opacity)));
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    downloadCanvas(canvas, 'tintgrid-gradient.png');
  }

  async function copyText(text, label) {
    let ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        ok = true;
      }
    } catch (_) {}
    if (!ok) {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.cssText = 'position:fixed;left:-9999px;opacity:0;';
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch (_) {}
    }
    showToast(ok ? label : '복사에 실패했습니다. 직접 선택해 복사해 주세요.');
    return ok;
  }

  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (_) {}
  }

  /* -------------------- App State -------------------- */
  const state = {
    isDark: document.documentElement.classList.contains('dark'),
    route: parseHashRoute(),
    harmonyMode: 'balanced',
    seedHex: '',
    history: [[
      { id: createId('sw'), hex: '#111827', locked: false },
      { id: createId('sw'), hex: '#1D4ED8', locked: false },
      { id: createId('sw'), hex: '#3B82F6', locked: false },
      { id: createId('sw'), hex: '#93C5FD', locked: false },
      { id: createId('sw'), hex: '#EFF3F8', locked: false },
    ]],
    historyIdx: 0,
    colorFormat: 'hex',
    visionMode: 'normal',
    editingSwatchId: null,
    inspectorTab: 'export',
    exportFmt: 'css',
    savePaletteOpen: false,

    gradient: {
      ...CURATED_GRADIENTS[0],
      stops: CURATED_GRADIENTS[0].stops.map((s) => ({ ...s, id: createId('st') })),
    },
    gradPresetCat: 'all',
    gradFallback: true,
    gradMultiline: true,
    gradTailwind: false,
    gradSampleText: false,
    gradExpanded: false,
    saveGradOpen: false,

    contrastFg: '#17181B',
    contrastBg: '#F7F7F5',

    guideCategory: 'all',
    openFaqId: FAQ_ITEMS[0].id,

    savedPalettes: loadStorage(STORAGE_PALETTES, []),
    savedGradients: loadStorage(STORAGE_GRADIENTS, []),
  };

  function currentSwatches() {
    return state.history[state.historyIdx];
  }

  function pushHistory(next) {
    state.history = state.history.slice(0, state.historyIdx + 1).concat([next]).slice(-30);
    state.historyIdx = state.history.length - 1;
  }

  function parseHashRoute() {
    const h = (window.location.hash || '').replace(/^#\/?/, '').split('?')[0];
    if (['palette', 'gradient', 'contrast', 'guide', 'saved'].includes(h)) return h;
    return 'palette';
  }

  /* -------------------- Toast & Modal -------------------- */
  let toastTimer = null;
  function showToast(text) {
    const el = document.getElementById('toast');
    const txt = document.getElementById('toast-text');
    const ic = document.getElementById('toast-icon');
    if (!el || !txt) return;
    ic.innerHTML = ICON.check;
    txt.textContent = text;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2200);
  }

  function openLegalModal(type) {
    const modal = document.getElementById('legal-modal');
    const title = document.getElementById('modal-title');
    const body = document.getElementById('modal-body');
    const closeBtn = document.getElementById('modal-close');
    closeBtn.innerHTML = ICON.close;

    if (type === 'privacy') {
      title.textContent = '개인정보처리방침';
      body.innerHTML = `
        <p style="font-size:12px;color:var(--text-muted)">시행일: 2026년 12월 25일</p>
        <p>TintGrid(이하 "서비스")는 별도의 회원가입 없이 이용할 수 있는 무료 웹 도구이며, 사용자의 이름·이메일·비밀번호 등 개인 식별 정보를 자체 서버에 수집하거나 저장하지 않습니다.</p>
        <h3>1. 브라우저 로컬 저장소 사용</h3>
        <p>라이트/다크 테마 설정, 즐겨찾기로 저장한 색상 팔레트 및 CSS 그라데이션 데이터는 오직 사용자 기기의 브라우저 로컬 저장소(localStorage)에만 보관됩니다. 사용자는 브라우저 설정에서 언제든 삭제할 수 있습니다.</p>
        <h3>2. 광고 및 제3자 쿠키 안내 (Google AdSense)</h3>
        <p>서비스 운영을 위해 향후 Google AdSense 등 제3자 광고 사업자가 게재하는 광고가 포함될 수 있습니다. Google을 포함한 제3자 공급업체는 쿠키를 사용해 이전 방문 기록을 기반으로 맞춤형 광고를 제공할 수 있습니다.</p>
        <p>사용자는 Google 광고 설정 페이지(adssettings.google.com)에서 맞춤형 광고 쿠키 사용을 거부하거나 브라우저 쿠키 차단 설정으로 제어할 수 있습니다.</p>
        <h3>3. 정책 변경</h3>
        <p>본 방침의 내용이 변경되는 경우 본 페이지를 통해 공지합니다.</p>
      `;
    } else if (type === 'terms') {
      title.textContent = '이용약관';
      body.innerHTML = `
        <p style="font-size:12px;color:var(--text-muted)">시행일: 2026년 12월 25일</p>
        <h3>1. 서비스 목적 및 이용 범위</h3>
        <p>TintGrid는 디자이너와 개발자가 색상 팔레트, CSS 그라데이션, 명도 대비 수치를 손쉽게 생성하고 복사할 수 있도록 돕는 무료 유틸리티입니다.</p>
        <h3>2. 생성 결과물의 상업적 이용</h3>
        <p>서비스에서 생성한 모든 색상 코드(HEX, RGB, HSL, OKLCH), CSS/Tailwind/SCSS 스니펫, SVG/PNG 이미지는 개인 및 상업적 프로젝트에 제한 없이 무료로 사용할 수 있습니다.</p>
        <h3>3. 면책 조항</h3>
        <p>명도 대비 수치는 W3C WCAG 2.1 공식을 기반으로 계산되나, 실제 디스플레이 환경 및 브라우저 렌더링 특성에 따라 미세한 차이가 있을 수 있습니다.</p>
      `;
    } else {
      title.textContent = 'TintGrid 소개';
      body.innerHTML = `
        <p>TintGrid는 복잡한 설치나 빌드 과정 없이 브라우저를 열자마자 실무에 쓸 수 있는 색상 조합, CSS 그라데이션, 웹 접근성 명도 대비 검사를 제공하는 한국어 컬러 스튜디오입니다.</p>
        <p>색상환 조화 알고리즘, 색각 이상 시뮬레이션, Tailwind v4 및 CSS 변수 원클릭 복사, 고해상도 PNG 저장까지 디자인과 프론트엔드 개발 사이를 잇는 핵심 작업 흐름을 한 곳에 담았습니다.</p>
        <p>모든 데이터 처리는 외부 서버 전송 없이 브라우저 내부에서 안전하게 수행됩니다.</p>
      `;
    }
    modal.classList.remove('hidden');
  }

  function closeLegalModal() {
    document.getElementById('legal-modal').classList.add('hidden');
  }

  /* -------------------- Theme & Navigation -------------------- */
  function syncThemeUI() {
    document.documentElement.classList.toggle('dark', state.isDark);
    const meta = document.getElementById('theme-color-meta');
    if (meta) meta.setAttribute('content', state.isDark ? '#111214' : '#f7f7f5');
    const btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.innerHTML = state.isDark ? `${ICON.sun}<span>라이트</span>` : `${ICON.moon}<span>다크</span>`;
      btn.setAttribute('aria-label', state.isDark ? '라이트 모드로 전환' : '다크 모드로 전환');
    }
    saveStorage(STORAGE_THEME, state.isDark ? 'dark' : 'light');
  }

  function navigate(route, scrollTargetId) {
    state.route = route;
    if (window.location.hash !== `#${route}`) {
      history.pushState(null, '', `#${route}`);
    }
    document.getElementById('mobile-nav').classList.add('hidden');
    document.getElementById('mobile-menu-toggle').setAttribute('aria-expanded', 'false');
    document.getElementById('mobile-menu-toggle').innerHTML = ICON.menu;
    renderAll();
    if (scrollTargetId) {
      setTimeout(() => {
        const el = document.getElementById(scrollTargetId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function syncNavAndMeta() {
    const savedCount = state.savedPalettes.length + state.savedGradients.length;
    const savedLabel = savedCount > 0 ? `저장함 (${savedCount})` : '저장함';
    const navSaved = document.getElementById('nav-saved-link');
    const mobSaved = document.getElementById('mobile-saved-link');
    if (navSaved) navSaved.textContent = savedLabel;
    if (mobSaved) mobSaved.textContent = savedLabel;

    document.querySelectorAll('[data-nav]').forEach((el) => {
      if (el.classList.contains('nav-link') || el.classList.contains('mobile-nav-link')) {
        el.classList.toggle('active', el.dataset.nav === state.route);
      }
    });

    const m = ROUTE_META[state.route];
    document.title = m.docTitle;
    const robots = document.querySelector('meta[name="robots"]');
    if (robots) robots.setAttribute('content', m.robots);

    document.getElementById('page-title').textContent = m.title;
    document.getElementById('page-subtitle').textContent = m.subtitle;
    const bc = document.getElementById('breadcrumb');
    const bcCur = document.getElementById('breadcrumb-current');
    if (state.route === 'palette') bc.classList.add('hidden');
    else {
      bc.classList.remove('hidden');
      bcCur.textContent = m.breadcrumb;
    }

    // Policy-guarded AdSense slot (never on #saved)
    const adEl = document.getElementById('ad-slot-below');
    const eligible = ADSENSE_CONFIG.client && ADSENSE_CONFIG.slotBelowStudio && state.route !== 'saved';
    if (eligible) {
      adEl.classList.remove('hidden');
      if (!adEl.dataset.mounted) {
        adEl.dataset.mounted = '1';
        adEl.innerHTML = `<span class="ad-label">광고</span><ins class="adsbygoogle" style="display:block;width:100%;max-width:970px" data-ad-client="${esc(ADSENSE_CONFIG.client)}" data-ad-slot="${esc(ADSENSE_CONFIG.slotBelowStudio)}" data-ad-format="auto" data-full-width-responsive="true"></ins>`;
        try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (_) {}
      }
    } else {
      adEl.classList.add('hidden');
    }
  }

  /* -------------------- Render Views -------------------- */
  function renderPaletteView(root) {
    const swatches = currentSwatches();
    const editing = swatches.find((s) => s.id === state.editingSwatchId) || null;
    const exported = exportPalette(swatches, state.exportFmt);

    const byLight = [...swatches].sort((a, b) => hexToHsl(b.hex).l - hexToHsl(a.hex).l);
    const pBg = byLight[0].hex;
    const pDark = byLight[byLight.length - 1].hex;
    const pAccent = swatches[1]?.hex === pDark || swatches[1]?.hex === pBg ? (swatches[2]?.hex || swatches[0].hex) : (swatches[1]?.hex || swatches[0].hex);
    const pSub1 = swatches[3]?.hex || swatches[0].hex;
    const pSub2 = swatches[4]?.hex || byLight[0].hex;

    const swatchCols = swatches.map((s, idx) => {
      const vis = simVision(s.hex, state.visionMode);
      const ink = readableInk(vis);
      const inkCls = ink === '#FFFFFF' ? 'light-ink' : 'dark-ink';
      const val = formatColor(vis, state.colorFormat);
      const name = colorName(s.hex);
      return `
        <div class="swatch-col" style="background:${vis};color:${ink}">
          <div class="swatch-top">
            <span class="swatch-idx">0${idx + 1}</span>
            <div class="swatch-tools">
              ${idx > 0 ? `<button type="button" class="swatch-icon-btn ${inkCls}" data-sw-move="${idx}:-1" title="왼쪽 이동" aria-label="왼쪽 이동">${ICON.left}</button>` : ''}
              ${idx < swatches.length - 1 ? `<button type="button" class="swatch-icon-btn ${inkCls}" data-sw-move="${idx}:1" title="오른쪽 이동" aria-label="오른쪽 이동">${ICON.right}</button>` : ''}
              <button type="button" class="swatch-icon-btn ${inkCls} ${editing && editing.id === s.id ? 'active' : ''}" data-sw-edit="${s.id}" title="미세 조정" aria-label="색상 미세 조정">${ICON.sliders}</button>
              <button type="button" class="swatch-icon-btn ${inkCls}" data-sw-lock="${s.id}" title="${s.locked ? '잠금 해제' : '잠금'}" aria-label="${s.locked ? '잠금 해제' : '잠금'}">${s.locked ? ICON.lock : ICON.unlock}</button>
              ${swatches.length > 3 ? `<button type="button" class="swatch-icon-btn ${inkCls}" data-sw-del="${s.id}" title="색상 삭제" aria-label="색상 삭제">${ICON.trash}</button>` : ''}
            </div>
          </div>
          <div>
            <button type="button" class="swatch-copy-btn ${inkCls}" data-copy="${esc(val)}" data-copy-label="${esc(val)} 복사됨" style="color:${ink}">
              <span class="swatch-code">${esc(val)} ${ICON.copy}</span>
              <span class="swatch-sub">${s.locked ? `${name} · 잠김` : name}</span>
            </button>
          </div>
        </div>`;
    }).join('');

    const editorHtml = editing ? (() => {
      const hsl = hexToHsl(editing.hex);
      return `
        <div class="drawer-strip">
          <div style="display:flex;align-items:center;gap:10px">
            <input type="color" class="color-chip-input" id="edit-sw-picker" value="${editing.hex}" style="width:38px;height:38px" aria-label="색상 선택" />
            <input type="text" class="text-input mono" id="edit-sw-hex" value="${editing.hex}" style="width:94px" aria-label="HEX 입력" />
          </div>
          <div class="hsl-grid">
            <label class="slider-label">
              <span class="slider-label-row"><span>색상 (H)</span><span class="mono tabular">${hsl.h}°</span></span>
              <input type="range" class="studio-range" id="edit-sw-h" min="0" max="360" value="${hsl.h}" style="background:linear-gradient(to right,#ef4444,#f59e0b,#22c55e,#06b6d4,#3b82f6,#a855f7,#ef4444)" />
            </label>
            <label class="slider-label">
              <span class="slider-label-row"><span>채도 (S)</span><span class="mono tabular">${hsl.s}%</span></span>
              <input type="range" class="studio-range" id="edit-sw-s" min="0" max="100" value="${hsl.s}" style="background:linear-gradient(to right,${hslToHex({ ...hsl, s: 0 })},${hslToHex({ ...hsl, s: 100 })})" />
            </label>
            <label class="slider-label">
              <span class="slider-label-row"><span>명도 (L)</span><span class="mono tabular">${hsl.l}%</span></span>
              <input type="range" class="studio-range" id="edit-sw-l" min="5" max="96" value="${hsl.l}" style="background:linear-gradient(to right,${hslToHex({ ...hsl, l: 8 })},${hslToHex({ ...hsl, l: 50 })},${hslToHex({ ...hsl, l: 96 })})" />
            </label>
          </div>
          <button type="button" class="btn btn-surface btn-sm" id="edit-sw-close">완료</button>
        </div>`;
    })() : '';

    const inspectorHtml = (() => {
      if (state.inspectorTab === 'export') {
        const tabs = [['css', 'CSS 변수'], ['tailwind', 'Tailwind v4'], ['scss', 'SCSS'], ['json', 'JSON'], ['svg', 'SVG']];
        return `
          <div class="card">
            <div class="code-head">
              <div class="segmented">
                ${tabs.map(([v, l]) => `<button type="button" class="seg-btn ${state.exportFmt === v ? 'active' : ''}" data-exp-fmt="${v}">${l}</button>`).join('')}
              </div>
              <button type="button" class="btn btn-surface btn-sm" data-copy-export>${ICON.copy}<span>전체 복사</span></button>
            </div>
            <pre class="code-block"><code>${esc(exported)}</code></pre>
          </div>`;
      }
      if (state.inspectorTab === 'contrast') {
        return `
          <div class="card table-wrap">
            <table class="data-table">
              <thead><tr><th>색상</th><th>흰 배경 (#FFFFFF)</th><th>다크 배경 (#111214)</th><th>권장 글자색</th></tr></thead>
              <tbody>
                ${swatches.map((s) => {
                  const wr = contrastRatio(s.hex, '#FFFFFF');
                  const dr = contrastRatio(s.hex, '#111214');
                  const wg = wcagLabel(wr), dg = wcagLabel(dr);
                  const best = readableInk(s.hex);
                  return `<tr>
                    <td><div style="display:flex;align-items:center;gap:10px"><span style="width:26px;height:26px;border-radius:6px;background:${s.hex};border:1px solid rgba(128,128,128,.25);flex-shrink:0"></span><div><div class="mono tabular" style="font-size:12px;font-weight:600">${s.hex}</div><div style="font-size:12px;color:var(--text-muted)">${colorName(s.hex)}</div></div></div></td>
                    <td><div class="mono tabular" style="font-size:12px;font-weight:600">${wr.toFixed(2)}:1</div><div class="${wg.cls}" style="font-size:12px">${wg.text}</div></td>
                    <td><div class="mono tabular" style="font-size:12px;font-weight:600">${dr.toFixed(2)}:1</div><div class="${dg.cls}" style="font-size:12px">${dg.text}</div></td>
                    <td><span style="display:inline-block;padding:4px 10px;border-radius:6px;font-size:12px;font-weight:600;background:${s.hex};color:${best}">${best === '#FFFFFF' ? '밝은 텍스트' : '어두운 텍스트'}</span></td>
                  </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>`;
      }
      const pBgInk = readableInk(pBg);
      return `
        <div class="preview-mock" style="background:${pBg};color:${pBgInk}">
          <div class="preview-nav" style="border-bottom:1px solid rgba(128,128,128,0.22)">
            <strong style="font-family:var(--font-display)">Brand Studio</strong>
            <span style="padding:6px 12px;border-radius:6px;font-size:12px;font-weight:600;background:${pAccent};color:${readableInk(pAccent)}">시작하기</span>
          </div>
          <div class="preview-body">
            <div class="stack-sm">
              <span style="font-size:12px;opacity:.7">실제 인터페이스 배색 시뮬레이션</span>
              <h3 style="font-size:24px;line-height:1.3">현재 팔레트가 웹 화면에 적용되었을 때의 균형을 확인하세요</h3>
              <p style="font-size:14px;opacity:.78;line-height:1.6">배경(60%)과 구조 표면(30%), 강조 버튼(10%)의 비율이 자연스러운지 텍스트 가독성과 함께 바로 점검할 수 있습니다.</p>
              <div style="display:flex;flex-wrap:wrap;gap:10px;padding-top:6px">
                <span style="padding:10px 18px;border-radius:8px;font-size:13px;font-weight:600;background:${pDark};color:${readableInk(pDark)}">주요 행동 버튼</span>
                <span style="padding:10px 18px;border-radius:8px;font-size:13px;font-weight:500;border:1px solid rgba(128,128,128,0.4)">보조 버튼</span>
              </div>
            </div>
            <div class="stack-sm">
              <div style="padding:20px;border-radius:12px;background:${pDark};color:${readableInk(pDark)}">
                <div style="font-size:12px;opacity:.7">월간 활성 프로젝트</div>
                <div class="mono tabular" style="font-size:28px;font-weight:600;margin-top:4px">1,284</div>
                <div style="margin-top:14px;height:8px;border-radius:99px;background:rgba(255,255,255,.16);overflow:hidden">
                  <div style="width:72%;height:100%;border-radius:99px;background:${pAccent}"></div>
                </div>
              </div>
              <div class="preview-chip-grid">
                <div style="padding:14px;border-radius:10px;background:${pSub1};color:${readableInk(pSub1)}"><div style="font-size:11px;opacity:.75">서브 컬러</div><div class="mono" style="font-size:12px;font-weight:600;margin-top:3px">${pSub1}</div></div>
                <div style="padding:14px;border-radius:10px;background:${pSub2};color:${readableInk(pSub2)}"><div style="font-size:11px;opacity:.75">라이트 표면</div><div class="mono" style="font-size:12px;font-weight:600;margin-top:3px">${pSub2}</div></div>
              </div>
            </div>
          </div>
        </div>`;
    })();

    root.innerHTML = `
      <div class="stack-lg">
        <div class="toolbar">
          <div class="toolbar-group">
            <label class="field-inline">
              <span>조화 규칙</span>
              <select class="select-input" id="harmony-select">
                ${HARMONY_MODES.map((m) => `<option value="${m.value}" ${state.harmonyMode === m.value ? 'selected' : ''}>${m.label}</option>`).join('')}
              </select>
            </label>
            <div class="seed-box">
              <span style="font-size:12px;color:var(--text-muted)">기준색</span>
              <input type="color" class="color-chip-input" id="seed-picker" style="width:22px;height:22px" value="${normalizeHex(state.seedHex) || swatches[1]?.hex || '#2563EB'}" aria-label="기준색 선택" />
              <input type="text" class="seed-input" id="seed-input" value="${esc(state.seedHex)}" placeholder="자동" aria-label="기준 HEX 입력" />
              ${state.seedHex ? `<button type="button" class="btn-ghost-icon" style="width:22px;height:22px" id="seed-clear" aria-label="기준색 초기화">${ICON.xSmall}</button>` : ''}
            </div>
            <div class="count-stepper">
              <button type="button" id="sw-dec" ${swatches.length <= 3 ? 'disabled' : ''} aria-label="색상 개수 줄이기">${ICON.minus}</button>
              <span class="count-val">${swatches.length}색</span>
              <button type="button" id="sw-inc" ${swatches.length >= 6 ? 'disabled' : ''} aria-label="색상 개수 늘리기">${ICON.plus}</button>
            </div>
          </div>
          <div class="toolbar-group">
            <div class="undo-group">
              <button type="button" id="sw-undo" ${state.historyIdx <= 0 ? 'disabled' : ''} title="실행 취소" aria-label="실행 취소">${ICON.undo}</button>
              <button type="button" id="sw-redo" ${state.historyIdx >= state.history.length - 1 ? 'disabled' : ''} title="다시 실행" aria-label="다시 실행">${ICON.redo}</button>
            </div>
            <button type="button" class="btn btn-primary" id="btn-regen">${ICON.shuffle}<span>새 팔레트</span><span class="mono" style="font-size:11px;opacity:.65">Space</span></button>
          </div>
        </div>

        <div class="card">
          <div class="swatch-strip">${swatchCols}</div>
          ${editorHtml}
          <div class="action-strip">
            <div class="toolbar-group">
              <div class="segmented">
                ${['hex', 'rgb', 'hsl', 'oklch'].map((f) => `<button type="button" class="seg-btn mono ${state.colorFormat === f ? 'active' : ''}" data-fmt="${f}">${f.toUpperCase()}</button>`).join('')}
              </div>
              <label class="field-inline">
                <span>시각 검증</span>
                <select class="select-input select-input-sm" id="vision-select">
                  ${VISION_MODES.map((v) => `<option value="${v.value}" ${state.visionMode === v.value ? 'selected' : ''}>${v.label}</option>`).join('')}
                </select>
              </label>
            </div>
            <div class="toolbar-group">
              <button type="button" class="btn btn-surface btn-sm" id="btn-to-grad">그라데이션 변환</button>
              <button type="button" class="btn btn-surface btn-sm" id="btn-pal-save-toggle">${ICON.bookmark}<span>저장</span></button>
              <button type="button" class="btn btn-surface btn-sm" id="btn-pal-png">${ICON.download}<span>PNG</span></button>
              <button type="button" class="btn btn-primary btn-sm" id="btn-pal-copy-css">${ICON.copy}<span>CSS 복사</span></button>
            </div>
          </div>
          ${state.savePaletteOpen ? `
            <form class="drawer-strip" id="pal-save-form">
              <input type="text" class="text-input" id="pal-save-name" style="flex:1;min-width:200px;height:36px" placeholder="팔레트 이름 (예: 메인 대시보드 컬러)" />
              <button type="submit" class="btn btn-primary btn-sm">저장함에 추가</button>
              <button type="button" class="btn btn-surface btn-sm" id="pal-save-cancel">취소</button>
            </form>` : ''}
        </div>

        <section class="stack-md">
          <div class="underline-tabs">
            <button type="button" class="utab ${state.inspectorTab === 'export' ? 'active' : ''}" data-insp="export">코드 내보내기</button>
            <button type="button" class="utab ${state.inspectorTab === 'contrast' ? 'active' : ''}" data-insp="contrast">명도 대비 검사 (WCAG)</button>
            <button type="button" class="utab ${state.inspectorTab === 'preview' ? 'active' : ''}" data-insp="preview">UI 적용 미리보기</button>
          </div>
          ${inspectorHtml}
        </section>

        <section class="stack-md">
          <div>
            <h2 style="font-size:20px">추천 색상 팔레트</h2>
            <p style="font-size:14px;color:var(--text-muted);margin-top:4px">실무 웹·브랜드 프로젝트에 바로 적용할 수 있는 검증된 조합입니다. 클릭하면 편집기에 불러옵니다.</p>
          </div>
          <div class="grid-4">
            ${CURATED_PALETTES.map((p) => `
              <div class="preset-card">
                <button type="button" class="preset-strip" data-curated-pal="${p.id}" aria-label="${esc(p.name)} 적용">
                  ${p.colors.map((c) => `<span style="background:${c}"></span>`).join('')}
                </button>
                <div class="preset-meta">
                  <button type="button" class="preset-title-btn" data-curated-pal="${p.id}">
                    <div class="preset-title">${esc(p.name)}</div>
                    <div class="preset-sub">${esc(p.category)}</div>
                  </button>
                  <button type="button" class="btn-ghost-icon" data-copy="${esc(p.colors.join(', '))}" data-copy-label="${esc(p.name)} HEX 복사됨" title="HEX 복사" aria-label="HEX 복사">${ICON.copy}</button>
                </div>
              </div>`).join('')}
          </div>
        </section>
      </div>
    `;

    // Bind Palette Events
    root.querySelector('#harmony-select').onchange = (e) => {
      state.harmonyMode = e.target.value;
      regeneratePalette();
    };
    root.querySelector('#seed-picker').oninput = (e) => {
      state.seedHex = e.target.value.toUpperCase();
      regeneratePalette();
    };
    root.querySelector('#seed-input').onchange = (e) => {
      const val = e.target.value.trim();
      if (!val) { state.seedHex = ''; renderAll(); return; }
      const norm = normalizeHex(val);
      if (norm) { state.seedHex = norm; regeneratePalette(); }
      else renderAll();
    };
    const clearBtn = root.querySelector('#seed-clear');
    if (clearBtn) clearBtn.onclick = () => { state.seedHex = ''; renderAll(); };

    root.querySelector('#sw-dec').onclick = () => {
      if (swatches.length <= 3) return;
      pushHistory(swatches.slice(0, -1));
      renderAll();
    };
    root.querySelector('#sw-inc').onclick = () => {
      if (swatches.length >= 6) return;
      const [extra] = generateHarmony(1, state.harmonyMode, swatches[swatches.length - 1].hex);
      pushHistory(swatches.concat([{ id: createId('sw'), hex: extra, locked: false }]));
      renderAll();
    };
    root.querySelector('#sw-undo').onclick = () => { if (state.historyIdx > 0) { state.historyIdx--; renderAll(); } };
    root.querySelector('#sw-redo').onclick = () => { if (state.historyIdx < state.history.length - 1) { state.historyIdx++; renderAll(); } };
    root.querySelector('#btn-regen').onclick = regeneratePalette;

    root.querySelectorAll('[data-sw-lock]').forEach((b) => {
      b.onclick = () => {
        const id = b.dataset.swLock;
        state.history[state.historyIdx] = swatches.map((s) => (s.id === id ? { ...s, locked: !s.locked } : s));
        renderAll();
      };
    });
    root.querySelectorAll('[data-sw-del]').forEach((b) => {
      b.onclick = () => {
        const id = b.dataset.swDel;
        if (swatches.length <= 3) return;
        if (state.editingSwatchId === id) state.editingSwatchId = null;
        pushHistory(swatches.filter((s) => s.id !== id));
        renderAll();
      };
    });
    root.querySelectorAll('[data-sw-move]').forEach((b) => {
      b.onclick = () => {
        const [iStr, dStr] = b.dataset.swMove.split(':');
        const i = Number(iStr), t = i + Number(dStr);
        if (t < 0 || t >= swatches.length) return;
        const copy = [...swatches];
        [copy[i], copy[t]] = [copy[t], copy[i]];
        pushHistory(copy);
        renderAll();
      };
    });
    root.querySelectorAll('[data-sw-edit]').forEach((b) => {
      b.onclick = () => {
        state.editingSwatchId = state.editingSwatchId === b.dataset.swEdit ? null : b.dataset.swEdit;
        renderAll();
      };
    });

    if (editing) {
      const applyLiveSwatchHex = (hex, rerender) => {
        const norm = normalizeHex(hex);
        if (!norm) return;
        const idx = swatches.findIndex((s) => s.id === editing.id);
        state.history[state.historyIdx] = swatches.map((s) => (s.id === editing.id ? { ...s, hex: norm } : s));
        if (rerender) { renderAll(); return; }
        const cols = root.querySelectorAll('.swatch-col');
        if (cols[idx]) {
          const vis = simVision(norm, state.visionMode);
          cols[idx].style.background = vis;
          cols[idx].style.color = readableInk(vis);
          const codeEl = cols[idx].querySelector('.swatch-code');
          if (codeEl) codeEl.innerHTML = `${esc(formatColor(vis, state.colorFormat))} ${ICON.copy}`;
        }
        const hexEl = root.querySelector('#edit-sw-hex'); if (hexEl) hexEl.value = norm;
        const pkEl = root.querySelector('#edit-sw-picker'); if (pkEl) pkEl.value = norm;
      };
      root.querySelector('#edit-sw-picker').oninput = (e) => applyLiveSwatchHex(e.target.value, false);
      root.querySelector('#edit-sw-picker').onchange = (e) => applyLiveSwatchHex(e.target.value, true);
      root.querySelector('#edit-sw-hex').onchange = (e) => applyLiveSwatchHex(e.target.value, true);
      ['h', 's', 'l'].forEach((ch) => {
        const el = root.querySelector(`#edit-sw-${ch}`);
        el.oninput = () => {
          const h = Number(root.querySelector('#edit-sw-h').value);
          const s = Number(root.querySelector('#edit-sw-s').value);
          const l = Number(root.querySelector('#edit-sw-l').value);
          applyLiveSwatchHex(hslToHex({ h, s, l }), false);
        };
        el.onchange = () => renderAll();
      });
      root.querySelector('#edit-sw-close').onclick = () => { state.editingSwatchId = null; renderAll(); };
    }

    root.querySelectorAll('[data-fmt]').forEach((b) => { b.onclick = () => { state.colorFormat = b.dataset.fmt; renderAll(); }; });
    root.querySelector('#vision-select').onchange = (e) => { state.visionMode = e.target.value; renderAll(); };
    root.querySelectorAll('[data-insp]').forEach((b) => { b.onclick = () => { state.inspectorTab = b.dataset.insp; renderAll(); }; });
    root.querySelectorAll('[data-exp-fmt]').forEach((b) => { b.onclick = () => { state.exportFmt = b.dataset.expFmt; renderAll(); }; });
    const copyExp = root.querySelector('[data-copy-export]');
    if (copyExp) copyExp.onclick = () => copyText(exported, '코드가 클립보드에 복사되었습니다');

    root.querySelector('#btn-pal-copy-css').onclick = () => copyText(exportPalette(swatches, 'css'), 'CSS 변수 코드 복사됨');
    root.querySelector('#btn-pal-png').onclick = () => downloadPalettePng(swatches);
    root.querySelector('#btn-to-grad').onclick = () => {
      const sub = swatches.slice(0, 4);
      state.gradient.stops = sub.map((s, i) => ({ id: createId('st'), hex: s.hex, position: sub.length === 1 ? 0 : Math.round((i / (sub.length - 1)) * 100), opacity: 1 }));
      showToast('현재 팔레트를 그라데이션으로 변환했습니다');
      navigate('gradient');
    };
    root.querySelector('#btn-pal-save-toggle').onclick = () => { state.savePaletteOpen = !state.savePaletteOpen; renderAll(); };
    const saveForm = root.querySelector('#pal-save-form');
    if (saveForm) {
      root.querySelector('#pal-save-cancel').onclick = () => { state.savePaletteOpen = false; renderAll(); };
      saveForm.onsubmit = (e) => {
        e.preventDefault();
        const name = root.querySelector('#pal-save-name').value.trim() || `${colorName(swatches[1]?.hex || swatches[0].hex)} 조합`;
        state.savedPalettes.unshift({ id: createId('pal'), name, colors: swatches.map((s) => s.hex), createdAt: new Date().toISOString() });
        saveStorage(STORAGE_PALETTES, state.savedPalettes);
        state.savePaletteOpen = false;
        showToast(`"${name}" 저장됨`);
        renderAll();
      };
    }

    root.querySelectorAll('[data-curated-pal]').forEach((b) => {
      b.onclick = () => {
        const found = CURATED_PALETTES.find((p) => p.id === b.dataset.curatedPal);
        if (!found) return;
        pushHistory(found.colors.map((hex) => ({ id: createId('sw'), hex, locked: false })));
        showToast(`${found.name} 팔레트를 불러왔습니다`);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        renderAll();
      };
    });

    bindCopyButtons(root);
  }

  function regeneratePalette() {
    const sw = currentSwatches();
    const locked = sw.find((s) => s.locked);
    const seed = normalizeHex(state.seedHex) || locked?.hex || undefined;
    const gen = generateHarmony(sw.length, state.harmonyMode, seed);
    pushHistory(sw.map((s, i) => (s.locked ? s : { ...s, hex: gen[i] })));
    renderAll();
  }

  function renderGradientView(root) {
    const g = state.gradient;
    const val = buildGradientVal(g);
    const cssText = buildGradientCss(g);
    const sorted = sortStops(g.stops);
    const ink = readableInk(sorted[0]?.hex || '#111214');
    const presets = state.gradPresetCat === 'all' ? CURATED_GRADIENTS : CURATED_GRADIENTS.filter((p) => p.category === state.gradPresetCat);

    root.innerHTML = `
      <div class="stack-lg">
        <div class="toolbar">
          <div class="toolbar-group">
            <div class="segmented">
              ${[['linear', '선형'], ['radial', '원형'], ['conic', '원뿔']].map(([v, l]) => `<button type="button" class="seg-btn ${g.type === v ? 'active' : ''}" data-gtype="${v}">${l}</button>`).join('')}
            </div>
            <button type="button" class="btn btn-surface btn-sm ${g.repeating ? 'is-active' : ''}" id="g-repeat">반복 패턴</button>
            <button type="button" class="btn btn-surface btn-sm ${g.grain ? 'is-active' : ''}" id="g-grain">질감 노이즈</button>
            <button type="button" class="btn btn-surface btn-sm ${state.gradSampleText ? 'is-active' : ''}" id="g-sample-text">텍스트 올리기</button>
          </div>
          <div class="toolbar-group">
            <button type="button" class="btn btn-surface btn-sm" id="g-import-pal">팔레트 불러오기</button>
            <button type="button" class="btn btn-surface btn-icon" id="g-reverse" title="순서 반전" aria-label="순서 반전">${ICON.swap}</button>
            <button type="button" class="btn btn-primary" id="g-random">${ICON.shuffle}<span>랜덤 조합</span></button>
          </div>
        </div>

        <div class="card checkerboard">
          <div class="gradient-stage ${state.gradExpanded ? 'expanded' : ''}" style="background-image:${val}">
            ${g.grain ? '<div class="grain-overlay"></div>' : ''}
            ${state.gradSampleText ? `<div class="gradient-sample-text" style="color:${ink}"><span style="font-size:12px;opacity:.8;margin-bottom:6px">헤드라인 대비 미리보기</span><h3 style="font-size:clamp(1.6rem,3vw,2.6rem);max-width:620px">빛과 색이 자연스럽게 이어지는 배경</h3></div>` : ''}
            <div class="gradient-stage-actions">
              <button type="button" class="btn btn-overlay btn-sm" id="g-save-toggle">${ICON.bookmark}<span>저장</span></button>
              <button type="button" class="btn btn-overlay btn-sm" id="g-png">${ICON.download}<span>PNG (1080p)</span></button>
              <button type="button" class="btn btn-overlay btn-icon" id="g-expand" aria-label="미리보기 크기 전환">${state.gradExpanded ? ICON.shrink : ICON.expand}</button>
            </div>
          </div>
          ${state.saveGradOpen ? `
            <form class="drawer-strip" id="g-save-form">
              <input type="text" class="text-input" id="g-save-name" style="flex:1;min-width:200px;height:36px" placeholder="그라데이션 이름 (예: 히어로 배경 블루)" />
              <button type="submit" class="btn btn-primary btn-sm">저장함에 추가</button>
              <button type="button" class="btn btn-surface btn-sm" id="g-save-cancel">취소</button>
            </form>` : ''}
        </div>

        <div class="two-col-asymmetric">
          <div class="card card-pad stack-md">
            ${(g.type === 'linear' || g.type === 'conic') ? `
              <div class="stack-sm">
                <div style="display:flex;justify-content:space-between;font-size:12px"><span style="color:var(--text-muted)">${g.type === 'conic' ? '시작 각도' : '진행 각도'}</span><strong class="mono tabular">${g.angle}°</strong></div>
                <input type="range" class="studio-range" id="g-angle" min="0" max="360" value="${g.angle}" />
                <div class="angle-presets">
                  ${[0, 45, 90, 135, 180, 225, 270, 315].map((d) => `<button type="button" class="angle-btn ${g.angle === d ? 'active' : ''}" data-gangle="${d}">${d}°</button>`).join('')}
                </div>
              </div>` : ''}
            ${(g.type === 'radial' || g.type === 'conic') ? `
              <div style="display:flex;flex-wrap:wrap;gap:12px">
                ${g.type === 'radial' ? `<label class="field-inline"><span>형태</span><select class="select-input select-input-sm" id="g-shape"><option value="circle" ${g.radialShape === 'circle' ? 'selected' : ''}>정원</option><option value="ellipse" ${g.radialShape === 'ellipse' ? 'selected' : ''}>타원</option></select></label>` : ''}
                <label class="field-inline"><span>기준 위치</span><select class="select-input select-input-sm" id="g-pos">
                  ${[['center', '중앙'], ['top left', '좌상단'], ['top center', '상단'], ['top right', '우상단'], ['bottom left', '좌하단'], ['bottom center', '하단'], ['bottom right', '우하단']].map(([v, l]) => `<option value="${v}" ${g.radialPosition === v ? 'selected' : ''}>${l}</option>`).join('')}
                </select></label>
              </div>` : ''}

            <div class="stack-sm" style="padding-top:14px;border-top:1px solid var(--border)">
              <div style="display:flex;justify-content:space-between;align-items:center">
                <strong style="font-size:14px">컬러 스톱 (${g.stops.length}/6)</strong>
                <div style="display:flex;gap:10px;align-items:center">
                  <button type="button" class="footer-link-btn" id="g-dist">균등 배치</button>
                  <button type="button" class="btn btn-surface btn-sm" id="g-add-stop" ${g.stops.length >= 6 ? 'disabled' : ''}>${ICON.plus}<span>스톱 추가</span></button>
                </div>
              </div>
              <div class="ribbon-track checkerboard">
                <div style="width:100%;height:100%;background-image:linear-gradient(90deg,${sorted.map((s) => `${s.hex} ${s.position}%`).join(', ')})"></div>
                ${sorted.map((s) => `<span class="ribbon-marker" style="left:${s.position}%"></span>`).join('')}
              </div>
              <div>
                ${sorted.map((s, idx) => `
                  <div class="stop-row">
                    <span class="mono tabular" style="font-size:12px;color:var(--text-muted);width:18px">${idx + 1}</span>
                    <input type="color" class="color-chip-input" data-stop-color="${s.id}" value="${s.hex}" aria-label="스톱 ${idx + 1} 색상" />
                    <input type="text" class="text-input text-input-sm mono" data-stop-hex="${s.id}" value="${s.hex}" style="width:82px" aria-label="스톱 ${idx + 1} HEX" />
                    <div style="flex:1;min-width:110px;display:flex;align-items:center;gap:8px;font-size:11px;color:var(--text-muted)">
                      <span>위치</span>
                      <input type="range" class="studio-range" data-stop-pos="${s.id}" min="0" max="100" value="${s.position}" />
                      <span class="mono tabular" style="width:34px;text-align:right">${Math.round(s.position)}%</span>
                    </div>
                    <div style="width:102px;display:flex;align-items:center;gap:6px;font-size:11px;color:var(--text-muted)">
                      <span>투명</span>
                      <input type="range" class="studio-range" data-stop-op="${s.id}" min="0" max="100" value="${Math.round(s.opacity * 100)}" />
                    </div>
                    <button type="button" class="btn-ghost-icon danger" data-stop-del="${s.id}" ${g.stops.length <= 2 ? 'disabled' : ''} aria-label="스톱 삭제">${ICON.trash}</button>
                  </div>`).join('')}
              </div>
            </div>
          </div>

          <div class="card sticky-panel">
            <div class="code-head">
              <strong style="font-size:14px">CSS 코드</strong>
              <div class="segmented">
                <button type="button" class="seg-btn ${!state.gradTailwind ? 'active' : ''}" id="g-mode-css">CSS</button>
                <button type="button" class="seg-btn ${state.gradTailwind ? 'active' : ''}" id="g-mode-tw">Tailwind</button>
              </div>
            </div>
            <pre class="code-block"><code>${esc(cssText)}</code></pre>
            <div class="card-pad stack-sm" style="border-top:1px solid var(--border)">
              ${!state.gradTailwind ? `
                <div style="display:flex;flex-wrap:wrap;gap:16px;font-size:12px;color:var(--text-secondary)">
                  <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer"><input type="checkbox" id="g-opt-fb" ${state.gradFallback ? 'checked' : ''} /><span>폴백 색상 포함</span></label>
                  <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer"><input type="checkbox" id="g-opt-ml" ${state.gradMultiline ? 'checked' : ''} /><span>여러 줄 보기</span></label>
                </div>` : ''}
              <button type="button" class="btn btn-primary" style="width:100%" id="g-copy-css">${ICON.copy}<span>${state.gradTailwind ? 'Tailwind 클래스 복사' : 'CSS 코드 복사'}</span></button>
            </div>
          </div>
        </div>

        <section class="stack-md">
          <div class="section-head-row" style="margin-bottom:0">
            <div>
              <h2 style="font-size:20px">그라데이션 프리셋</h2>
              <p style="font-size:14px;color:var(--text-muted);margin-top:4px">분위기별로 엄선한 그라데이션을 클릭해 불러오거나 CSS를 즉시 복사하세요.</p>
            </div>
            <div class="segmented">
              ${GRADIENT_CATEGORIES.map((c) => `<button type="button" class="seg-btn ${state.gradPresetCat === c.value ? 'active' : ''}" data-gcat="${c.value}">${c.label}</button>`).join('')}
            </div>
          </div>
          <div class="grid-3">
            ${presets.map((p) => {
              const pVal = buildGradientVal(p);
              return `
                <div class="preset-card">
                  <button type="button" class="preset-grad-preview" style="background-image:${pVal}" data-curated-grad="${p.id}" aria-label="${esc(p.name)} 적용"></button>
                  <div class="preset-meta">
                    <button type="button" class="preset-title-btn" data-curated-grad="${p.id}">
                      <div class="preset-title">${esc(p.name)}</div>
                      <div class="preset-sub">${esc(p.label)} · ${p.stops.length}색</div>
                    </button>
                    <button type="button" class="btn-ghost-icon" data-copy="background: ${esc(pVal)};" data-copy-label="${esc(p.name)} CSS 복사됨" title="CSS 복사" aria-label="CSS 복사">${ICON.copy}</button>
                  </div>
                </div>`;
            }).join('')}
          </div>
        </section>
      </div>
    `;

    root.querySelectorAll('[data-gtype]').forEach((b) => { b.onclick = () => { g.type = b.dataset.gtype; renderAll(); }; });
    root.querySelector('#g-repeat').onclick = () => { g.repeating = !g.repeating; renderAll(); };
    root.querySelector('#g-grain').onclick = () => { g.grain = !g.grain; renderAll(); };
    root.querySelector('#g-sample-text').onclick = () => { state.gradSampleText = !state.gradSampleText; renderAll(); };
    root.querySelector('#g-expand').onclick = () => { state.gradExpanded = !state.gradExpanded; renderAll(); };
    root.querySelector('#g-png').onclick = () => downloadGradientPng(g);
    root.querySelector('#g-copy-css').onclick = () => copyText(cssText, state.gradTailwind ? 'Tailwind 클래스 복사됨' : 'CSS 그라데이션 복사됨');
    root.querySelector('#g-mode-css').onclick = () => { state.gradTailwind = false; renderAll(); };
    root.querySelector('#g-mode-tw').onclick = () => { state.gradTailwind = true; renderAll(); };
    const fb = root.querySelector('#g-opt-fb'); if (fb) fb.onchange = (e) => { state.gradFallback = e.target.checked; renderAll(); };
    const ml = root.querySelector('#g-opt-ml'); if (ml) ml.onchange = (e) => { state.gradMultiline = e.target.checked; renderAll(); };

    const patchGradLive = () => {
      const stage = root.querySelector('.gradient-stage');
      if (stage) stage.style.backgroundImage = buildGradientVal(g);
      const codeEl = root.querySelector('.code-block code');
      if (codeEl) codeEl.textContent = buildGradientCss(g);
      const rib = root.querySelector('.ribbon-track > div');
      if (rib) rib.style.backgroundImage = `linear-gradient(90deg,${sortStops(g.stops).map((s) => `${s.hex} ${s.position}%`).join(', ')})`;
    };

    const ang = root.querySelector('#g-angle');
    if (ang) {
      ang.oninput = (e) => {
        g.angle = Number(e.target.value);
        const readout = ang.previousElementSibling?.querySelector('strong');
        if (readout) readout.textContent = `${g.angle}°`;
        patchGradLive();
      };
      ang.onchange = () => renderAll();
    }
    root.querySelectorAll('[data-gangle]').forEach((b) => { b.onclick = () => { g.angle = Number(b.dataset.gangle); renderAll(); }; });
    const shp = root.querySelector('#g-shape'); if (shp) shp.onchange = (e) => { g.radialShape = e.target.value; renderAll(); };
    const pos = root.querySelector('#g-pos'); if (pos) pos.onchange = (e) => { g.radialPosition = e.target.value; renderAll(); };

    root.querySelector('#g-reverse').onclick = () => { g.stops = sortStops(g.stops.map((s) => ({ ...s, position: 100 - s.position }))); renderAll(); };
    root.querySelector('#g-dist').onclick = () => { const ord = sortStops(g.stops); g.stops = ord.map((s, i) => ({ ...s, position: Math.round((i / (ord.length - 1)) * 100) })); renderAll(); };
    root.querySelector('#g-random').onclick = () => {
      const cols = generateHarmony(Math.random() > 0.45 ? 3 : 2, Math.random() > 0.5 ? 'analogous' : 'balanced');
      g.angle = [0, 45, 90, 120, 135, 180, 225, 315][Math.floor(Math.random() * 8)];
      g.stops = cols.map((hex, i) => ({ id: createId('st'), hex, position: Math.round((i / (cols.length - 1)) * 100), opacity: 1 }));
      renderAll();
    };
    root.querySelector('#g-import-pal').onclick = () => {
      const sub = currentSwatches().slice(0, 4);
      g.stops = sub.map((s, i) => ({ id: createId('st'), hex: s.hex, position: Math.round((i / (sub.length - 1)) * 100), opacity: 1 }));
      showToast('현재 팔레트를 불러왔습니다');
      renderAll();
    };
    root.querySelector('#g-add-stop').onclick = () => {
      if (g.stops.length >= 6) return;
      const last = sorted[sorted.length - 1];
      const prev = sorted[sorted.length - 2];
      g.stops.push({ id: createId('st'), hex: last.hex, position: Math.round((prev.position + last.position) / 2), opacity: 1 });
      renderAll();
    };

    root.querySelectorAll('[data-stop-color]').forEach((el) => {
      el.oninput = () => { const s = g.stops.find((x) => x.id === el.dataset.stopColor); if (s) { s.hex = el.value.toUpperCase(); patchGradLive(); } };
      el.onchange = () => renderAll();
    });
    root.querySelectorAll('[data-stop-hex]').forEach((el) => {
      el.onchange = () => { const norm = normalizeHex(el.value); const s = g.stops.find((x) => x.id === el.dataset.stopHex); if (s && norm) s.hex = norm; renderAll(); };
    });
    root.querySelectorAll('[data-stop-pos]').forEach((el) => {
      el.oninput = () => {
        const s = g.stops.find((x) => x.id === el.dataset.stopPos);
        if (s) {
          s.position = Number(el.value);
          if (el.nextElementSibling) el.nextElementSibling.textContent = `${Math.round(s.position)}%`;
          patchGradLive();
        }
      };
      el.onchange = () => renderAll();
    });
    root.querySelectorAll('[data-stop-op]').forEach((el) => {
      el.oninput = () => { const s = g.stops.find((x) => x.id === el.dataset.stopOp); if (s) { s.opacity = Number(el.value) / 100; patchGradLive(); } };
      el.onchange = () => renderAll();
    });
    root.querySelectorAll('[data-stop-del]').forEach((el) => {
      el.onclick = () => { if (g.stops.length <= 2) return; g.stops = g.stops.filter((x) => x.id !== el.dataset.stopDel); renderAll(); };
    });

    root.querySelector('#g-save-toggle').onclick = () => { state.saveGradOpen = !state.saveGradOpen; renderAll(); };
    const gsForm = root.querySelector('#g-save-form');
    if (gsForm) {
      root.querySelector('#g-save-cancel').onclick = () => { state.saveGradOpen = false; renderAll(); };
      gsForm.onsubmit = (e) => {
        e.preventDefault();
        const name = root.querySelector('#g-save-name').value.trim() || `${g.type} 그라데이션`;
        state.savedGradients.unshift({ id: createId('grd'), name, gradient: { ...g, stops: g.stops.map((s) => ({ ...s })) }, createdAt: new Date().toISOString() });
        saveStorage(STORAGE_GRADIENTS, state.savedGradients);
        state.saveGradOpen = false;
        showToast(`"${name}" 저장됨`);
        renderAll();
      };
    }

    root.querySelectorAll('[data-gcat]').forEach((b) => { b.onclick = () => { state.gradPresetCat = b.dataset.gcat; renderAll(); }; });
    root.querySelectorAll('[data-curated-grad]').forEach((b) => {
      b.onclick = () => {
        const f = CURATED_GRADIENTS.find((p) => p.id === b.dataset.curatedGrad);
        if (!f) return;
        state.gradient = { ...f, stops: f.stops.map((s) => ({ ...s, id: createId('st') })) };
        showToast(`${f.name} 그라데이션을 불러왔습니다`);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        renderAll();
      };
    });

    bindCopyButtons(root);
  }

  function renderContrastView(root) {
    const fg = state.contrastFg, bg = state.contrastBg;
    const ratio = contrastRatio(fg, bg);
    const statusText = ratio >= 7 ? 'AAA 매우 우수' : ratio >= 4.5 ? 'AA 본문 적합' : ratio >= 3 ? '큰 글씨만 적합' : '가독성 미달';
    const statusCls = ratio >= 4.5 ? 'tone-ok' : ratio >= 3 ? 'tone-warn' : 'tone-bad';
    const checks = [
      ['일반 텍스트 (AA)', '4.5:1 이상', ratio >= 4.5],
      ['일반 텍스트 (AAA)', '7.0:1 이상', ratio >= 7.0],
      ['큰 텍스트 (AA)', '3.0:1 이상', ratio >= 3.0],
      ['큰 텍스트 (AAA)', '4.5:1 이상', ratio >= 4.5],
      ['UI 요소 · 아이콘 경계', '3.0:1 이상', ratio >= 3.0],
    ];
    const pal = currentSwatches();

    root.innerHTML = `
      <div class="stack-lg">
        <div class="two-col-contrast">
          <div class="card card-pad stack-md">
            <div style="display:flex;align-items:flex-end;justify-content:space-between;padding-bottom:18px;border-bottom:1px solid var(--border)">
              <div>
                <div style="font-size:12px;color:var(--text-muted)">현재 명도 대비 비율</div>
                <div class="contrast-score">${ratio.toFixed(2)}:1</div>
              </div>
              <span class="${statusCls}" style="font-size:13px">${statusText}</span>
            </div>

            <div style="display:flex;align-items:flex-end;gap:10px">
              <label style="flex:1;display:flex;flex-direction:column;gap:6px;font-size:12px;color:var(--text-muted)">
                <span>글자색 (Foreground)</span>
                <div class="seed-box" style="width:100%"><input type="color" class="color-chip-input" id="ct-fg-p" value="${fg}" /><input type="text" class="seed-input" style="flex:1" id="ct-fg-t" value="${fg}" /></div>
              </label>
              <button type="button" class="btn btn-surface btn-icon" id="ct-swap" style="height:40px;width:40px" title="전환" aria-label="글자색과 배경색 전환">${ICON.swap}</button>
              <label style="flex:1;display:flex;flex-direction:column;gap:6px;font-size:12px;color:var(--text-muted)">
                <span>배경색 (Background)</span>
                <div class="seed-box" style="width:100%"><input type="color" class="color-chip-input" id="ct-bg-p" value="${bg}" /><input type="text" class="seed-input" style="flex:1" id="ct-bg-t" value="${bg}" /></div>
              </label>
            </div>

            ${(ratio < 4.5 || ratio < 7) ? `
              <div style="display:flex;flex-wrap:wrap;gap:8px">
                ${ratio < 4.5 ? `<button type="button" class="btn btn-primary btn-sm" id="ct-fix-aa">${ICON.wand}<span>AA 기준(4.5:1) 자동 보정</span></button>` : ''}
                ${ratio < 7 ? `<button type="button" class="btn btn-surface btn-sm" id="ct-fix-aaa">${ICON.wand}<span>AAA 기준(7.0:1) 자동 보정</span></button>` : ''}
              </div>` : ''}

            <div style="padding-top:14px;border-top:1px solid var(--border);display:flex;flex-direction:column;gap:10px">
              <span style="font-size:12px;color:var(--text-muted)">현재 팔레트 빠른 선택 (클릭: 글자색 · 우클릭: 배경색)</span>
              <div style="display:flex;flex-wrap:wrap;gap:8px">
                ${pal.map((s) => `<button type="button" class="palette-quick-dot" data-ct-dot="${s.hex}" style="background:${s.hex}" title="${s.hex}"></button>`).join('')}
              </div>
            </div>

            <div style="padding-top:14px;border-top:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;gap:10px">
              <code class="mono" style="font-size:12px;color:var(--text-secondary)">color: ${fg}; background: ${bg};</code>
              <button type="button" class="btn btn-primary btn-sm" data-copy="color: ${fg}; background-color: ${bg};" data-copy-label="전경·배경 CSS 복사됨">${ICON.copy}<span>복사</span></button>
            </div>
          </div>

          <div class="stack-md">
            <div class="card card-pad stack-sm" style="background:${bg};color:${fg}">
              <span style="font-size:12px;opacity:.8">실제 가독성 미리보기</span>
              <h2 style="font-size:26px;line-height:1.3">작은 본문과 큰 제목이 모두 선명하게 읽히나요?</h2>
              <p style="font-size:15px;line-height:1.7">웹 접근성 기준(WCAG 2.1)은 사용자가 밝은 야외 화면이나 어두운 실내에서도 텍스트를 무리 없이 읽을 수 있도록 최소한의 휘도 차이를 정의합니다.</p>
              <div style="display:flex;flex-wrap:wrap;gap:10px;padding-top:8px">
                <span style="padding:8px 16px;border-radius:8px;font-size:12px;font-weight:600;border:1px solid ${fg}">윤곽선 버튼</span>
                <span style="padding:8px 16px;border-radius:8px;font-size:12px;font-weight:600;background:${fg};color:${bg}">반전 버튼</span>
              </div>
            </div>

            <div class="card table-wrap">
              <table class="data-table">
                <thead><tr><th>검사 항목</th><th>통과 기준</th><th style="text-align:right">판정</th></tr></thead>
                <tbody>
                  ${checks.map(([lbl, req, ok]) => `<tr><td>${lbl}</td><td class="mono tabular" style="font-size:12px;color:var(--text-muted)">${req}</td><td style="text-align:right" class="${ok ? 'tone-ok' : 'tone-bad'}">${ok ? '통과' : '미달'}</td></tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    `;

    root.querySelector('#ct-fg-p').oninput = (e) => { state.contrastFg = e.target.value.toUpperCase(); renderAll(); };
    root.querySelector('#ct-bg-p').oninput = (e) => { state.contrastBg = e.target.value.toUpperCase(); renderAll(); };
    root.querySelector('#ct-fg-t').onchange = (e) => { const n = normalizeHex(e.target.value); if (n) state.contrastFg = n; renderAll(); };
    root.querySelector('#ct-bg-t').onchange = (e) => { const n = normalizeHex(e.target.value); if (n) state.contrastBg = n; renderAll(); };
    root.querySelector('#ct-swap').onclick = () => { const t = state.contrastFg; state.contrastFg = state.contrastBg; state.contrastBg = t; renderAll(); };
    const fixAA = root.querySelector('#ct-fix-aa'); if (fixAA) fixAA.onclick = () => { state.contrastFg = suggestFg(fg, bg, 4.5); renderAll(); };
    const fixAAA = root.querySelector('#ct-fix-aaa'); if (fixAAA) fixAAA.onclick = () => { state.contrastFg = suggestFg(fg, bg, 7.0); renderAll(); };
    root.querySelectorAll('[data-ct-dot]').forEach((b) => {
      b.onclick = () => { state.contrastFg = b.dataset.ctDot; renderAll(); };
      b.oncontextmenu = (e) => { e.preventDefault(); state.contrastBg = b.dataset.ctDot; renderAll(); };
    });
    bindCopyButtons(root);
  }

  function renderGuideView(root) {
    const list = state.guideCategory === 'all' ? GUIDE_ARTICLES : GUIDE_ARTICLES.filter((a) => a.category === state.guideCategory);
    root.innerHTML = `
      <div class="stack-lg">
        <div class="toolbar">
          <div class="segmented">
            ${GUIDE_CATEGORIES.map((c) => `<button type="button" class="seg-btn ${state.guideCategory === c.value ? 'active' : ''}" data-gucat="${c.value}">${c.label}</button>`).join('')}
          </div>
          <span class="mono tabular" style="font-size:12px;color:var(--text-muted)">총 ${list.length}편의 실무 가이드</span>
        </div>

        <div class="guide-layout">
          <aside class="guide-toc" aria-label="가이드 목차">
            <strong style="font-size:12px;color:var(--text-muted)">이 페이지의 목차</strong>
            <div class="toc-list">
              ${list.map((a) => `<button type="button" class="toc-btn" data-toc="${a.id}"><span class="mono">${a.number}.</span> ${esc(a.title)}</button>`).join('')}
            </div>
          </aside>

          <div>
            ${list.map((a) => `
              <article class="guide-article" id="${a.id}">
                <div class="guide-meta"><span class="mono">${a.number}</span><span>·</span><span>${a.categoryLabel}</span><span>·</span><span>${a.readingTime}</span><span>·</span><span class="mono">수정 ${a.updatedAt}</span></div>
                <h2 style="font-size:clamp(1.35rem,2.4vw,1.75rem);line-height:1.3">${esc(a.title)}</h2>
                <p class="guide-prose" style="color:var(--text);font-weight:500">${esc(a.summary)}</p>
                ${a.swatches ? `<div style="display:flex;align-items:center;gap:12px"><div class="guide-swatches">${a.swatches.map((c) => `<span style="background:${c}"></span>`).join('')}</div><span class="mono" style="font-size:12px;color:var(--text-muted)">${a.swatches.join(' · ')}</span></div>` : ''}
                ${a.sections.map((sec) => `
                  <div class="stack-sm">
                    <h3 style="font-size:18px;margin-top:6px">${esc(sec.heading)}</h3>
                    ${sec.paragraphs.map((p) => `<p class="guide-prose">${esc(p)}</p>`).join('')}
                    ${sec.table ? `<div class="card table-wrap" style="max-width:760px"><table class="data-table"><thead><tr>${sec.table.headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${sec.table.rows.map((r) => `<tr>${r.map((cell, ci) => `<td ${ci === 0 ? 'style="font-weight:600;white-space:nowrap"' : ''}>${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}
                    ${sec.code ? `<div class="card" style="max-width:760px"><div class="code-head"><span class="mono" style="font-size:12px;color:var(--text-muted)">CSS 예시</span><button type="button" class="btn btn-surface btn-sm" data-copy="${esc(sec.code)}" data-copy-label="예시 코드 복사됨">${ICON.copy}<span>복사</span></button></div><pre class="code-block"><code>${esc(sec.code)}</code></pre></div>` : ''}
                  </div>`).join('')}
                ${a.related ? `<button type="button" class="link-underline" data-guide-go="${a.related.route}" data-guide-colors="${a.related.colors ? a.related.colors.join(',') : ''}">${esc(a.related.label)} ${ICON.arrowRight}</button>` : ''}
              </article>`).join('')}
          </div>
        </div>
      </div>
    `;

    root.querySelectorAll('[data-gucat]').forEach((b) => { b.onclick = () => { state.guideCategory = b.dataset.gucat; renderAll(); }; });
    root.querySelectorAll('[data-toc]').forEach((b) => { b.onclick = () => { const t = document.getElementById(b.dataset.toc); if (t) t.scrollIntoView({ behavior: 'smooth' }); }; });
    root.querySelectorAll('[data-guide-go]').forEach((b) => {
      b.onclick = () => {
        if (b.dataset.guideColors) {
          pushHistory(b.dataset.guideColors.split(',').map((hex) => ({ id: createId('sw'), hex, locked: false })));
        }
        navigate(b.dataset.guideGo);
      };
    });
    bindCopyButtons(root);
  }

  function renderSavedView(root) {
    const total = state.savedPalettes.length + state.savedGradients.length;
    root.innerHTML = `
      <div class="stack-lg">
        <div class="toolbar">
          <p style="font-size:14px;color:var(--text-muted)">총 ${total}개의 항목이 현재 브라우저에만 저장되어 있습니다.</p>
          <div class="toolbar-group">
            <input type="file" id="json-import-file" accept="application/json" class="hidden" />
            <button type="button" class="btn btn-surface btn-sm" id="btn-json-import">${ICON.upload}<span>JSON 불러오기</span></button>
            <button type="button" class="btn btn-surface btn-sm" id="btn-json-export" ${total === 0 ? 'disabled' : ''}>${ICON.download}<span>JSON 백업</span></button>
          </div>
        </div>

        <section class="stack-sm">
          <h2 style="font-size:16px">색상 팔레트 · ${state.savedPalettes.length}개</h2>
          ${state.savedPalettes.length === 0 ? `
            <div class="empty-box"><p>아직 저장한 색상 팔레트가 없습니다.</p><button type="button" class="btn btn-primary btn-sm" id="empty-go-pal">팔레트 만들러 가기</button></div>` : `
            <div class="grid-3">
              ${state.savedPalettes.map((p) => `
                <div class="preset-card">
                  <button type="button" class="preset-strip" data-load-pal="${p.id}">${p.colors.map((c) => `<span style="background:${c}"></span>`).join('')}</button>
                  <div class="preset-meta">
                    <button type="button" class="preset-title-btn" data-load-pal="${p.id}">
                      <div class="preset-title">${esc(p.name)}</div>
                      <div class="preset-sub mono tabular">${p.colors.length}색 · ${p.createdAt.slice(0, 10).replace(/-/g, '.')}</div>
                    </button>
                    <div style="display:flex;gap:2px">
                      <button type="button" class="btn-ghost-icon" data-copy="${esc(p.colors.map((c, i) => `--color-${i + 1}: ${c};`).join('\n'))}" data-copy-label="${esc(p.name)} CSS 복사됨" aria-label="복사">${ICON.copy}</button>
                      <button type="button" class="btn-ghost-icon danger" data-del-pal="${p.id}" aria-label="삭제">${ICON.trash}</button>
                    </div>
                  </div>
                </div>`).join('')}
            </div>`}
        </section>

        <section class="stack-sm">
          <h2 style="font-size:16px">CSS 그라데이션 · ${state.savedGradients.length}개</h2>
          ${state.savedGradients.length === 0 ? `
            <div class="empty-box"><p>아직 저장한 그라데이션이 없습니다.</p><button type="button" class="btn btn-primary btn-sm" id="empty-go-grad">그라데이션 만들러 가기</button></div>` : `
            <div class="grid-3">
              ${state.savedGradients.map((item) => {
                const v = buildGradientVal(item.gradient);
                return `
                  <div class="preset-card">
                    <button type="button" class="preset-grad-preview" style="background-image:${v}" data-load-grad="${item.id}"></button>
                    <div class="preset-meta">
                      <button type="button" class="preset-title-btn" data-load-grad="${item.id}">
                        <div class="preset-title">${esc(item.name)}</div>
                        <div class="preset-sub mono tabular">${esc(item.gradient.type)} · ${item.createdAt.slice(0, 10).replace(/-/g, '.')}</div>
                      </button>
                      <div style="display:flex;gap:2px">
                        <button type="button" class="btn-ghost-icon" data-copy="background: ${esc(v)};" data-copy-label="${esc(item.name)} CSS 복사됨" aria-label="복사">${ICON.copy}</button>
                        <button type="button" class="btn-ghost-icon danger" data-del-grad="${item.id}" aria-label="삭제">${ICON.trash}</button>
                      </div>
                    </div>
                  </div>`;
              }).join('')}
            </div>`}
        </section>
      </div>
    `;

    const goPal = root.querySelector('#empty-go-pal'); if (goPal) goPal.onclick = () => navigate('palette');
    const goGrad = root.querySelector('#empty-go-grad'); if (goGrad) goGrad.onclick = () => navigate('gradient');
    root.querySelector('#btn-json-export').onclick = () => {
      const blob = new Blob([JSON.stringify({ version: 1, savedPalettes: state.savedPalettes, savedGradients: state.savedGradients }, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = 'tintgrid-backup.json';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('JSON 백업 파일을 다운로드했습니다');
    };
    const fileInput = root.querySelector('#json-import-file');
    root.querySelector('#btn-json-import').onclick = () => fileInput.click();
    fileInput.onchange = async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const parsed = JSON.parse(await file.text());
        let added = 0;
        if (Array.isArray(parsed.savedPalettes)) { state.savedPalettes = parsed.savedPalettes.concat(state.savedPalettes); added += parsed.savedPalettes.length; saveStorage(STORAGE_PALETTES, state.savedPalettes); }
        if (Array.isArray(parsed.savedGradients)) { state.savedGradients = parsed.savedGradients.concat(state.savedGradients); added += parsed.savedGradients.length; saveStorage(STORAGE_GRADIENTS, state.savedGradients); }
        showToast(`${added}개의 항목을 불러왔습니다`);
        renderAll();
      } catch (_) {
        showToast('올바른 JSON 백업 파일이 아닙니다');
      }
    };

    root.querySelectorAll('[data-load-pal]').forEach((b) => {
      b.onclick = () => {
        const p = state.savedPalettes.find((x) => x.id === b.dataset.loadPal);
        if (!p) return;
        pushHistory(p.colors.map((hex) => ({ id: createId('sw'), hex, locked: false })));
        navigate('palette');
      };
    });
    root.querySelectorAll('[data-del-pal]').forEach((b) => {
      b.onclick = () => { state.savedPalettes = state.savedPalettes.filter((x) => x.id !== b.dataset.delPal); saveStorage(STORAGE_PALETTES, state.savedPalettes); renderAll(); };
    });
    root.querySelectorAll('[data-load-grad]').forEach((b) => {
      b.onclick = () => {
        const item = state.savedGradients.find((x) => x.id === b.dataset.loadGrad);
        if (!item) return;
        state.gradient = { ...item.gradient, stops: item.gradient.stops.map((s) => ({ ...s, id: createId('st') })) };
        navigate('gradient');
      };
    });
    root.querySelectorAll('[data-del-grad]').forEach((b) => {
      b.onclick = () => { state.savedGradients = state.savedGradients.filter((x) => x.id !== b.dataset.delGrad); saveStorage(STORAGE_GRADIENTS, state.savedGradients); renderAll(); };
    });
    bindCopyButtons(root);
  }

  function renderHomeEditorial() {
    const box = document.getElementById('home-editorial');
    if (state.route !== 'palette') {
      box.innerHTML = '';
      return;
    }
    box.innerHTML = `
      <section class="section-divider">
        <div class="section-head-row">
          <div>
            <p style="font-size:12px;color:var(--text-muted);margin-bottom:6px">실무 컬러 가이드</p>
            <h2 style="font-size:clamp(1.4rem,2.5vw,1.85rem)">색상 선택부터 CSS 적용까지, 핵심 원칙 모아보기</h2>
          </div>
          <button type="button" class="link-underline" id="home-open-guide">전체 가이드 읽기 ${ICON.arrowRight}</button>
        </div>
        <div class="grid-3">
          ${GUIDE_ARTICLES.map((a) => `
            <button type="button" class="guide-card-btn" data-home-article="${a.id}">
              <div class="stack-sm">
                <div class="guide-meta"><span class="mono">${a.number}</span><span>·</span><span>${a.categoryLabel}</span><span>·</span><span>${a.readingTime}</span></div>
                <h3>${esc(a.title)}</h3>
                <p style="font-size:13px;color:var(--text-muted);line-height:1.6">${esc(a.summary)}</p>
              </div>
              <div class="guide-swatches">${a.swatches.map((c) => `<span style="background:${c}"></span>`).join('')}</div>
            </button>`).join('')}
        </div>
      </section>

      <section class="section-divider">
        <div class="faq-layout">
          <div class="stack-sm">
            <p style="font-size:12px;color:var(--text-muted)">자주 묻는 질문</p>
            <h2 style="font-size:28px">FAQ</h2>
            <p style="font-size:14px;color:var(--text-muted);line-height:1.65">상업적 이용 범위, 데이터 보관 방식, 브라우저 호환성 등 자주 궁금해하시는 내용을 확인하세요.</p>
          </div>
          <div class="faq-list">
            ${FAQ_ITEMS.map((item) => {
              const open = state.openFaqId === item.id;
              return `
                <div class="faq-item ${open ? 'open' : ''}">
                  <button type="button" class="faq-trigger" data-faq="${item.id}" aria-expanded="${open}">
                    <span>${esc(item.q)}</span>
                    ${ICON.chevronDown}
                  </button>
                  ${open ? `<div class="faq-answer">${esc(item.a)}</div>` : ''}
                </div>`;
            }).join('')}
          </div>
        </div>
      </section>
    `;

    box.querySelector('#home-open-guide').onclick = () => navigate('guide');
    box.querySelectorAll('[data-home-article]').forEach((b) => { b.onclick = () => navigate('guide', b.dataset.homeArticle); });
    box.querySelectorAll('[data-faq]').forEach((b) => {
      b.onclick = () => { state.openFaqId = state.openFaqId === b.dataset.faq ? null : b.dataset.faq; renderHomeEditorial(); };
    });
  }

  function bindCopyButtons(scope) {
    scope.querySelectorAll('[data-copy]').forEach((btn) => {
      btn.onclick = () => copyText(btn.dataset.copy, btn.dataset.copyLabel || '클립보드에 복사되었습니다');
    });
  }

  function renderAll() {
    syncThemeUI();
    syncNavAndMeta();
    const root = document.getElementById('view-root');
    if (state.route === 'palette') renderPaletteView(root);
    else if (state.route === 'gradient') renderGradientView(root);
    else if (state.route === 'contrast') renderContrastView(root);
    else if (state.route === 'guide') renderGuideView(root);
    else renderSavedView(root);
    renderHomeEditorial();
  }

  /* -------------------- Global Wiring -------------------- */
  document.getElementById('theme-toggle').onclick = () => { state.isDark = !state.isDark; syncThemeUI(); };

  const mobileToggle = document.getElementById('mobile-menu-toggle');
  mobileToggle.innerHTML = ICON.menu;
  mobileToggle.onclick = () => {
    const nav = document.getElementById('mobile-nav');
    const willOpen = nav.classList.contains('hidden');
    nav.classList.toggle('hidden', !willOpen);
    mobileToggle.setAttribute('aria-expanded', String(willOpen));
    mobileToggle.innerHTML = willOpen ? ICON.close : ICON.menu;
  };

  document.querySelectorAll('[data-nav]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      navigate(el.dataset.nav);
    });
  });

  document.querySelectorAll('[data-legal]').forEach((btn) => {
    btn.addEventListener('click', () => openLegalModal(btn.dataset.legal));
  });
  document.getElementById('modal-close').onclick = closeLegalModal;
  document.getElementById('legal-modal').onclick = (e) => {
    if (e.target.id === 'legal-modal') closeLegalModal();
  };

  window.addEventListener('hashchange', () => {
    state.route = parseHashRoute();
    renderAll();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLegalModal();
    if (e.code === 'Space' && state.route === 'palette') {
      const tag = (e.target && e.target.tagName || '').toLowerCase();
      if (['input', 'textarea', 'select', 'button', 'a'].includes(tag)) return;
      if (!document.getElementById('legal-modal').classList.contains('hidden')) return;
      e.preventDefault();
      regeneratePalette();
    }
  });

  renderAll();
})();
