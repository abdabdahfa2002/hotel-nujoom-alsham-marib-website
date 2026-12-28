import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { faq } from '@/data/hotel';

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-paper pb-16 pt-2 lg:pb-24">
      <div className="container-page">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <p className="eyebrow">أسئلة شائعة</p>
            <h2 className="mt-3 text-[clamp(1.45rem,2.8vw,2.1rem)] font-extrabold leading-tight">قبل أن تحجز…</h2>
          </div>

          <div className="mt-8 overflow-hidden rounded-[18px] border border-[#0B1C2E12] bg-ivory">
            {faq.map((item, i) => {
              const isOpen = open === i;
              return (
                <div key={item.q} className={i > 0 ? 'border-t border-[#0B1C2E12]' : ''}>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-right font-display text-[15.5px] font-bold transition-colors hover:text-gold-600"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-gold-600 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div id={`faq-panel-${i}`} className="px-5 pb-5 text-[14px] leading-[1.95] text-ink-muted">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
