# TintGrid — 색상 팔레트 & CSS 그라데이션 생성기

디자이너와 프론트엔드 개발자를 위한 정적 웹 기반 색상 팔레트·CSS 그라데이션 생성기입니다. 별도 백엔드 서버 없이 GitHub와 Cloudflare Pages만으로 즉시 배포할 수 있습니다.

## 주요 기능
- **색상 팔레트 생성기**: 3~6색 구성, 잠금/해제, 순서 이동, 조화 모드(균형·유사색·보색·삼각·분할보색·단색·파스텔·딥), 기준 색상(Seed) 지정, 스페이스바 랜덤 생성, Undo/Redo
- **접근성 및 미리보기**: 적색맹·녹색맹·청색맹 시뮬레이션, WCAG 2.1 명도 대비(AA/AAA) 자동 검사, 실시간 UI 컴포넌트 미리보기
- **CSS 그라데이션 생성기**: Linear · Radial · Conic · Repeating 지원, 각도/위치/투명도 스톱 편집, 노이즈(그레인) 오버레이, 현재 팔레트 불러오기, 분위기별 프리셋 갤러리
- **원클릭 클립보드 복사 & 저장**: HEX · RGB · HSL · OKLCH 포맷 복사, CSS 변수 / Tailwind v4 `@theme` / SCSS / JSON / SVG 내보내기, PNG 이미지 다운로드(팔레트 1200×630, 그라데이션 1920×1080)
- **로컬 저장함 & 다크모드**: 브라우저 `localStorage` 기반 즐겨찾기, JSON 백업/복원, 시스템 설정 연동 라이트·다크 모드

## 로컬 실행
```bash
npm install
npm run dev
```

## GitHub → Cloudflare Pages 배포 가이드
1. 이 저장소를 GitHub 레포지토리에 푸시합니다.
2. Cloudflare 대시보드 → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**을 선택하고 저장소를 연결합니다.
3. 빌드 설정을 다음과 같이 입력합니다.
   - **Framework preset**: `Vite`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. 배포 완료 후 `public/robots.txt`, `public/sitemap.xml`의 도메인 주소를 실제 운영 도메인으로 교체하세요.

## Google AdSense 연동 준비 절차
1. 애드센스 심사 신청 전 하단 **사이트 소개 · 문의하기 · 개인정보처리방침 · 이용약관**의 이메일(`contact@tintgrid.pages.dev`)을 실제 연락처로 변경하세요.
2. 승인 후 `public/ads.txt`의 주석을 해제하고 발급받은 `pub-XXXXXXXXXXXXXXXX` 값을 입력합니다.
3. `index.html`의 `<head>`에 애드센스 스크립트 태그를 삽입합니다.
4. Cloudflare Pages 환경변수(Settings → Environment variables)에 아래 값을 등록하면 광고 슬롯이 자동으로 활성화됩니다.
   - `VITE_ADSENSE_CLIENT` (예: `ca-pub-XXXXXXXXXXXXXXXX`)
   - `VITE_ADSENSE_SLOT_MAIN` (도구 하단 광고 슬롯 ID)
   - `VITE_ADSENSE_SLOT_GUIDE` (가이드 영역 광고 슬롯 ID)
