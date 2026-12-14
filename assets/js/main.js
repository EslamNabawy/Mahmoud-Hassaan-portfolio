/* ============================================================
   Mahmoud Hassaan — Portfolio
   Interaction layer shared by index.html and sakan-strategy.html.
   Inline handlers call these as globals, so they are attached
   to `window` at init time.
   ============================================================ */
/* global PROJECTS, SITE */
(function () {
  'use strict';

  const $ = (id) => document.getElementById(id);

  /* ---------------------------------------------------------
     Shared helpers
     --------------------------------------------------------- */
  let toastTimer;
  function copyText(value, message) {
    const done = () => {
      const toast = $('copy-toast');
      if (!toast) return;
      toast.textContent = message;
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
    lightboxImg.alt = alt || 'Enlarged project asset';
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

    function openProjectDrawer(key) {
      const p = PROJECTS[key];
      if (!p) return;

      // Every project with a written case study opens it straight away.
      if (p.caseStudy) {
        window.location.href = p.caseStudy;
        return;
      }

      drawerTitle.textContent = p.title;
      drawerIndustry.textContent = p.industry;

      let html = `<p class="font-body text-body-md text-text-secondary">${p.overview}</p>`;

      const ctaButtons = [];
      if (p.caseStudy) {
        ctaButtons.push(`
          <a href="${p.caseStudy}"
             class="inline-flex items-center gap-sm px-xl py-md rounded-full bg-accent text-on-accent font-label text-label-md hover:-translate-y-0.5 transition-transform">
            <span>Read Full Case Study</span>
            <span class="material-symbols-outlined text-title-sm" aria-hidden="true">arrow_forward</span>
          </a>`);
      }
      if (p.strategyUrl) {
        ctaButtons.push(`
          <a href="${p.strategyUrl}" target="_blank" rel="noopener noreferrer"
             class="inline-flex items-center gap-sm px-xl py-md rounded-full bg-primary text-on-primary font-label text-label-md hover:-translate-y-0.5 transition-transform">
            <span>View Strategy Deck on Canva</span>
            <span class="material-symbols-outlined text-title-sm" aria-hidden="true">open_in_new</span>
          </a>`);
      }
      if (p.strategyPage) {
        ctaButtons.push(`
          <a href="${p.strategyPage}"
             class="inline-flex items-center gap-sm px-xl py-md rounded-full bg-accent-soft text-on-accent-soft border border-border-subtle font-label text-label-md hover:-translate-y-0.5 transition-transform">
            <span>Read Full Written Strategy</span>
            <span class="material-symbols-outlined text-title-sm" aria-hidden="true">arrow_forward</span>
          </a>`);
      }
      if (ctaButtons.length) {
        html += `<div class="flex flex-wrap gap-sm">${ctaButtons.join('')}</div>`;
      }

      if (p.images && p.images.length) {
        html += `<div class="flex flex-col gap-sm">
          <h3 class="font-title text-title-sm text-on-surface">Project Assets (Click to zoom)</h3>
          <div class="columns-1 sm:columns-2 gap-md">`;
        p.images.forEach((img) => {
          html += `
            <button type="button" onclick="openLightbox('${img.src}', '${img.caption}')"
                    class="group mb-md w-full break-inside-avoid text-left bg-background border border-border-subtle rounded-md p-sm flex flex-col gap-xs hover:border-accent transition-colors">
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
            <h3 class="font-title text-title-sm text-on-surface">Copywriting &amp; Funnel Breakdown</h3>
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
      drawer.showModal();
    }

    function closeProjectDrawer() {
      drawer.close();
    }

    function openResumeDrawer() {
      drawerTitle.textContent = 'Mahmoud Ahmed Hassaan';
      drawerIndustry.textContent = 'CURRICULUM VITAE · CAIRO, EGYPT';

      drawerBody.innerHTML = `
        <div class="flex items-center gap-md p-lg rounded-lg bg-background border border-border-subtle">
          <img src="${SITE.portraitTransparent}" alt="Mahmoud Ahmed Hassaan portrait"
               class="w-16 h-16 rounded-full object-cover object-top bg-surface-alt border border-border-subtle shrink-0" />
          <div class="flex flex-col gap-xs min-w-0">
            <p class="font-title text-title-sm text-on-surface">Digital Marketing Specialist · Content Creator · Media Buyer</p>
            <p class="font-body text-body-sm text-text-secondary">Ain Shams, Cairo · Open to full-time, on-site roles</p>
          </div>
        </div>

        <div class="flex flex-wrap gap-sm">
          <a href="${SITE.cv}" download class="inline-flex items-center gap-xs px-lg py-md rounded-full bg-accent text-on-accent font-label text-label-md hover:-translate-y-0.5 transition-transform">
            <span class="material-symbols-outlined text-body-sm" aria-hidden="true">download</span>
            <span>Download CV (PDF)</span>
          </a>
          <button type="button" onclick="copyText('mahmoudhassaan910@gmail.com', 'Email copied!')" class="inline-flex items-center gap-xs font-mono text-mono-tag px-md py-xs rounded-full bg-surface-alt text-on-surface-alt hover:bg-accent-soft hover:text-on-accent-soft transition-colors">
            <span class="material-symbols-outlined text-body-sm" aria-hidden="true">mail</span>
            <span>mahmoudhassaan910@gmail.com</span>
          </button>
          <button type="button" onclick="copyText('+201556027091', 'Phone number copied!')" class="inline-flex items-center gap-xs font-mono text-mono-tag px-md py-xs rounded-full bg-surface-alt text-on-surface-alt hover:bg-accent-soft hover:text-on-accent-soft transition-colors tabular-nums">
            <span class="material-symbols-outlined text-body-sm" aria-hidden="true">call</span>
            <span>+20 155 602 7091</span>
          </button>
        </div>

        <div class="flex flex-col gap-xs">
          <h3 class="font-title text-title-sm text-on-surface">Profile Summary</h3>
          <p class="font-body text-body-sm text-text-secondary">
            Combines marketing strategy, creative content ideation, funnel copywriting, reel production, graphic design, and paid media buying (Meta, TikTok, Snapchat, LinkedIn) to turn attention into measurable sales.
          </p>
        </div>

        <div class="flex flex-col gap-sm">
          <h3 class="font-title text-title-sm text-on-surface">Core Capabilities</h3>
          <ul class="flex flex-col gap-xs">
            <li class="p-md rounded-md bg-background border border-border-subtle font-body text-body-sm text-on-surface"><strong class="font-semibold">Strategy &amp; Research:</strong> 7Ps, SWOT, competitor analysis, buyer personas, positioning.</li>
            <li class="p-md rounded-md bg-background border border-border-subtle font-body text-body-sm text-on-surface"><strong class="font-semibold">Content &amp; Video:</strong> Content calendars, Hook / Body / CTA copywriting, reel scripts, CapCut, Premiere Pro, After Effects, Photoshop, Illustrator.</li>
            <li class="p-md rounded-md bg-background border border-border-subtle font-body text-body-sm text-on-surface"><strong class="font-semibold">Paid Media Buying:</strong> Campaign objectives, audience targeting, budget planning, A/B testing &amp; optimization.</li>
          </ul>
        </div>

        <div class="flex flex-col gap-sm">
          <h3 class="font-title text-title-sm text-on-surface">Education &amp; Diplomas</h3>
          <ul class="flex flex-col gap-xs">
            <li class="flex items-center justify-between gap-sm p-md rounded-md bg-background border border-border-subtle font-body text-body-sm text-on-surface">
              <span>Digital Marketing &amp; Business Diploma (Adham Hossam)</span>
              <span class="font-mono text-mono-tag text-text-muted tabular-nums shrink-0">2024</span>
            </li>
            <li class="flex items-center justify-between gap-sm p-md rounded-md bg-background border border-border-subtle font-body text-body-sm text-on-surface">
              <span>B.A. Social Work — Helwan University</span>
              <span class="font-mono text-mono-tag text-text-muted tabular-nums shrink-0">2024</span>
            </li>
            <li class="flex items-center justify-between gap-sm p-md rounded-md bg-background border border-border-subtle font-body text-body-sm text-on-surface">
              <span>Graphic Design &amp; Motion Diploma</span>
              <span class="font-mono text-mono-tag text-text-muted tabular-nums shrink-0">2021</span>
            </li>
          </ul>
        </div>

        <div class="flex flex-col gap-sm">
          <h3 class="font-title text-title-sm text-on-surface">Languages</h3>
          <div class="flex flex-wrap gap-sm">
            <span class="font-mono text-mono-tag px-md py-xs rounded-full bg-surface-alt text-on-surface-alt">Arabic · Native</span>
            <span class="font-mono text-mono-tag px-md py-xs rounded-full bg-surface-alt text-on-surface-alt">English · Intermediate (C1 target)</span>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-sm pt-sm border-t border-border-subtle">
          <a href="${SITE.canvaPortfolio}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-xs px-lg py-md rounded-full bg-primary text-on-primary font-label text-label-md hover:-translate-y-0.5 transition-transform">
            <span>Original Canva Portfolio</span>
            <span class="material-symbols-outlined text-body-sm" aria-hidden="true">open_in_new</span>
          </a>
          <a href="${SITE.linkedin}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-xs px-lg py-md rounded-full bg-surface-alt text-on-surface-alt border border-border-subtle font-label text-label-md hover:bg-surface transition-colors">
            <span>LinkedIn</span>
            <span class="material-symbols-outlined text-body-sm" aria-hidden="true">open_in_new</span>
          </a>
        </div>
      `;
      drawer.showModal();
    }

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
          ${field('Platforms', platforms)}
          ${field('Content idea', idea)}
          ${field('Hook / tone', hook, 'italic')}
          ${field('Visual', visual)}
        </article>`;
    }).join('');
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
