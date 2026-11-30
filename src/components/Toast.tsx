import { Check } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  return (
    <div
      aria-live="polite"
      className={`pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4 transition-all duration-200 ease-out ${
        message ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`}
    >
      {message && (
        <div className="flex items-center gap-3 border border-[#0E0E0E] bg-[#0E0E0E] px-5 py-3 text-[#FFFFFF]">
          <span className="flex h-5 w-5 items-center justify-center border border-[#FFFFFF] bg-[#FFFFFF] text-[#0E0E0E] shrink-0">
            <Check className="h-3 w-3" aria-hidden="true" />
          </span>
          <span className="font-mono-tech text-xs font-semibold tracking-wide">{message}</span>
        </div>
      )}
    </div>
  );
}
