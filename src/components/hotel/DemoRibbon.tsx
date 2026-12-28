import { useEffect, useState } from 'react';
import { Phone, X } from 'lucide-react';
import { defaultWaMessage, hotel, waLink } from '@/data/hotel';
import { WhatsAppIcon } from './icons';

const STORAGE_KEY = 'hotel-demo-ribbon-dismissed';

export default function DemoRibbon() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      setVisible(window.localStorage.getItem(STORAGE_KEY) !== '1');
    } catch {
      setVisible(true);
    }
  }, []);

  if (!hotel.showDemoWarning || !visible) return null;

  return (
    <div className="relative z-[60] bg-gold-500 text-navy-950">
      <div className="container-page flex items-center justify-between gap-3 py-1.5">
        <p className="text-[12px] font-bold leading-[1.6] sm:text-[13px]">
          {hotel.demoRibbonText}
        </p>
        <button
          type="button"
          aria-label="إغلاق شريط التنبيه"
          onClick={() => {
            setVisible(false);
            try {
              window.localStorage.setItem(STORAGE_KEY, '1');
            } catch {
              /* ignore storage errors */
            }
          }}
          className="-my-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-navy-950/10"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-gold-500/40 bg-navy-950/97 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 md:hidden">
      <div className="flex gap-2.5">
        <a
          href={waLink(defaultWaMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary min-h-[50px] flex-1 px-4 text-[15px]"
        >
          <WhatsAppIcon className="h-5 w-5" />
          احجز عبر واتساب
        </a>
        <a
          href={hotel.phoneHref}
          aria-label={`اتصل بالفندق على ${hotel.phoneDisplay}`}
          className="btn-ghost-dark min-h-[50px] w-[104px] shrink-0 px-3 text-[14px]"
        >
          <Phone className="h-4 w-4" />
          اتصال
        </a>
      </div>
    </div>
  );
}
