import { MapPin, Phone } from 'lucide-react';
import { defaultWaMessage, hotel, mapsDirectionsUrl, navLinks, waLink } from '@/data/hotel';
import { Monogram, WhatsAppIcon } from './icons';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-white">
      <div className="container-page grid gap-10 py-12 lg:grid-cols-[1.35fr_0.8fr_0.9fr] lg:gap-12 lg:py-16">
        <div>
          <div className="flex items-center gap-3">
            <Monogram />
            <div>
              <p className="font-display text-[17px] font-extrabold">{hotel.nameAr}</p>
              <p className="text-[11.5px] tracking-wide text-on-dark-muted" dir="ltr">
                {hotel.nameEn}
              </p>
            </div>
          </div>
          <p className="mt-4 max-w-sm text-[14px] leading-[1.9] text-on-dark-muted">
            {hotel.footerBlurb}
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href={waLink(defaultWaMessage)} target="_blank" rel="noopener noreferrer" className="btn-primary min-h-[46px] px-4 text-[14px]">
              <WhatsAppIcon className="h-5 w-5" />
              احجز عبر واتساب
            </a>
            <a href={hotel.phoneHref} className="btn-ghost-dark min-h-[46px] px-4 text-[14px]">
              <Phone className="h-4 w-4" />
              {hotel.phoneDisplay}
            </a>
          </div>
        </div>

        <nav aria-label="روابط الصفحة">
          <h2 className="font-display text-[15px] font-extrabold text-gold-400">روابط سريعة</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-[14px] lg:grid-cols-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-on-dark-muted transition-colors hover:text-gold-400">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-[15px] font-extrabold text-gold-400">الموقع والتواصل</h2>
          <ul className="mt-4 space-y-3 text-[14px] text-on-dark-muted">
            <li className="flex items-start gap-2">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
              <span>{hotel.address}</span>
            </li>
            <li>رمز بلس: <span dir="ltr" className="tabular-nums">{hotel.plusCode}</span></li>
            <li>مواعيد العمل: {hotel.hours}</li>
            <li>
              <a
                href={mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-display font-bold text-white underline decoration-gold-500/60 underline-offset-4 transition-colors hover:text-gold-400"
              >
                احصل على الاتجاهات
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-3 py-5 text-[12.5px] leading-[1.8] text-on-dark-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {hotel.nameAr} — جميع الحقوق محفوظة.
          </p>
          <p className="max-w-xl sm:text-left">
            {hotel.showDemoWarning ? hotel.accuracyWarning : hotel.demoNote}
          </p>
        </div>
      </div>
    </footer>
  );
}
