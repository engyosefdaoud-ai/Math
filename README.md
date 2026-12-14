# منصة الطلاب

موقع ثابت (HTML) شغال على Firebase، ومتجهّز للرفع على **GitHub** والتشغيل على **Railway**.

## هيكل المشروع
```
public/            ملفات الموقع (index.html, sw.js, manifest, الأيقونات)
firebase/          قواعد Firestore و Storage (بتتنسخ يدوي في Firebase Console)
server.js          سيرفر Node بسيط (من غير مكتبات) بيقدّم الموقع
package.json       أمر التشغيل: npm start
railway.json       إعدادات Railway
.env.example       أسماء متغيرات Firebase المطلوبة
```

## 1) إنشاء مشروع Firebase (مجاني للبداية)
1. ادخل https://console.firebase.google.com وأنشئ مشروع جديد.
2. من Build > Authentication > Sign-in method فعّل **Email/Password**. (الموقع بيحوّل رقم التليفون لإيميل داخلي، والطالب مش بيشوفه).
3. من Build > Firestore Database أنشئ قاعدة بيانات (Production mode).
4. من Build > Storage اضغط Get started. (تخزين الملفات ممكن يطلب تفعيل خطة Blaze، وفيها حصة مجانية).
5. من Project settings > Your apps أضف تطبيق ويب (</>) وانسخ الإعدادات `firebaseConfig`.

## 2) الإعدادات
- **مش محتاج تعدّل في الكود**: إعدادات Firebase بتتحط في Railway كـ Variables (الخطوة 4 تحت).
- انسخ محتوى `firebase/firestore.rules` في Firestore > Rules واضغط Publish.
- انسخ محتوى `firebase/storage.rules` في Storage > Rules واضغط Publish.

## 3) اعمل نفسك أدمن (لوحة التحكم)
1. افتح الموقع وأنشئ حساب بتاعك عادي (رقمك وكلمة سر).
2. من Authentication > Users انسخ الـ **User UID** بتاع حسابك.
3. من Firestore أنشئ collection اسمه `admins` وفيه document رقمه (Document ID) هو الـ UID، وضيف أي حقل (مثلا `ok` = true).
4. اعمل تسجيل خروج ودخول: هيظهر لك زرار **لوحة التحكم**. محدش غيرك يقدر يفتحها، والقواعد بتمنع أي حد يكتب غيرك.


## 3) الرفع على GitHub
1. اعمل Repository جديد على https://github.com/new (اسمه مثلا `student-platform`).
2. من الفولدر ده في التيرمنال:
```bash
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/USERNAME/student-platform.git
git push -u origin main
```
(أو من الموقع: Add file > Upload files واسحب كل الملفات والفولدرات.)

## 4) التشغيل على Railway
1. ادخل https://railway.com وسجّل بحساب GitHub.
2. **New Project > Deploy from GitHub repo** واختار المستودع.
3. من تبويب **Variables** ضيف المتغيرات دي (من `firebaseConfig`):
   - `FIREBASE_API_KEY`
   - `FIREBASE_AUTH_DOMAIN`
   - `FIREBASE_PROJECT_ID`
   - `FIREBASE_STORAGE_BUCKET`
   - `FIREBASE_APP_ID`
4. من **Settings > Networking > Generate Domain** هتاخد رابط الموقع.
5. **مهم جدا:** ضيف الدومين ده (من غير https://) في Firebase > Authentication > Settings > **Authorized domains**، وإلا تسجيل الدخول مش هيشتغل.
6. أي تعديل بتعمله وتعمل له `git push` بيتنشر لوحده.

## 5) اعمل نفسك أدمن (لوحة التحكم)
1. افتح الموقع وأنشئ حساب بتاعك عادي (رقمك وكلمة سر).
2. من Authentication > Users انسخ الـ **User UID** بتاع حسابك.
3. من Firestore أنشئ collection اسمه `admins` وفيه document رقمه (Document ID) هو الـ UID، وضيف أي حقل (مثلا `ok` = true).
4. اعمل تسجيل خروج ودخول: هيظهر لك زرار **لوحة التحكم**.

## تشغيل على جهازك (اختياري)
```bash
export FIREBASE_API_KEY=... FIREBASE_AUTH_DOMAIN=... FIREBASE_PROJECT_ID=... FIREBASE_STORAGE_BUCKET=... FIREBASE_APP_ID=...
npm start
```
وافتح http://localhost:3000

## 5) التثبيت كتطبيق
- أندرويد وكروم: يظهر زرار "ثبّت التطبيق" فوق، أو من قايمة المتصفح "Install app".
- آيفون: Safari > Share > Add to Home Screen.

## ملاحظات
- الحظر: من لوحة التحكم > الحسابات. المحظور بيتطرد وبيتمنع من قراءة المحتوى. (الحساب نفسه مش بيتمسح من Authentication).
- أي تعديل في الشكل والروابط والمواد والحصة المباشرة بتعمله من لوحة التحكم من غير ما تلمس الكود.

## مميزات النسخة الجديدة
- **المقررات** في عمود جانبي أقصى اليمين (حتى على الموبايل والتابلت) برسومات رياضيات متحركة (جيب الزاوية، π، ∑، ∫، مثلث، رسم بياني) بتتحدد تلقائيًا من اسم المقرر.
- **محادثة الطلاب**: الكل بيتكلم، وكل واحد يعدّل أو يحذف رسايله، والأدمن يقفل الدردشة ويفتحها.
- **الملخصات**: أي صورة في الدردشة بتظهر هناك تلقائيًا وقابلة للتنزيل.
- **يوتيوب**: ضيف رابط يوتيوب كمحتوى وهيشتغل جوه الموقع. ولو رابط الحصة المباشرة يوتيوب بيتعرض مشغّل في الرئيسية.
- **الإعلان**: بيظهر كرسالة منبثقة أول ما الطالب يفتح الموقع.
- **الجدول**: بتضيفه وتعدّله من لوحة التحكم وبيترتب تلقائيًا.
- **حسابي**: الطالب يغيّر صورته وكلمة سره، وليه كود من ٤ أرقام تبحث بيه في لوحة التحكم.
- **عرض كطالب**: زرار فوق في لوحة التحكم.
- اسمك بيظهر تحت كل الصفحات (من `#foot` في `index.html`).

## حدود معروفة
- نسيان كلمة السر: الأدمن ميقدرش يغيّرها من الموقع (ده محتاج Cloud Functions). الطالب بيغيّرها من "حسابي".
- أول حاجة سجّل حسابك أنت (قبل الطلاب) وخليه الأدمن بالخطوة 3 فوق، عشان محدش غيرك ياخد رقمك.
