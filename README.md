# Mahmoud Hassaan — Portfolio

A fast, self-contained portfolio for **Mahmoud Ahmed Hassaan** — Digital Marketing Specialist, Content Creator & Media Buyer.

Plain HTML, precompiled Tailwind CSS and vanilla JavaScript. No framework, no runtime CDN, no external requests: fonts, icons and imagery are all served from this folder.

**Live:** https://eslamnabawy.github.io/Mahmoud-Hassaan-portfolio/ · **Repo:** https://github.com/EslamNabawy/Mahmoud-Hassaan-portfolio

---

## Pages

| File | What it is |
| --- | --- |
| `index.html` | Main bento portfolio: hero, live clients, filterable skills matrix, selected work (ads, reels, copy, brand logos), strategy decks and contact. Cards for **Sakan**, **Be Happy** and **Nepit** open their full case study directly; the other projects open a slide-over drawer with an image lightbox. Also holds the CV drawer. |
| `case-study.html` | Editorial case study for one project at a time. Deep-linkable with `?project=sakan`, `?project=behappy` or `?project=nepit` (the only three written so far; any other key falls back to Nepit). Includes reels, funnel walkthrough, campaign gallery, deck link, the Sakan written-strategy link and previous/next navigation. |
| `sakan-strategy.html` | Full written real-estate strategy for **Sakan Al-Mehan Al-Tebya**: company overview, SWOT, USP, brand strategy, 5 buyer personas, hashtags, 12-post calendar, 8 content pillars and a project fact-sheet framework. |

All three pages share the same visual language but keep their own layout: `index.html` and `sakan-strategy.html` use the compiled Tailwind sheet; `case-study.html` uses its dedicated `site.css` + `case-study.css`.

---

## Stack

- **Tailwind CSS 3.4** compiled to `assets/css/tailwind.css` (≈27 KB minified). No Play CDN.
- **Vanilla JS** — drawers, lightbox, filters, mobile nav, scroll reveals, stacked tables.
- **Self-hosted fonts** — Plus Jakarta Sans, Inter, JetBrains Mono and Noto Sans Arabic (woff2, `fonts.css`).
- **Self-hosted Material Symbols** for icons.
- **WebP imagery** with explicit dimensions and lazy loading below the fold.
- **SEO** — meta description, Open Graph / Twitter cards, JSON-LD `Person`, theme colour, favicons and font preloads on the homepage.

---

## Structure

```
.
├── index.html                  # Bento portfolio
├── case-study.html             # Editorial case study (?project=…)
├── sakan-strategy.html         # Sakan strategy document
├── package.json                # Build + serve scripts
├── tailwind.config.js          # Design tokens and content paths
├── README.md
├── _source/                    # Archive — NOT deployed
└── assets/
    ├── css/
    │   ├── fonts.css           # @font-face declarations
    │   ├── tailwind.src.css    # Tailwind entry + custom components
    │   ├── tailwind.css        # Compiled output (committed)
    │   ├── site.css            # Case-study base
    │   └── case-study.css      # Case-study layout
    ├── fonts/                  # Self-hosted woff2 files
    ├── js/
    │   ├── data.js             # SITE + PROJECTS for the homepage cards/drawer
    │   ├── main.js             # Shared behaviour (homepage + Sakan page)
    │   ├── site.js             # Case-study helpers
    │   └── case-study.js       # Case-study content + rendering
    ├── cv/
    │   └── Mahmoud_Hassaan_CV.pdf
    └── images/
        ├── portraits/          # Hero portrait (WebP)
        ├── clients/            # Sakan, Be Happy, Perde Tex
        ├── work/               # Portfolio task brands
        ├── logo/               # Favicon, touch icon, brand mark
        └── og-cover.jpg        # 1200×630 social card
```

`_source/` holds the original PNG/JPG assets, the previous design version, unused experiments and source documents. It is deliberately excluded from deployment — see `.gitignore`.

---

## Run locally

Open `index.html` directly, or serve the folder so query links and downloads behave exactly like production:

```bash
npm run serve          # npx serve .
# or
python -m http.server 8123
```

Then visit `http://localhost:8123`.

---

## Editing content

| What | Where |
| --- | --- |
| Homepage projects, images, links, contact details | `assets/js/data.js` (`PROJECTS`, `SITE`) |
| Case-study copy, galleries, decks, prev/next | `assets/js/case-study.js` |
| Drawer, lightbox, filters, nav, reveals | `assets/js/main.js` |
| Sakan strategy text and calendar | `sakan-strategy.html` |
| Design tokens (colour, type, spacing, radii) | `tailwind.config.js` |
| Custom components (media frames, reveals, portrait stage) | `assets/css/tailwind.src.css` |

### After changing Tailwind classes

The committed `assets/css/tailwind.css` is the production stylesheet. If you add or remove Tailwind classes in `index.html`, `sakan-strategy.html` or any `assets/js/**/*.js` file, rebuild it:

```bash
npm install          # first time only
npm run build:css
# or, without installing:
npx --yes tailwindcss@3.4.17 -c tailwind.config.js -i assets/css/tailwind.src.css -o assets/css/tailwind.css --minify
```

Use `npm run watch:css` while designing.

---

## Images

- All visible imagery is **WebP**, resized for its display size (portraits 1200 px tall, artwork ≤1600 px wide, logos ≤320 px).
- Originals live in `_source/assets-originals/` and `_source/images/`.
- To add a new image, export a WebP (quality ≈82–84, keep transparency) into the matching `assets/images/` folder and reference it from `data.js` or `case-study.js`. Set `width`/`height` when the image is not inside a fixed-ratio frame.

---

## Deploy

**GitHub Pages is already live:** every push to `main` publishes https://eslamnabawy.github.io/Mahmoud-Hassaan-portfolio/ (Pages → branch `main`, folder `/`, no build step).

Any static host also works — Netlify, Vercel, Cloudflare Pages, S3. There is **no build step at deploy time**; the compiled CSS is committed.

Upload only:

```
index.html
case-study.html
sakan-strategy.html
assets/            (excluding nothing inside assets)
```

Do **not** upload `_source/`, `package.json`, `tailwind.config.js` or `README.md` if you want the smallest possible deploy. Excluding `_source/` is the important part (it is ~47 MB of archive).

Before going live with a custom domain, update the absolute `og:url` and `og:image` URLs in all three pages (they currently point at the GitHub Pages address).

---

## Accessibility & performance notes

- Skip link on the homepage, labelled landmarks, visible focus rings, `aria-haspopup="dialog"` on drawer triggers.
- `prefers-reduced-motion` disables reveals, smooth scrolling and drawer animation.
- Images below the fold use `loading="lazy"` and `decoding="async"`; hero and first-screen assets load eagerly.
- Fonts are preloaded and `font-display: swap` is used; there are no third-party requests.
- The active image library is ≈1.3 MB, down from ≈12.5 MB before the WebP pass; the homepage only loads a fraction of it.

---

## Credits

Design, content and build: **Mahmoud Ahmed Hassaan**.
