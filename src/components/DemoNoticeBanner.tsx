import { Info } from 'lucide-react';

export function DemoNoticeBanner() {
  return (
    <div
      role="region"
      aria-label="Sandbox mode notice"
      className="bg-amber-50 border-b border-amber-200 text-amber-950"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-center gap-2 text-xs sm:text-[13px] leading-snug text-center">
        <Info className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
        <span>
          <strong className="font-semibold">Demo Sandbox:</strong> Personal UI trial only. No real payments are processed, and no real card or UPI details are accepted.
        </span>
      </div>
    </div>
  );
}
