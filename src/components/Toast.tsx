import { Check, Info } from 'lucide-react';

export interface ToastMessage {
  id: number;
  text: string;
  tone?: 'success' | 'info';
}

interface ToastProps {
  toast: ToastMessage | null;
}

export function Toast({ toast }: ToastProps) {
  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 pointer-events-none px-4 w-full max-w-md flex justify-center"
    >
      <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#17181B] text-white dark:bg-[#F2F3F5] dark:text-[#111214] text-sm font-medium shadow-lg border border-black/10 dark:border-white/10">
        {toast.tone === 'info' ? (
          <Info className="w-4 h-4 shrink-0" aria-hidden="true" />
        ) : (
          <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
        )}
        <span className="truncate">{toast.text}</span>
      </div>
    </div>
  );
}
