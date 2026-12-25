# TintGrid — 색상 팔레트 & CSS 그라데이션 생성기

디자이너와 프론트엔드 개발자를 위한 정적 웹 기반 색상 스튜디오입니다. 별도 백엔드 서버 없이 GitHub와 Cloudflare Pages만으로 즉시 배포할 수 있습니다.

## 페이지 구성 (중복 없는 고유 URL)
- `/` — **색상 팔레트 생성기**: 3~6색 구성, 잠금·순서 이동, 조화 규칙, 기준색 지정, 색각 이상 시뮬레이션, 실시간 UI 미리보기, 추천 조합, 핵심 가이드 요약 및 FAQ
- `/gradient` — **CSS 그라데이션 생성기**: Linear · Radial · Conic · Repeating 편집, 질감 노이즈, 팔레트 불러오기, 분위기별 프리셋, 1080p PNG 저장
- `/contrast` — **WCAG 명도 대비 검사기**: 실시간 AA/AAA 판정, 기준 통과 색상 자동 보정, 가독성 타이포그래피 미리보기
- `/guide` — **실무 컬러 디자인 가이드**: 60-30-10 배색, WCAG 접근성, 다크모드 표면 설계, 그라데이션 밴딩 완화, OKLCH 색공간, 조화 규칙 선택법 등 6편의 오리지널 아티클과 목차
- `/saved` — **저장함** (`noindex`, 광고 비노출): 브라우저 `localStorage` 즐겨찾기 및 JSON 백업/복원

## 로컬 실행
```bash
npm install
npm run dev
```

## GitHub → Cloudflare Pages 배포 가이드
1. 이 저장소를 GitHub 레포지토리에 푸시합니다.
2. Cloudflare 대시보드 → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**을 선택하고 저장소를 연결합니다.
3. 빌드 설정 (비워 두면 `/src/main.tsx` 원본이 그대로 서빙되어 `application/octet-stream` 흰 화면 오류가 발생합니다):
   - **Framework preset**: `Vite`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. `public/_headers` 파일로 `/assets/*.js`, `*.css`의 MIME 타입을 고정해 두었으며, Cloudflare Pages는 `404.html`이 없으면 SPA 라우팅을 기본 지원하므로 `_redirects`는 사용하지 않습니다.
5. 배포 완료 후 `public/robots.txt`, `public/sitemap.xml`의 도메인 주소를 실제 운영 도메인으로 교체하세요.

## Google AdSense 품질 가이드 반영 사항 및 연동 절차
구글 애드센스 공식 가이드("고품질 사이트를 만들기 위한 도움말" 1부·2부)의 권장 기준을 구조에 반영했습니다.
- **독창적이고 체계적인 콘텐츠**: 각 페이지마다 고유한 기능과 제목·메타 설명·Canonical URL을 제공하며 중복 콘텐츠를 분리했습니다.
- **명확한 탐색 구조**: 데스크톱·모바일 내비게이션, 브레드크럼, 푸터 사이트맵, 가이드 목차를 제공합니다.
- **광고와 콘텐츠 균형**: `AdSlot` 컴포넌트가 `contentEligible` 플래그를 검사해 `/saved`(빈 저장함)와 404 오류 페이지에는 광고를 절대 노출하지 않으며, 활성화 시 상단에 `광고` 라벨을 표시합니다.

승인 및 활성화 절차:
1. 승인 후 `public/ads.txt` 주석을 해제하고 발급받은 `pub-XXXXXXXXXXXXXXXX` 값을 입력합니다.
2. `index.html`의 `<head>`에 애드센스 스크립트 태그를 삽입합니다.
3. Cloudflare Pages 환경변수에 `VITE_ADSENSE_CLIENT`, `VITE_ADSENSE_SLOT_MAIN`, `VITE_ADSENSE_SLOT_GUIDE`를 등록합니다.
