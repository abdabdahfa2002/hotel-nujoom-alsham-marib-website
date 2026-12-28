import { Clock, MapPin, Navigation, Phone } from 'lucide-react';
import { defaultWaMessage, hotel, mapsDirectionsUrl, mapsEmbedUrl, mapsPlaceUrl, waLink } from '@/data/hotel';
import { WhatsAppIcon } from './icons';

export default function Location() {
  const contactRows = [
    {
      icon: MapPin,
      label: 'العنوان',
      value: hotel.address,
      hint: hotel.plusCode ? `رمز بلس: ${hotel.plusCode}` : 'شارع صنعاء – مجمع نجوم الشام',
    },
    {
      icon: Phone,
      label: 'الهاتف وواتساب',
      value: hotel.phoneDisplay,
      hint: 'متاح للحجز والاستفسار',
      ltr: true,
    },
    {
      icon: Clock,
      label: 'مواعيد العمل',
      value: hotel.hours,
      hint: 'للحجز والاستفسار المباشر',
    },
  ];

  return (
    <section id="location" className="bg-ivory py-16 lg:py-24">
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="eyebrow">الموقع والتواصل</p>
          <h2 className="mt-3 text-[clamp(1.5rem,3vw,2.25rem)] font-extrabold leading-tight">
            {hotel.locationHeading}
          </h2>
          <p className="mt-3 text-[15px] leading-[1.9] text-ink-muted sm:text-[17px]">
            موقع حيوي يسهّل وصولك من أي اتجاه في المدينة. افتح الخريطة أو اطلب الاتجاهات مباشرة من هاتفك.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-[1.3fr_1fr] lg:gap-6">
          <div id="contact" className="card-light overflow-hidden">
            <div className="relative h-[320px] w-full overflow-hidden bg-navy-900 sm:h-[380px] lg:h-[440px]">
              <img
                src={hotel.mapStaticImage}
                alt={hotel.mapStaticAlt}
                width={800}
                height={600}
                loading="eager"
                decoding="async"
                className="absolute inset-0 z-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 z-0 bg-navy-950/40" aria-hidden="true" />
              <div className="pointer-events-none absolute inset-0 z-0 flex flex-col items-center justify-center gap-3 p-6 text-center text-white">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-gold-500 text-navy-950">
                  <MapPin className="h-6 w-6" aria-hidden="true" />
                </span>
                <p className="font-display text-[16px] font-extrabold drop-shadow">{hotel.nameAr}</p>
                <p className="text-[13px] text-white/85 drop-shadow">
                  {hotel.address}{hotel.plusCode ? ` · رمز بلس ${hotel.plusCode}` : ''}
                </p>
                <a
                  href={mapsPlaceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pointer-events-auto btn-primary min-h-[44px] px-4 text-[13.5px]"
                >
                  افتح الموقع على خرائط جوجل
                </a>
              </div>
              <iframe
                title={`خريطة موقع ${hotel.nameAr} على خرائط جوجل`}
                src={mapsEmbedUrl}
                loading="eager"
                referrerPolicy="no-referrer-when-downgrade"
                className="relative z-10 h-full w-full border-0"
                allowFullScreen
              />
            </div>
            <div className="flex flex-col gap-3 border-t border-[#0B1C2E12] bg-paper p-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex items-start gap-2 text-[13px] leading-[1.7] text-ink-muted">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
                {hotel.address}{hotel.plusCode ? ` · رمز بلس ${hotel.plusCode}` : ''}
              </p>
              <div className="flex flex-wrap gap-2">
                <a href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="btn-primary min-h-[44px] px-4 text-[13.5px]">
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  الاتجاهات
                </a>
                <a href={mapsPlaceUrl} target="_blank" rel="noopener noreferrer" className="btn-outline-gold min-h-[44px] px-4 text-[13.5px]">
                  افتح في خرائط جوجل
                </a>
              </div>
            </div>
          </div>

          <div className="card-light flex flex-col p-5 sm:p-6">
            <h3 className="font-display text-[18px] font-extrabold">تواصل معنا مباشرة</h3>
            <p className="mt-1.5 text-[13.5px] leading-[1.8] text-ink-muted">
              الحجز والاستفسار يتمان عبر واتساب أو الاتصال الهاتفي — بدون وسطاء.
            </p>

            <ul className="mt-5 space-y-4">
              {contactRows.map((row) => {
                const Icon = row.icon;
                return (
                  <li key={row.label} className="flex items-start gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold-100 text-gold-600">
                      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[12.5px] text-ink-muted">{row.label}</p>
                      <p
                        className="font-display text-[15px] font-bold leading-snug"
                        dir={row.ltr ? 'ltr' : undefined}
                        style={row.ltr ? { textAlign: 'right' } : undefined}
                      >
                        {row.value}
                      </p>
                      <p className="text-[12px] text-ink-muted">{row.hint}</p>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="mt-auto grid gap-3 pt-6 sm:grid-cols-2">
              <a
                href={waLink(defaultWaMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full"
              >
                <WhatsAppIcon className="h-5 w-5" />
                واتساب الحجز
              </a>
              <a href={hotel.phoneHref} className="btn-outline-gold w-full">
                <Phone className="h-4 w-4" />
                اتصل الآن
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
