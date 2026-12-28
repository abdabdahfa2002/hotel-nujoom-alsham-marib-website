import { MapPin, Phone, Star } from 'lucide-react';
import { defaultWaMessage, heroHighlights, hotel, mapsPlaceUrl, statsStrip, waLink } from '@/data/hotel';
import { WhatsAppIcon } from './icons';

export default function Hero() {
  return (
    <>
      <section id="home" className="relative isolate overflow-hidden bg-navy-900 text-white">
        <div className="absolute inset-0 lg:hidden" aria-hidden="true">
          <img
            src={hotel.heroImage}
            alt=""
            width={1600}
            height={900}
            fetchPriority="high"
            className="h-full w-full object-cover object-center opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-900/88 to-navy-900/70" />
        </div>

        <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[56%] lg:block" aria-hidden="true">
          <img
            src={hotel.heroImage}
            alt=""
            width={1600}
            height={900}
            fetchPriority="high"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-navy-900 via-navy-900/55 to-navy-900/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-transparent to-navy-900/30" />
        </div>

        <div className="container-page relative grid min-h-[calc(100svh-72px)] items-center gap-10 pb-12 pt-[108px] lg:min-h-[660px] lg:grid-cols-[1.05fr_0.95fr] lg:pb-20 lg:pt-[128px]">
          <div className="max-w-xl">
            <p className="eyebrow-dark">{hotel.heroEyebrow}</p>

            <h1 className="mt-4 font-display text-[clamp(2rem,5.4vw,3.6rem)] font-black leading-[1.18] text-white">
              {hotel.heroTitleLine1}
              <br />
              في قلب <span className="text-gold-400">{hotel.heroTitleAccent}</span>
            </h1>

            <p className="mt-3 font-display text-[18px] font-bold text-white sm:text-[21px]">
              {hotel.nameAr}
            </p>

            <p className="mt-3 max-w-lg text-[15px] leading-[1.9] text-on-dark-muted sm:text-[17px]">
              {hotel.heroSubtitle}
            </p>

            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-white/90 sm:text-[14px]">
              {heroHighlights.map((item) => (
                <li key={item.label} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold-400" aria-hidden="true" />
                  {item.label}
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={waLink(defaultWaMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary min-h-[52px] w-full px-6 text-[16px] sm:w-auto"
              >
                <WhatsAppIcon className="h-5 w-5" />
                احجز غرفتك الآن عبر واتساب
              </a>
              <a href={hotel.phoneHref} className="btn-ghost-dark min-h-[52px] w-full px-6 text-[16px] sm:w-auto">
                <Phone className="h-4 w-4" />
                اتصال مباشر
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={mapsPlaceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-4 py-2 text-[13px] text-white transition-colors hover:border-gold-500/60"
              >
                <Star className="h-4 w-4 fill-gold-400 text-gold-400" aria-hidden="true" />
                <span className="font-display font-extrabold tabular-nums">{hotel.rating}</span>
                <span className="text-on-dark-muted">/ 5 · {hotel.reviewCount} تقييماً على خرائط جوجل</span>
              </a>
              <span className="inline-flex items-center gap-2 text-[13px] text-on-dark-muted">
                <MapPin className="h-4 w-4 text-gold-400" aria-hidden="true" />
                {hotel.addressShort}
              </span>
            </div>
          </div>

          <div className="hidden lg:block" aria-hidden="true" />
        </div>
      </section>

      <div className="border-y border-[#0B1C2E12] bg-paper">
        <div className="container-page grid grid-cols-1 gap-0 py-2 sm:grid-cols-3">
          {statsStrip.map((stat, i) => (
            <div
              key={stat.label}
              className={`flex flex-col items-center gap-1 px-4 py-4 text-center sm:py-5 ${
                i > 0 ? 'border-t border-[#0B1C2E12] sm:border-r sm:border-t-0' : ''
              }`}
            >
              <span className="font-display text-[26px] font-black leading-none text-navy-900 tabular-nums" dir="ltr">
                {stat.value}
              </span>
              <span className="text-[13px] text-ink-muted">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
