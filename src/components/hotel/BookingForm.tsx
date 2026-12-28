import { useMemo, useState, type FormEvent } from 'react';
import { CalendarDays, Check, MessageSquareText, Phone, Users } from 'lucide-react';
import { bookingRequestMessage, bookingWaLink, hotel, rooms, waLink, type BookingFields } from '@/data/hotel';
import { WhatsAppIcon } from './icons';

type FormState = {
  name: string;
  phone: string;
  room: string;
  arrival: string;
  nights: string;
  guests: string;
  notes: string;
};

const initialState: FormState = {
  name: '',
  phone: '',
  room: rooms[0].name,
  arrival: '',
  nights: '1',
  guests: '1',
  notes: '',
};

function todayISO() {
  const d = new Date();
  const off = d.getTimezoneOffset();
  return new Date(d.getTime() - off * 60 * 1000).toISOString().slice(0, 10);
}

export default function BookingForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [sent, setSent] = useState(false);

  const minDate = useMemo(() => todayISO(), []);

  const setField = (key: keyof FormState) => (value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
    setSent(false);
  };

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = 'يرجى كتابة الاسم.';
    if (!form.room) next.room = 'يرجى اختيار نوع الغرفة.';
    if (!form.arrival) next.arrival = 'يرجى اختيار تاريخ الوصول.';
    if (!form.nights || Number(form.nights) < 1) next.nights = 'عدد الليالي يجب أن يكون 1 على الأقل.';
    if (!form.guests || Number(form.guests) < 1) next.guests = 'عدد الضيوف يجب أن يكون 1 على الأقل.';
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) {
      setSent(false);
      return;
    }
    const payload: BookingFields = {
      name: form.name,
      phone: form.phone,
      room: form.room,
      arrival: form.arrival,
      nights: form.nights,
      guests: form.guests,
      notes: form.notes,
    };
    window.open(bookingWaLink(bookingRequestMessage(payload)), '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  const fieldClass = (key: keyof FormState) =>
    `field-input ${errors[key] ? 'border-red-400/80 ring-1 ring-red-400/40' : ''}`;

  return (
    <section id="booking" className="bg-navy-900 py-16 text-white lg:py-24">
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="eyebrow-dark">طلب حجز</p>
          <h2 className="mt-3 text-[clamp(1.5rem,3vw,2.25rem)] font-extrabold leading-tight text-white">
            أرسل طلب حجزك مباشرة إلى الفندق
          </h2>
          <p className="mt-3 text-[15px] leading-[1.9] text-on-dark-muted sm:text-[17px]">
            املأ الحقول ثم اضغط «إرسال الطلب عبر واتساب»؛ ستُفتح محادثة واتساب الفندق برسالة جاهزة تحمل تفاصيل طلبك.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
          <form onSubmit={handleSubmit} noValidate className="card-dark p-5 sm:p-6 lg:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="booking-name" className="field-label">
                  الاسم <span className="text-gold-400">*</span>
                </label>
                <input
                  id="booking-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={form.name}
                  onChange={(e) => setField('name')(e.target.value)}
                  placeholder="الاسم الكامل"
                  className={fieldClass('name')}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'booking-name-error' : undefined}
                />
                {errors.name && (
                  <p id="booking-name-error" className="field-error">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="booking-phone" className="field-label">
                  رقم التواصل (اختياري)
                </label>
                <input
                  id="booking-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  dir="ltr"
                  value={form.phone}
                  onChange={(e) => setField('phone')(e.target.value)}
                  placeholder="7xx xxx xxx"
                  className={fieldClass('phone')}
                />
              </div>

              <div>
                <label htmlFor="booking-room" className="field-label">
                  نوع الغرفة <span className="text-gold-400">*</span>
                </label>
                <select
                  id="booking-room"
                  name="room"
                  required
                  value={form.room}
                  onChange={(e) => setField('room')(e.target.value)}
                  className={fieldClass('room')}
                >
                  {rooms.map((room) => (
                    <option key={room.id} value={room.name}>
                      {room.name}
                    </option>
                  ))}
                </select>
                {errors.room && <p className="field-error">{errors.room}</p>}
              </div>

              <div>
                <label htmlFor="booking-arrival" className="field-label">
                  <CalendarDays className="h-4 w-4 text-gold-400" aria-hidden="true" />
                  تاريخ الوصول <span className="text-gold-400">*</span>
                </label>
                <input
                  id="booking-arrival"
                  name="arrival"
                  type="date"
                  required
                  min={minDate}
                  value={form.arrival}
                  onChange={(e) => setField('arrival')(e.target.value)}
                  className={fieldClass('arrival')}
                  aria-invalid={Boolean(errors.arrival)}
                  aria-describedby={errors.arrival ? 'booking-arrival-error' : undefined}
                />
                {errors.arrival && (
                  <p id="booking-arrival-error" className="field-error">
                    {errors.arrival}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="booking-nights" className="field-label">
                    عدد الليالي <span className="text-gold-400">*</span>
                  </label>
                  <input
                    id="booking-nights"
                    name="nights"
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={60}
                    required
                    value={form.nights}
                    onChange={(e) => setField('nights')(e.target.value)}
                    className={fieldClass('nights')}
                    aria-invalid={Boolean(errors.nights)}
                    aria-describedby={errors.nights ? 'booking-nights-error' : undefined}
                  />
                  {errors.nights && (
                    <p id="booking-nights-error" className="field-error">
                      {errors.nights}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="booking-guests" className="field-label">
                    <Users className="h-4 w-4 text-gold-400" aria-hidden="true" />
                    الضيوف <span className="text-gold-400">*</span>
                  </label>
                  <input
                    id="booking-guests"
                    name="guests"
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={12}
                    required
                    value={form.guests}
                    onChange={(e) => setField('guests')(e.target.value)}
                    className={fieldClass('guests')}
                    aria-invalid={Boolean(errors.guests)}
                    aria-describedby={errors.guests ? 'booking-guests-error' : undefined}
                  />
                  {errors.guests && (
                    <p id="booking-guests-error" className="field-error">
                      {errors.guests}
                    </p>
                  )}
                </div>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="booking-notes" className="field-label">
                  <MessageSquareText className="h-4 w-4 text-gold-400" aria-hidden="true" />
                  ملاحظات (اختياري)
                </label>
                <textarea
                  id="booking-notes"
                  name="notes"
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setField('notes')(e.target.value)}
                  placeholder="أي طلب خاص: وقت الوصول المتوقع، طابق معين، سرير إضافي…"
                  className={`${fieldClass('notes')} min-h-[96px] resize-y`}
                />
              </div>
            </div>

            <button type="submit" className="btn-primary mt-6 min-h-[52px] w-full text-[16px]">
              <WhatsAppIcon className="h-5 w-5" />
              إرسال الطلب عبر واتساب
            </button>

            {sent && (
              <p
                role="status"
                className="mt-4 flex items-start gap-2 rounded-xl border border-wa/40 bg-wa/10 px-4 py-3 text-[13.5px] leading-[1.8] text-white"
              >
                <Check className="mt-1 h-4 w-4 shrink-0 text-wa" aria-hidden="true" />
                <span>
                  تم تجهيز رسالة الطلب وفتح واتساب. إن لم تُفتح المحادثة تلقائياً، اضغط الزر مرة أخرى أو راسلنا مباشرة على{' '}
                  <span dir="ltr" className="font-bold tabular-nums">
                    {hotel.phoneDisplay}
                  </span>
                  .
                </span>
              </p>
            )}

            <p className="mt-4 text-[12.5px] leading-[1.8] text-on-dark-muted">
              لا يُحفظ أي شيء على هذا الموقع؛ بيانات النموذج تُرسل فقط كرسالة واتساب إلى الفندق.
            </p>
          </form>

          <aside className="card-dark flex flex-col gap-5 p-5 sm:p-6 lg:p-8">
            <div>
              <h3 className="font-display text-[18px] font-extrabold text-white">تفضّل التواصل المباشر؟</h3>
              <p className="mt-1.5 text-[13.5px] leading-[1.8] text-on-dark-muted">
                الاستقبال متاح 24 ساعة عبر واتساب أو الاتصال الهاتفي.
              </p>
            </div>

            <a
              href={waLink(`مرحباً ${hotel.nameAr} 👋\nأرغب بالاستفسار عن الحجز والإقامة.\n`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full"
            >
              <WhatsAppIcon className="h-5 w-5" />
              محادثة واتساب
            </a>
            <a href={hotel.phoneHref} className="btn-ghost-dark w-full">
              <Phone className="h-4 w-4" />
              {hotel.phoneDisplay}
            </a>

            <ul className="mt-2 space-y-2 border-t border-white/10 pt-4 text-[13px] leading-[1.8] text-on-dark-muted">
              <li>الأسعار تُؤكَّد من الاستقبال حسب الموسم والإشغال.</li>
              <li>الموقع: {hotel.address}.</li>
              <li>رمز بلس: {hotel.plusCode}.</li>
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
