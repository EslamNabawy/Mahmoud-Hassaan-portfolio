# Content TODO — what to add to make the portfolio convert harder

Everything below is **missing from the repo** and is therefore **not shown** on the site right now.
The site is designed to look complete without it: results bars, metric chips and the testimonial section render only when real data is added.

**Never fill these with estimates or illustrative numbers.** Add only real, verifiable facts.

Ordered by expected impact on a hiring decision.

---

## 1. Real client results (highest impact)

The proof strip currently counts only things we can verify from the work itself (14 brands, 3 live clients, 4 ad platforms, 8 reels). There are **no outcome numbers** anywhere in the repo.

For each of the three live clients, add real numbers with a timeframe:

- [ ] **Sakan Al-Mehan Al-Tebya** — leads / qualified leads, cost per lead, reach, impressions, CTR, cost per booking or visit, number of units sold, total ad budget managed, period (e.g. “4 weeks, [month] 2025”). The strategy and 4 ads exist; any real delivery numbers belong here.
- [ ] **Be Happy Aesthetic Clinic** — Skin Booster ad results (leads, messages, bookings, cost per lead/message, reach, budget) and any strategy outcome.
- [ ] **Perde Tex** — any results from the social strategy and ad plan (reach, inquiries, orders, CPL) with timeframe.

Where they will appear once added:

- `results` on the project in `data/portfolio.json` → results bar at the top of the case study, metric chip on the client card, and the proof strip when the first result is added.
- Example of real structured data: `"results": [{ "value": "150", "label": { "en": "qualified leads", "ar": "عميل محتمل مؤهل" }, "period": "4 weeks" }]`.

## 2. Proof screenshots from Ads Manager / Insights

- [ ] Best screenshot per client showing real outcomes or delivery (Ads Manager results, Meta/TikTok insights, WhatsApp/lead notifications). Blur private data (names, phone numbers, payment info).
- [ ] Add to `media.images` with a caption and `"wide": true` for the hero screenshot.

## 3. Testimonials

- [ ] One sentence or more from **each** client (or a WhatsApp screenshot of praise) with name, role and permission to publish.
- [ ] Be Happy Aesthetic Clinic
- [ ] Sakan Al-Mehan Al-Tebya
- [ ] Perde Tex

The testimonial block is hidden until at least one real entry exists (`testimonial: { quote, name, role }` on a project in `data/portfolio.json`).

## 4. Client logos he is permitted to display

The site currently reuses the logo/cover images already present in the repo. Please confirm written permission for public display of each, and supply clean transparent SVG/PNG where missing:

- [ ] Sakan Al-Mehan Al-Tebya
- [ ] Be Happy Aesthetic Clinic
- [ ] Perde Tex
- [ ] Minor/work brands: Capixy, First Voc, Eva Advanced Care Clinic, Glamour (Glam Lady), Buffalo Burger, Cilantro Coffeehouse, Nepit, Stereo Restaurant & Café, Cataloug Home Furniture, Shutny Modest Fashion, Elina

## 5. Best 3 pieces to feature on Home

Home shows the 3 live clients plus 6 selected work items chosen from existing covers. Confirm or supply better hero pieces:

- [ ] Best 3 ad/reel pieces for Home (highest-performing or most visually representative), ideally with real results attached.
- [ ] Optional high-quality poster/thumbnail for each chosen reel.
- [ ] A 30–60 second intro video, or a short “about me” paragraph in his own voice (the current bio is assembled from existing portfolio copy).
- [ ] Optional alternative portrait/action shot for the Skills page.

## 6. Missing project context (per project)

Useful but not strictly blocking:

- [ ] **Sakan Al-Mehan Al-Tebya** — links to live ads/posts or ad account results, any real video files for the 2 reels (currently still-image posters with captions from the original site).
- [ ] **Be Happy Aesthetic Clinic** — written social strategy deck link (only the logo/cover and Skin Booster ad image are in the repo; no strategy deck URL was provided) and the full ad result.
- [ ] **Perde Tex** — strategy/ad-plan document link and at least one visual (the card currently shows only the logo).
- [ ] **Nepit Restaurant & Bakery** — real performance for the 3 funnel posts / 2 reels, or the full reel videos.
- [ ] **Stereo Restaurant & Café** — branch names/links or outcome data for Tanta Club and Jumbo Grill reels.
- [ ] **Cataloug Home Furniture** — actual video files for the 2 customer-feedback/pricing reels (posters and 3 funnel scripts exist).
- [ ] **Elina Fashion & Cafés** — confirm whether this replaces the bundled “Scripts” project or is kept as its own entry; add delivery outcome.
- [ ] **Buffalo Burger / Cilantro Coffeehouse / Shutny Modest Fashion** — campaign period, ad spend or engagement results.
- [ ] **Capixy, First Voc, Eva Clinic, Glamour** — any extra detail beyond the logo strip; otherwise these remain logo-only “More brands”.

## 7. Strategy deck URL check

- [ ] “Social Analysis: Structure 2” and “Content Strategy & Plan” in the Skills/Strategy decks data share the same Canva URL (`https://canva.link/286l40m7bqh7djr`). Confirm whether that is intentional or supply the correct second link.

## 8. Technical / launch hygiene

- [ ] Replace the default GitHub Pages URLs in canonical / Open Graph tags if a custom domain is added.
- [ ] Add a real custom OG image per client if stronger link previews are wanted (current global `assets/images/og-cover.jpg` is 1200×630).
- [ ] Supply Arabic logos/artwork if any wordmark is English-only and should be bilingual.
- [ ] Confirm CV PDF is the latest version (`assets/cv/Mahmoud_Hassaan_CV.pdf`).
