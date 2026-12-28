import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { defaultWaMessage, hotel, navLinks, waLink } from '@/data/hotel';
import { Monogram, WhatsAppIcon } from './icons';

const sectionIds = ['home', 'amenities', 'rooms', 'reviews', 'booking', 'location', 'contact'];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) setActive(visible[0].target.id);
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: [0.05, 0.3, 0.6] }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled || menuOpen ? 'border-b border-white/10 bg-navy-950/95 shadow-[0_8px_24px_-16px_rgba(0,0,0,0.6)]' : 'bg-transparent'
      }`}
    >
      <div className="container-page flex h-[72px] items-center justify-between gap-4">
        <a href="#home" className="flex items-center gap-3" aria-label={`${hotel.nameAr} — الرئيسية`}>
          <Monogram />
          <span className="flex flex-col leading-tight">
            <span className="font-display text-[15px] font-extrabold text-white sm:text-[17px]">{hotel.nameAr}</span>
            <span className="hidden text-[11px] tracking-wide text-on-dark-muted sm:block" dir="ltr">
              {hotel.nameEn}
            </span>
          </span>
        </a>

        <nav aria-label="التنقل الرئيسي" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const id = link.href.slice(1);
            const isActive = active === id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'true' : undefined}
                className={`rounded-lg px-3 py-2 font-display text-[14px] font-bold transition-colors duration-200 ${
                  isActive ? 'text-gold-400' : 'text-white/85 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={waLink(defaultWaMessage)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="تواصل معنا عبر واتساب"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-gold-500 text-navy-950 transition duration-200 hover:-translate-y-0.5 hover:bg-gold-400"
          >
            <WhatsAppIcon className="h-5 w-5" />
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white/10 lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-menu" className="border-t border-white/10 bg-navy-950 lg:hidden">
          <nav aria-label="قائمة الجوال" className="container-page flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3 py-3 font-display text-[16px] font-bold text-white transition-colors hover:bg-white/5 hover:text-gold-400"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-3">
              <a href={waLink(defaultWaMessage)} target="_blank" rel="noopener noreferrer" className="btn-primary w-full">
                <WhatsAppIcon className="h-5 w-5" />
                واتساب
              </a>
              <a href={hotel.phoneHref} className="btn-ghost-dark w-full">
                <Phone className="h-4 w-4" />
                اتصال
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
