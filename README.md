# Python School — ELMINYAWE

موقع تعلّم ومراجعة Python شخصي لـ **Eng Yassen Ali (ELMINYAWE)** — بايثون بتشتغل جوه المتصفح، من غير سيرفر.

## الموقع فيه إيه
- **7 أجزاء على ترتيب المنهج** · 16 درس قصير معتمد على الأمثلة (كود + ناتج حقيقي + شرح)
- **محرر Python حقيقي** بـ Pyodide — `input()` تفاعلي جوه التيرمينال نفسه، إدخالات متتالية وفي لوبات، وزر Stop أثناء الانتظار
- **بنك أسئلة كامل: 200** (100 MCQ + 100 صح/غلط) بمفاتيح بنك الـ PDF الرسمي، ترجمة عربية لكل سؤال، وتفسير لكل اختيار
- **ملفات PDF أصلية قابلة للتنزيل** من صفحة البنك (بنك الأسئلة + شرح CodeSnap)
- **امتحان تجريبي 80 سؤال موقوت** (90 دقيقة) + تحدي يومي + سلسلة مذاكرة
- **بابل شيت 200 سؤال** — نمط ورقة الإجابة من ملف الامتحان الأصلي: تصحيح فوري بقواعد الشرح + مسودة قلم لكل سؤال
- **قارئ PDF جوه الموقع** (pdf.js محلي مثبّت بالبصمة) للملفين الأصليين + أزرار تنزيل
- **صورة مشاركة اجتماعية** (og:image 1200×630 + Open Graph/Twitter meta) للواتس وغيره
- 15 تدريب عملي · 12 توقّع ناتج · 12 فخ امتحان مربوط بأسئلته · مرجع المحاور السبعة قابل للطباعة
- عربي RTL حقيقي / English LTR حقيقي · فاتح/داكن · أنيميشن spring مع احترام `prefers-reduced-motion`
- كل التقدم محفوظ في localStorage — مفيش أي بيانات بتطلع من جهازك

## بنية الريبو
```
├── index.html            ← الصفحة الوحيدة (SPA hash routing)
├── css/style.css         ← نظام التصميم كله
├── js/                   ← التطبيق (محاضرة الكود كلها هنا)
│   ├── py-worker.js      ← Web Worker: Pyodide + MIME fix + AST transform للـ input()
│   ├── terminal.js       ← التيرمينال + جسر التشغيل + الأخطاء العربية برقم السطر
│   ├── editor.js         ← محرر بتظليل نحوي بدون مكتبات
│   ├── app.js / i18n.js / boot.js
│   ├── data/             ← الأجزاء والدروس والبنك والفخاخ والمرجع
│   └── pages/            ← صفحات: الرئيسية، الأجزاء، الدروس، البنك، الامتحان…
├── fonts/fonts.css       ← إعلانات الخطوط المحلية
├── build.js              ← سكريبت البناء (Node >= 18، صفر dependencies)
├── package.json          ← npm run build
└── vercel.json           ← outputDirectory: dist + headers الـ wasm
```

## البناء (`npm run build`)
1. ينسخ ملفات المصدر → `dist/`
2. ينزّل **Pyodide 0.26.4** من npm (نسخة مثبّتة ببصمة sha256) → `dist/pyodide/`
3. ينزّل الخطوط من Google Fonts (Inter Tight + JetBrains Mono + IBM Plex Sans Arabic — URLs مثبّتة بالبصمات) → `dist/fonts/`
4. يتحقق من بصمة `pyodide.asm.wasm` النهائية — أي اختلاف = فشل فوري

التنزيل بيحصل **وقت البناء بس** — النتيجة النهائية موقع ثابت صفر طلبات خارجية وقت التشغيل.

## النشر على Vercel
1. [vercel.com/new](https://vercel.com/new) → استورد الريبو ده
2. Vercel هيكتشف تلقائيًا: `npm run build` → `dist` → دوس Deploy
3. بعد النشر اتأكد إن الـ wasm بتتقدم بـ MIME صح:
   `curl -sI https://رابطك.vercel.app/pyodide/pyodide.asm.wasm | grep -i content-type` → لازم `application/wasm`

## أكواد القبول (جرّبها في المحرر بعد النشر)
```python
a = 5
if 5 >= 5: print("work")   # → work
```
```python
name = input("Enter your name: ")   # اكتب جوه التيرمينال واضغط Enter
print("Hello,", name)
```

---
Eng Yassen Ali · **ELMINYAWE** · Dev ELMINYAWE
