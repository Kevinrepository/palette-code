import { X } from 'lucide-react';
import { LegalModalType } from '../types/color';

interface LegalModalProps {
  type: LegalModalType;
  onClose: () => void;
}

export function LegalModal({ type, onClose }: LegalModalProps) {
  if (!type) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-xl bg-white dark:bg-[#1B1D22] border border-neutral-200 dark:border-neutral-800 shadow-2xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-neutral-200 dark:border-neutral-800">
          <h2 className="font-display text-xl font-bold text-[#17181B] dark:text-[#F2F3F5]">
            {type === 'privacy' && '개인정보처리방침'}
            {type === 'terms' && '이용약관'}
            {type === 'about' && 'TintGrid 소개'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="창 닫기"
            className="w-8 h-8 rounded-md inline-flex items-center justify-center text-neutral-500 hover:bg-neutral-100 dark:hover:bg-[#23262C] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="pt-5 space-y-4 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
          {type === 'privacy' && (
            <>
              <p className="text-xs text-neutral-400">시행일: 2026년 12월 25일</p>
              <p>
                TintGrid(이하 &quot;서비스&quot;)는 별도의 회원가입 없이 이용할 수 있는 무료 웹 도구이며, 사용자의 이름·이메일·비밀번호 등 개인 식별 정보를 자체 서버에 수집하거나 저장하지 않습니다.
              </p>
              <h3 className="font-semibold text-[#17181B] dark:text-[#F2F3F5] pt-2">
                1. 브라우저 로컬 저장소 사용
              </h3>
              <p>
                라이트/다크 테마 설정, 즐겨찾기로 저장한 색상 팔레트 및 CSS 그라데이션 데이터는 오직 사용자 기기의 브라우저 로컬 저장소(localStorage)에만 보관됩니다. 사용자는 브라우저 설정에서 언제든 해당 데이터를 삭제할 수 있습니다.
              </p>
              <h3 className="font-semibold text-[#17181B] dark:text-[#F2F3F5] pt-2">
                2. 광고 및 제3자 쿠키 안내 (Google AdSense)
              </h3>
              <p>
                서비스 운영을 위해 향후 Google AdSense 등 제3자 광고 사업자가 게재하는 광고가 포함될 수 있습니다. Google을 포함한 제3자 공급업체는 쿠키를 사용해 사용자의 이전 방문 기록을 기반으로 맞춤형 광고를 제공할 수 있습니다.
              </p>
              <p>
                사용자는 Google 광고 설정 페이지(adssettings.google.com)에서 맞춤형 광고 쿠키 사용을 거부하거나, 브라우저 쿠키 차단 설정을 통해 이를 제어할 수 있습니다.
              </p>
              <h3 className="font-semibold text-[#17181B] dark:text-[#F2F3F5] pt-2">
                3. 정책 변경
              </h3>
              <p>
                본 방침의 내용이 변경되는 경우 본 페이지를 통해 공지합니다.
              </p>
            </>
          )}

          {type === 'terms' && (
            <>
              <p className="text-xs text-neutral-400">시행일: 2026년 12월 25일</p>
              <h3 className="font-semibold text-[#17181B] dark:text-[#F2F3F5]">
                1. 서비스 목적 및 이용 범위
              </h3>
              <p>
                TintGrid는 디자이너와 개발자가 색상 팔레트, CSS 그라데이션, 명도 대비 수치를 손쉽게 생성하고 복사할 수 있도록 돕는 무료 유틸리티입니다.
              </p>
              <h3 className="font-semibold text-[#17181B] dark:text-[#F2F3F5] pt-2">
                2. 생성 결과물의 상업적 이용
              </h3>
              <p>
                서비스에서 생성한 모든 색상 코드(HEX, RGB, HSL, OKLCH), CSS/Tailwind/SCSS 스니펫, SVG/PNG 이미지는 개인 및 상업적 프로젝트에 제한 없이 무료로 사용할 수 있습니다.
              </p>
              <h3 className="font-semibold text-[#17181B] dark:text-[#F2F3F5] pt-2">
                3. 면책 조항
              </h3>
              <p>
                색상 값과 명도 대비 계산 결과는 W3C WCAG 2.1 공식을 기반으로 제공되나, 실제 디스플레이 환경 및 브라우저 렌더링 특성에 따라 미세한 차이가 발생할 수 있습니다. 최종 접근성 검수는 실제 배포 환경에서 함께 확인해 주시기 바랍니다.
              </p>
            </>
          )}

          {type === 'about' && (
            <>
              <p>
                TintGrid는 복잡한 설정 없이 브라우저를 열자마자 실무에 쓸 수 있는 색상 조합과 CSS 그라데이션을 설계할 수 있도록 만든 한국어 컬러 스튜디오입니다.
              </p>
              <p>
                색상환 조화 알고리즘, 색각 이상 시뮬레이터, WCAG 2.1 명도 대비 확인, Tailwind v4 및 CSS 변수 원클릭 복사, 고해상도 PNG 저장까지 디자인과 프론트엔드 개발 사이를 잇는 핵심 작업 흐름을 한 곳에 담았습니다.
              </p>
              <p>
                정적 웹 아키텍처로 설계되어 빠른 로딩 속도와 쾌적한 다크/라이트 모드 경험을 제공하며, 모든 데이터 처리는 외부 서버 전송 없이 브라우저 안에서 안전하게 수행됩니다.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
