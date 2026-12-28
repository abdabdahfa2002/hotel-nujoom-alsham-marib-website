import {
  BellRing,
  Car,
  Check,
  Clock,
  Coffee,
  Dumbbell,
  Snowflake,
  Sparkles,
  Tv,
  Umbrella,
  Users,
  UtensilsCrossed,
  Waves,
  Wifi,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { amenities, hotel, whyPoints, type Amenity } from '@/data/hotel';

const iconMap: Partial<Record<Amenity['icon'], LucideIcon>> = {
  clock: Clock,
  family: Users,
  service: BellRing,
  power: Zap,
  wifi: Wifi,
  breakfast: Coffee,
  parking: Car,
  pool: Waves,
  gym: Dumbbell,
  restaurant: UtensilsCrossed,
  beach: Umbrella,
  ac: Snowflake,
  tv: Tv,
  check: Check,
};

export default function Amenities() {
  return (
    <section id="amenities" className="bg-ivory py-16 lg:py-24">
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="eyebrow">خدمات الفندق</p>
          <h2 className="mt-3 text-[clamp(1.5rem,3vw,2.25rem)] font-extrabold leading-tight">
            كل ما تحتاجه لإقامة مطمئنة
          </h2>
          <p className="mt-3 text-[15px] leading-[1.9] text-ink-muted sm:text-[17px]">
            نخدم ضيوفنا من لحظة الوصول حتى المغادرة — إقامة ومرافق رياضية وصحية، ومتابعة طلباتك عبر فريق الاستقبال.
          </p>
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <li className="card-light flex flex-col justify-center gap-3 border-gold-500/35 bg-navy-900 p-5 text-white lg:row-span-1">
            <span className="font-display text-[44px] font-black leading-none text-gold-400 tabular-nums">{hotel.hoursHighlight.value}</span>
            <p className="font-display text-[15px] font-bold leading-snug">{hotel.hoursHighlight.title}</p>
            <p className="text-[13px] leading-[1.8] text-on-dark-muted">{hotel.hoursHighlight.text}</p>
          </li>

          {amenities.map((item) => {
            const Icon = iconMap[item.icon] ?? Sparkles;
            return (
              <li key={item.title} className="card-light p-5 hover:-translate-y-0.5 hover:border-gold-500/40">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-gold-100 text-gold-600">
                  <Icon className="h-[22px] w-[22px]" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-[16px] font-bold leading-snug">{item.title}</h3>
                <p className="mt-1.5 text-[13px] leading-[1.8] text-ink-muted">{item.description}</p>
              </li>
            );
          })}
        </ul>

        <div className="mt-14 grid items-center gap-8 lg:mt-20 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <div className="overflow-hidden rounded-[18px] border border-[#0B1C2E12] bg-paper">
            <img
              src={hotel.lobbyImage}
              alt={hotel.lobbyImageAlt}
              width={900}
              height={675}
              loading="eager"
              decoding="async"
              className="aspect-[4/3] h-full w-full object-cover"
            />
          </div>

          <div>
            <p className="eyebrow">لماذا {hotel.shortName}؟</p>
            <h2 className="mt-3 text-[clamp(1.45rem,2.6vw,2rem)] font-extrabold leading-tight">
              نُدير تفاصيل راحتك، وأنت تتفرغ لعملك أو لعائلتك
            </h2>
            <ul className="mt-6 space-y-5">
              {whyPoints.map((point, i) => (
                <li key={point.title} className="flex gap-4">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold-500/50 bg-gold-100 font-display text-[15px] font-black text-gold-600 tabular-nums">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-[16px] font-bold">{point.title}</h3>
                    <p className="mt-1 text-[14px] leading-[1.9] text-ink-muted">{point.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
