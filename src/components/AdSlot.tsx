import { useEffect, useRef } from 'react';
import { ADSENSE_CONFIG } from '../config/adsense';

interface AdSlotProps {
  slot: string;
  /**
   * 구글 애드센스 가이드라인(2부):
   * 404 오류 페이지, 빈 저장함, 모달 등 콘텐츠 가치가 낮은 섹션에는 광고를 게재하지 않습니다.
   */
  contentEligible: boolean;
  format?: 'auto' | 'horizontal' | 'rectangle';
  className?: string;
}

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

export function AdSlot({
  slot,
  contentEligible,
  format = 'auto',
  className = '',
}: AdSlotProps) {
  const pushedRef = useRef(false);

  const canRender = ADSENSE_CONFIG.enabled && Boolean(slot) && contentEligible;

  useEffect(() => {
    if (!canRender || pushedRef.current) return;
    pushedRef.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ignore AdSense initialization errors when blocked
    }
  }, [canRender]);

  if (!canRender) {
    return null;
  }

  return (
    <aside
      aria-label="광고"
      className={`w-full my-10 py-4 border-y border-neutral-200/70 dark:border-neutral-800/70 flex flex-col items-center gap-2 ${className}`}
    >
      <span className="text-[11px] font-medium text-neutral-400 dark:text-neutral-500">
        광고
      </span>
      <div className="w-full max-w-[970px] overflow-hidden flex justify-center">
        <ins
          className="adsbygoogle block w-full"
          data-ad-client={ADSENSE_CONFIG.client}
          data-ad-slot={slot}
          data-ad-format={format}
          data-full-width-responsive="true"
        />
      </div>
    </aside>
  );
}
