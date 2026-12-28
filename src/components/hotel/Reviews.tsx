import { ArrowUpLeft, Star } from 'lucide-react';
import { hotel, mapsPlaceUrl, reviews } from '@/data/hotel';
import { Stars } from './icons';

export default function Reviews() {
  return (
    <section id="reviews" className="bg-navy-900 py-16 text-white lg:py-24">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-14">
          <div>
            <p className="eyebrow-dark">آراء النزلاء</p>
            <h2 className="mt-3 text-[clamp(1.5rem,3vw,2.25rem)] font-extrabold leading-tight text-white">
              ثقة الزوار بدأت من التقييم
            </h2>

            <div className="mt-6 flex items-end gap-4">
              <span className="font-display text-[64px] font-black leading-none text-gold-400 tabular-nums" dir="ltr">
                {hotel.rating}
              </span>
              <div className="pb-1">
                <Stars value={Math.round(hotel.rating)} className="h-5 w-5" />
                <p className="mt-1.5 text-[13px] text-on-dark-muted">
                  من أصل 5 — بناءً على {hotel.reviewCount} تقييماً على خرائط جوجل
                </p>
              </div>
            </div>

            <div className="mt-6 h-2 w-full max-w-sm overflow-hidden rounded-full bg-white/10" aria-hidden="true">
              <div className="h-full rounded-full bg-gold-500" style={{ width: `${(hotel.rating / 5) * 100}%` }} />
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:flex-col xl:flex-row">
              <a
                href={mapsPlaceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <Star className="h-4 w-4 fill-navy-950" aria-hidden="true" />
                قيّم تجربتك معنا
              </a>
              <a
                href={mapsPlaceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost-dark"
              >
                اقرأ التقييمات على خرائط جوجل
                <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {reviews.map((review) => (
                <li key={review.name} className="card-dark flex flex-col p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gold-500/15 font-display text-[15px] font-black text-gold-400">
                      {review.name.charAt(0)}
                    </span>
                    {review.stars > 0 ? <Stars value={review.stars} /> : null}
                  </div>
                  <p className="mt-4 flex-1 text-[14px] leading-[1.9] text-white/90">«{review.text}»</p>
                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/10 pt-3">
                    <span className="font-display text-[13.5px] font-bold text-white">{review.name}</span>
                    <span className="chip-demo">{review.context}</span>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[12.5px] leading-[1.8] text-on-dark-muted">
              التقييم الإجمالي ({hotel.rating}) وعدد التقييمات ({hotel.reviewCount}) والنصوص أعلاه مأخوذة من مراجعات النزلاء على ملف الفندق في خرائط جوجل.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
