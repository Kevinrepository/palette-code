# TintGrid — 색상 팔레트 & CSS 그라데이션 생성기

**빌드 과정(`npm run build`)이나 `main.tsx` 없이** `index.html`, `style.css`, `app.js` 3개 파일만으로 바로 실행되는 순수 정적 웹사이트입니다. GitHub Pages, Cloudflare Pages는 물론 로컬에서 `index.html`을 직접 열어도 즉시 작동합니다.

## 파일 구조
- `index.html` — 메인 진입점 (`main.tsx` 완전 제거)
- `style.css` — 라이트/다크 모드 지원 순수 CSS
- `app.js` — 색상 팔레트 생성기, CSS 그라데이션 편집기, WCAG 명도 대비 검사기, 컬러 가이드 6편, 저장함
- `_headers` — Cloudflare Pages `.js` / `.css` MIME 타입 고정 헤더
- `ads.txt`, `robots.txt`, `sitemap.xml` — AdSense 및 SEO 설정 템플릿

## GitHub → Cloudflare Pages 배포 (빌드 설정 없음!)
1. AI Studio의 **GitHub** 버튼으로 저장소에 동기화합니다.
2. Cloudflare Pages에서 저장소를 연결한 뒤 아래처럼 설정하면 됩니다.
   - **Framework preset**: `None`
   - **Build command**: *(비워 둠)*
   - **Build output directory**: `/` *(또는 비워 둠)*
3. 배포 완료 후 `robots.txt`, `sitemap.xml`의 도메인을 실제 주소로 교체하세요.

## Google AdSense 연동 방법
1. 승인 후 `ads.txt`의 주석을 해제하고 `pub-XXXXXXXXXXXXXXXX` 값을 입력합니다.
2. `index.html`의 `<head>`에 애드센스 스크립트 태그를 추가합니다.
3. `app.js` 상단의 `ADSENSE_CONFIG`에 `client`와 `slotBelowStudio` 값을 입력하면 자동으로 광고가 표시됩니다(저장함 `#saved` 화면에는 정책상 미노출).
