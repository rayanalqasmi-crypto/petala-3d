# التحديث والنشر — Petala 3D

المشروع صفحة ثابتة + دوال Vercel خفيفة + قاعدة بيانات Neon.
كل الخدمات المستخدمة لها خطط مجانية تكفي الاستخدام الشخصي بفارق كبير.

- **المستودع الحالي:** `rayanalqasmi-crypto/petala-3d`
- **مشروع Vercel الحالي** و**نفس الرابط:** <https://petala-3d.vercel.app>
- **Root Directory:** `bouquet-vercel` (لا تغيّره)

---

## ١) إنشاء قاعدة بيانات Neon (مجانًا)

1. افتح <https://neon.tech> وسجّل الدخول بحساب GitHub.
2. **Create project** → الاسم `petala-3d` → اختر أقرب منطقة لك
   (مثلًا `AWS eu-central-1` لأوروبا أو `aws-me-central-1` إن توفّرت للشرق الأوسط).
3. بعد الإنشاء تفتح صفحة **Dashboard** → **SQL Editor**.
4. الصق محتوى الملف `sql/schema.sql` كاملًا واضغط **Run**.
   يجب أن ترى `CREATE TABLE` ثم `CREATE INDEX` مرتين.
5. من **Connection Details** انسخ نص الاتصال:
   - فعّل خيار **Pooled connection** (مهم مع الدوال بلا خادم).
   - الشكل: `postgresql://…-pooler.…neon.tech/neondb?sslmode=require`
   - **لا ترسل هذا النص لأحد ولا تكتبه في أي محادثة ولا في ملفات المستودع.**

## ٢) ربطها بمشروع Vercel الحالي

1. افتح مشروع `petala-3d` في Vercel → **Settings** → **Environment Variables**.
2. أضف المتغيّرات التالية لبيئات **Production** و**Preview** و**Development**:

   | الاسم | القيمة |
   |---|---|
   | `DATABASE_URL` | نص الاتصال المجمّع الذي نسخته من Neon |
   | `GIFT_IP_SALT` | أي نص عشوائي طويل تولّده أنت (٣٢ محرفًا فأكثر) |
   | `GIFT_RATE_LIMIT` | `40` (اختياري — أقصى عدد هدايا من المصدر الواحد في الساعة) |

   > يمكنك بدلًا من ذلك استخدام تكامل Neon الرسمي:
   > Vercel → **Integrations** → **Neon** → **Add** واختر المشروع،
   > فيُضيف `DATABASE_URL` تلقائيًا. تبقى `GIFT_IP_SALT` من إضافتك.

3. **Settings → General**: تأكّد أن **Root Directory** = `bouquet-vercel`،
   و**Framework Preset** = `Other`، وأن Build Command و Output Directory فارغان.
   Vercel سيكتشف مجلد `api/` تلقائيًا ويثبّت حزمة `pg` من `package.json`.

## ٣) رفع التحديث

```bash
git add .
git commit -m "Short gift links with Neon + simplified share dialog"
git push
```

Vercel ينشر تلقائيًا خلال أقل من دقيقة، والرابط لا يتغيّر.

## ٤) التحقّق بعد النشر

- [ ] `https://petala-3d.vercel.app` يفتح ويظهر الباقة
- [ ] **إرسال الباقة كهدية** → **إنشاء رابط الهدية** → يظهر رابط بالشكل `https://petala-3d.vercel.app/g/XXXXXXXX`
- [ ] **نسخ الرابط** يظهر «تم نسخ الرابط بنجاح»، والضغط مرة أخرى لا يغيّر الرابط
- [ ] فتح الرابط في متصفح آخر أو هاتف آخر: شاشة «وصلتك باقة ورد» ثم الباقة نفسها
- [ ] هدية بلا رسالة ولا أسماء: لا تظهر أي بطاقة فارغة
- [ ] `https://petala-3d.vercel.app/g/XXXXXXXX` بمعرّف خاطئ: رسالة «رابط الهدية غير صحيح»
- [ ] في Neon → **Tables** → `gifts`: تظهر الصفوف الجديدة

## الحدود والتكاليف

| الخدمة | الخطة المجانية | ما يكفيه |
|---|---|---|
| Neon | ٠٫٥ غيغابايت تخزين + ١٩١ ساعة حوسبة شهريًا | مئات آلاف الهدايا (الصف الواحد ≈ ١ كيلوبايت) |
| Vercel Hobby | ١٠٠ غيغابايت نقل + استدعاءات دوال سخيّة | استخدام شخصي مريح |

لا شيء في هذا المشروع يتطلّب خطة مدفوعة.
انتبه فقط أن مشروع Neon المجاني **يدخل في سبات** بعد فترة خمول،
فيستغرق أول طلب بعد السبات ثانية إضافية — وهذا طبيعي ولا يؤثّر على البيانات.

## التطوير المحلي

```bash
cd bouquet-vercel
npm install
cp .env.example .env.local        # ضع نص اتصال Neon الخاص بك
DATABASE_URL="..." GIFT_IP_SALT="..." node dev-server.js
```

ثم افتح <http://localhost:3000>. يحاكي `dev-server.js` توجيه Vercel
(الملفات الثابتة + `/api/*` + مسار `/g/:id`).
