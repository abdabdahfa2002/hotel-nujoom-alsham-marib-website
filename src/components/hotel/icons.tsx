import { Star } from 'lucide-react';
import { hotel } from '@/data/hotel';

interface IconProps {
  className?: string;
}

/** Official WhatsApp glyph rendered inline to avoid external assets. */
export function WhatsAppIcon({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.74.46 3.44 1.32 4.94L2 22l5.36-1.4a9.8 9.8 0 0 0 4.68 1.2h.01c5.43 0 9.84-4.4 9.84-9.84C21.89 6.4 17.48 2 12.04 2Zm5.79 14.02c-.24.68-1.4 1.3-1.94 1.35-.5.05-.98.23-3.29-.69-2.77-1.1-4.5-3.95-4.64-4.14-.14-.19-1.1-1.47-1.1-2.8 0-1.32.7-1.97.95-2.24.24-.26.53-.33.7-.33h.51c.16 0 .39-.06.6.45.24.58.8 2 .87 2.14.07.14.11.3.02.48-.1.19-.14.3-.28.47-.14.16-.29.37-.42.49-.14.14-.29.29-.12.57.16.28.72 1.2 1.55 1.94 1.07.96 1.97 1.25 2.25 1.4.28.14.44.12.6-.07.17-.19.7-.82.89-1.1.19-.29.38-.24.63-.14.26.09 1.65.78 1.93.92.28.14.47.21.54.33.07.12.07.68-.17 1.36Z" />
    </svg>
  );
}

export function Stars({ value, className = 'h-4 w-4' }: { value: number; className?: string }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${value} من 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`${className} ${i < value ? 'fill-gold-500 text-gold-500' : 'fill-transparent text-[#0B1C2E33]'}`}
          aria-hidden="true"
        />
      ))}
    </span>
  );
}

export function Monogram({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const box = size === 'sm' ? 'h-10 w-10 text-[15px]' : 'h-12 w-12 text-[18px]';
  return (
    <span
      className={`inline-flex ${box} shrink-0 items-center justify-center rounded-xl border border-gold-500/70 bg-gold-500/10 font-display font-black leading-none text-gold-400 tabular-nums`}
      aria-hidden="true"
    >
      {hotel.monogram}
    </span>
  );
}
