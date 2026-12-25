import { useEffect, useRef } from 'react';
import { ADSENSE_CONFIG } from '../config/adsense';

interface AdSlotProps {
  slot: string;
  format?: 'auto' | 'horizontal' | 'rectangle';
  className?: string;
}

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

export function AdSlot({ slot, format = 'auto', className = '' }: AdSlotProps) {
  const pushedRef = useRef(false);

  useEffect(() => {
    if (!ADSENSE_CONFIG.enabled || !slot || pushedRef.current) return;
    pushedRef.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ignore AdSense initialization errors when blocked by ad blockers
    }
  }, [slot]);

  if (!ADSENSE_CONFIG.enabled || !slot) {
    return null;
  }

  return (
    <aside
      aria-label="광고"
      className={`w-full overflow-hidden py-4 flex justify-center ${className}`}
    >
      <ins
        className="adsbygoogle block w-full max-w-[970px]"
        data-ad-client={ADSENSE_CONFIG.client}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </aside>
  );
}
