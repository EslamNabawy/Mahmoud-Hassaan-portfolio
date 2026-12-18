/* ============================================================
   Mahmoud Hassaan — portfolio behaviour
   Tabs · project dialog (shareable ?project=key) · image lightbox
   mobile menu · copy email · sticky-header state
   ============================================================ */
(() => {
  'use strict';

  const PROJECTS = {
    sakan: {
      name: 'Sakan Al-Mehan Al-Tebya',
      ar: 'سكن المهن الطبية',
      label: 'Client work',
      goal: 'Real estate and clinics sold only to doctors — make that exclusivity the reason to buy, not a footnote.',
      role: 'Strategy, brand identity and Facebook ad creative',
      actions: [
        'Market research and buyer personas for doctor buyers.',
        'Positioning built on the Doctors Syndicate office and the doctors-only pricing.',
        'Identity system: logo, colour, typography and ad templates.',
        'Four Facebook ads: delivered-project handover tour, Sidi Heneish, Sea-View chalets and Fifth Settlement clinics.'
      ],
      deck: 'https://canva.link/otjud02321nslgy',
      assets: [
        { src: 'assets/images/clients/sakan-al-mehan/sakan_al_mehan_al_tebya_logo.webp', alt: 'Sakan Al-Mehan Al-Tebya logo' },
        { src: 'assets/images/clients/sakan-al-mehan/sakan_al_mehan_al_tebya_design_01_cover_banner.webp', alt: 'Cover banner design for Sakan Al-Mehan' },
        { src: 'assets/images/clients/sakan-al-mehan/sakan_al_mehan_al_tebya_design_02_social_post.webp', alt: 'Social post design for Sakan Al-Mehan' },
        { src: 'assets/images/clients/sakan-al-mehan/sakan_al_mehan_al_tebya_fb_ad_01_handover_tour.webp', alt: 'Facebook ad: delivered project handover tour' },
        { src: 'assets/images/clients/sakan-al-mehan/sakan_al_mehan_al_tebya_fb_ad_02_north_coast_sidi_heneish.webp', alt: 'Facebook ad: Sidi Heneish chalets' },
        { src: 'assets/images/clients/sakan-al-mehan/sakan_al_mehan_al_tebya_fb_ad_03_north_coast_chalet.webp', alt: 'Facebook ad: Sea-View chalets' },
        { src: 'assets/images/clients/sakan-al-mehan/sakan_al_mehan_al_tebya_fb_ad_04_fifth_settlement_clinics.webp', alt: 'Facebook ad: Fifth Settlement medical clinics' },
        { src: 'assets/images/clients/sakan-al-mehan/sakan_al_mehan_al_tebya_reel_01_building_exterior.webp', alt: 'Reel cover: project handover tour' },
        { src: 'assets/images/clients/sakan-al-mehan/sakan_al_mehan_al_tebya_reel_02_medical_clinics.webp', alt: 'Reel cover: North Coast' }
      ]
    },

    behappy: {
      name: 'Be Happy Aesthetic Clinic',
      ar: '',
      label: 'Client work',
      goal: 'Three branches — Mohandessin, Sheikh Zayed and New Cairo — needed one voice and an offer strong enough to fill the schedule.',
      role: 'Social strategy and ad design',
      actions: [
        'Social strategy that covers all three branches without repeating the same post.',
        'Branch-aware content and offer messaging.',
        '50% Skin Booster offer ad, built for feed-first viewing.'
      ],
      deck: 'https://canva.link/cjn0dy1isuciw3z',
      assets: [
        { src: 'assets/images/clients/be-happy/be_happy_aesthetic_clinic_logo.webp', alt: 'Be Happy Aesthetic Clinic logo' },
        { src: 'assets/images/clients/be-happy/be_happy_aesthetic_clinic_design_skin_booster_offer.webp', alt: 'Be Happy 50% Skin Booster offer ad' }
      ]
    },

    perdetex: {
      name: 'Perde Tex',
      ar: 'للستائر السورية',
      label: 'Client work',
      goal: 'Syrian curtains in a crowded home-decor market — the task was to give the fabric and the make quality a clear, ownable angle.',
      role: 'Social strategy and paid ad plan',
      actions: [
        'Positioning around Syrian craftsmanship and fabric quality.',
        'Content plan built for interior-led visuals.',
        'Paid ad plan with audience and offer structure.'
      ],
      deck: 'https://canva.link/4zu8enjqh02q3v6',
      assets: [
        { src: 'assets/images/clients/perde-tex/perde_tex_logo.webp', alt: 'Perde Tex logo' }
      ]
    }
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const t = (key) => (window.MH_I18N && typeof window.MH_I18N.t === 'function' ? window.MH_I18N.t(key) : key);

  /* --------------------------------------------------------
     Tabs — Ads | Reels | Copy & scripts
     -------------------------------------------------------- */
  const tablist = $('.tabs');
  if (tablist) {
    const tabs = $$('.tab', tablist);
    const panels = tabs.map((t) => document.getElementById(t.getAttribute('aria-controls')));

    const select = (index, focus = false) => {
      tabs.forEach((tab, i) => {
        const on = i === index;
        tab.setAttribute('aria-selected', String(on));
        tab.tabIndex = on ? 0 : -1;
        if (panels[i]) panels[i].hidden = !on;
      });
      if (focus) tabs[index].focus();
    };

    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => select(i));
      tab.addEventListener('keydown', (e) => {
        const last = tabs.length - 1;
        let next = null;
        if (e.key === 'ArrowRight') next = i === last ? 0 : i + 1;
        if (e.key === 'ArrowLeft') next = i === 0 ? last : i - 1;
        if (e.key === 'Home') next = 0;
        if (e.key === 'End') next = last;
        if (next !== null) {
          e.preventDefault();
          select(next, true);
        }
      });
    });
  }

  /* --------------------------------------------------------
     Lightbox
     -------------------------------------------------------- */
  const lightbox = $('#lightbox');
  const lightboxImg = $('#lightbox-img');
  const lightboxCap = $('#lightbox-cap');
  let zoomOrigin = null;

  const openZoom = (src, alt, cap, origin) => {
    if (!lightbox || !lightboxImg) return;
    zoomOrigin = origin || null;
    lightboxImg.src = src;
    lightboxImg.alt = alt || '';
    if (lightboxCap) lightboxCap.innerHTML = cap || '';
    if (!lightbox.open) lightbox.showModal();
  };

  const closeZoom = () => {
    if (lightbox && lightbox.open) lightbox.close();
  };

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-zoom-src]');
    if (trigger) {
      e.preventDefault();
      openZoom(
        trigger.getAttribute('data-zoom-src'),
        trigger.getAttribute('data-zoom-alt'),
        trigger.getAttribute('data-zoom-cap'),
        trigger
      );
    }
  });

  if (lightbox) {
    $('[data-close-lightbox]', lightbox)?.addEventListener('click', closeZoom);
    lightbox.addEventListener('close', () => {
      if (lightboxImg) {
        lightboxImg.src = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
        lightboxImg.alt = '';
      }
      if (zoomOrigin) zoomOrigin.focus({ preventScroll: true });
      zoomOrigin = null;
    });
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeZoom();
    });
  }

  /* --------------------------------------------------------
     Project dialog — ?project=key
     -------------------------------------------------------- */
  const modal = $('#project-modal');
  const modalBody = $('#modal-body');
  let modalOrigin = null;

  const esc = (str) => String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  const renderProject = (key) => {
    const p = PROJECTS[key];
    if (!p || !modalBody) return;

    const actions = p.actions.length
      ? `<ul class="modal-actions">${p.actions.map((a) => `<li>${esc(a)}</li>`).join('')}</ul>`
      : '';

    const assets = p.assets.length
      ? `<div class="modal-assets">${p.assets.map((a) => `
          <button type="button" class="modal-thumb"
                  data-zoom-src="${esc(a.src)}" data-zoom-alt="${esc(a.alt)}" data-zoom-cap="${esc(p.name)}">
            <img src="${esc(a.src)}" alt="${esc(a.alt)}" loading="lazy">
          </button>`).join('')}</div>`
      : '';

    modalBody.innerHTML = `
      <span class="case-label">${esc(p.label)}</span>
      <h2 id="modal-title">
        ${esc(p.name)}
        ${p.ar ? `<span class="ar-title" lang="ar" dir="rtl">${esc(p.ar)}</span>` : ''}
      </h2>
      <p class="modal-goal">${esc(p.goal)}</p>

      <dl class="modal-facts">
        <div><dt>My role</dt><dd>${esc(p.role)}</dd></div>
      </dl>

      ${actions}

      ${p.deck ? `
        <a class="btn btn--secondary modal-deck" href="${esc(p.deck)}" target="_blank" rel="noopener noreferrer">
          Open the strategy deck
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/></svg>
        </a>` : ''}

      ${assets ? `<h3 class="modal-sub">Assets</h3>${assets}` : ''}
    `;
  };

  const openProject = (key, origin) => {
    if (!PROJECTS[key] || !modal) return;
    modalOrigin = origin || null;
    renderProject(key);
    if (!modal.open) modal.showModal();

    try {
      const url = new URL(window.location.href);
      url.searchParams.set('project', key);
      history.replaceState(null, '', url);
    } catch (err) {
      /* file:// — ignore */
    }
  };

  const closeProject = () => {
    if (modal && modal.open) modal.close();
  };

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-project]');
    if (!trigger) return;
    e.preventDefault();
    openProject(trigger.getAttribute('data-open-project'), trigger);
  });

  if (modal) {
    $('[data-close]', modal)?.addEventListener('click', closeProject);
    modal.addEventListener('close', () => {
      try {
        const url = new URL(window.location.href);
        url.searchParams.delete('project');
        history.replaceState(null, '', url);
      } catch (err) {
        /* ignore */
      }
      if (modalOrigin) modalOrigin.focus({ preventScroll: true });
      modalOrigin = null;
    });
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeProject();
    });
  }

  /* Deep link: ?project=sakan opens on load */
  const params = new URLSearchParams(window.location.search);
  const linked = params.get('project');
  if (linked && PROJECTS[linked]) {
    openProject(linked, null);
  }

  /* --------------------------------------------------------
     Mobile menu
     -------------------------------------------------------- */
  const menuBtn = $('#menu-btn');
  const mobileMenu = $('#mobile-menu');

  const setMenu = (open) => {
    if (!menuBtn || !mobileMenu) return;
    menuBtn.setAttribute('aria-expanded', String(open));
    mobileMenu.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-label', open ? t('Close menu') : t('Open menu'));
  };

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
    mobileMenu.addEventListener('click', (e) => {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        menuBtn.focus();
      }
    });
    document.addEventListener('click', (e) => {
      if (menuBtn.getAttribute('aria-expanded') !== 'true') return;
      if (!mobileMenu.contains(e.target) && !menuBtn.contains(e.target)) setMenu(false);
    });
    document.addEventListener('mh:lang', () => {
      const open = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-label', open ? t('Close menu') : t('Open menu'));
    });
  }

  /* --------------------------------------------------------
     Copy email
     -------------------------------------------------------- */
  const copyBtn = $('#copy-email');
  const copyStatus = $('#copy-status');

  const flash = (html) => {
    if (!copyStatus) return;
    copyStatus.innerHTML = html;
    window.clearTimeout(flash.timer);
    flash.timer = window.setTimeout(() => { copyStatus.innerHTML = ''; }, 2400);
  };

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.getAttribute('data-email') || '';
      try {
        await navigator.clipboard.writeText(email);
        const fullKey = 'Email copied — ' + email;
        const full = t(fullKey);
        const ar = window.MH_I18N && typeof window.MH_I18N.lang === 'function' && window.MH_I18N.lang() === 'ar';
        if (ar && full !== fullKey) {
          flash(full);
        } else if (ar) {
          flash(esc(t('Email copied —')) + ' <bdi dir="ltr">' + esc(email) + '</bdi>');
        } else {
          flash(esc('Email copied - ' + email));
        }
      } catch (err) {
        window.prompt(t('Copy the email address:'), email);
      }
    });
  }

  /* --------------------------------------------------------
     Header state + year
     -------------------------------------------------------- */
  const header = $('#site-header');
  if (header) {
    const onScroll = () => header.classList.toggle('is-stuck', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  const year = $('#year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
