# حالة النشر — فندق نجوم الشام السياحي (مأرب)

- **الموقع الحي (Production):** https://hotel-nujoom-alsham-marib-website.vercel.app
- **المستودع على GitHub:** https://github.com/abdabdahfa2002/hotel-nujoom-alsham-marib-website
- **مشروع Vercel:** hotel-nujoom-alsham-marib-website (مرتبط بمستودع GitHub، فرع `main`)
- **النشر التلقائي:** أي دفع (push) جديد إلى فرع `main` ينشر تلقائياً على Vercel خلال دقيقة تقريباً.
- إعدادات البناء: Vite — التثبيت `pnpm install` — البناء `pnpm run build` — مجلد الإخراج `dist`.

## تحديث المحتوى لاحقاً
1. عدّل البيانات في `src/data/hotel.ts` (و`RESEARCH_NOTES_AR.md` لقائمة التحقق).
2. `git add -A` ثم `git commit` ثم `git push` — وسيصل التحديث للموقع الحي تلقائياً.

## تنبيهات
- الموقع ما زال **نسخة تجريبية (Demo)** وتحذير الدقة ظاهر (`showDemoWarning: true`).
  لا يُزال إلا بعد اعتماد إدارة الفندق العنوان والهاتف والصور والمرافق والأسعار (راجع `RESEARCH_NOTES_AR.md`).
- لا توجد أي مفاتيح أو أسرار داخل المستودع أو الكود.
