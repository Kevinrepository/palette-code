import { MainTab } from '../types/color';

interface NotFoundViewProps {
  onNavigate: (route: MainTab) => void;
}

export function NotFoundView({ onNavigate }: NotFoundViewProps) {
  return (
    <section
      aria-labelledby="not-found-title"
      className="py-20 text-center max-w-lg mx-auto space-y-5"
    >
      <p className="font-mono text-sm font-semibold text-neutral-400 tabular-nums">404</p>
      <h1
        id="not-found-title"
        className="font-display text-2xl sm:text-3xl font-bold text-[#17181B] dark:text-[#F2F3F5]"
      >
        요청하신 페이지를 찾을 수 없습니다
      </h1>
      <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
        주소가 변경되었거나 존재하지 않는 경로입니다. 아래 주요 도구 중 하나로 이동해 주세요.
      </p>
      <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => onNavigate('palette')}
          className="h-10 px-5 rounded-lg text-sm font-semibold bg-[#17181B] text-white dark:bg-[#F2F3F5] dark:text-[#111214] cursor-pointer"
        >
          팔레트 생성기
        </button>
        <button
          type="button"
          onClick={() => onNavigate('gradient')}
          className="h-10 px-4 rounded-lg text-sm font-medium border border-neutral-200 dark:border-neutral-700 text-[#17181B] dark:text-[#F2F3F5] cursor-pointer"
        >
          그라데이션 생성기
        </button>
        <button
          type="button"
          onClick={() => onNavigate('guide')}
          className="h-10 px-4 rounded-lg text-sm font-medium border border-neutral-200 dark:border-neutral-700 text-[#17181B] dark:text-[#F2F3F5] cursor-pointer"
        >
          컬러 가이드
        </button>
      </div>
    </section>
  );
}
