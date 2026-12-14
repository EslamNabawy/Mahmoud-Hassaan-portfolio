/* ============================================================
   Mahmoud Hassaan — Portfolio
   Content layer: all project data + contact info.
   Image paths are relative to the project root.
   ------------------------------------------------------------
   PROJECTS      -> used by index.html (cards + slide-over drawer)
   ============================================================ */

const SITE = {
  name: "Mahmoud Ahmed Hassaan",
  title: "Digital Marketing Specialist · Content Creator · Media Buyer",
  location: "Ain Shams, Cairo, Egypt",
  email: "mahmoudhassaan910@gmail.com",
  phone: "+20 155 602 7091",
  phoneRaw: "+201556027091",
  whatsapp: "https://wa.me/201556027091",
  linkedin: "https://www.linkedin.com/in/mahmoud-hassaan-38088744b",
  canvaPortfolio: "https://canva.link/6stci5jmsehy8o2",
  cv: "assets/cv/Mahmoud_Hassaan_CV.pdf",
  portraitHero: "assets/images/portraits/mahmoud-hero.webp",
  portraitTransparent: "assets/images/portraits/mahmoud-transparent.webp",
};

/* Image shortcuts */
const IMG = {
  sakan: "assets/images/clients/sakan-al-mehan/",
  behappy: "assets/images/clients/be-happy/",
  perdetex: "assets/images/clients/perde-tex/",
  w: "assets/images/work/",
};

/* ============================================================
   PROJECTS — index.html drawer content
   ============================================================ */
const PROJECTS = {
  sakan: {
    title: "Sakan Al-Mehan Al-Tebya (سكن المهن الطبية)",
    industry: "Real Estate for Doctors · Real Client",
    overview: "Egyptian real estate brand specializing in housing and medical clinics exclusively for doctors, with an office inside the Doctors Syndicate. Delivered full social media strategy, logo design (stethoscope + building emblem), social designs, and 4 Facebook Ad campaigns.",
    strategyUrl: "https://canva.link/otjud02321nslgy",
    strategyPage: "sakan-strategy.html",
    images: [
      { src: IMG.sakan + "sakan_al_mehan_al_tebya_logo.webp", caption: "Designed Brand Logo" },
      { src: IMG.sakan + "sakan_al_mehan_al_tebya_design_01_cover_banner.webp", caption: "Cover Banner Design" },
      { src: IMG.sakan + "sakan_al_mehan_al_tebya_design_02_social_post.webp", caption: "Social Media Post Design" },
      { src: IMG.sakan + "sakan_al_mehan_al_tebya_reel_01_building_exterior.webp", caption: "Reel 01: Building Exterior" },
      { src: IMG.sakan + "sakan_al_mehan_al_tebya_reel_02_medical_clinics.webp", caption: "Reel 02: Medical Clinics" },
      { src: IMG.sakan + "sakan_al_mehan_al_tebya_fb_ad_01_handover_tour.webp", caption: "FB Ad 01: Delivered Project Handover Tour" },
      { src: IMG.sakan + "sakan_al_mehan_al_tebya_fb_ad_02_north_coast_sidi_heneish.webp", caption: "FB Ad 02: North Coast — Sidi Heneish" },
      { src: IMG.sakan + "sakan_al_mehan_al_tebya_fb_ad_03_north_coast_chalet.webp", caption: "FB Ad 03: North Coast Sea-View Chalets" },
      { src: IMG.sakan + "sakan_al_mehan_al_tebya_fb_ad_04_fifth_settlement_clinics.webp", caption: "FB Ad 04: Fifth Settlement Medical Clinics" }
    ],
    highlightsTitle: "Facebook Ad Campaigns (Live Samples)",
    highlights: [
      "1. Delivered Project Handover Tour — Video tour inside a delivered residential project highlighting finishing quality.",
      "2. North Coast (Sidi Heneish) — 310,000 EGP down payment, up to 8 years interest-free, 91% lagoons/services, 700m beachfront.",
      "3. North Coast Sea-View Chalets — Starting from 960,000 EGP, 10% down payment, 10% doctors discount + 2026 & 2027 summer stays.",
      "4. Fifth Settlement Medical Clinics — Next to Air Force Specialized Hospital, from 3.5M EGP, 5% down, 1.5-year delivery."
    ]
  },

  behappy: {
    title: "Be Happy Aesthetic Clinic",
    industry: "Medical Aesthetics & Skincare · Real Client",
    overview: "Aesthetic clinic with branches in Mohandessin, Sheikh Zayed, and New Cairo. Built the complete social media strategy (market research, personas, content plan, ad plan) and promotional campaign design for Alleger Skin Booster.",
    strategyUrl: "https://canva.link/cjn0dy1isuciw3z",
    images: [
      { src: IMG.behappy + "be_happy_aesthetic_clinic_logo.webp", caption: "Clinic Brand Logo" },
      { src: IMG.behappy + "be_happy_aesthetic_clinic_design_skin_booster_offer.webp", caption: "Alleger Skin Booster — 50% Offer Design" }
    ],
    highlightsTitle: "Campaign Highlights",
    highlights: [
      "Promoted instant glow, skin rejuvenation, deep hydration, and instant lifting with before-and-after visuals.",
      "Anchored conversion around a limited-time 50% discount offer across 3 Greater Cairo branches."
    ]
  },

  perdetex: {
    title: "Perde Tex (للستائر السورية)",
    industry: "Home Decor / Syrian Curtains · Real Client",
    overview: "Curtains and home textiles brand. Developed a tailored social media strategy covering content pillars, visual direction, and paid advertising approach.",
    strategyUrl: "https://canva.link/4zu8enjqh02q3v6",
    images: [
      { src: IMG.perdetex + "perde_tex_logo.webp", caption: "Perde Tex Brand Logo" }
    ],
    highlightsTitle: "Scope Delivered",
    highlights: [
      "Audience & competitor positioning for Syrian curtains in the Egyptian market.",
      "Content calendar structure and Meta Ads funnel recommendations."
    ]
  },

  nepit: {
    title: "Nepit Restaurant & Bakery",
    industry: "Food & Beverage · Gardenia City Mall",
    overview: "Egyptian restaurant and bakery brand specializing in sourdough, fresh baked goods, coffee, pizza, and pasta. Produced reels and multi-funnel copywriting.",
    images: [
      { src: IMG.w + "nepit/nepit_reel_01_coffee_croissant.webp", caption: "Reel 01: Coffee & Croissant" },
      { src: IMG.w + "nepit/nepit_reel_02_bakery_pizza.webp", caption: "Reel 02: Bakery & Pizza" },
      { src: IMG.w + "nepit/nepit_logo.webp", caption: "Nepit Brand Logo" }
    ],
    funnelTabs: {
      Awareness: "Freshly Baked Daily (Reels): \"There's a scent that stops you in your tracks and makes you search for its source—that's the smell of bread coming straight out of the oven at Nepit. Every day starts fresh with new dough and natural butter so you only eat today's bread.\"",
      Engagement: "What Your Breakfast Says About You (Carousel): Slide 1: What does your breakfast say about you? | Plain Croissant + Coffee = Chill vibes | Cheese Pate = Practical | Cinnabon = Self-treat | CTA: Tag your friends; top-liked comment wins a free coffee & croissant!",
      Sales: "Buy 3, Get the 4th Free (Design): \"Take what you love, the next one is on us. Order 3 items from Nepit and get the 4th free of your choice. Today's offer only while supplies last. Order now!\""
    }
  },

  stereo: {
    title: "Stereo Restaurant & Café",
    industry: "Hospitality · Est. 2011",
    overview: "Egyptian restaurant and café brand focused on quality dining, safety, comfort, and premium service. Produced vertical reels highlighting the Tanta Club branch and Jumbo Grill dishes.",
    images: [
      { src: IMG.w + "stereo/stereo_restaurant_cafe_reel_01_tanta_branch.webp", caption: "Reel 01: Tanta Branch" },
      { src: IMG.w + "stereo/stereo_restaurant_cafe_reel_02_jumbo_grill.webp", caption: "Reel 02: Jumbo Grill" },
      { src: IMG.w + "stereo/stereo_restaurant_cafe_logo.webp", caption: "Stereo Brand Logo" }
    ],
    highlightsTitle: "Production Focus",
    highlights: [
      "Fast-paced vertical video editing tailored for Instagram Reels and TikTok.",
      "Highlighted atmosphere, branch experience, and signature grill platters."
    ]
  },

  shutny: {
    title: "Shutny Modest Fashion",
    industry: "Modest Fashion / Abayas",
    overview: "Full-funnel social media copywriting (6 posts across Awareness, Engagement, and Sales) crafted using Hook / Body / CTA structure.",
    images: [
      { src: IMG.w + "shutny/shutny_logo.webp", caption: "Shutny Brand Mark" }
    ],
    funnelTabs: {
      Awareness: "Day-to-Night Versatility: \"Imagine an abaya that fits both your morning errands and evening outings. Switch up your bag, shoes, and accessories, and get multiple looks from one piece.\"\n\nCraftsmanship: \"Sometimes the smallest detail is what transforms the entire look—soft fabric, fine embroidery, and graceful drape in motion.\"",
      Engagement: "Outfit Poll: \"Have an outing this week? Vote for your favorite look—Soft Minimalist or Distinctive Details?\"\n\nColor Preference: \"Are you Team Black or Team Colors (brown & beige)? Comment BLACK or COLORS!\"",
      Sales: "Umrah Box: \"Preparing for Umrah? Get a curated set designed for your journey—a practical abaya and thoughtful details to pack with ease. Order now.\"\n\nSuede Abaya with Shawl: \"One abaya... endless ways to style it! Order now from Shutny.\""
    }
  },

  buffalo: {
    title: "Buffalo Burger — Breakfast Campaign",
    industry: "Fast Food / QSR · Ad Design",
    overview: "Social media promotional ad design for Buffalo Burger's breakfast sandwich campaign, built around bold morning typography, product-forward food photography, and a clear hotline CTA (19914).",
    images: [
      { src: IMG.w + "buffalo-burger/buffalo_burger_design_breakfast_ad.webp", caption: "Breakfast Ad Design (Made for Bold Mornings)" },
      { src: IMG.w + "buffalo-burger/buffalo_burger_logo.webp", caption: "Buffalo Burger Brand Mark" }
    ],
    highlightsTitle: "Campaign Focus",
    highlights: [
      "Headline: \"Made for Bold Mornings\" with high-contrast orange backdrop and product focus.",
      "Direct response CTA: \"Order Now — Call Us On: 19914\"."
    ]
  },

  cilantro: {
    title: "Cilantro — Morning Offer Campaign",
    industry: "Café & Coffeehouse · Ad Design",
    overview: "Promotional social media ad design for Cilantro's morning discount campaign, highlighting iced coffee, frappes, and refreshers during the 7 AM – 11 AM window.",
    images: [
      { src: IMG.w + "cilantro/cilantro_design_morning_offer_ad.webp", caption: "Morning Offer Ad Design (25% Off)" },
      { src: IMG.w + "cilantro/cilantro_logo.webp", caption: "Cilantro Brand Logo" }
    ],
    highlightsTitle: "Campaign Focus",
    highlights: [
      "Headline: \"Mornings Just Got Cooler\" paired with a 25% Off callout badge.",
      "Time-boxed offer (7 AM to 11 AM) on select frappes, iced coffee, and refreshers."
    ]
  },

  cataloug: {
    title: "Cataloug Home Furniture",
    industry: "Furniture Manufacturing · 6th of October",
    overview: "Reels production and 3-stage funnel copywriting addressing customer objections around buying bedrooms and kitchens online.",
    images: [
      { src: IMG.w + "cataloug/cataloug_reel_01_customer_feedback.webp", caption: "Reel 01: Customer Feedback" },
      { src: IMG.w + "cataloug/cataloug_reel_02_furniture_pricing.webp", caption: "Reel 02: Furniture Pricing" },
      { src: IMG.w + "cataloug/cataloug_logo.webp", caption: "Cataloug Brand Mark" }
    ],
    funnelTabs: {
      Awareness: "Traditional Shopping vs. Cataloug (Reels): \"Do you really need to visit 10 stores just to buy a bedroom set? Browse from home—materials are clearly listed and dimensions are exact, with zero haggling.\"",
      Engagement: "Overcoming Online Furniture Fears (Carousel): Addressed the top 3 fears: (1) Fixed catalog prices, (2) Moisture-resistant MDF + exact dimension guarantee, (3) 1-hour mess-free installation + punctual delivery.",
      Sales: "Cash on Delivery & Warranty (Design): \"Pay only a small booking deposit and the rest on delivery. Inspect the room piece by piece, verify every detail, then pay—backed by a wood & hinges warranty.\""
    }
  },

  scripts: {
    title: "Reel Scripts & Shooting Plans",
    industry: "Elina Fashion & General Cafés",
    overview: "Structured Hook / Body / CTA scripts paired with shot-by-shot camera and visual direction.",
    images: [
      { src: IMG.w + "elina-fashion/elina_fashion_reel_01_outdoor.webp", caption: "Elina Fashion — Outdoor Reel" },
      { src: IMG.w + "elina-fashion/elina_fashion_reel_02_fabric_outfit.webp", caption: "Elina Fashion — Fabric & Outfit" },
      { src: IMG.w + "elina-fashion/elina_fashion_logo.webp", caption: "Elina Fashion Brand Mark" }
    ],
    funnelTabs: {
      Awareness: "Elina Fashion Hook: \"Got a long day ahead and need a look that stays chic all day?\" (Visual: Girl sitting with coffee, smiling at camera) -> Body: Movement shots showing fabric flow + close-up packing bag essentials -> CTA: \"The entire look is available at the Elina branch.\"",
      Engagement: "General Cafés Hook: \"There are places you go just to eat... and places you go to live the vibes.\" -> Body: Espresso grinding, latte art zoom, fork cutting dish, friends laughing with phones face-down -> CTA: \"Ready to live the vibes yourself? We're waiting for you.\"",
      Sales: "Production Checklist: Every script pairs spoken voiceover with explicit B-roll cues (macro texture shots, lifestyle pacing, and storefront/logo end-cards) for rapid on-site shooting."
    }
  },

  capixy: {
    title: "Capixy",
    industry: "Haircare & Cosmetics · Portfolio Task Brand",
    overview: "Brand and campaign task featured in Mahmoud Hassaan's social media & marketing portfolio.",
    images: [
      { src: IMG.w + "capixy/capixy_logo.webp", caption: "Capixy Brand Logo" }
    ],
    highlightsTitle: "Portfolio Task Scope",
    highlights: [
      "Social media content ideation, product positioning, and campaign creative direction."
    ]
  },

  firstvoc: {
    title: "First Voc",
    industry: "Education & Training · Portfolio Task Brand",
    overview: "Brand and campaign task featured in Mahmoud Hassaan's social media & marketing portfolio.",
    images: [
      { src: IMG.w + "first-voc/first_voc_logo.webp", caption: "First Voc Brand Logo" }
    ],
    highlightsTitle: "Portfolio Task Scope",
    highlights: [
      "Audience targeting, social media messaging, and conversion-focused campaign concepts."
    ]
  },

  eva: {
    title: "Eva Advanced Care Clinic",
    industry: "Medical & Aesthetic Care · Portfolio Task Brand",
    overview: "Medical clinic brand featured in Mahmoud Hassaan's healthcare marketing portfolio tasks.",
    images: [
      { src: IMG.w + "eva/eva_advanced_care_clinic_logo.webp", caption: "Eva Advanced Care Clinic Logo" }
    ],
    highlightsTitle: "Portfolio Task Scope",
    highlights: [
      "Patient-focused social media positioning, trust-building copy, and clinic offer concepts."
    ]
  },

  glamour: {
    title: "Glamour (Glam Lady)",
    industry: "Beauty & Fashion · Portfolio Task Brand",
    overview: "Beauty and fashion brand featured in Mahmoud Hassaan's social media portfolio tasks.",
    images: [
      { src: IMG.w + "glamour/glamour_glam_lady_logo.webp", caption: "Glamour (Glam Lady) Brand Logo" }
    ],
    highlightsTitle: "Portfolio Task Scope",
    highlights: [
      "Visual identity alignment, seasonal offer framing, and engagement-driven content ideas."
    ]
  }
};

/* Only these projects have a written case-study.html page (case-study.js);
   their cards open it directly instead of the drawer. */
['sakan', 'behappy', 'nepit'].forEach((key) => {
  if (PROJECTS[key]) PROJECTS[key].caseStudy = `case-study.html?project=${key}`;
});
