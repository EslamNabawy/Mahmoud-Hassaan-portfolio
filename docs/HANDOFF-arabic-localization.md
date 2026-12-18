# Handoff — Arabic localisation (Aligned & Revised)

**Status:** copy revised in `ARABIC-COPY-revised.md` with unified marketing glossary, grammar fixes, and mobile-length adjustments. Ready for JS dictionary integration (`i18n.js`, `data.ar.js`, and optional Phase 2/3 `case-study.ar.js`).

---

## 1. Decisions & Resolved Questions

| Question | Decision |
| --- | --- |
| Delivery | **JS language toggle** on the same pages (not a `/ar/` subtree) |
| Scope of Phase 1 | **Homepage** (`index.html`, 14 project drawers, nav, footer, toasts). Case study & strategy copy is now drafted in `ARABIC-COPY-revised.md` for Phase 2/3 once `site.css`, `case-study.css`, and `sakan-strategy.html` physical CSS is converted to logical properties. |
| Arabic voice | **Modern Standard Arabic, Egyptian marketing agency register** (first-person singular throughout personal portfolio work) |
| Hero `h1` & role line | `محمود حسان` · `أخصائي تسويق رقمي · صانع محتوى · ميديا باير` |

---

## 2. Locked Arabic Glossary (Use Everywhere)

| English | Approved Arabic | Replaces (Deprecated) |
| --- | --- | --- |
| Media Buyer | ميديا باير | ~~مشتري إعلامي~~ / ~~مشتري الوسائط~~ |
| Media Buying | شراء الإعلانات | ~~شراء الإعلام~~ / ~~شراء الوسائط~~ |
| Content Creator | صانع محتوى | — |
| Digital Marketing Specialist | أخصائي تسويق رقمي | — |
| Funnel | مسار التحويل | ~~القمع~~ / ~~قمعي~~ / ~~قمعية~~ |
| Hook / Body / CTA | الهوك / المحتوى / CTA | ~~الخطّاف / المتن / CTA~~ |
| Portfolio | ملف الأعمال | ~~بورتفوليو~~ (when mixed) |
| Hire Me | اعمل معي | ~~وظّفني~~ |
| On-site | من مقر العمل | ~~في الموقع~~ |
| Closed sales | صفقات مُتمَّة | ~~مبيعات مغلقة~~ |
| Paid Media (chip) | الإعلانات | ~~الإعلانات المدفوعة~~ (too wide at 390px) |
| Copy & Scripts (chip) | الكوبي والسكريبت | ~~الكتابة والسكريبتات~~ (too wide at 390px) |
| Learning Next | المهارات القادمة | ~~التعلّم القادم~~ |
| Overview / Clients / Work / Contact | نظرة عامة / العملاء / الأعمال / تواصل | — |
| CV / Download CV | السيرة / تحميل السيرة | — |
| OPEN TO WORK | متاح للعمل | — |
| Available for Full-Time in Cairo | متاح للعمل بدوام كامل في القاهرة | — |
| Client Work / Selected Work | أعمال العملاء / أعمال مختارة | — |
| Skills & Tools / Strategy Decks | المهارات والأدوات / عروض الاستراتيجية | — |
| Let’s Work Together | لنعمل معًا | — |
| Copied! | تم النسخ! | — |
| 3 LIVE CLIENTS / 4 BRANDS / 3 PROJECTS | 3 عملاء حاليون / 4 براندات / 3 مشاريع | — |
| RESEARCH / FUNNEL / ADS / STACK / ROADMAP | البحث / مسار التحويل / الإعلانات / الأدوات / خارطة الطريق | — |

Rules:
- Keep brand names Latin inside body copy (`Meta`, `TikTok`, `Canva`, client wordmarks).
- Use Western digits for phone/prices/percentages.
- Wrap emails, URLs, phone numbers (`+20 155 602 7091`), hotlines (`19914`), and numeric ranges (`7–11`, `7–18`) in `<bdi>` or `dir="ltr"`.
- Never uppercase or letter-space Arabic (`letter-spacing: 0`, no `text-transform`).

---

## 3. RTL Audit & Phase 2/3 Technical Readiness

### Phase 1 (`index.html`)
Convert physical utilities to logical:
- `pl-xs` → `ps-xs`
- `pr-sm` → `pe-sm`
- `right-0` (hero portrait) → `end-0`
- `md:ml-auto` → `md:ms-auto`
- `left-1/2` (toast) — keep centered
- Add `flip-rtl` to directional icons (CTA arrows, back arrows).
- Update `<title>`, `meta[name="description"]`, `og:title`, and `og:description` on language switch.
- Remove or verify the `Project Title` / `عنوان المشروع` placeholder string if unused in `index.html`.

### Phase 2/3 (`case-study.html`, `sakan-strategy.html`)
Before enabling the toggle on `case-study.html` and `sakan-strategy.html`:
- Convert `sakan-strategy.html` physical utilities (`pl-lg` ×7, `pl-xs`) to logical (`ps-lg`, `ps-xs`).
- Convert hardcoded physical declarations in `site.css` (~24: `left`, `right`, `padding-left`, `margin-left`, `text-align: left`, `border-left`) and `case-study.css` (~8) to CSS logical properties (`inset-inline-start/end`, `padding-inline-start`, `margin-inline-start`, `text-align: start`, `border-inline-start`).

---

## 4. QA Gates (Run Before Shipping)

- Toggle at 390px and 1440px; reload; back/forward; `?lang=ar`; drawer open during a switch.
- `document.documentElement.dir === 'rtl'` and `lang === 'ar'` after switch, restored to `ltr`/`en`.
- **No horizontal overflow** in AR at 320/390/640/1024/1440 (`scrollWidth === innerWidth`), especially checking nav pills and the 4 filter chips (`الكل`, `الإعلانات`, `ريلز`, `الكوبي والسكريبت`).
- **Untranslated-string gate**: extract visible text in AR mode, fail if any `[A-Za-z]{2,}` word remains outside the allowlist (`Mahmoud`, `Hassaan`, brand names, `Meta/TikTok/Canva/SEO/CV/CTA/A-B/7Ps/SWOT`, emails, URLs).
- **Bidi spot-check**: `<bdi>+20 155 602 7091</bdi>`, `<bdi>19914</bdi>`, `<bdi>7–11</bdi> صباحًا`, `<bdi>7–18</bdi> يونيو`, `<bdi>mahmoudhassaan910@gmail.com</bdi>`.
- 0 console errors / exceptions; Arabic font loaded; English mode pixel-identical to `81afed6`.
