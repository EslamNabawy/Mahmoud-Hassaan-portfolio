# Mahmoud Hassaan — Portfolio v2

A fast, bilingual (EN / AR, RTL-aware) portfolio for **Mahmoud Ahmed Hassaan** — Digital Marketing Specialist, Content Creator & Media Buyer, Cairo.

The site has one job: make a hiring manager or business owner think *“I need to talk to this guy”* within 10 seconds — and make it effortless to get in touch.

Plain HTML, CSS and vanilla JavaScript. No framework, no runtime CDN, no third-party requests.

**Live:** https://eslamnabawy.github.io/Mahmoud-Hassaan-portfolio/ · **Repo:** https://github.com/EslamNabawy/Mahmoud-Hassaan-portfolio

---

## Sitemap

| File | What it is |
| --- | --- |
| `index.html` | Home: hero pitch (fits one desktop screen), the 14-brand animated marquee (no visible heading, labelled for assistive tech), Selected work (9 identical cards: 3 live clients + 6 selected projects), optional testimonial, shared contact CTA. |
| `work.html` | Full catalogue of the 10 core case studies with filter chips (All / Strategy / Ads / Reels / Copy & Scripts), the 14-brand "More brands" strip and the 5 Canva strategy decks. |
| `skills.html` | Skills & Experience: story, skill groups & tools, credentials, languages, Learning Next. |
| `case-study.html` | One shared project template for **every** project: `case-study.html?p=<slug>`. Legacy `?project=sakan|behappy|perdetex|scripts` aliases still resolve. |
| `sakan-strategy.html` | Full written real-estate strategy for Sakan Al-Mehan Al-Tebya (long-form document; uses the same header, footer and language toggle). |

All pages share the same header (Home · Work · Skills · Contact + CV + language toggle + Hire me), dark contact footer (`#contact`) and, on phones, a sticky WhatsApp / Call action bar. Language is remembered in `localStorage` (`mh-lang`) and `?lang=ar|en` still works on deep links.

---

## Stack

- **One data file:** `data/portfolio.json` holds every project, skill, deck, credential and site/contact detail in both languages.
- **One runtime:** `assets/js/site.js` (UI strings, language/RTL, shared header/footer/bar, Lucide icon map, all page renderers, filtering, lightbox, copy buttons, reveal motion).
- **Design system:** `assets/css/v2.css` (navy / off-white / burnt-orange, Plus Jakarta Sans + Inter + Alexandria, 4/8pt spacing tokens, fluid rem type scale, one aspect ratio per card class, height-aware hero sizing so it fits one viewport, CSS-only motion). Icons are [Lucide](https://lucide.dev) (ISC); brand glyphs follow Simple Icons (CC0).
- **Legacy only on the strategy page:** `assets/js/i18n.js` translates the long-form Sakan copy, and `assets/css/tailwind.css` powers the strategy layout. New pages do not load either.
- **Self-hosted fonts and WebP imagery** — no external requests.
- **SEO:** unique title/meta per page and per dynamic case study, Open Graph/Twitter cards, canonical, `Person` JSON-LD on Home, favicons, theme-color, `sitemap.xml`, `robots.txt`.

No build step is required to edit content. `npm run build:css` only rebuilds Tailwind for `sakan-strategy.html` if you change classes there.

---

## Structure

```
.
├── index.html                  # Home
├── work.html                   # Work catalogue + filters + decks
├── skills.html                 # Skills, credentials, learning next
├── case-study.html             # One project template (?p=slug)
├── sakan-strategy.html         # Full written Sakan strategy
├── data/
│   └── portfolio.json          # SINGLE SOURCE OF TRUTH (EN + AR)
├── CONTENT_TODO.md             # Real results/testimonials still missing
├── sitemap.xml / robots.txt
├── README.md
├── package.json / tailwind.config.js
├── _source/                    # Archive — NOT deployed
└── assets/
    ├── css/
    │   ├── v2.css              # Active design system for all v2 pages
    │   ├── fonts.css / alexandria.css
    │   ├── tailwind.css        # Used by sakan-strategy.html only
    │   └── tailwind.src.css    # Tailwind source (legacy strategy page)
    ├── js/
    │   ├── site.js             # Active runtime for all pages
    │   └── i18n.js             # Strategy-page copy translator (invoked by site.js)
    ├── fonts/ · cv/ · images/
    └── ...
```

Old v1 files (`assets/js/main.js`, `data.js`, `data.ar.js`, `case-study.js`, `case-study.ar.js`, `assets/css/site.css`, `assets/css/case-study.css`) and the old slide-over drawer are removed. The side drawer no longer exists; every project opens in `case-study.html?p=slug`.

---

## Run locally

```bash
npm run serve          # npx serve .
# or
python -m http.server 8123
```

Then open `http://localhost:8123`. A local server is needed because the pages fetch `data/portfolio.json`.

---

## Editing content

### Add a project (no HTML edits)

1. Put its images under `assets/images/clients/<slug>/` or `assets/images/work/<slug>/` as WebP.
2. Add one object to `projects` in `data/portfolio.json`:

```json
{
  "slug": "my-brand",
  "name": { "en": "My Brand", "ar": "اسم البراند" },
  "tier": "client",
  "featured": true,
  "types": ["strategy", "ads", "reels", "copy"],
  "industry": { "en": "Industry · context", "ar": "المجال · السياق" },
  "headline": { "en": "One outcome-style line", "ar": "سطر يعبّر عن النتيجة" },
  "summary": { "en": "One-line card summary", "ar": "ملخص في سطر" },
  "overview": { "en": "Short paragraph", "ar": "فقرة قصيرة" },
  "problem": { "en": "The challenge (optional)", "ar": "التحدي (اختياري)" },
  "role": { "en": "…", "ar": "…" },
  "deliverables": { "en": "…", "ar": "…" },
  "audience": { "en": "…", "ar": "…" },
  "approach": { "en": "…", "ar": "…" },
  "results": [],
  "testimonial": null,
  "cover": "assets/images/.../cover.webp",
  "logo": "assets/images/.../logo.webp",
  "highlights": { "en": ["…"], "ar": ["…"] },
  "media": {
    "reels": [
      { "src": "assets/images/.../reel-01.webp", "title": { "en": "…", "ar": "…" }, "badge": { "en": "Reel", "ar": "ريل" }, "caption": { "en": "Reel 01", "ar": "ريل 01" }, "alt": { "en": "…", "ar": "…" }, "desc": null }
    ],
    "images": [
      { "src": "assets/images/.../ad.webp", "caption": { "en": "…", "ar": "…" }, "alt": { "en": "…", "ar": "…" }, "wide": false }
    ],
    "copy": [
      { "stage": { "en": "Awareness", "ar": "الوعي" }, "title": { "en": "…", "ar": "…" }, "body": { "en": "…", "ar": "…" } }
    ],
    "links": [
      { "label": { "en": "Open the deck", "ar": "افتح العرض" }, "href": "https://…", "style": "primary" }
    ]
  },
  "description": { "en": "Meta description for SEO/social", "ar": "وصف لمحركات البحث" }
}
```

Notes:

- `tier`: `"client"` entries are the 3 live clients and lead the Home **Selected work** grid; `"work"` with `"featured": true` fill the next 6 Home cards; both use the same card (tag, title, orange arrow button). `"brand"` entries stay in the brand marquee and get a friendly "not found" page if someone guesses their case-study URL. All `"client"` and `"work"` entries appear on `work.html`.
- `types`: any of `strategy`, `ads`, `reels`, `copy`. These power the Work filters.
- `results`: optional list of `{ "value": "…", "label": { "en": "…", "ar": "…" }, "period": "…" }`. When present they show as a results bar at the top of the case study and a metric chip on cards. Leave `[]` until real numbers exist.
- `testimonial`: optional `{ "quote": …, "name": …, "role": … }`. Home shows the first real testimonial; hide by leaving `null`.
- Localised strings are `{ "en": "...", "ar": "..." }`; arrays in `copy[].body` may contain plain newlines (`\n`).
- The brand marquee dedupes logos from this file at runtime — you never edit counts.
- Adding an entry automatically updates Work, filters, case-study routing, prev/next navigation, the brand marquee and (if featured) Home cards.

### Edit skills, decks, credentials, contact

Everything lives in `data/portfolio.json` under `site` and `skills`:

- `site`: name, role, positioning, availability, hero copy, story, email, phone, WhatsApp, LinkedIn, CV path, portraits, footer CTA, `siteUrl`.
- `skills.groups`: `[{ id, title, items }]`.
- `skills.decks`: `[{ title, url }]`; `skills.credentials`: `[{ title, year }]`; `skills.languages`: `[{ label, level }]`; `skills.learning`: `[{ en, ar }]`.

### Fill results, testimonials and missing assets

See **`CONTENT_TODO.md`**. Nothing fabricated should ever be added to `data/portfolio.json`; missing blocks simply aren’t rendered.

---

## Images

- Active imagery is WebP, resized for its display size; originals are archived in `_source/` (not deployed).
- Add new images into `assets/images/…` and reference them from `data/portfolio.json`.
- Lightbox captions/alt text come from the item’s `caption` and `alt`.

---

## Deploy

GitHub Pages deploys the repository root; **there is no deploy-time build**. Every push to the deployment branch publishes:

- `index.html`, `work.html`, `skills.html`, `case-study.html`, `sakan-strategy.html`
- `data/portfolio.json`
- `assets/` (css, js, images, fonts, cv)
- `sitemap.xml`, `robots.txt`

Do not upload `_source/`, `node_modules/`, `package.json`, `tailwind.config.js`, `README.md` or `CONTENT_TODO.md` if you want the smallest deployment (the site works without them; only `data/` is required at runtime).

If a custom domain is added, update the absolute `og:url`, canonical and JSON-LD URLs in the five HTML files and `siteUrl` in `data/portfolio.json`.

---

## Accessibility & performance notes

- Semantic landmarks, one `h1` per page, skip link, visible focus states, real buttons/links.
- Lightbox is keyboard-operable (Esc closes, arrows navigate, Tab stays trapped, focus returns to trigger, swipe on touch, RTL-aware arrows).
- Filters use `aria-pressed`; mobile menu uses `aria-expanded`; copy buttons announce via live toast.
- `prefers-reduced-motion` disables marquee, reveals, count-up animation and hover transforms.
- Below-the-fold images are lazy-loaded with `decoding="async"` and dimensions; reels use poster images (no autoplay, no sound).
- Language toggle applies `lang` and `dir` to `<html>` and updates titles/descriptions per page/project.

---

## Credits

Design, content and build: **Mahmoud Ahmed Hassaan**. Engineering: portfolio v2 refactor.
