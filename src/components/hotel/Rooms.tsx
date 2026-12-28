import { BedDouble, Check, Users } from 'lucide-react';
import { hotel, rooms, roomInquiryMessage, waLink } from '@/data/hotel';
import { WhatsAppIcon } from './icons';

export default function Rooms() {
  return (
    <section id="rooms" className="bg-paper py-16 lg:py-24">
      <div className="container-page">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">الإقامة</p>
            <h2 className="mt-3 text-[clamp(1.5rem,3vw,2.25rem)] font-extrabold leading-tight">الغرف والأجنحة</h2>
            <p className="mt-3 text-[15px] leading-[1.9] text-ink-muted sm:text-[17px]">
              اختر الفئة التي تناسبك، ثم أرسل استفسارك عبر واتساب برسالة جاهزة تحمل اسم الغرفة — ويصلك السعر والتوفر
              مباشرة من الاستقبال.
            </p>
          </div>
          {rooms.some((room) => !room.price) && (
            <p className="text-[13px] text-ink-muted">
              <span className="font-display font-bold text-gold-600">السعر:</span> يُحدَّد عند الاستفسار حسب الموسم والإشغال
            </p>
          )}
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {rooms.map((room) => (
            <article
              key={room.id}
              className={`card-light group flex flex-col overflow-hidden hover:-translate-y-1 hover:border-gold-500/50 ${
                room.featured ? 'border-gold-500/50 ring-1 ring-gold-500/25' : ''
              }`}
            >
              <div className="relative">
                <img
                  src={room.image}
                  alt={room.imageAlt}
                  width={900}
                  height={675}
                  className="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                />
                {room.featured && (
                  <span className="absolute right-3 top-3 rounded-full bg-gold-500 px-3 py-1 font-display text-[11px] font-extrabold text-navy-950">
                    الأكثر طلباً
                  </span>
                )}
                <span className="absolute bottom-3 left-3 rounded-full border border-white/30 bg-navy-950/80 px-3 py-1 font-display text-[11px] font-bold text-white">
                  {room.price ?? 'السعر عند الاستفسار'}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-[19px] font-extrabold">{room.name}</h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.8] text-ink-muted">{room.tagline}</p>

                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 border-y border-[#0B1C2E12] py-3 text-[12.5px] text-ink-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-4 w-4 text-gold-600" aria-hidden="true" />
                    {room.capacity}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <BedDouble className="h-4 w-4 text-gold-600" aria-hidden="true" />
                    {room.bed}
                  </span>
                </div>

                <ul className="mt-3 flex-1 space-y-2 text-[13.5px] leading-[1.6]">
                  {room.specs.map((spec) => (
                    <li key={spec} className="flex items-start gap-2">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={waLink(roomInquiryMessage(room.name))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-5 w-full"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  استفسر عن السعر واحجز
                </a>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-5 text-center text-[12.5px] text-ink-muted">
          {hotel.roomsFootnote}
        </p>
      </div>
    </section>
  );
}
