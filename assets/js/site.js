/* ============================================================
   Portfolio v2 — shared runtime
   One data source (data/portfolio.json) → every page.
   Handles language + RTL, cards, case studies, lightbox,
   count-up, reveal, mobile nav, copy buttons, home filtering.
   ============================================================ */
(() => {
  'use strict';

  const UI = {
    brandName: { en: 'Mahmoud Hassaan', ar: 'محمود حسان' },
    brandRole: { en: 'Digital Marketing', ar: 'تسويق رقمي' },
    availability: { en: 'Available for full-time roles in Cairo', ar: 'متاح لفرص عمل بدوام كامل في القاهرة' },
    heroName: { en: 'Mahmoud Ahmed Hassaan', ar: 'محمود أحمد حسان' },
    heroRole: { en: 'Digital Marketing Specialist · Content Creator · Media Buyer', ar: 'أخصائي تسويق رقمي · صانع محتوى · ميديا باير' },
    heroH1: { en: 'I plan, create and run the ads that turn attention into customers.', ar: 'بخطط وبصمم وبدير الإعلانات اللي بتحوّل الانتباه لعملاء.' },
    heroSub: { en: 'Media buyer who also writes the copy and cuts the reels. Meta · TikTok · Snapchat · LinkedIn Ads. For clinics, real estate, F&B and retail in Egypt.', ar: 'ميديا باير بيكتب الكوبي كمان ويقطع الريلز. إعلانات Meta وTikTok وSnapchat وLinkedIn. لعيادات وعقارات ومطاعم وتجزئة في مصر.' },
    photoBadge: { en: 'Ain Shams, Cairo · Open to work', ar: 'عين شمس، القاهرة · متاح للعمل' },
    heroAlt: { en: 'Portrait of Mahmoud Ahmed Hassaan', ar: 'صورة محمود أحمد حسان' },
    homeMetaTitle: { en: 'Mahmoud Ahmed Hassaan — Digital Marketing Specialist & Media Buyer', ar: 'محمود أحمد حسان — أخصائي تسويق رقمي وميديا باير' },
    homeMetaDesc: { en: 'Cairo-based media buyer who also writes the copy and cuts the reels. Strategy, ad creative and paid media for clinics, real estate, F&B and retail.', ar: 'ميديا باير في القاهرة يكتب الكوبي ويقطع الريلز. استراتيجية وتصميم إعلانات وإعلانات مدفوعة للعيادات والعقارات والمطاعم والتجزئة.' },
    workMetaTitle: { en: 'Work — Mahmoud Ahmed Hassaan', ar: 'الأعمال — محمود أحمد حسان' },
    workMetaDesc: { en: 'Catalogue of strategy, ad creative, reels and funnel copy projects by Mahmoud Ahmed Hassaan.', ar: 'كتالوج مشاريع الاستراتيجية وتصميم الإعلانات والريلز وكوبي مسار التحويل لمحمود أحمد حسان.' },
    skillsMetaTitle: { en: 'Skills & Experience — Mahmoud Ahmed Hassaan', ar: 'المهارات والخبرة — محمود أحمد حسان' },
    skillsMetaDesc: { en: 'Strategy, content & copy, paid media, tools, credentials and learning next.', ar: 'الاستراتيجية والمحتوى والكوبي والإعلانات المدفوعة والأدوات والدبلومات.' },
    navWork: { en: 'Work', ar: 'الأعمال' },
    navSkills: { en: 'Skills', ar: 'المهارات' },
    navContact: { en: 'Contact', ar: 'تواصل' },
    navHome: { en: 'Home', ar: 'الرئيسية' },
    cv: { en: 'CV', ar: 'السيرة' },
    downloadCv: { en: 'Download CV', ar: 'تحميل السيرة' },
    hireMe: { en: 'Hire me', ar: 'اعمل معي' },
    skip: { en: 'Skip to content', ar: 'تخطَّ إلى المحتوى' },
    openMenu: { en: 'Open menu', ar: 'فتح القائمة' },
    closeMenu: { en: 'Close menu', ar: 'إغلاق القائمة' },
    primaryNav: { en: 'Primary navigation', ar: 'التنقل الرئيسي' },
    mobileNav: { en: 'Mobile navigation', ar: 'تنقل الجوال' },
    switchLang: { en: 'Switch to Arabic', ar: 'Switch to English' },

    seeWork: { en: 'See my work', ar: 'شاهد أعمالي' },
    linkedin: { en: 'LinkedIn', ar: 'LinkedIn' },
    viewCase: { en: 'View case study', ar: 'اعرض دراسة الحالة' },
    viewAllWork: { en: 'View all work', ar: 'شاهد كل الأعمال' },

    proofBrands: { en: 'Brands in the portfolio', ar: 'براند في ملف الأعمال' },
    proofClients: { en: 'Live clients', ar: 'عملاء حقيقيون' },
    proofPlatforms: { en: 'Ad platforms in use', ar: 'منصات إعلانية' },
    proofReels: { en: 'Reels produced', ar: 'ريلز منتجة' },
    proofResults: { en: 'Results', ar: 'النتائج' },

    brandsTitle: { en: 'Brands I’ve worked with', ar: 'براندات عملت معها' },
    clientsTitle: { en: 'Client work', ar: 'أعمال العملاء' },
    clientsLede: { en: 'Three live client engagements, from the first strategy slide to the finished ad.', ar: 'ثلاث تجارب مع عملاء حقيقيين، من أول شريحة استراتيجية إلى الإعلان الجاهز.' },
    whatTitle: { en: 'What I do', ar: 'اللي بعمله' },
    whatLede: { en: 'Strategy, creative and paid media under one roof — so the idea, the copy and the ad work as one system.', ar: 'استراتيجية وكرييتف وإعلانات مدفوعة في مكان واحد — عشان الفكرة والكوبي والإعلان يشتغلوا كنظام واحد.' },
    pillar1Title: { en: 'Strategy & research', ar: 'الاستراتيجية والبحث' },
    pillar1Body: { en: 'Market research, competitor analysis, 7Ps & SWOT and buyer personas that decide who we talk to and what we say.', ar: 'بحوث السوق وتحليل المنافسين و7Ps وSWOT وشخصيات المشترين لنجدد مع مين بنتكلم وإيه اللي بنقوله.' },
    pillar1Link: { en: 'Explore strategy work', ar: 'استعرض أعمال الاستراتيجية' },
    pillar2Title: { en: 'Creative & copy', ar: 'الكرييتف والكوبي' },
    pillar2Body: { en: 'Content pillars, calendars, Hook / Body / CTA scripts, reel production and ad design that give the strategy a face.', ar: 'محاور المحتوى وجداول النشر وسكريبتات الهوك / المحتوى / CTA وإنتاج الريلز وتصميم الإعلانات اللي تدي للاستراتيجية شكل.' },
    pillar2Link: { en: 'Explore creative & copy work', ar: 'استعرض أعمال الكرييتف والكوبي' },
    pillar3Title: { en: 'Paid media', ar: 'الإعلانات المدفوعة' },
    pillar3Body: { en: 'Campaign objectives, audience targeting, budget planning, A/B testing and optimisation across Meta, TikTok, Snapchat and LinkedIn.', ar: 'أهداف الحملات واستهداف الجمهور وتخطيط الميزانية واختبار A/B والتحسين عبر Meta وTikTok وSnapchat وLinkedIn.' },
    pillar3Link: { en: 'Explore ad work', ar: 'استعرض الأعمال الإعلانية' },
    selectedTitle: { en: 'Selected work', ar: 'أعمال مختارة' },
    selectedLede: { en: 'A short cut of the work. The full catalogue lives on the Work page.', ar: 'مختارات من الأعمال. الكتالوج الكامل على صفحة الأعمال.' },
    testimonialTitle: { en: 'What clients say', ar: 'رأي العملاء' },

    workTitle: { en: 'Work', ar: 'الأعمال' },
    workLede: { en: 'Every brand in one catalogue — strategy, ad creative, reels and funnel copy. Filter by discipline or browse the full list.', ar: 'كل البراندات في كتالوج واحد — استراتيجية وتصميم إعلانات وريلز وكوبي مسار التحويل. فلتر حسب التخصص أو تصفّح الكل.' },
    filterAll: { en: 'All', ar: 'الكل' },
    filterStrategy: { en: 'Strategy', ar: 'الاستراتيجية' },
    filterAds: { en: 'Ads', ar: 'الإعلانات' },
    filterReels: { en: 'Reels', ar: 'الريلز' },
    filterCopy: { en: 'Copy & Scripts', ar: 'الكوبي والسكريبت' },
    filterLabel: { en: 'Filter work by discipline', ar: 'فلترة الأعمال حسب التخصص' },
    moreBrandsTitle: { en: 'More brands', ar: 'براندات أخرى' },
    decksTitle: { en: 'Strategy decks', ar: 'عروض الاستراتيجية' },
    decksLede: { en: 'Research frameworks and media plans, open in Canva.', ar: 'أطر البحث وخطط شراء الإعلانات، تُفتح على Canva.' },
    noResults: { en: 'No projects in this discipline yet.', ar: 'لا توجد مشاريع في هذا التخصص حتى الآن.' },
    openDeck: { en: 'Open deck', ar: 'افتح العرض' },

    skillsTitle: { en: 'Skills & Experience', ar: 'المهارات والخبرة' },
    skillsLede: { en: 'A media buyer who can also build the creative — the full strategy-to-execution toolkit.', ar: 'ميديا باير يقدر يبني الكرييتف كمان — عدة العمل الكاملة من الاستراتيجية للتنفيذ.' },
    skillsToolsTitle: { en: 'Skills & tools', ar: 'المهارات والأدوات' },
    skillsToolsLede: { en: 'Capabilities, ad platforms and the stack I use to ship the work.', ar: 'القدرات ومنصات الإعلان والأدوات اللي أشتغل بيها.' },
    credentialsTitle: { en: 'Education & credentials', ar: 'التعليم والدبلومات' },
    languagesTitle: { en: 'Languages', ar: 'اللغات' },
    learningTitle: { en: 'Learning next', ar: 'المهارات القادمة' },
    learningLede: { en: 'Upcoming focus areas I’m actively building.', ar: 'مجالات التركيز القادمة التي أطورها حاليًا.' },

    allWork: { en: 'All work', ar: 'كل الأعمال' },
    caseStudy: { en: 'Case study', ar: 'دراسة حالة' },
    role: { en: 'Role', ar: 'الدور' },
    deliverables: { en: 'Deliverables', ar: 'المخرجات' },
    audience: { en: 'Audience', ar: 'الجمهور' },
    approach: { en: 'Approach', ar: 'المنهج' },
    challenge: { en: 'The challenge', ar: 'التحدي' },
    highlights: { en: 'Highlights', ar: 'أبرز النقاط' },
    theReels: { en: 'The reels', ar: 'الريلز' },
    theWork: { en: 'The campaign', ar: 'الحملة' },
    theCopy: { en: 'Copy & funnel', ar: 'الكوبي ومسار التحويل' },
    previousProject: { en: 'Previous project', ar: 'المشروع السابق' },
    nextProject: { en: 'Next project', ar: 'المشروع التالي' },
    enlarge: { en: 'Enlarge', ar: 'تكبير' },
    lightboxLabel: { en: 'Image viewer', ar: 'عارض الصور' },
    closeLightbox: { en: 'Close image viewer', ar: 'إغلاق عارض الصور' },
    prevImage: { en: 'Previous image', ar: 'الصورة السابقة' },
    nextImage: { en: 'Next image', ar: 'الصورة التالية' },
    notFound: { en: 'Project not found', ar: 'المشروع غير موجود' },
    notFoundBody: { en: 'This brand is part of the wider logo portfolio and doesn’t have a full case study yet. Browse the available work instead.', ar: 'البراند ده جزء من معرض اللوجوهات وما لوش دراسة حالة كاملة لسه. استعرض الأعمال المتاحة بدلًا من كده.' },

    footerContact: { en: 'Contact', ar: 'تواصل' },
    emailMe: { en: 'Email me', ar: 'راسلني' },
    whatsapp: { en: 'WhatsApp', ar: 'WhatsApp' },
    call: { en: 'Call', ar: 'اتصال' },
    copyEmail: { en: 'Copy email', ar: 'نسخ البريد' },
    copyPhone: { en: 'Copy phone', ar: 'نسخ الهاتف' },
    emailAddress: { en: 'Email address', ar: 'البريد الإلكتروني' },
    phoneNumber: { en: 'Phone / WhatsApp', ar: 'الهاتف / واتساب' },
    copied: { en: 'Copied!', ar: 'تم النسخ!' },
    emailCopied: { en: 'Email copied!', ar: 'تم نسخ البريد الإلكتروني!' },
    phoneCopied: { en: 'Phone number copied!', ar: 'تم نسخ رقم الهاتف!' },
    copyright: { en: '© 2026 Mahmoud Ahmed Hassaan', ar: '© 2026 محمود أحمد حسان' },
    basedIn: { en: 'Ain Shams, Cairo · Egypt', ar: 'عين شمس، القاهرة · مصر' },
    mobileWhatsApp: { en: 'WhatsApp', ar: 'واتساب' },
    mobileCall: { en: 'Call', ar: 'اتصال' },
  };

  const state = { lang: 'en', data: null, filter: 'all' };
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const t = (key) => (UI[key] ? UI[key][state.lang] || UI[key].en : key);
  const loc = (value) => {
    if (value && typeof value === 'object' && !Array.isArray(value) && ('en' in value || 'ar' in value)) {
      return value[state.lang] !== undefined && value[state.lang] !== null ? value[state.lang] : (value.en || '');
    }
    return value === undefined || value === null ? '' : value;
  };
  const esc = (v) => String(v == null ? '' : v)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  const rich = (v) => esc(v)
    .replace(/&lt;bdi&gt;/gi, '<bdi>').replace(/&lt;\/bdi&gt;/gi, '</bdi>')
    .replace(/&lt;br\s*\/?&gt;/gi, '<br>');

  const ICON = {
    arrow: '<svg class="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',
    back: '<svg class="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="m11 18-6-6 6-6"/></svg>',
    external: '<svg class="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>',
    expand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 4h5v5"/><path d="M9 20H4v-5"/><path d="m20 4-7 7"/><path d="m4 20 7-7"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.8 2.1Z"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.87 1.22 3.07.15.2 2.1 3.2 5.08 4.49.7.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-.14.25-.7.25-1.29.18-1.41-.08-.13-.28-.2-.57-.35Z"/><path d="M20.52 3.45A11.95 11.95 0 0 0 12.05 0C5.46 0 .1 5.33.1 11.9c0 2.09.55 4.14 1.6 5.94L0 24l6.33-1.65a12 12 0 0 0 5.71 1.45h.01c6.58 0 11.94-5.33 11.95-11.9 0-3.18-1.24-6.17-3.5-8.42ZM12.05 21.78a9.9 9.9 0 0 1-5.03-1.37l-.36-.21-3.75.98 1-3.65-.23-.37a9.86 9.86 0 0 1-1.52-5.26c0-5.45 4.46-9.88 9.94-9.88 2.65 0 5.14 1.03 7.01 2.9a9.82 9.82 0 0 1 2.9 6.99c0 5.45-4.45 9.87-9.96 9.87Z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5A2.5 2.5 0 1 0 5 8.5a2.5 2.5 0 0 0-.02-5ZM3 9h4v12H3V9Zm6.5 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.5c0-1.3-.02-3-1.83-3-1.83 0-2.1 1.43-2.1 2.9V21h-4V9Z"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    chevronL: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',
    chevronR: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  };

  /* ------------------------- language ------------------------- */
  function readInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const query = params.get('lang');
    let lang = null;
    if (query === 'ar' || query === 'en') {
      lang = query;
      params.delete('lang');
      const rest = params.toString();
      try { history.replaceState(null, '', location.pathname + (rest ? '?' + rest : '') + location.hash); } catch (e) {}
    }
    if (!lang) { try { lang = localStorage.getItem('mh-lang'); } catch (e) {} }
    if (lang !== 'ar' && lang !== 'en') lang = document.documentElement.lang === 'ar' ? 'ar' : 'en';
    return lang;
  }

  function applyLangAttrs(lang) {
    state.lang = lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.dataset.lang = lang;
    const ogLoc = document.querySelector('meta[property="og:locale"]');
    if (ogLoc) ogLoc.setAttribute('content', lang === 'ar' ? 'ar_EG' : 'en_EG');
    const ogLocAlt = document.querySelector('meta[property="og:locale:alternate"]');
    if (ogLocAlt) ogLocAlt.setAttribute('content', lang === 'ar' ? 'en_EG' : 'ar_EG');
    try { localStorage.setItem('mh-lang', lang); } catch (e) {}
    $$('[data-lang-toggle]').forEach((btn) => {
      const isAr = lang === 'ar';
      btn.textContent = isAr ? 'EN' : 'ع';
      btn.setAttribute('aria-label', isAr ? UI.switchLang.ar : UI.switchLang.en);
      btn.setAttribute('aria-pressed', String(isAr));
      btn.setAttribute('lang', isAr ? 'en' : 'ar');
    });
  }

  function localizeStatic() {
    $$('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    const heroSub = $('.hero-sub');
    if (heroSub) {
      heroSub.innerHTML = esc(t('heroSub')).replace(/LinkedIn Ads|LinkedIn|Meta|TikTok|Snapchat/g, '<bdi>$&</bdi>');
    }
    $$('[data-i18n-aria]').forEach((el) => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
    $$('[data-i18n-alt]').forEach((el) => { el.setAttribute('alt', t(el.dataset.i18nAlt)); });
    const page = document.body.dataset.page;
    const metaByPage = {
      home: ['homeMetaTitle', 'homeMetaDesc'],
      work: ['workMetaTitle', 'workMetaDesc'],
      skills: ['skillsMetaTitle', 'skillsMetaDesc'],
    };
    if (metaByPage[page]) {
      const [titleKey, descKey] = metaByPage[page];
      document.title = t(titleKey);
      const desc = t(descKey);
      const md = $('meta[name="description"]'); if (md) md.setAttribute('content', desc);
      const ot = $('meta[property="og:title"]'); if (ot) ot.setAttribute('content', t(titleKey));
      const od = $('meta[property="og:description"]'); if (od) od.setAttribute('content', desc);
      const tt = $('meta[name="twitter:title"]'); if (tt) tt.setAttribute('content', t(titleKey));
      const td = $('meta[name="twitter:description"]'); if (td) td.setAttribute('content', desc);
    }
  }

  /* ------------------------- shared chrome ------------------------- */
  function initHeader() {
    const header = $('#site-header');
    if (!header) return;
    const page = document.body.dataset.page || '';
    const activeNav = page === 'case' || page === 'strategy' ? 'work' : page;
    $$('[data-nav]', header).forEach((a) => {
      if (a.dataset.nav === activeNav) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    const menuToggle = $('#menu-toggle', header);
    const mobileNav = $('#mobile-nav', header);
    if (menuToggle && mobileNav) {
      menuToggle.innerHTML = ICON.menu;
      const setOpen = (open) => {
        mobileNav.classList.toggle('is-open', open);
        menuToggle.setAttribute('aria-expanded', String(open));
        menuToggle.setAttribute('aria-label', open ? t('closeMenu') : t('openMenu'));
        menuToggle.dataset.i18nAria = open ? 'closeMenu' : 'openMenu';
      };
      setOpen(false);
      menuToggle.addEventListener('click', () => setOpen(!mobileNav.classList.contains('is-open')));
      $$('a', mobileNav).forEach((a) => a.addEventListener('click', () => setOpen(false)));
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && mobileNav.classList.contains('is-open')) { setOpen(false); menuToggle.focus(); } });
      document.addEventListener('click', (e) => { if (mobileNav.classList.contains('is-open') && !header.contains(e.target)) setOpen(false); });
      window.__closeMobileNav = () => setOpen(false);
    }
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  function renderFooter() {
    const footer = $('#contact');
    const site = state.data.site;
    if (!footer) return;
    footer.innerHTML = `
      <div class="container">
        <div class="footer-cta">
          <div>
            <h2>${esc(loc(site.footer.title))}</h2>
            <p>${esc(loc(site.footer.sub))}</p>
            <div class="footer-actions">
              <a class="btn btn-primary" href="mailto:${esc(site.email)}">${ICON.mail}<span>${esc(t('emailMe'))}</span></a>
              <a class="btn btn-outline-light" href="${esc(site.whatsapp)}" target="_blank" rel="noopener noreferrer">${ICON.wa}<span>${esc(t('whatsapp'))}</span></a>
            </div>
          </div>
          <div class="footer-contact" aria-label="${esc(t('footerContact'))}">
            <button type="button" class="footer-contact-row" data-copy="${esc(site.email)}" data-copy-msg="${esc(t('emailCopied'))}">
              <span class="footer-contact-label">${ICON.mail}<span class="footer-contact-value" dir="ltr">${esc(site.email)}</span></span>
              <span class="footer-contact-go" aria-hidden="true">${ICON.copy}</span>
              <span class="visually-hidden">${esc(t('copyEmail'))}</span>
            </button>
            <button type="button" class="footer-contact-row" data-copy="${esc(site.phone)}" data-copy-msg="${esc(t('phoneCopied'))}">
              <span class="footer-contact-label">${ICON.phone}<span class="footer-contact-value" dir="ltr">${esc(site.phone)}</span></span>
              <span class="footer-contact-go" aria-hidden="true">${ICON.copy}</span>
              <span class="visually-hidden">${esc(t('copyPhone'))}</span>
            </button>
            <a class="footer-contact-row" href="${esc(site.linkedin)}" target="_blank" rel="noopener noreferrer">
              <span class="footer-contact-label">${ICON.linkedin}<span class="footer-contact-value">LinkedIn</span></span>
              <span class="footer-contact-go" aria-hidden="true">${ICON.external}</span>
            </a>
            <a class="footer-contact-row" href="${esc(site.cv)}" download>
              <span class="footer-contact-label">${ICON.download}<span class="footer-contact-value">${esc(t('downloadCv'))}</span></span>
              <span class="footer-contact-go" aria-hidden="true">${ICON.external}</span>
            </a>
          </div>
        </div>
        <div class="footer-bottom">
          <span>${esc(t('copyright'))}</span>
          <span>${esc(t('basedIn'))}</span>
        </div>
      </div>`;
  }

  function renderMobileBar() {
    let bar = $('#mobile-bar');
    if (!bar) {
      bar = document.createElement('nav');
      bar.id = 'mobile-bar';
      bar.className = 'mobile-bar';
      bar.setAttribute('aria-label', t('mobileNav'));
      document.body.appendChild(bar);
    }
    const site = state.data.site;
    bar.setAttribute('aria-label', t('mobileNav'));
    bar.innerHTML = `
      <a class="mobile-bar-wa" href="${esc(site.whatsapp)}" target="_blank" rel="noopener noreferrer">${ICON.wa}<span>${esc(t('mobileWhatsApp'))}</span></a>
      <a class="mobile-bar-call" href="tel:${esc(site.phoneRaw)}">${ICON.phone}<span>${esc(t('mobileCall'))}</span></a>`;
  }

  /* ------------------------- components ------------------------- */
  function projectCard(p, featured = false, opts = {}) {
    const title = loc(p.name);
    const tag = loc(p.industry);
    const summary = loc(p.summary);
    const isLogo = /_logo\.(webp|png|jpe?g)$/i.test(p.cover || '');
    const result = (p.results || []).find((r) => r && (r.value || r.label));
    const metric = result ? `<span class="card-metric">${esc([result.value, loc(result.label)].filter(Boolean).join(' '))}</span>` : '';
    const heading = opts.level === 'h2' ? 'h2' : 'h3';
    const reveal = opts.reveal === false ? '' : ' reveal';
    const loading = opts.eager ? 'loading="eager" fetchpriority="high" decoding="async"' : 'loading="lazy" decoding="async"';
    return `
      <a class="project-card${reveal}${isLogo ? ' project-card--logo' : ''}" href="case-study.html?p=${encodeURIComponent(p.slug)}">
        <div class="card-media">
          ${metric}
          <img src="${esc(p.cover)}" alt="${esc(title)}" width="800" height="600" ${loading}>
        </div>
        <div class="card-body">
          <span class="card-tag">${esc(tag)}</span>
          <${heading} class="card-title">${esc(title)}</${heading}>
          <p class="card-summary">${esc(summary)}</p>
          <span class="card-cta">${esc(t('viewCase'))} ${ICON.arrow}</span>
        </div>
      </a>`;
  }

  function brandMarquee(projects, titleKey) {
    const seen = new Set();
    const logos = projects.filter((p) => p.logo && !seen.has(p.logo) && seen.add(p.logo));
    const items = logos.map((p) => `<div class="brand-logo"><img src="${esc(p.logo)}" alt="" loading="lazy" decoding="async" width="40" height="40"><span>${esc(loc(p.name))}</span></div>`).join('');
    return `
      <section class="brand-strip" aria-label="${esc(t(titleKey))}">
        <div class="container"><p class="brand-strip-title">${esc(t(titleKey))}</p></div>
        <div class="marquee">
          <div class="marquee-track">${items}<div aria-hidden="true" style="display:contents">${items}</div></div>
        </div>
      </section>`;
  }

  /* ------------------------- pages ------------------------- */
  function computeProof(d) {
    const projects = d.projects || [];
    const groups = (d.skills && d.skills.groups) || [];
    const paid = groups.find((g) => g.id === 'paid');
    const platforms = ((paid && paid.items) || []).filter((item) => /\bAds\b/i.test((item && item.en) || '')).length;
    return {
      brands: projects.length,
      clients: projects.filter((p) => p.tier === 'client').length,
      platforms,
      reels: projects.reduce((n, p) => n + (((p.media && p.media.reels) || []).length), 0),
      works: projects.filter((p) => p.tier === 'work').length,
      decks: ((d.skills && d.skills.decks) || []).length,
      // Only real numbers supplied in data. Empty today -> the block is hidden.
      results: projects.reduce((list, p) => list.concat((p.results || []).map((r) => ({ ...r, project: p.slug }))), []),
    };
  }

  function renderHome() {
    const d = state.data;
    const c = computeProof(d);
    const proof = [
      [c.brands, t('proofBrands')], [c.clients, t('proofClients')],
      [c.platforms, t('proofPlatforms')], [c.reels, t('proofReels')],
    ];
    const proofEl = $('#proof-grid');
    if (proofEl) {
      proofEl.innerHTML = proof.map(([value, label]) => `
        <div class="proof-item reveal">
          <span class="proof-value" data-count="${value}">${value}</span>
          <span class="proof-label">${esc(label)}</span>
        </div>`).join('');
    }
    const proofResults = $('#proof-results');
    if (proofResults) {
      const results = (c.results || []).slice(0, 2);
      proofResults.hidden = !results.length;
      proofResults.innerHTML = results.length ? results.map((r) => `
        <div class="proof-item">
          <span class="proof-value">${esc(r.value || '')}</span>
          <span class="proof-label">${esc([loc(r.label), loc(r.period), loc(r.source)].filter(Boolean).join(' · '))}</span>
        </div>`).join('') : '';
    }
    const brandSlot = $('#home-brands');
    if (brandSlot) brandSlot.innerHTML = brandMarquee(d.projects, 'brandsTitle');

    const clients = d.projects.filter((p) => p.tier === 'client').slice(0, 3);
    const clientsEl = $('#featured-clients');
    if (clientsEl) clientsEl.innerHTML = clients.map((p) => projectCard(p, true)).join('');
    const works = d.projects.filter((p) => p.tier === 'work' && p.featured).slice(0, 6);
    const workEl = $('#selected-work');
    if (workEl) workEl.innerHTML = works.map((p) => projectCard(p, false)).join('');

    const testimonial = d.projects.map((p) => p.testimonial).find(Boolean);
    const testSlot = $('#home-testimonial');
    if (testSlot) {
      if (testimonial) {
        testSlot.innerHTML = `<section class="section"><div class="container"><div class="testimonial reveal"><blockquote>“${esc(loc(testimonial.quote))}”</blockquote><cite>${esc([loc(testimonial.name), loc(testimonial.role)].filter(Boolean).join(' · '))}</cite></div></div></section>`;
      } else {
        testSlot.innerHTML = '';
      }
    }
  }

  function renderWork() {
    const d = state.data;
    const grid = $('#work-grid');
    if (!grid) return;
    const valid = ['all', 'strategy', 'ads', 'reels', 'copy'];
    if (!valid.includes(state.filter)) state.filter = 'all';
    const catalogue = d.projects.filter((p) => p.tier !== 'brand');
    const groups = {
      all: catalogue,
      strategy: catalogue.filter((p) => p.types.includes('strategy')),
      ads: catalogue.filter((p) => p.types.includes('ads')),
      reels: catalogue.filter((p) => p.types.includes('reels')),
      copy: catalogue.filter((p) => p.types.includes('copy')),
    };
    grid.innerHTML = groups.all.map((p, index) => {
      const types = p.types.length ? p.types.join(' ') : 'other';
      const visible = state.filter === 'all' || p.types.includes(state.filter);
      return projectCard(p, false, { level: 'h2', reveal: index !== 0, eager: index === 0 })
        .replace('<a class="project-card', `<a data-types="${esc(types)}"${visible ? '' : ' hidden'} class="project-card`);
    }).join('');
    $$('.filter-chip', $('#work-filters')).forEach((chip) => {
      chip.setAttribute('aria-pressed', String(chip.dataset.filter === state.filter));
    });
    const empty = $('#work-empty');
    if (empty) empty.hidden = groups[state.filter].length > 0;
    const status = $('#work-status');
    if (status) status.textContent = '';
    const brandSlot = $('#work-brands');
    if (brandSlot) brandSlot.innerHTML = brandMarquee(d.projects, 'moreBrandsTitle');
    const lower = $('#work-lower');
    if (lower) lower.hidden = false;
    const decksEl = $('#deck-list');
    if (decksEl) {
      decksEl.innerHTML = d.skills.decks.map((deck) => `
        <a class="deck-link" href="${esc(deck.url)}" target="_blank" rel="noopener noreferrer">
          <span>${esc(loc(deck.title))}</span>${ICON.external}
        </a>`).join('');
    }
  }

  function applyWorkFilter(filter, updateUrl = true) {
    if (!['all', 'strategy', 'ads', 'reels', 'copy'].includes(filter)) filter = 'all';
    state.filter = filter;
    $$('.filter-chip', $('#work-filters')).forEach((chip) => chip.setAttribute('aria-pressed', String(chip.dataset.filter === filter)));
    const cards = $$('#work-grid .project-card');
    let shown = 0;
    cards.forEach((card) => {
      const show = filter === 'all' || (card.dataset.types || '').split(' ').includes(filter);
      card.hidden = !show;
      if (show) shown++;
    });
    const empty = $('#work-empty');
    if (empty) empty.hidden = shown > 0;
    const live = $('#work-status');
    if (live) live.textContent = shown ? '' : t('noResults');
    if (updateUrl) {
      try {
        const url = new URL(window.location.href);
        if (filter === 'all') url.searchParams.delete('filter'); else url.searchParams.set('filter', filter);
        history.replaceState(null, '', url.pathname + (url.search || '') + url.hash);
      } catch (e) {}
    }
  }

  function renderSkills() {
    const d = state.data;
    const story = $('#skills-story');
    if (story) story.textContent = loc(d.site.story);
    const portrait = $('#skills-portrait');
    if (portrait) { portrait.src = d.site.portraitHero; portrait.alt = loc(d.site.name); }
    const groups = $('#skill-groups');
    if (groups) {
      groups.innerHTML = d.skills.groups.map((g) => `
        <article class="skill-group reveal">
          <h3>${esc(loc(g.title))}</h3>
          <ul>${g.items.map((it) => `<li>${esc(loc(it))}</li>`).join('')}</ul>
        </article>`).join('');
    }
    const cred = $('#credentials');
    if (cred) {
      cred.innerHTML = d.skills.credentials.map((c) => `<li><span>${esc(loc(c.title))}</span><span class="cred-year">${esc(c.year)}</span></li>`).join('');
    }
    const langs = $('#languages');
    if (langs) {
      langs.innerHTML = d.skills.languages.map((l) => `<li class="lang-item"><span>${esc(loc(l.label))}</span><span>${esc(loc(l.level))}</span></li>`).join('');
    }
    const learning = $('#learning-list');
    if (learning) learning.innerHTML = d.skills.learning.map((it) => `<li class="reveal">${esc(loc(it))}</li>`).join('');
  }

  function renderCase() {
    const d = state.data;
    const root = $('#case-root');
    if (!root) return;
    const params = new URLSearchParams(window.location.search);
    const requested = params.get('p') || params.get('project') || '';
    const aliases = { sakan: 'sakan-al-mehan', behappy: 'be-happy-clinic', perdetex: 'perde-tex', scripts: 'elina-scripts' };
    const slug = aliases[requested] || requested;
    let idx = d.projects.findIndex((p) => p.slug === slug);
    if (idx < 0) idx = 0;
    const p = d.projects[idx];
    document.body.dataset.project = p.slug;

    const title = loc(p.name);
    const desc = loc(p.description) || loc(p.summary);
    const pageTitle = `${title} — ${t('caseStudy')} · ${loc(d.site.name)}`;
    document.title = pageTitle;
    const setMeta = (sel, content) => { const el = $(sel); if (el) el.setAttribute('content', content); };
    setMeta('meta[name="description"]', desc);
    setMeta('meta[property="og:title"]', pageTitle);
    setMeta('meta[property="og:description"]', desc);
    setMeta('meta[name="twitter:title"]', pageTitle);
    setMeta('meta[name="twitter:description"]', desc);
    const ogImg = `${d.site.siteUrl}${p.cover}`;
    setMeta('meta[property="og:image"]', ogImg);
    setMeta('meta[name="twitter:image"]', ogImg);
    const canon = $('link[rel="canonical"]');
    const caseUrl = `${d.site.siteUrl}case-study.html?p=${p.slug}`;
    if (canon) canon.href = caseUrl;
    setMeta('meta[property="og:url"]', caseUrl);
    setMeta('meta[property="og:image:alt"]', `${title} — ${loc(p.industry)}`);

    if (p.tier === 'brand') {
      const nfTitle = `${t('notFound')} — ${loc(d.site.name)}`;
      const nfDesc = t('notFoundBody');
      document.title = nfTitle;
      setMeta('meta[name="description"]', nfDesc);
      setMeta('meta[property="og:title"]', nfTitle);
      setMeta('meta[property="og:description"]', nfDesc);
      setMeta('meta[name="twitter:title"]', nfTitle);
      setMeta('meta[name="twitter:description"]', nfDesc);
      if (canon) canon.href = `${d.site.siteUrl}work.html`;
      root.innerHTML = `
        <a class="back-link" href="work.html">${ICON.arrow}<span>${esc(t('allWork'))}</span></a>
        <section class="cs-notfound">
          <p class="cs-cat">${esc(title)}</p>
          <h1 class="cs-title">${esc(t('notFound'))}</h1>
          <p class="cs-overview">${esc(nfDesc)}</p>
          <a class="btn btn-primary" href="work.html">${esc(t('viewAllWork'))} ${ICON.arrow}</a>
        </section>`;
      return;
    }

    const reels = (p.media && p.media.reels) || [];
    const images = (p.media && p.media.images) || [];
    const copy = (p.media && p.media.copy) || [];
    const links = (p.media && p.media.links) || [];
    const results = (p.results || []).filter((r) => r && (r.value || r.label));
    const highlights = p.highlights ? (Array.isArray(loc(p.highlights)) ? loc(p.highlights) : []) : [];

    const facts = [
      [t('role'), loc(p.role)], [t('deliverables'), loc(p.deliverables)],
      [t('audience'), loc(p.audience)], [t('approach'), loc(p.approach)],
    ].filter(([, v]) => v && String(v).trim());

    const navList = d.projects.filter((x) => x.types && x.types.length);
    let ni = navList.findIndex((x) => x.slug === p.slug);
    let prevP, nextP;
    if (ni >= 0) {
      prevP = navList[(ni - 1 + navList.length) % navList.length];
      nextP = navList[(ni + 1) % navList.length];
    } else {
      prevP = navList[navList.length - 1]; nextP = navList[0];
    }
    const pagerCard = (entry, dir) => entry ? `
      <a class="pager-link pager-link--${dir}" href="case-study.html?p=${encodeURIComponent(entry.slug)}">
        <img class="pager-thumb" src="${esc(entry.cover)}" alt="" width="76" height="76" loading="lazy">
        <span class="pager-text">
          <span class="pager-kicker">${esc(dir === 'prev' ? t('previousProject') : t('nextProject'))}</span>
          <span class="pager-title">${esc(loc(entry.name))}</span>
          <span class="pager-meta">${esc(loc(entry.industry))}</span>
        </span>
      </a>` : '';

    const reelHTML = reels.map((r) => {
      const cap = loc(r.caption) || loc(r.title) || '';
      const alt = loc(r.alt) || cap;
      return `
        <figure class="reel-card reveal">
          <button type="button" class="reel-btn" data-lightbox data-src="${esc(r.src)}" data-alt="${esc(alt)}" data-caption="${esc(cap)}" aria-label="${esc(t('enlarge') + ' ' + cap)}">
            <img src="${esc(r.src)}" alt="${esc(alt)}" width="480" height="854" loading="lazy" decoding="async">
            <span class="reel-badge">${esc(r.badge ? loc(r.badge) : `${t('theReels')} ${String(reels.indexOf(r) + 1).padStart(2, '0')}`)}</span>
            <span class="reel-expand" aria-hidden="true">${ICON.expand}</span>
          </button>
          <figcaption>
            <h3>${esc(loc(r.title))}</h3>
            ${r.desc && loc(r.desc) ? `<p>${esc(loc(r.desc))}</p>` : ''}
          </figcaption>
        </figure>`;
    }).join('');

    const imageHTML = images.map((it) => {
      const cap = loc(it.caption) || '';
      const alt = loc(it.alt) || cap;
      return `
        <figure class="gallery-item${it.wide ? ' gallery-item--wide' : ''} reveal">
          <button type="button" class="gallery-btn" data-lightbox data-src="${esc(it.src)}" data-alt="${esc(alt)}" data-caption="${esc(cap)}" aria-label="${esc(t('enlarge') + ' ' + cap)}">
            <img src="${esc(it.src)}" alt="${esc(alt)}" loading="lazy" decoding="async">
          </button>
          ${cap ? `<figcaption class="gallery-cap">${rich(cap)}</figcaption>` : ''}
        </figure>`;
    }).join('');

    const copyHTML = copy.map((c) => `
      <article class="copy-block reveal">
        ${c.stage ? `<span class="copy-stage">${esc(loc(c.stage))}</span>` : ''}
        <h3>${esc(loc(c.title))}</h3>
        <p class="copy-body" dir="${state.lang === 'ar' ? 'rtl' : 'ltr'}">${rich(loc(c.body))}</p>
      </article>`).join('');

    const linksHTML = links.map((l) => {
      const external = /^https?:/i.test(l.href);
      return `<a class="btn ${l.style === 'primary' ? 'btn-primary' : 'btn-secondary'}" href="${esc(l.href)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(loc(l.label))}${ICON.arrow}</a>`;
    }).join('');

    const highlightsHTML = highlights.length ? `
      <section class="cs-section reveal">
        <h2 class="cs-section-title">${esc(t('highlights'))}</h2>
        <ul class="cs-highlights">${highlights.map((h) => `<li>${rich(h)}</li>`).join('')}</ul>
      </section>` : '';

    const testimonial = p.testimonial;

    root.innerHTML = `
      <a class="back-link" href="work.html">${ICON.arrow}<span>${esc(t('allWork'))}</span></a>
      <header class="cs-titleblock">
        <div class="cs-logo"><img src="${esc(p.logo)}" alt="" width="92" height="92"></div>
        <div>
          <p class="cs-cat">${esc(loc(p.meta) || loc(p.industry))}</p>
          <h1 class="cs-title">${esc(title)}</h1>
          <p class="cs-headline">${esc(loc(p.headline))}</p>
        </div>
      </header>
      ${loc(p.overview) && loc(p.overview) !== loc(p.summary) ? `<p class="cs-overview">${rich(loc(p.overview))}</p>` : ''}
      ${results.length ? `<div class="cs-results">${results.slice(0, 3).map((r) => `<div><p class="cs-result-value" dir="ltr">${esc(r.value || '')}</p><p class="cs-result-label">${esc(loc(r.label))}</p></div>`).join('')}</div>` : ''}
      <dl class="cs-facts">
        ${facts.map(([k, v]) => `<div class="cs-fact"><dt>${esc(k)}</dt><dd>${rich(v)}</dd></div>`).join('')}
      </dl>
      ${p.problem && loc(p.problem) ? `<section class="cs-section reveal"><h2 class="cs-section-title">${esc(t('challenge'))}</h2><p class="cs-prose">${rich(loc(p.problem))}</p></section>` : ''}
      ${highlightsHTML}
      ${reels.length ? `<section class="cs-section"><h2 class="cs-section-title">${esc(t('theReels'))}</h2><div class="reel-grid">${reelHTML}</div></section>` : ''}
      ${images.length ? `<section class="cs-section"><h2 class="cs-section-title">${esc(t('theWork'))}</h2><div class="gallery-grid">${imageHTML}</div></section>` : ''}
      ${copy.length ? `<section class="cs-section"><h2 class="cs-section-title">${esc(t('theCopy'))}</h2><div class="copy-list">${copyHTML}</div></section>` : ''}
      ${linksHTML ? `<div class="cs-links reveal">${linksHTML}</div>` : ''}
      ${testimonial ? `<section class="cs-section reveal"><h2 class="cs-section-title">${esc(t('testimonialTitle'))}</h2><div class="testimonial"><blockquote>“${esc(loc(testimonial.quote))}”</blockquote><cite>${esc([loc(testimonial.name), loc(testimonial.role)].filter(Boolean).join(' · '))}</cite></div></section>` : ''}
      <nav class="cs-pager" aria-label="Project navigation">${pagerCard(prevP, 'prev')}${pagerCard(nextP, 'next')}</nav>`;

    // keep URL normalized to p=slug (preserve other params such as lang if any)
    try {
      const u = new URL(window.location.href);
      if (u.searchParams.get('p') !== p.slug || u.searchParams.has('project')) {
        u.searchParams.delete('project');
        u.searchParams.set('p', p.slug);
        history.replaceState(null, '', u.pathname + u.search + u.hash);
      }
    } catch (e) {}
  }

  /* ------------------------- lightbox ------------------------- */
  let lbEl, lbImg, lbCap, lbCount, lbPrev, lbNext, lbClose;
  let lbItems = [], lbIndex = 0, lbLastFocus = null;

  function ensureLightbox() {
    if (lbEl) return;
    lbEl = document.createElement('div');
    lbEl.className = 'lightbox';
    lbEl.id = 'lightbox';
    lbEl.hidden = true;
    lbEl.setAttribute('role', 'dialog');
    lbEl.setAttribute('aria-modal', 'true');
    lbEl.setAttribute('aria-label', t('lightboxLabel'));
    lbEl.innerHTML = `
      <button type="button" class="lightbox-btn lightbox-close" aria-label="${esc(t('closeLightbox'))}">${ICON.close}</button>
      <button type="button" class="lightbox-btn lightbox-prev" aria-label="${esc(t('prevImage'))}">${ICON.chevronL}</button>
      <img class="lightbox-img" src="" alt="">
      <p class="lightbox-caption"></p>
      <p class="lightbox-count"></p>
      <button type="button" class="lightbox-btn lightbox-next" aria-label="${esc(t('nextImage'))}">${ICON.chevronR}</button>`;
    document.body.appendChild(lbEl);
    lbImg = $('.lightbox-img', lbEl); lbCap = $('.lightbox-caption', lbEl); lbCount = $('.lightbox-count', lbEl);
    lbPrev = $('.lightbox-prev', lbEl); lbNext = $('.lightbox-next', lbEl); lbClose = $('.lightbox-close', lbEl);
    lbClose.addEventListener('click', closeLightbox);
    lbPrev.addEventListener('click', () => stepLightbox(-1));
    lbNext.addEventListener('click', () => stepLightbox(1));
    lbEl.addEventListener('click', (e) => { if (e.target === lbEl) closeLightbox(); });
    lbEl.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { e.preventDefault(); closeLightbox(); }
      else if (e.key === 'Tab') {
        const focusables = [lbClose, lbPrev, lbNext].filter((b) => !b.hidden);
        const first = focusables[0], last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    let touchX = null;
    lbEl.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
    lbEl.addEventListener('touchend', (e) => {
      if (touchX === null) return;
      const dx = e.changedTouches[0].clientX - touchX; touchX = null;
      if (Math.abs(dx) < 44) return;
      const rtl = document.documentElement.dir === 'rtl';
      if (rtl ? dx > 0 : dx < 0) stepLightbox(1); else stepLightbox(-1);
    }, { passive: true });
    document.addEventListener('keydown', (e) => {
      if (lbEl.hidden) return;
      if (e.key === 'ArrowLeft') { e.preventDefault(); stepLightbox(document.documentElement.dir === 'rtl' ? 1 : -1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); stepLightbox(document.documentElement.dir === 'rtl' ? -1 : 1); }
    });
  }

  function showLightbox() {
    const item = lbItems[lbIndex];
    if (!item) return;
    lbImg.src = item.src;
    lbImg.alt = item.alt || item.caption || '';
    lbCap.textContent = item.caption || '';
    lbCount.textContent = lbItems.length > 1 ? `${lbIndex + 1} / ${lbItems.length}` : '';
    lbPrev.hidden = lbNext.hidden = lbItems.length < 2;
  }
  function stepLightbox(delta) {
    if (lbItems.length < 2) return;
    lbIndex = (lbIndex + delta + lbItems.length) % lbItems.length;
    showLightbox();
  }
  function openLightbox(trigger) {
    ensureLightbox();
    const nodes = $$('[data-lightbox]').filter((el) => !el.closest('[hidden]'));
    lbItems = nodes.map((el) => ({ src: el.dataset.src, alt: el.dataset.alt || '', caption: el.dataset.caption || '' }));
    lbIndex = Math.max(0, nodes.indexOf(trigger));
    lbLastFocus = trigger;
    lbEl.hidden = false;
    document.body.style.overflow = 'hidden';
    showLightbox();
    lbClose.focus();
  }
  function closeLightbox() {
    if (!lbEl || lbEl.hidden) return;
    lbEl.hidden = true;
    document.body.style.overflow = '';
    lbImg.src = '';
    if (lbLastFocus && typeof lbLastFocus.focus === 'function') lbLastFocus.focus();
  }

  /* ------------------------- toast / copy ------------------------- */
  let toastTimer;
  function toast(msg) {
    let el = $('#toast');
    if (!el) { el = document.createElement('div'); el.id = 'toast'; el.className = 'toast'; el.setAttribute('role', 'status'); el.setAttribute('aria-live', 'polite'); document.body.appendChild(el); }
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2200);
  }
  async function copyText(text, message) {
    try {
      if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(text);
      else {
        const ta = document.createElement('textarea');
        ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
      }
      toast(message || t('copied'));
    } catch (e) {
      toast(text);
    }
  }

  /* ------------------------- motion ------------------------- */
  function setupReveal() {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const nodes = $$('.reveal:not(.is-visible)');
    if (reduce || !('IntersectionObserver' in window)) { nodes.forEach((n) => n.classList.add('is-visible')); return; }
    // stagger cards within their grid
    $$('.project-grid, #skill-groups, #learning-list, .reel-grid, .gallery-grid').forEach((grid) => {
      $$('.reveal', grid).forEach((n, i) => { if (!n.style.transitionDelay) n.style.transitionDelay = `${Math.min(i, 5) * 55}ms`; });
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    nodes.forEach((n) => io.observe(n));
  }

  function setupCountUp() {
    const nodes = $$('[data-count]');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) { nodes.forEach((n) => { n.textContent = n.dataset.count; }); return; }
    const animate = (el) => {
      const target = Number(el.dataset.count) || 0;
      const duration = 1100, start = performance.now();
      const tick = (now) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = String(Math.round(target * eased));
        if (progress < 1) requestAnimationFrame(tick); else el.textContent = String(target);
      };
      requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { animate(entry.target); io.unobserve(entry.target); }
      });
    }, { threshold: 0.4 });
    nodes.forEach((n) => { n.textContent = '0'; io.observe(n); });
  }

  function afterRender() {
    if (document.body.dataset.page === 'work') {
      const live = $('#work-status');
      if (live) live.textContent = '';
    }
    setupReveal();
    if (document.body.dataset.page === 'home') setupCountUp();
  }

  function renderPage() {
    const page = document.body.dataset.page;
    localizeStatic();
    renderFooter();
    renderMobileBar();
    if (page === 'home') renderHome();
    else if (page === 'work') renderWork();
    else if (page === 'skills') renderSkills();
    else if (page === 'case') renderCase();
    // re-apply nav current
    const header = $('#site-header');
    if (header) {
      const activeNav = page === 'case' || page === 'strategy' ? 'work' : page;
      $$('[data-nav]', header).forEach((a) => {
        if (a.dataset.nav === activeNav) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
      });
    }
    afterRender();
  }

  /* ------------------------- events ------------------------- */
  document.addEventListener('click', (e) => {
    const toggle = e.target.closest('[data-lang-toggle]');
    if (toggle) {
      e.preventDefault();
      const next = state.lang === 'ar' ? 'en' : 'ar';
      // The strategy document uses the legacy i18n engine for its long-form copy.
      // Run it first, then let the shared runtime refresh header/footer/bar.
      if (window.MH_I18N && document.body.dataset.strategy) {
        try { window.MH_I18N.set(next); } catch (err) { console.error(err); }
      }
      applyLangAttrs(next);
      renderPage();
      return;
    }
    const copyBtn = e.target.closest('[data-copy]');
    if (copyBtn) { copyText(copyBtn.dataset.copy, copyBtn.dataset.copyMsg); return; }
    const lightboxTrigger = e.target.closest('[data-lightbox]');
    if (lightboxTrigger) { openLightbox(lightboxTrigger); return; }
    const chip = e.target.closest('.filter-chip');
    if (chip) { applyWorkFilter(chip.dataset.filter); return; }
  });

  /* ------------------------- boot ------------------------- */
  async function boot() {
    const initial = readInitialLang();
    applyLangAttrs(initial);
    try {
      const res = await fetch('data/portfolio.json', { cache: 'no-cache' });
      if (!res.ok) throw new Error('Failed to load portfolio data');
      state.data = await res.json();
      const f = new URLSearchParams(window.location.search).get('filter');
      if (f && ['all', 'strategy', 'ads', 'reels', 'copy'].includes(f)) state.filter = f;
    } catch (err) {
      console.error(err);
      const main = $('main');
      if (main) main.innerHTML = '<div class="container section"><p>Unable to load portfolio data.</p></div>';
      return;
    }
    initHeader();
    // expose a small API for pages that need it
    window.MH = { state, t, loc, toast, copyText };
    renderPage();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
