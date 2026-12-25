/**
 * Google AdSense 연동 설정 모듈
 *
 * Cloudflare Pages 배포 후 AdSense 승인이 완료되면 환경변수에 아래 값을 등록하세요.
 * - VITE_ADSENSE_CLIENT: ca-pub-XXXXXXXXXXXXXXXX
 * - VITE_ADSENSE_SLOT_MAIN: 상단/도구 하단 광고 단위 슬롯 ID
 * - VITE_ADSENSE_SLOT_GUIDE: 가이드 영역 광고 단위 슬롯 ID
 *
 * 환경변수가 비어 있는 동안에는 광고 영역이 DOM에 렌더링되지 않아 UI를 깔끔하게 유지합니다.
 */
export const ADSENSE_CONFIG = {
  client: import.meta.env.VITE_ADSENSE_CLIENT ?? '',
  slots: {
    belowStudio: import.meta.env.VITE_ADSENSE_SLOT_MAIN ?? '',
    midGuide: import.meta.env.VITE_ADSENSE_SLOT_GUIDE ?? '',
  },
  enabled: Boolean(import.meta.env.VITE_ADSENSE_CLIENT),
};
