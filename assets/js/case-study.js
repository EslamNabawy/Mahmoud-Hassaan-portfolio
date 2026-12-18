/* ============================================================
   Case study template — Mahmoud Hassaan
   One page for every project: case-study.html?project=key

   To add a project, add an object to PROJECTS below. Any field
   left empty is hidden on the page — nothing is ever faked.
   Header, contact strip and lightbox behaviour come from
   assets/js/site.js, which is loaded before this file.
   ============================================================ */
(() => {
  'use strict';

  const PROJECTS = {
    sakan: {
      title: 'Sakan Al-Mehan Al-Tebya',
      meta: 'Real estate & medical clinics · doctors only',
      label: 'Strategy & campaign',
      logo: {
        src: 'assets/images/clients/sakan-al-mehan/sakan_al_mehan_al_tebya_logo.webp',
        alt: 'Sakan Al-Mehan Al-Tebya logo'
      },
      role: 'Social strategy and ad creative',
      deliverables: 'Strategy deck, cover banner, social post, 4 Facebook ads, 2 reels',
      goal: '',
      audience: 'Doctors and medical professionals in Egypt and the Gulf.',
      approach: 'Open on the buyer\u2019s own question, answer it with three criteria, then carry the locations through the ad set.',

      reelsHeading: 'The reels',
      reels: [
        {
          kicker: 'Reel 01',
          title: 'Building exterior',
          desc: '',
          poster: 'assets/images/clients/sakan-al-mehan/sakan_al_mehan_al_tebya_reel_01_building_exterior.webp',
          posterAlt: 'Sakan reel cover: the residential building exterior',
          video: '',
          duration: ''
        },
        {
          kicker: 'Reel 02',
          title: 'Medical clinics',
          desc: '',
          poster: 'assets/images/clients/sakan-al-mehan/sakan_al_mehan_al_tebya_reel_02_medical_clinics.webp',
          posterAlt: 'Sakan reel cover: the medical clinics',
          video: '',
          duration: ''
        }
      ],

      gallery: {
        heading: 'The campaign',
        lede: 'The social post, the cover banner and the four Facebook ads, as delivered.',
        items: [
          {
            src: 'assets/images/clients/sakan-al-mehan/sakan_al_mehan_al_tebya_design_01_cover_banner.webp',
            alt: 'Sakan cover banner design',
            caption: 'Cover banner.',
            wide: true
          },
          {
            src: 'assets/images/clients/sakan-al-mehan/sakan_al_mehan_al_tebya_design_02_social_post.webp',
            alt: 'Sakan social post: the Arabic question with three criteria boxes',
            caption: 'Social post: the question and three criteria.'
          },
          {
            src: 'assets/images/clients/sakan-al-mehan/sakan_al_mehan_al_tebya_fb_ad_01_handover_tour.webp',
            alt: 'Sakan Facebook ad: handover tour of a finished building',
            caption: 'Facebook ad: handover tour.'
          },
          {
            src: 'assets/images/clients/sakan-al-mehan/sakan_al_mehan_al_tebya_fb_ad_02_north_coast_sidi_heneish.webp',
            alt: 'Sakan Facebook ad: North Coast, Sidi Heneish',
            caption: 'Facebook ad: North Coast, Sidi Heneish.'
          },
          {
            src: 'assets/images/clients/sakan-al-mehan/sakan_al_mehan_al_tebya_fb_ad_03_north_coast_chalet.webp',
            alt: 'Sakan Facebook ad: Sea-View chalet',
            caption: 'Facebook ad: Sea-View chalet.'
          },
          {
            src: 'assets/images/clients/sakan-al-mehan/sakan_al_mehan_al_tebya_fb_ad_04_fifth_settlement_clinics.webp',
            alt: 'Sakan Facebook ad: Fifth Settlement clinics',
            caption: 'Facebook ad: Fifth Settlement clinics.'
          }
        ]
      },

      funnel: null,
      results: null,
      learning: '',
      deck: 'https://canva.link/otjud02321nslgy',
      deckLabel: 'Open the Sakan strategy deck',
      strategyPage: 'sakan-strategy.html',
      strategyPageLabel: 'Read the full written strategy',

      prev: {
        kicker: 'Previous project',
        title: 'Nepit Restaurant & Bakery',
        meta: 'Reels and funnel copywriting',
        href: 'case-study.html?project=nepit',
        thumb: 'assets/images/work/nepit/nepit_logo.webp',
        thumbAlt: 'Nepit logo'
      },
      next: {
        kicker: 'Next project',
        title: 'Be Happy Clinic',
        meta: 'Social strategy and ad design',
        href: 'case-study.html?project=behappy',
        thumb: 'assets/images/clients/be-happy/be_happy_aesthetic_clinic_logo.webp',
        thumbAlt: 'Be Happy Aesthetic Clinic logo'
      },

      description: 'Strategy and campaign work for Sakan Al-Mehan Al-Tebya, housing and clinics sold to doctors and medical professionals.'
    },

    behappy: {
      title: 'Be Happy Clinic',
      meta: 'Aesthetic clinic · Mohandessin, Sheikh Zayed, New Cairo',
      label: 'Strategy & campaign',
      logo: {
        src: 'assets/images/clients/be-happy/be_happy_aesthetic_clinic_logo.webp',
        alt: 'Be Happy Aesthetic Clinic logo'
      },
      role: 'Social strategy and ad design',
      deliverables: 'Strategy deck, promotional ad design',
      goal: '',
      audience: '',
      approach: 'One offer for three branches: four effects, a before-and-after, 50% off and a deadline.',

      reels: [],

      gallery: {
        heading: 'The campaign',
        lede: 'The Skin Booster offer, as delivered.',
        items: [
          {
            src: 'assets/images/clients/be-happy/be_happy_aesthetic_clinic_design_skin_booster_offer.webp',
            alt: 'Be Happy Skin Booster ad: four effects, before-and-after, 50% off and the clinic phone number',
            caption: 'Skin Booster offer: four effects, before-and-after, 50% off, 7\u201318 June.'
          }
        ]
      },

      funnel: null,
      results: null,
      learning: '',
      deck: 'https://canva.link/cjn0dy1isuciw3z',
      deckLabel: 'Open the Be Happy strategy deck',

      prev: {
        kicker: 'Previous project',
        title: 'Sakan Al-Mehan Al-Tebya',
        meta: 'Real estate & clinics · strategy and ad creative',
        href: 'case-study.html?project=sakan',
        thumb: 'assets/images/clients/sakan-al-mehan/sakan_al_mehan_al_tebya_design_01_cover_banner.webp',
        thumbAlt: 'Sakan Al-Mehan Al-Tebya cover banner'
      },
      next: {
        kicker: 'Next project',
        title: 'Nepit Restaurant & Bakery',
        meta: 'Reels and funnel copywriting',
        href: 'case-study.html?project=nepit',
        thumb: 'assets/images/work/nepit/nepit_logo.webp',
        thumbAlt: 'Nepit logo'
      },

      description: 'Social strategy and Skin Booster offer ad design for Be Happy Aesthetic Clinic, with branches in Mohandessin, Sheikh Zayed and New Cairo.'
    },

    nepit: {
      title: 'Nepit Restaurant & Bakery',
      meta: 'Sourdough bakery & café · Gardenia City Mall',
      label: 'Campaign task',
      logo: {
        src: 'assets/images/work/nepit/nepit_logo.webp',
        alt: 'Nepit Restaurant & Bakery logo'
      },
      role: 'Reels and funnel copywriting',
      deliverables: '2 reels, 3 funnel posts',
      goal: '',
      audience: '',
      approach: 'An awareness reel post, an engagement carousel, then a time-limited sales offer.',

      reelsHeading: 'The reels',
      reels: [
        {
          kicker: 'Reel 01',
          title: 'Coffee & Croissant',
          desc: 'Morning reel on fresh daily baking with natural butter.',
          poster: 'assets/images/work/nepit/nepit_reel_02_bakery_pizza.webp',
          posterAlt: 'Nepit reel cover: croissant and coffee at the café counter',
          video: '',
          duration: ''
        },
        {
          kicker: 'Reel 02',
          title: 'Bakery & Pizza',
          desc: 'Fast-paced reel showing sourdough crust straight from the oven.',
          poster: 'assets/images/work/nepit/nepit_reel_01_coffee_croissant.webp',
          posterAlt: 'Nepit reel cover: sandwich, pizza and cinnamon roll from the bakery',
          video: '',
          duration: ''
        }
      ],

      funnel: {
        heading: 'Awareness to sales',
        lede: 'The three funnel posts, shown in the order they were built.',
        note: 'Copy from the project brief. The carousel and offer designs are not part of this archive.',
        steps: [
          {
            step: 'Awareness',
            format: 'Reel post',
            title: 'Freshly Baked Daily',
            copy: [
              "There's a scent that stops you in your tracks and makes you search for its source — that's the smell of bread coming straight out of the oven at Nepit.",
              "Every day starts fresh with new dough and natural butter, so you only eat today's bread."
            ]
          },
          {
            step: 'Engagement',
            format: 'Carousel',
            title: 'What Your Breakfast Says About You',
            copy: ['What does your breakfast say about you?'],
            list: [
              'Plain croissant + coffee = chill vibes',
              'Cheese pate = practical',
              'Cinnabon = self-treat'
            ],
            cta: 'Tag your friends — the top-liked comment wins a free coffee and croissant.'
          },
          {
            step: 'Sales',
            format: 'Offer design',
            title: 'Buy 3, Get the 4th Free',
            copy: [
              "Take what you love, the next one is on us. Order 3 items from Nepit and get the 4th free of your choice.",
              "Today's offer only, while supplies last. Order now!"
            ]
          }
        ]
      },

      results: null,
      learning: '',
      deck: '',
      deckLabel: '',

      prev: {
        kicker: 'Previous project',
        title: 'Be Happy Clinic',
        meta: 'Social strategy and ad design',
        href: 'case-study.html?project=behappy',
        thumb: 'assets/images/clients/be-happy/be_happy_aesthetic_clinic_logo.webp',
        thumbAlt: 'Be Happy Aesthetic Clinic logo'
      },
      next: {
        kicker: 'Next project',
        title: 'Sakan Al-Mehan Al-Tebya',
        meta: 'Real estate & clinics · strategy and ad creative',
        href: 'case-study.html?project=sakan',
        thumb: 'assets/images/clients/sakan-al-mehan/sakan_al_mehan_al_tebya_design_01_cover_banner.webp',
        thumbAlt: 'Sakan Al-Mehan Al-Tebya cover banner design'
      },

      description: 'Reels and funnel copywriting for Nepit Restaurant & Bakery, a sourdough bakery and café at Gardenia City Mall.'
    }
  };

    const FALLBACK = 'nepit';

  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = (value) => String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

  const requested = new URLSearchParams(window.location.search).get('project');
  const key = requested && PROJECTS[requested] ? requested : FALLBACK;
  const base = PROJECTS[key];

  if (!base) return;

  document.body.dataset.project = key;

  if (requested !== key) {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('project', key);
      history.replaceState(null, '', url);
    } catch (err) {
      /* file:// — ignore */
    }
  }

  /* --------------------------------------------------------
     Language helpers — Arabic content lives in case-study.ar.js
     -------------------------------------------------------- */
  const isAr = () => {
    if (window.MH_I18N && typeof window.MH_I18N.lang === 'function') return window.MH_I18N.lang() === 'ar';
    return document.documentElement.getAttribute('lang') === 'ar';
  };

  const getView = () => {
    const ar = isAr() && typeof CASE_PROJECTS_AR !== 'undefined' ? CASE_PROJECTS_AR[key] : null;
    const U = typeof CASE_UI_AR !== 'undefined' ? CASE_UI_AR : null;
    if (!ar) return { p: base, U: null };

    const mergeList = (enList, arList, fields) => (enList || []).map((item, i) => {
      const merged = Object.assign({}, item);
      const a = arList && arList[i] ? arList[i] : {};
      fields.forEach((fld) => {
        if (a[fld] !== undefined && a[fld] !== null) merged[fld] = a[fld];
      });
      return merged;
    });

    const mergeNav = (enEntry, arEntry) => {
      if (!enEntry) return enEntry;
      const a = arEntry || {};
      return Object.assign({}, enEntry, {
        kicker: a.kicker || enEntry.kicker,
        title: a.title || enEntry.title,
        meta: a.meta || enEntry.meta,
        thumbAlt: a.thumbAlt || enEntry.thumbAlt
      });
    };

    const g = base.gallery;
    const gar = ar.gallery || {};
    const f = base.funnel;
    const far = ar.funnel || {};

    const p = Object.assign({}, base, {
      title: ar.title || base.title,
      meta: ar.meta !== undefined ? ar.meta : base.meta,
      label: ar.label !== undefined ? ar.label : base.label,
      logo: base.logo ? Object.assign({}, base.logo, { alt: (ar.logo && ar.logo.alt) || base.logo.alt }) : base.logo,
      role: ar.role || base.role,
      deliverables: ar.deliverables || base.deliverables,
      goal: ar.goal !== undefined ? ar.goal : base.goal,
      audience: ar.audience !== undefined ? ar.audience : base.audience,
      approach: ar.approach !== undefined ? ar.approach : base.approach,
      reelsHeading: ar.reelsHeading || base.reelsHeading,
      reels: mergeList(base.reels, ar.reels, ['title', 'desc', 'posterAlt']),
      gallery: g ? {
        heading: gar.heading || g.heading,
        lede: gar.lede !== undefined ? gar.lede : g.lede,
        items: mergeList(g.items, gar.items, ['alt', 'caption'])
      } : g,
      funnel: f ? {
        heading: far.heading || f.heading,
        lede: far.lede !== undefined ? far.lede : f.lede,
        note: far.note !== undefined ? far.note : f.note,
        steps: mergeList(f.steps, far.steps, ['step', 'format', 'title', 'copy', 'list', 'cta'])
      } : f,
      learning: ar.learning !== undefined ? ar.learning : base.learning,
      deckLabel: ar.deckLabel !== undefined ? ar.deckLabel : base.deckLabel,
      strategyPageLabel: ar.strategyPageLabel !== undefined ? ar.strategyPageLabel : base.strategyPageLabel,
      prev: mergeNav(base.prev, ar.prev),
      next: mergeNav(base.next, ar.next),
      description: ar.description || base.description
    });

    return { p, U };
  };

  /* --------------------------------------------------------
     Render — runs on load and again whenever the language changes
     -------------------------------------------------------- */
  function render() {
    const { p: project, U } = getView();
    const arabic = isAr() && U;

    const plain = (value) => String(value).replace(/<br\s*\/?>/gi, ' ').replace(/<\/?bdi>/gi, '');
    const rich = (value) => esc(value)
      .replace(/&lt;bdi&gt;/g, '<bdi>')
      .replace(/&lt;\/bdi&gt;/g, '</bdi>')
      .replace(/&lt;br\s*\/?&gt;/g, '<br>');

    /* Page metadata — mirrors the updated copy per language */
    const pageTitle = arabic
      ? `${project.title} — ${U.caseStudyTitle} · محمود حسان`
      : `${project.title} — Case study · Mahmoud Hassaan`;
    const pageDesc = project.description || (arabic
      ? `دراسة حالة ${project.title} من محمود حسان.`
      : `Case study of ${project.title} by Mahmoud Hassaan.`);
    document.title = pageTitle;
    const setMeta = (sel, content) => {
      const el = $(sel);
      if (el) el.setAttribute('content', content);
    };
    setMeta('meta[name="description"]', pageDesc);
    setMeta('meta[property="og:title"]', pageTitle);
    setMeta('meta[property="og:description"]', pageDesc);
    setMeta('meta[name="twitter:title"]', pageTitle);
    setMeta('meta[name="twitter:description"]', pageDesc);

    /* Opening — logo, label, title, meta, labelled facts */
    const logo = $('#cs-logo');
    if (logo) {
      if (project.logo && project.logo.src) {
        logo.src = project.logo.src;
        logo.alt = project.logo.alt || '';
      }
    }

    const label = $('#cs-label');
    if (label && project.label) label.textContent = project.label;

    const title = $('#cs-title');
    if (title) title.textContent = project.title;

    const meta = $('#cs-meta');
    if (meta && project.meta) meta.textContent = project.meta;

    const factLabels = arabic
      ? [U.role, U.deliverables, U.goal, U.audience, U.approach]
      : ['Role', 'Deliverables', 'Goal', 'Audience', 'Approach'];
    const facts = [
      [factLabels[0], project.role],
      [factLabels[1], project.deliverables],
      [factLabels[2], project.goal],
      [factLabels[3], project.audience],
      [factLabels[4], project.approach]
    ].filter(([, value]) => value && String(value).trim());

    const factsList = $('#cs-facts');
    if (factsList && facts.length) {
      factsList.innerHTML = facts.map(([term, value]) => `
        <div class="cs-fact">
          <dt>${esc(term)}</dt>
          <dd>${esc(value)}</dd>
        </div>`).join('');
    }

    /* Reels — poster-only reels enlarge; reels with a video file play in place */
    const iconPlay = '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5-11-6.5Z"/></svg>';
    const iconExpand = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 4h5v5"/><path d="M9 20H4v-5"/><path d="M20 4l-7 7"/><path d="M4 20l7-7"/></svg>';

    const reels = (project.reels || []).filter((reel) => reel.poster || reel.video);
    const reelGrid = $('#cs-reel-grid');
    const reelsSection = $('#cs-reels');

    if (reelGrid && reelsSection && reels.length) {
      const heading = $('#cs-reels-title');
      if (heading) heading.textContent = project.reelsHeading || (arabic ? U.defaultTheReels : 'The reels');

      const count = $('#cs-reels-count');
      if (count) {
        count.textContent = arabic
          ? `${reels.length} ${reels.length === 1 ? U.reel : U.reelsPlural}`
          : `${reels.length} ${reels.length === 1 ? 'reel' : 'reels'}`;
      }

      reelGrid.innerHTML = reels.map((reel, index) => {
        const badge = arabic
          ? (reel.kicker ? reel.kicker.replace(/^Reel\b/i, U.reelBadge) : `${U.reelBadge} ${String(index + 1).padStart(2, '0')}`)
          : (reel.kicker || `Reel ${String(index + 1).padStart(2, '0')}`);
        const caption = `${badge} — ${reel.title}`;
        const playLabel = arabic ? `${U.play} ${caption}` : `Play ${caption}`;
        const zoomLabel = arabic ? `${U.enlarge} ${caption}${U.posterSuffix}` : `Enlarge ${caption} poster`;
        const inner = `
          ${reel.video
            ? `<video class="cs-reel-video" controls playsinline preload="metadata"
                     ${reel.poster ? `poster="${esc(reel.poster)}"` : ''}>
                 <source src="${esc(reel.video)}" type="video/mp4">
               </video>`
            : `<img src="${esc(reel.poster)}" alt="${esc(reel.posterAlt || caption)}"
                    width="480" height="854" loading="lazy">`}
          <span class="cs-reel-badge">${esc(badge)}</span>
          ${reel.duration ? `<span class="cs-reel-duration">${esc(reel.duration)}</span>` : ''}
          ${reel.video
            ? `<button class="cs-reel-play" type="button" aria-label="${esc(playLabel)}">${iconPlay}</button>`
            : `<span class="cs-reel-zoom" aria-hidden="true">${iconExpand}</span>`}`;

        return `
          <figure class="cs-reel">
            ${reel.video
              ? `<div class="cs-reel-media cs-reel-media--video">${inner}</div>`
              : `<button class="cs-reel-media" type="button"
                         data-zoom-src="${esc(reel.poster)}"
                         data-zoom-alt="${esc(reel.posterAlt || caption)}"
                         data-zoom-cap="${esc(caption)}"
                         aria-label="${esc(zoomLabel)}">${inner}</button>`}
            <figcaption>
              <h3 class="cs-reel-title">${esc(reel.title)}</h3>
              ${reel.desc ? `<p class="cs-reel-desc">${esc(reel.desc)}</p>` : ''}
            </figcaption>
          </figure>`;
      }).join('');

      const videos = [...reelGrid.querySelectorAll('video')];
      videos.forEach((video) => {
        video.addEventListener('play', () => {
          videos.forEach((other) => {
            if (other !== video) other.pause();
          });
          const playButton = video.parentElement.querySelector('.cs-reel-play');
          if (playButton) playButton.hidden = true;
        });
        video.addEventListener('pause', () => {
          const playButton = video.parentElement.querySelector('.cs-reel-play');
          if (playButton) playButton.hidden = false;
        });
      });
    } else if (reelsSection) {
      reelsSection.remove();
    }

    /* Funnel posts */
    const funnelSection = $('#cs-funnel');
    const funnel = project.funnel;
    if (funnelSection && !(funnel && funnel.steps && funnel.steps.length)) {
      funnelSection.remove();
    } else if (funnelSection) {
      const funnelTitle = $('#cs-funnel-title');
      if (funnelTitle) funnelTitle.textContent = funnel.heading || (arabic ? U.defaultFunnelHeading : 'Awareness to sales');

      const lede = $('#cs-funnel-lede');
      if (lede && funnel.lede) lede.textContent = funnel.lede;

      const note = $('#cs-funnel-note');
      if (note && funnel.note) note.textContent = funnel.note;

      const stepsEl = $('#cs-steps');
      if (stepsEl) {
        stepsEl.innerHTML = funnel.steps.map((step, index) => `
          <article class="cs-step">
            <p class="cs-step-meta">
              <span class="cs-step-no">${String(index + 1).padStart(2, '0')}</span>
              <span class="cs-step-name">${esc(step.step)}</span>
              ${step.format ? `<span class="cs-step-format">· ${esc(step.format)}</span>` : ''}
            </p>
            <h3>${esc(step.title)}</h3>
            ${(step.copy || []).map((paragraph) => `<p class="cs-step-copy">${esc(paragraph)}</p>`).join('')}
            ${step.list && step.list.length
              ? `<ul class="cs-slides">${step.list.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>`
              : ''}
            ${step.cta ? `<p class="cs-step-cta">${esc(step.cta)}</p>` : ''}
          </article>`).join('');
      }
    }

    /* Gallery — campaign work, click to enlarge */
    const gallerySection = $('#cs-gallery');
    const gallery = project.gallery;
    const items = (gallery && gallery.items || []).filter((item) => item.src);
    if (gallerySection && items.length) {
      const galleryTitle = $('#cs-gallery-title');
      if (galleryTitle && gallery.heading) galleryTitle.textContent = gallery.heading;

      const galleryLede = $('#cs-gallery-lede');
      if (galleryLede && gallery.lede) galleryLede.textContent = gallery.lede;

      const grid = $('#cs-gallery-grid');
      if (grid) {
        grid.innerHTML = items.map((item, index) => {
          const caption = item.caption || (arabic ? `${U.campaignImage} ${index + 1}` : `Campaign image ${index + 1}`);
          const captionPlain = plain(caption);
          const enlargeLabel = arabic ? `${U.enlarge} ${captionPlain}` : `Enlarge ${captionPlain}`;
          return `
            <figure class="cs-gallery-item${item.wide ? ' cs-gallery-item--wide' : ''}">
              <button class="cs-gallery-media" type="button"
                      data-zoom-src="${esc(item.src)}"
                      data-zoom-alt="${esc(plain(item.alt || caption))}"
                      data-zoom-cap="${esc(caption)}"
                      aria-label="${esc(enlargeLabel)}">
                <img class="cs-gallery-backdrop" src="${esc(item.src)}" alt="" aria-hidden="true">
                <img class="cs-gallery-img" src="${esc(item.src)}" alt="${esc(plain(item.alt || caption))}" loading="lazy">
              </button>
              <figcaption class="cs-gallery-cap">${rich(caption)}</figcaption>
            </figure>`;
        }).join('');
        grid.dataset.count = String(items.length);
      }
      gallerySection.hidden = false;
    }

    /* Results — up to three figures. Hidden when not supplied. */
    const resultsSection = $('#cs-results');
    if (resultsSection) {
      const figures = (project.results || []).filter((figure) => figure.value || figure.label);
      if (!figures.length) {
        resultsSection.remove();
      } else {
        const grid = $('#cs-figures');
        if (grid) {
          grid.innerHTML = figures.slice(0, 3).map((figure) => `
            <div class="cs-figure">
              ${figure.value ? `<p class="cs-figure-value">${esc(figure.value)}</p>` : ''}
              ${figure.label ? `<p class="cs-figure-label">${esc(figure.label)}</p>` : ''}
              ${figure.period || figure.source
                ? `<p class="cs-figure-source">${esc([figure.period, figure.source].filter(Boolean).join(' · '))}</p>`
                : ''}
            </div>`).join('');
        }
        const learning = $('#cs-learning');
        if (learning && project.learning) learning.textContent = project.learning;
        resultsSection.hidden = false;
      }
    }

    /* Deck */
    const deckSection = $('#cs-deck');
    const deckLink = $('#cs-deck-link');
    const strategyLink = $('#cs-strategy-link');
    if (deckSection) {
      if (project.deck && deckLink) {
        deckLink.href = project.deck;
        deckLink.textContent = project.deckLabel
          ? project.deckLabel
          : (arabic ? `اعرض عرض استراتيجية ${project.title}` : `View the ${project.title} strategy deck`);
        deckSection.hidden = false;
      } else if (deckLink) {
        deckLink.remove();
      }
      if (strategyLink) {
        if (project.strategyPage) {
          strategyLink.href = project.strategyPage;
          strategyLink.textContent = project.strategyPageLabel || (arabic ? U.defaultStrategyLabel : 'Read the full written strategy');
          strategyLink.hidden = false;
          deckSection.hidden = false;
        } else {
          strategyLink.remove();
        }
      }
      if (deckSection.hidden) deckSection.remove();
    }

    /* Previous / next project */
    const pager = $('#cs-pager');
    if (pager) {
      const entries = [
        ['prev', project.prev],
        ['next', project.next]
      ].filter(([, entry]) => entry && entry.title && entry.href);

      if (!entries.length) {
        pager.remove();
      } else {
        pager.innerHTML = entries.map(([direction, entry]) => `
          <a class="cs-pager-link cs-pager-link--${direction}" href="${esc(entry.href)}">
            <span class="cs-pager-arrow" aria-hidden="true">${direction === 'prev' ? '&larr;' : '&rarr;'}</span>
            <span class="cs-pager-text">
              <span class="cs-pager-kicker">${esc(entry.kicker || (direction === 'prev' ? (arabic ? U.previous : 'Previous project') : (arabic ? U.next : 'Next project')))}</span>
              <span class="cs-pager-name">${esc(entry.title)}</span>
              ${entry.meta ? `<span class="cs-pager-meta">${esc(entry.meta)}</span>` : ''}
            </span>
          </a>`).join('');
      }
    }
  }

  /* Reel video play buttons — delegated so it survives re-renders */
  const reelGridHost = $('#cs-reel-grid');
  if (reelGridHost) {
    reelGridHost.addEventListener('click', (event) => {
      const playButton = event.target.closest('.cs-reel-play');
      if (!playButton) return;
      const video = playButton.parentElement.querySelector('video');
      if (!video) return;
      playButton.hidden = true;
      video.play();
    });
  }

  document.addEventListener('mh:lang', render);
  render();
})();
