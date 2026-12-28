# النشر على GitHub وVercel — دليل خطوة بخطوة

> الموقع من نوع Frontend ثابت (Vite): لا يحتاج خادماً ولا قاعدة بيانات ولا متغيرات بيئة وقت التشغيل.
> الحجز يتم عبر روابط واتساب `wa.me` والاتصال `tel:` والخرائط — كلها محققة من بيانات `src/data/hotel.ts`.

---

## أولاً: GitHub

### 1) تجهيز المشروع محلياً

```bash
cd hotel-<slug>-website          # مجلد المشروع المستقل
pnpm install
pnpm run lint && pnpm run build   # تحقق قبل الرفع
```

ملف `.gitignore` موجود في القالب ويستثني: `node_modules`، `dist`، `.env`، `.vercel` — لا تحذفه.

### 2) إنشاء المستودع والدفع

الطريقة (أ): عبر واجهة GitHub: أنشئ مستودعاً جديداً فارغاً (بدون README تلقائي) باسم
`hotel-<slug>-website`، ثم:

```bash
git init -b main
git add .
git commit -m "Hotel website (demo) - <اسم الفندق>"
git remote add origin https://github.com/<username>/hotel-<slug>-website.git
git push -u origin main
```

الطريقة (ب): بـ GitHub CLI ‏(`gh repo create <username>/hotel-<slug>-website --private --source=. --push`) إن كان مثبّتاً ومُسجّلاً.

> مصادقة الدفع: بحساب GitHub الخاص بالمستخدم (OAuth عبر `gh auth login` أو مفتاح SSH)،
> أو - عند التوكيل للوكيل - توكن GitHub محدود النطاق (Fine-grained، صلاحية Contents: Write على هذا المستودع فقط).
> **لا يُكتب التوكن في الكود ولا في رسائل الالتزام، ويُحذف/يُدوَّر بعد انتهاء المشروع.**

### 3) ما يجب أن يحتويه المستودع

- كود المشروع كاملاً + `HOTEL_SETUP_AR.md` و`AGENT_WORKFLOW_AR.md` وهذا الدليل و`README_AR` للمشروع.
- تحذير الديمو مفعّل (`showDemoWarning: true`) في نسخة الديمو.

---

## ثانياً: Vercel — الطريقة المفضلة: ربط GitHub (بدون API Key)

1. ادخل [vercel.com](https://vercel.com) وسجّل الدخول بنفس حساب GitHub.
2. **Add New → Project → Import** واختر مستودع الفندق من GitHub (قد يطلب تثبيت تطبيق Vercel على GitHub — وافق).
3. إعدادات المشروع (تُكتشف تلقائياً غالباً، تحقق منها):

   | الإعداد | القيمة |
   |---|---|
   | Framework Preset | Vite |
   | Root Directory | `./` |
   | Install Command | `pnpm install` |
   | Build Command | `pnpm run build` |
   | Output Directory | `dist` |

4. **Deploy**. بعد دقيقة تقريباً يظهر رابط حي من شكل `<project>.vercel.app`.
5. من الآن: أي دفع جديد إلى الفرع `main` يُنشر تلقائياً (Production)، وفروع/معاينات لها روابط Preview.

هذه الطريقة لا تحتاج أي API Key، وهي الأأمن والأسهل للتحديثات اللاحقة.

---

## ثالثاً: Vercel — الطريقة البديلة: API Key / CLI (عند تقديم المفتاح)

تُستخدم عندما يفضّل المستخدم أن ينشر الوكيل مباشرة من سطر الأوامر:

```bash
# المفتاح يُمرَّر كمتغير بيئة في جلسة النشر فقط — لا يُحفظ في ملف بالمستودع
export VERCEL_TOKEN="..."        # (في نفس جلسة الطرفية فقط)
npx vercel link --yes --project hotel-<slug>-website --token "$VERCEL_TOKEN"
npx vercel build --prod --token "$VERCEL_TOKEN"   # اختياري للتحقق المحلي
npx vercel deploy --prod --token "$VERCEL_TOKEN"
unset VERCEL_TOKEN
```

أو عبر API مباشرة (إنشاء مشروع ورفع ملفات/نشر من مستودع) بنفس المبدأ: التوكِن في الترويسة فقط،
ولا يُدوّن في أي ملف أو سجل منشور. يُنصح بمفتاح جديد محدود يُلغى من إعدادات Vercel بعد انتهاء المشروع.

إعدادات المشروع على Vercel عند الإنشاء بهذه الطريقة: Framework ‏`vite`،
أمر البناء `pnpm run build`، مجلد الناتج `dist`، أمر التثبيت `pnpm install`.

---

## رابعاً: بعد النشر — قائمة التحقق

- [ ] الرابط الحي يفتح، والشريط العلوي يظهر تحذير الديمو (ما دامت `showDemoWarning: true`).
- [ ] أزرار واتساب/الحجز والاتصال تفتح الرقم الصحيح (`hotel.ts`).
- [ ] قسم الموقع: الخريطة تفتح موقع الفندق الصحيح ورمز بلس مطابق.
- [ ] الصور تظهر كلها (لا روابط مكسورة) ونصوصها البديلة بالعربية.
- [ ] التذييل يعرض تحذير «قد تتضمن معلومات غير دقيقة...» في نسخة الديمو.
- [ ] رابط GitHub يعمل، وآخر التزام هو نسخة الموقع المنشورة.

## خامساً: التحويل من ديمو إلى رسمي (عند اعتماد الفندق)

1. اعتماد قائمة «يحتاج اعتماد الفندق» من تقرير البحث (الهواتف، واتساب الحجز، الأسعار أو إبقاؤها عند الاستفسار، حقوق الصور، السياسات).
2. تحديث `hotel.ts` بالقيم المعتمدة، وتحديث `accuracyWarning`/`demoNote` إن لزم.
3. اجعل `showDemoWarning: false` (يختفي الشريط العلوي ويظهر نص التذييل العادي).
4. `pnpm run lint && pnpm run build` ثم دفع إلى `main` — سينشر Vercel النسخة الرسمية تلقائياً.
5. اختياري: ربط نطاق مخصص (Custom Domain) من إعدادات Vercel ‏→ Domains، وتحديث `hostname` في `vite.config.ts` (Sitemap) عند البناء التالي.

## ملاحظات أمان

- لا تضع `VERCEL_TOKEN` أو أي توكن GitHub في: الكود، ملفات `.env` المرفوعة، رسائل الالتزام، لقطات الشاشة، أو الردود العامة.
- `.gitignore` يستثني `.env` و`.vercel` — لا تلغِه.
- بعد اكتمال النشر: إلغاء/تدوير المفتاح المستخدم من لوحات GitHub/Vercel.
