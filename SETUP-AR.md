# دليل تشغيل موقع So Delicious

## 1) نشر الموقع مجاناً (Cloudflare Pages)
1. سجّل بموقع github.com وسوِّ مستودع (Repository) جديد باسم `so-delicious`.
2. ارفع كل ملفات هذا الـ zip داخل المستودع (زر Add file ← Upload files).
3. سجّل بموقع dash.cloudflare.com ← Workers & Pages ← Create ← Pages ← Connect to Git ← اختر المستودع ← Save and Deploy.
4. بعد دقيقة يصير الموقع شغّال على رابط مجاني `xxx.pages.dev`.

الاستضافة مجانية للأبد، وما تنتهي بعد شهر. تدفع بس الدومين.

## 2) ربط الدومين sodelicious.in
- بصفحة الـ Pages ← Custom domains ← Set up a domain ← اكتب `so-delicious.in`.
- Cloudflare يعطيك سجلات DNS، حطها بلوحة Namecheap (Domain ← Nameservers ← Custom، والصق سيرفرات Cloudflare).
- ملف `_headers` موجود بالـ zip، وهو يفعّل أعلى معايير الحماية تلقائياً (HTTPS إجباري، منع التضمين، CSP).

## 3) إيميلات مجانية باسم الدومين (info@so-delicious.in)
بـ Cloudflare مجاناً وما تنتهي:
- Cloudflare ← Email ← Email Routing ← Enable.
- Create address: مثلاً `info@so-delicious.in` ← يحوّلها لإيميلك بالجيميل.
- تگدر تسوي أي عدد إيميلات (info, order, hr, …) كلها مجانية.
- إذا تريد صندوق كامل ترسل منه مو بس تستقبل: Zoho Mail عنده خطة مجانية (Forever Free) لدومين واحد.

## 4) لوحة التحكم
- الرابط: `so-delicious.in/admin`
- بيانات الدخول للوحة محفوظة عندك (شوف رسالة الشات).
- أول مرة: تحتاج GitHub Token حتى تنحفظ التعديلات:
  1. افتح github.com/settings/tokens?type=beta
  2. Generate new token ← اختر مستودع `so-delicious` فقط
  3. Permissions ← Contents ← Read and write
  4. انسخ الرمز والصقه بلوحة الدخول.
- من اللوحة تگدر تبدّل: المنيو والأسعار والصور، النصوص بالثلاث لغات، التقييمات، صور البنر والفيديو، أرقام التواصل والروابط. أي «نشر» يتحدث بالموقع خلال دقيقة.

## 5) الحماية
- الموقع HTML ثابت بدون قاعدة بيانات مكشوفة، فما عنده ثغرات السيرفرات المعتادة.
- Cloudflare يعطي جدار حماية WAF وحماية DDoS وشهادة SSL مجاناً.
- التعديل محمي برمز GitHub السري اللي بس إنت عندك.
- خلي رمز GitHub سري، وإذا انكشف احذفه من إعدادات GitHub وسوِّ غيره.
