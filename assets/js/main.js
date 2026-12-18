/* ============================================================
   Mahmoud Hassaan — Portfolio
   Interaction layer shared by index.html and sakan-strategy.html.
   Inline handlers call these as globals, so they are attached
   to `window` at init time.
   ============================================================ */
/* global PROJECTS, SITE, PROJECTS_AR, SITE_AR */
(function () {
  'use strict';

  const $ = (id) => document.getElementById(id);

  const i18n = () => window.MH_I18N || null;
  const isAr = () => !!(i18n() && i18n().lang() === 'ar');
  const t = (key) => (i18n() ? i18n().t(key) : key);

  /* ---------------------------------------------------------
     Shared helpers
     --------------------------------------------------------- */
  let toastTimer;
  function copyText(value, message) {
    const done = () => {
      const toast = $('copy-toast');
      if (!toast) return;
      const msg = t(message);
      if (/<(?:bdi|br)\b/i.test(msg)) toast.innerHTML = msg;
      else toast.textContent = msg;
      toast.classList.remove('opacity-0');
      toast.classList.add('opacity-100');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toast.classList.remove('opacity-100');
        toast.classList.add('opacity-0');
      }, 2200);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).then(done).catch(() => fallbackCopy(value, done));
    } else {
      fallbackCopy(value, done);
    }
  }

  /* Clipboard API is unavailable on file:// — fall back to a selection copy. */
  function fallbackCopy(value, done) {
    const area = document.createElement('textarea');
    area.value = value;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (err) {
      ok = false;
    }
    document.body.removeChild(area);
    if (ok) done();
  }

  function toggleMobileNav(force) {
    const panel = $('mobile-nav');
    const btn = $('mobile-nav-toggle');
    if (!panel) return;
    const open = typeof force === 'boolean' ? force : panel.classList.contains('hidden');
    panel.classList.toggle('hidden', !open);
    panel.classList.toggle('flex', open);
    if (btn) btn.setAttribute('aria-expanded', String(open));
  }

  function openLightbox(src, alt) {
    const lightbox = $('image-lightbox');
    const lightboxImg = $('lightbox-img');
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt || t('Enlarged project asset');
    lightbox.showModal();
  }

  function setActiveNav(id) {
    document.querySelectorAll('.nav-pill').forEach((link) => {
      const active = link.getAttribute('data-nav-link') === id;
      const icon = link.querySelector('.material-symbols-outlined');
      link.classList.toggle('bg-surface', active);
      link.classList.toggle('text-on-surface', active);
      link.classList.toggle('shadow-sm', active);
      link.classList.toggle('text-text-secondary', !active);
      if (icon) icon.classList.toggle('text-accent', active);
    });
  }

  function bindNavPills() {
    document.querySelectorAll('.nav-pill').forEach((link) => {
      link.addEventListener('click', () => setActiveNav(link.getAttribute('data-nav-link')));
    });
  }

  function bindLightbox() {
    const lightbox = $('image-lightbox');
    if (lightbox) {
      lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) lightbox.close();
      });
    }
  }

  /* ---------------------------------------------------------
     index.html — bento portfolio drawer
     --------------------------------------------------------- */
  function initPortfolio() {
    const drawer = $('project-drawer');
    if (!drawer) return;

    const drawerTitle = $('drawer-title');
    const drawerIndustry = $('drawer-industry');
    const drawerBody = $('drawer-body');

    function switchDrawerTab(btn, panelId) {
      drawerBody.querySelectorAll('.drawer-tab').forEach((t) => {
        t.setAttribute('aria-selected', 'false');
        t.classList.remove('bg-primary', 'text-on-primary');
        t.classList.add('text-text-secondary');
      });
      btn.setAttribute('aria-selected', 'true');
      btn.classList.add('bg-primary', 'text-on-primary');
      btn.classList.remove('text-text-secondary');
      drawerBody.querySelectorAll('.drawer-panel').forEach((p) => p.classList.add('hidden'));
      const panel = $(panelId);
      if (panel) panel.classList.remove('hidden');
    }

    /* Saved view so an open drawer can be re-rendered on language switch */
    let activeView = null;

    /* Merge Arabic content over the English project record */
    function projectData(key) {
      const base = PROJECTS[key];
      if (!base) return null;
      const ar = isAr() && typeof PROJECTS_AR !== 'undefined' ? PROJECTS_AR[key] : null;
      if (!ar) return base;
      const images = (base.images || []).map((img, i) => Object.assign({}, img, {
        caption: (ar.captions && ar.captions[i]) || img.caption
      }));
      return Object.assign({}, base, {
        title: ar.title || base.title,
        industry: ar.industry || base.industry,
        overview: ar.overview || base.overview,
        highlightsTitle: ar.highlightsTitle || base.highlightsTitle,
        highlights: ar.highlights || base.highlights,
        funnelTabs: ar.funnelTabs || base.funnelTabs,
        images
      });
    }

    function openProjectDrawer(key, reopen) {
      const p = projectData(key);
      if (!p) return;

      // Every project with a written case study opens it straight away.
      if (p.caseStudy && !reopen) {
        window.location.href = p.caseStudy;
        return;
      }

      activeView = { type: 'project', key };
      drawerTitle.textContent = p.title;
      drawerIndustry.textContent = p.industry;

      let html = `<p class="font-body text-body-md text-text-secondary">${p.overview}</p>`;

      const ctaButtons = [];
      if (p.caseStudy) {
        ctaButtons.push(`
          <a href="${p.caseStudy}"
             class="inline-flex items-center gap-sm px-xl py-md rounded-full bg-accent-strong text-on-accent font-label text-label-md hover:-translate-y-0.5 transition-transform">
            <span>${t('Read Full Case Study')}</span>
            <span class="material-symbols-outlined text-title-sm flip-rtl" aria-hidden="true">arrow_forward</span>
          </a>`);
      }
      if (p.strategyUrl) {
        ctaButtons.push(`
          <a href="${p.strategyUrl}" target="_blank" rel="noopener noreferrer"
             class="inline-flex items-center gap-sm px-xl py-md rounded-full bg-primary text-on-primary font-label text-label-md hover:-translate-y-0.5 transition-transform">
            <span>${t('View Strategy Deck on Canva')}</span>
            <span class="material-symbols-outlined text-title-sm" aria-hidden="true">open_in_new</span>
          </a>`);
      }
      if (p.strategyPage) {
        ctaButtons.push(`
          <a href="${p.strategyPage}"
             class="inline-flex items-center gap-sm px-xl py-md rounded-full bg-accent-soft text-on-accent-soft border border-border-subtle font-label text-label-md hover:-translate-y-0.5 transition-transform">
            <span>${t('Read Full Written Strategy')}</span>
            <span class="material-symbols-outlined text-title-sm flip-rtl" aria-hidden="true">arrow_forward</span>
          </a>`);
      }
      if (ctaButtons.length) {
        html += `<div class="flex flex-wrap gap-sm">${ctaButtons.join('')}</div>`;
      }

      if (p.images && p.images.length) {
        html += `<div class="flex flex-col gap-sm">
          <h3 class="font-title text-title-sm text-on-surface">${t('Project Assets (Click to zoom)')}</h3>
          <div class="columns-1 sm:columns-2 gap-md">`;
        p.images.forEach((img) => {
          const safeCaption = img.caption.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
          html += `
            <button type="button" onclick="openLightbox('${img.src}', '${safeCaption}')"
                    class="group mb-md w-full break-inside-avoid text-start bg-background border border-border-subtle rounded-md p-sm flex flex-col gap-xs hover:border-accent transition-colors">
              <img src="${img.src}" alt="${img.caption}" class="w-full h-auto max-h-[62vh] object-contain rounded-sm bg-surface" loading="lazy" />
              <span class="font-mono text-mono-tag text-text-muted">${img.caption}</span>
            </button>`;
        });
        html += `</div></div>`;
      }

      if (p.highlights) {
        html += `<div class="flex flex-col gap-sm">
          <h3 class="font-title text-title-sm text-on-surface">${p.highlightsTitle}</h3>
          <ul class="flex flex-col gap-sm">
            ${p.highlights.map((item) => `<li class="p-md rounded-md bg-background border border-border-subtle font-body text-body-sm text-on-surface">${item}</li>`).join('')}
          </ul>
        </div>`;
      }

      if (p.funnelTabs) {
        const keys = Object.keys(p.funnelTabs);
        html += `
          <div class="flex flex-col gap-md">
            <h3 class="font-title text-title-sm text-on-surface">${t('Copywriting & Funnel Breakdown')}</h3>
            <div role="tablist" class="inline-flex items-center gap-xs p-xs rounded-full bg-surface-alt self-start">
              ${keys.map((k, idx) => `
                <button type="button" role="tab" aria-selected="${idx === 0}" onclick="switchDrawerTab(this, 'drawer-panel-${idx}')"
                        class="drawer-tab px-md py-xs rounded-full font-label text-label-md transition-colors ${idx === 0 ? 'bg-primary text-on-primary' : 'text-text-secondary hover:text-on-surface'}">
                  ${k}
                </button>`).join('')}
            </div>
            ${keys.map((k, idx) => `
              <div id="drawer-panel-${idx}" role="tabpanel" class="drawer-panel p-lg rounded-md bg-background border border-border-subtle font-body text-body-sm text-on-surface whitespace-pre-line ${idx === 0 ? '' : 'hidden'}">${p.funnelTabs[k]}</div>`).join('')}
          </div>`;
      }

      drawerBody.innerHTML = html;
      if (i18n()) i18n().translate(drawerBody);
      if (!drawer.open) drawer.showModal();
    }

    function closeProjectDrawer() {
      drawer.close();
    }

    function openResumeDrawer(reopen) {
      if (!reopen) activeView = { type: 'resume' };
      const ar = isAr() && typeof SITE_AR !== 'undefined' ? SITE_AR : null;
      const s = ar ? {
        title: ar.drawerTitle,
        industry: ar.drawerIndustry,
        portraitAlt: ar.portraitAlt,
        roleLine: ar.roleLine,
        locationLine: ar.locationLine,
        downloadCv: ar.downloadCv,
        profileTitle: ar.profileTitle,
        profileSummary: ar.profileSummary,
        capabilitiesTitle: ar.capabilitiesTitle,
        cap1Label: ar.cap1Label,
        cap1: ar.cap1,
        cap2Label: ar.cap2Label,
        cap2: ar.cap2,
        cap3Label: ar.cap3Label,
        cap3: ar.cap3,
        educationTitle: ar.educationTitle,
        edu1: ar.edu1,
        edu2: ar.edu2,
        edu3: ar.edu3,
        languagesTitle: ar.languagesTitle,
        langArabic: ar.langArabic,
        langEnglish: ar.langEnglish,
        canvaLabel: ar.canvaLabel,
        linkedinLabel: ar.linkedinLabel
      } : {
        title: 'Mahmoud Ahmed Hassaan',
        industry: 'CURRICULUM VITAE · CAIRO, EGYPT',
        portraitAlt: 'Mahmoud Ahmed Hassaan portrait',
        roleLine: 'Digital Marketing Specialist · Content Creator · Media Buyer',
        locationLine: 'Ain Shams, Cairo · Open to full-time, on-site roles',
        downloadCv: 'Download CV (PDF)',
        profileTitle: 'Profile Summary',
        profileSummary: 'Combines marketing strategy, creative content ideation, funnel copywriting, reel production, graphic design, and paid media buying (Meta, TikTok, Snapchat, LinkedIn) to turn attention into measurable sales.',
        capabilitiesTitle: 'Core Capabilities',
        cap1Label: 'Strategy & Research:',
        cap1: '7Ps, SWOT, competitor analysis, buyer personas, positioning.',
        cap2Label: 'Content & Video:',
        cap2: 'Content calendars, Hook / Body / CTA copywriting, reel scripts, CapCut, Premiere Pro, After Effects, Photoshop, Illustrator.',
        cap3Label: 'Paid Media Buying:',
        cap3: 'Campaign objectives, audience targeting, budget planning, A/B testing & optimization.',
        educationTitle: 'Education & Diplomas',
        edu1: 'Digital Marketing & Business Diploma (Adham Hossam)',
        edu2: 'B.A. Social Work — Helwan University',
        edu3: 'Graphic Design & Motion Diploma',
        languagesTitle: 'Languages',
        langArabic: 'Arabic · Native',
        langEnglish: 'English · Intermediate (C1 target)',
        canvaLabel: 'Original Canva Portfolio',
        linkedinLabel: 'LinkedIn'
      };

      drawerTitle.textContent = s.title;
      drawerIndustry.textContent = s.industry;

      drawerBody.innerHTML = `
        <div class="flex items-center gap-md p-lg rounded-lg bg-background border border-border-subtle">
          <img src="${SITE.portraitTransparent}" alt="${s.portraitAlt}"
               class="w-16 h-16 rounded-full object-cover object-top bg-surface-alt border border-border-subtle shrink-0" />
          <div class="flex flex-col gap-xs min-w-0">
            <p class="font-title text-title-sm text-on-surface">${s.roleLine}</p>
            <p class="font-body text-body-sm text-text-secondary">${s.locationLine}</p>
          </div>
        </div>

        <div class="flex flex-wrap gap-sm">
          <a href="${SITE.cv}" download class="inline-flex items-center gap-xs px-lg py-md rounded-full bg-accent-strong text-on-accent font-label text-label-md hover:-translate-y-0.5 transition-transform">
            <span class="material-symbols-outlined text-body-sm" aria-hidden="true">download</span>
            <span>${s.downloadCv}</span>
          </a>
          <button type="button" onclick="copyText('mahmoudhassaan910@gmail.com', 'Email copied!')" class="inline-flex items-center gap-xs font-mono text-mono-tag px-md py-xs rounded-full bg-surface-alt text-on-surface-alt hover:bg-accent-soft hover:text-on-accent-soft transition-colors">
            <span class="material-symbols-outlined text-body-sm" aria-hidden="true">mail</span>
            <bdi dir="ltr">mahmoudhassaan910@gmail.com</bdi>
          </button>
          <button type="button" onclick="copyText('+201556027091', 'Phone number copied!')" class="inline-flex items-center gap-xs font-mono text-mono-tag px-md py-xs rounded-full bg-surface-alt text-on-surface-alt hover:bg-accent-soft hover:text-on-accent-soft transition-colors tabular-nums">
            <span class="material-symbols-outlined text-body-sm" aria-hidden="true">call</span>
            <bdi dir="ltr">+20 155 602 7091</bdi>
          </button>
        </div>

        <div class="flex flex-col gap-xs">
          <h3 class="font-title text-title-sm text-on-surface">${s.profileTitle}</h3>
          <p class="font-body text-body-sm text-text-secondary">
            ${s.profileSummary}
          </p>
        </div>

        <div class="flex flex-col gap-sm">
          <h3 class="font-title text-title-sm text-on-surface">${s.capabilitiesTitle}</h3>
          <ul class="flex flex-col gap-xs">
            <li class="p-md rounded-md bg-background border border-border-subtle font-body text-body-sm text-on-surface"><strong class="font-semibold">${s.cap1Label}</strong> ${s.cap1}</li>
            <li class="p-md rounded-md bg-background border border-border-subtle font-body text-body-sm text-on-surface"><strong class="font-semibold">${s.cap2Label}</strong> ${s.cap2}</li>
            <li class="p-md rounded-md bg-background border border-border-subtle font-body text-body-sm text-on-surface"><strong class="font-semibold">${s.cap3Label}</strong> ${s.cap3}</li>
          </ul>
        </div>

        <div class="flex flex-col gap-sm">
          <h3 class="font-title text-title-sm text-on-surface">${s.educationTitle}</h3>
          <ul class="flex flex-col gap-xs">
            <li class="flex items-center justify-between gap-sm p-md rounded-md bg-background border border-border-subtle font-body text-body-sm text-on-surface">
              <span>${s.edu1}</span>
              <span class="font-mono text-mono-tag text-text-muted tabular-nums shrink-0">2024</span>
            </li>
            <li class="flex items-center justify-between gap-sm p-md rounded-md bg-background border border-border-subtle font-body text-body-sm text-on-surface">
              <span>${s.edu2}</span>
              <span class="font-mono text-mono-tag text-text-muted tabular-nums shrink-0">2024</span>
            </li>
            <li class="flex items-center justify-between gap-sm p-md rounded-md bg-background border border-border-subtle font-body text-body-sm text-on-surface">
              <span>${s.edu3}</span>
              <span class="font-mono text-mono-tag text-text-muted tabular-nums shrink-0">2021</span>
            </li>
          </ul>
        </div>

        <div class="flex flex-col gap-sm">
          <h3 class="font-title text-title-sm text-on-surface">${s.languagesTitle}</h3>
          <div class="flex flex-wrap gap-sm">
            <span class="font-mono text-mono-tag px-md py-xs rounded-full bg-surface-alt text-on-surface-alt">${s.langArabic}</span>
            <span class="font-mono text-mono-tag px-md py-xs rounded-full bg-surface-alt text-on-surface-alt">${s.langEnglish}</span>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-sm pt-sm border-t border-border-subtle">
          <a href="${SITE.canvaPortfolio}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-xs px-lg py-md rounded-full bg-primary text-on-primary font-label text-label-md hover:-translate-y-0.5 transition-transform">
            <span>${s.canvaLabel}</span>
            <span class="material-symbols-outlined text-body-sm" aria-hidden="true">open_in_new</span>
          </a>
          <a href="${SITE.linkedin}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-xs px-lg py-md rounded-full bg-surface-alt text-on-surface-alt border border-border-subtle font-label text-label-md hover:bg-surface transition-colors">
            <span>${s.linkedinLabel}</span>
            <span class="material-symbols-outlined text-body-sm" aria-hidden="true">open_in_new</span>
          </a>
        </div>
      `;
      if (i18n()) i18n().translate(drawerBody);
      if (!drawer.open) drawer.showModal();
    }

    /* Re-render the open drawer when the language changes */
    document.addEventListener('mh:lang', () => {
      if (!activeView || !drawer.open) return;
      if (activeView.type === 'project') openProjectDrawer(activeView.key, true);
      else openResumeDrawer(true);
    });

    function filterMatrix(category, btn) {
      document.querySelectorAll('.matrix-tab').forEach((t) => {
        t.setAttribute('aria-selected', 'false');
        t.classList.remove('bg-primary', 'text-on-primary');
        t.classList.add('text-text-secondary');
      });
      if (btn) {
        btn.setAttribute('aria-selected', 'true');
        btn.classList.add('bg-primary', 'text-on-primary');
        btn.classList.remove('text-text-secondary');
      }
      document.querySelectorAll('.matrix-card').forEach((card) => {
        const match = category === 'all' || card.getAttribute('data-matrix') === category;
        card.classList.toggle('hidden', !match);
      });
    }

    drawer.addEventListener('click', (e) => {
      if (e.target === drawer) drawer.close();
    });

    /* Expose for inline handlers */
    window.openProjectDrawer = openProjectDrawer;
    window.openResumeDrawer = openResumeDrawer;
    window.closeProjectDrawer = closeProjectDrawer;
    window.switchDrawerTab = switchDrawerTab;
    window.filterMatrix = filterMatrix;
  }

  /* ---------------------------------------------------------
     Scroll reveal (progressive enhancement)
     --------------------------------------------------------- */
  function initReveals() {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    document.documentElement.classList.add('js-reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.01 });
    els.forEach((el) => io.observe(el));
  }

  /* ---------------------------------------------------------
     sakan-strategy.html — wide tables become cards on phones
     --------------------------------------------------------- */
  function initStackedTables() {
    const table = document.querySelector('[data-stack-table]');
    const host = $('calendar-mobile');
    if (!table || !host) return;

    host.innerHTML = [...table.querySelectorAll('tbody tr')].map((tr) => {
      const [num, platforms, objective, idea, hook, visual] = [...tr.children].map((td) => td.textContent.trim());
      const field = (label, value, extra = '') => `
        <div class="flex flex-col gap-xs pt-xs border-t border-border-subtle">
          <span class="font-mono text-mono-tag text-text-muted uppercase">${label}</span>
          <span class="font-body text-body-sm text-text-secondary ${extra}">${value}</span>
        </div>`;
      return `
        <article class="p-md rounded-lg bg-surface border border-border-subtle flex flex-col gap-sm">
          <div class="flex items-center gap-sm">
            <span class="w-6 h-6 rounded-full bg-accent-soft text-on-accent-soft font-mono text-mono-tag flex items-center justify-center shrink-0">${num}</span>
            <span class="font-title text-title-sm text-on-surface">${objective}</span>
          </div>
          ${field(t('Platforms'), platforms)}
          ${field(t('Content idea'), idea)}
          ${field(t('Hook / tone'), hook, 'italic')}
          ${field(t('Visual'), visual)}
        </article>`;
    }).join('');
    document.addEventListener('mh:lang', initStackedTables);
  }

  /* ---------------------------------------------------------
     Boot
     --------------------------------------------------------- */
  function init() {
    bindNavPills();
    bindLightbox();
    initPortfolio();
    initStackedTables();
    initReveals();

    const closeDrawer = $('drawer-close');
    if (closeDrawer) closeDrawer.addEventListener('click', () => $('project-drawer').close());
    const closeLightbox = $('lightbox-close');
    if (closeLightbox) closeLightbox.addEventListener('click', () => $('image-lightbox').close());

    /* Global helpers used by inline onclick handlers across pages */
    window.copyText = copyText;
    window.toggleMobileNav = toggleMobileNav;
    window.openLightbox = openLightbox;
    window.setActiveNav = setActiveNav;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
