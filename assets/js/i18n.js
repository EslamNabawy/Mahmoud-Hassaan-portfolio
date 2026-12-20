/* ============================================================
   Mahmoud Hassaan — Arabic localisation engine (EN / AR)
   Dictionary is keyed by the exact English DOM string, so the
   HTML stays untouched and English mode is restored verbatim.
   ------------------------------------------------------------
   Public API (window.MH_I18N):
     lang()      -> 'en' | 'ar'
     set(lang)   -> switch language (persists + dispatches mh:lang)
     t(key)      -> translate a known English string (or return key)
     translate(root) -> translate a dynamically rendered subtree
   ============================================================ */
/* global AR_TEXT, AR_ATTR, PAGE_META_AR */
(function () {
  'use strict';

  /* ---------------------------------------------------------
     Homepage + shared chrome dictionary
     --------------------------------------------------------- */
  const AR_TEXT = {
  "Skip to content": "تخطَّ إلى المحتوى",
  "Mahmoud": "محمود",
  "Mahmoud Hassaan": "محمود حسان",
  "Clients": "العملاء",
  "Work": "الأعمال",
  "Contact": "تواصل",
  "CV": "السيرة",
  "Download CV": "تحميل السيرة",
  "WhatsApp": "واتساب",
  "LinkedIn": "LinkedIn",
  "Mahmoud Ahmed Hassaan": "محمود حسان",
  "Digital Marketing Specialist · Content Creator · Media Buyer": "أخصائي تسويق رقمي · صانع محتوى · ميديا باير",
  "Sakan Al-Mehan Al-Tebya": "سكن المهن الطبية",
  "Nepit Restaurant & Bakery": "مطعم ومخبز Nepit",
  "Sales": "البيع",
  "Engagement": "التفاعل",
  "Awareness": "الوعي",
  "MEDIA BUYER · STRATEGIST": "ميديا باير · استراتيجي",
  "Overview": "نظرة عامة",
  "Hire Me": "اعمل معي",
  "Project Title": "عنوان المشروع",
  "WhatsApp · +20 155 602 7091": "واتساب · <bdi>+20 155 602 7091</bdi>",
  "Let’s Work Together": "لنعمل معًا",
  "Open to full-time Digital Marketing & Media Buying roles in Cairo.": "متاح لفرص عمل بدوام كامل في التسويق الرقمي وشراء الإعلانات بالقاهرة.",
  "Capixy": "Capixy",
  "First Voc": "First Voc",
  "Selected Work": "أعمال مختارة",
  "Open a card for the creative, the copy and the script.": "افتح أي بطاقة لاستعراض التصميم والكوبي والسكريبت.",
  "Ads": "الإعلانات",
  "Reels": "ريلز",
  "Copy & Scripts": "الكوبي والسكريبت",
  "More Brands": "براندات أخرى",
  "4 BRANDS": "4 براندات",
  "Eva Clinic": "عيادة Eva",
  "Glamour": "Glamour",
  "Ain Shams, Cairo": "عين شمس، القاهرة",
  "OPEN TO WORK": "متاح للعمل",
  "Available for Full-Time in Cairo": "متاح للعمل بدوام كامل في القاهرة",
  "PORTFOLIO & CV": "ملف الأعمال والسيرة",
  "Digital Marketing Diploma (Adham Hossam)": "دبلومة التسويق الرقمي (أدهم حسام)",
  "B.A. Social Work — Helwan University": "بكالوريوس الخدمة الاجتماعية — جامعة حلوان",
  "Graphic Design & Motion Diploma": "دبلومة التصميم الجرافيكي والموشن",
  "View Case Studies": "استعرض دراسات الحالة",
  "Client Work": "أعمال العملاء",
  "Open a client to see the brief, the creative and the strategy behind it.": "افتح بطاقة أي عميل لاستعراض ملخص المشروع والأعمال الإبداعية والاستراتيجية المعتمدة فيها.",
  "3 LIVE CLIENTS": "3 عملاء حاليون",
  "Real estate & clinics for doctors · Logo, strategy & 4 FB ads.": "عقارات وعيادات للأطباء · لوجو واستراتيجية و4 إعلانات فيسبوك.",
  "Real Estate · Strategy · FB Ads": "عقارات · استراتيجية · إعلانات فيسبوك",
  "Be Happy Aesthetic Clinic": "عيادة Be Happy للطب التجميلي",
  "3-branch clinic · Social strategy & 50% Skin Booster ad.": "عيادة بـ3 فروع · استراتيجية سوشيال وإعلان خصم 50% على Skin Booster.",
  "Aesthetics · Social Strategy · Ad Design": "طب تجميلي · استراتيجية سوشيال · تصميم إعلانات",
  "Perde Tex (للستائر السورية)": "Perde Tex للستائر السورية",
  "Syrian curtains · Social strategy & ad plan.": "ستائر سورية · استراتيجية سوشيال وخطة إعلانية.",
  "Home Decor · Content Plan · Ad Plan": "ديكور منزلي · خطة محتوى · خطة إعلانية",
  "Skills & Tools": "المهارات والأدوات",
  "Capabilities, ad platforms & tools.": "القدرات ومنصات الإعلان والأدوات.",
  "All": "الكل",
  "Strategy": "الاستراتيجية",
  "Content & Copy": "المحتوى والكتابة",
  "Paid Media": "الإعلانات",
  "Tools": "الأدوات",
  "RESEARCH": "البحث",
  "Social Strategy": "استراتيجية السوشيال ميديا",
  "7Ps & SWOT": "7Ps وSWOT",
  "Market Research": "بحوث السوق",
  "Competitor Analysis": "تحليل المنافسين",
  "Buyer Personas": "شخصيات المشترين",
  "FUNNEL": "مسار التحويل",
  "Content Pillars": "محاور المحتوى",
  "Calendars": "جداول المحتوى",
  "Hook / Body / CTA": "الهوك / المحتوى / CTA",
  "Reel Scripts": "سكريبتات الريلز",
  "Shot Plans": "خطط التصوير",
  "ADS": "الإعلانات",
  "Meta Ads": "إعلانات Meta",
  "TikTok Ads": "إعلانات TikTok",
  "Snapchat Ads": "إعلانات Snapchat",
  "LinkedIn Ads": "إعلانات LinkedIn",
  "A/B Testing": "اختبار A/B",
  "STACK": "الأدوات",
  "Canva": "Canva",
  "Photoshop": "Photoshop",
  "Illustrator": "Illustrator",
  "CapCut": "CapCut",
  "VN": "VN",
  "Premiere Pro": "Premiere Pro",
  "After Effects": "After Effects",
  "Moho": "Moho",
  "Ad Designs": "تصاميم الإعلانات",
  "3 CAMPAIGNS": "3 حملات",
  "AD DESIGN": "تصميم إعلانات",
  "Sakan Al-Mehan Ad Design": "تصميم إعلانات سكن المهن الطبية",
  "Social post & FB ad copy.": "بوست سوشيال وكوبي إعلانات فيسبوك.",
  "Buffalo Burger": "Buffalo Burger",
  "Breakfast campaign ad (19914).": "إعلان حملة الإفطار (<bdi>19914</bdi>).",
  "Cilantro Coffeehouse": "Cilantro للقهوة",
  "25% Off morning promo (7–11 AM).": "عرض صباحي بخصم 25% (<bdi>7–11</bdi> صباحًا).",
  "Reels & Video": "الريلز والفيديو",
  "2 BRANDS · 4 REELS": "براندان · 4 ريلز",
  "REELS + COPY": "ريلز + كوبي",
  "2 Reels + 3 funnel posts · Gardenia City Mall.": "ريلّان + 3 بوستات لمسار التحويل · جاردينيا سيتي مول.",
  "REELS": "ريلز",
  "Stereo Restaurant & Café": "مطعم وكافيه Stereo",
  "Tanta Club branch & Jumbo Grill reels.": "ريلز فرع نادي طنطا ووجبات Jumbo Grill.",
  "3 PROJECTS": "3 مشاريع",
  "6 POSTS": "6 بوستات",
  "Shutny Modest Fashion": "Shutny للأزياء المحتشمة",
  "Awareness, Engagement & Sales funnel copy.": "كوبي مسار التحويل: الوعي والتفاعل والبيع.",
  "FUNNEL COPY": "كوبي مسار التحويل",
  "Cataloug Home Furniture": "Cataloug للأثاث المنزلي",
  "Objection handling & Cash on Delivery copy.": "كوبي معالجة الاعتراضات والدفع عند الاستلام.",
  "REEL SCRIPTS": "سكريبتات ريلز",
  "Elina Fashion & Cafés Scripts": "سكريبتات Elina Fashion والكافيهات",
  "Hook / Body / CTA reel shooting scripts.": "سكريبتات تصوير ريلز ببنية الهوك / المحتوى / CTA.",
  "Strategy Decks": "عروض الاستراتيجية",
  "CANVA DECKS": "عروض Canva",
  "Research frameworks & media plans.": "أطر البحث والخطط الإعلانية.",
  "Social Analysis: Structure 1": "تحليل السوشيال: الهيكل 1",
  "Social Analysis: Structure 2": "تحليل السوشيال: الهيكل 2",
  "Content Strategy & Plan": "استراتيجية المحتوى وخطة النشر",
  "Theoretical Media Buyer": "الميديا باير: الإطار النظري",
  "Media Buying Strategy": "استراتيجية شراء الإعلانات",
  "Learning Next": "المهارات القادمة",
  "ROADMAP": "خارطة الطريق",
  "Upcoming focus areas.": "مجالات التركيز القادمة.",
  "English C1 Proficiency": "إتقان الإنجليزية C1",
  "Photography & Lighting": "التصوير والإضاءة",
  "Advanced Premiere Pro": "المستوى المتقدم في Premiere Pro",
  "Google Ads & SEO": "Google Ads وSEO",
  "AI Automation": "أتمتة الذكاء الاصطناعي",
  "Copied!": "تم النسخ!",
  "Skills": "المهارات",
  "Contact me": "تواصل معي",
  "All work": "كل الأعمال",
  "Role": "الدور",
  "Deliverables": "المخرجات",
  "Audience": "الجمهور",
  "Approach": "المنهج",
  "Previous project": "المشروع السابق",
  "Next project": "المشروع التالي",
  "The reels": "الريلز",
  "2 reels": "ريلّان",
  "The work": "الأعمال",
  "The campaign": "الحملة",
  "Funnel posts": "بوستات مسار التحويل",
  "Awareness to sales": "من الوعي إلى البيع",
  "Copy email": "نسخ البريد",
  "Call": "اتصال",
  "Open to full-time Digital Marketing and Media Buying roles in Cairo.": "متاح لفرص عمل بدوام كامل في التسويق الرقمي وشراء الإعلانات بالقاهرة.",
  "Back to top": "العودة إلى الأعلى",
  "Read the full written strategy": "اقرأ الاستراتيجية المكتوبة كاملة",
  "STRATEGY DOCUMENT": "مستند استراتيجية",
  "Portfolio": "الرئيسية",
  "Case Study": "دراسة الحالة",
  "Strategy Deck": "عرض الاستراتيجية",
  "Deck": "العرض",
  "Real Estate · Real Client Case Study": "عقارات · دراسة حالة عميل حقيقي",
  "A full go-to-market strategy for a real estate brand serving doctors and medical professionals (Class A) across Egypt and the Gulf — built on a physical office inside the Doctors Syndicate and an integrated residential, administrative, commercial, and coastal portfolio.": "استراتيجية متكاملة للدخول إلى السوق لبراند عقاري يخدم الأطباء وأصحاب المهن الطبية من الفئة العليا (Class A) في مصر والخليج — مبنية على مكتب فعلي داخل نقابة الأطباء ومحفظة متكاملة من المشروعات السكنية والإدارية والتجارية والساحلية.",
  "Strategy & Research": "الاستراتيجية والبحث",
  "5 Buyer Personas": "5 شخصيات مشترين",
  "12-Post Calendar": "جدول من 12 بوستًا",
  "8 Content Pillars": "8 محاور محتوى",
  "Contents": "المحتويات",
  "1 · Company Overview": "1 · نظرة عامة على الشركة",
  "2 · Social Presence": "2 · الحضور على السوشيال ميديا",
  "3 · SWOT Analysis": "3 · تحليل SWOT",
  "4 · USP & Edge": "4 · الميزة التنافسية",
  "5 · Brand Strategy": "5 · استراتيجية البراند",
  "6 · Buyer Personas": "6 · شخصيات المشترين",
  "7 · Hashtags & SEO": "7 · الهاشتاجات وكلمات SEO",
  "8 · Content Calendar": "8 · جدول المحتوى",
  "9 · Content Pillars": "9 · محاور المحتوى",
  "10 · Fact-Sheet Framework": "10 · إطار بطاقة المشروع",
  "1 · Company Overview & Services": "1 · نظرة عامة على الشركة وخدماتها",
  "A real estate developer and agency offering an integrated portfolio of": "مطوّر وشركة تسويق عقاري تقدّم محفظة متكاملة من المشروعات",
  "Residential, Administrative, Investment, Commercial, and Coastal": "السكنية والإدارية والاستثمارية والتجارية والساحلية",
  "projects across Egypt's highest-growth urban expansion zones.": "في أكثر مناطق التوسع العمراني نموًا في مصر.",
  "New Administrative Capital": "العاصمة الإدارية الجديدة",
  "Fifth Settlement": "التجمع الخامس",
  "Sheikh Zayed": "الشيخ زايد",
  "6th of October": "6 أكتوبر",
  "North Coast": "الساحل الشمالي",
  "Ain Sokhna": "العين السخنة",
  "The company specifically targets doctors and medical professionals (Class A).": "تستهدف الشركة تحديدًا الأطباء وأصحاب المهن الطبية من الفئة العليا (Class A).",
  "Residential Real Estate": "عقارات سكنية",
  "Administrative Real Estate": "عقارات إدارية",
  "Commercial Real Estate": "عقارات تجارية",
  "Coastal Real Estate": "عقارات ساحلية",
  "2 · Social Media Presence": "2 · الحضور على السوشيال ميديا",
  "Page Categories": "تصنيفات الصفحة",
  "Real Estate Agent": "وكيل عقاري",
  "Commercial Real Estate Agency": "وكالة عقارات تجارية",
  "Real Estate Investment Firm": "شركة استثمار عقاري",
  "About Section Checklist": "قائمة قسم «نبذة عنا»",
  "• Office location": "• موقع المكتب",
  "• Links to every social platform": "• روابط كل منصات التواصل",
  "• Contact phone numbers": "• أرقام التواصل",
  "Bio Options": "خيارات النبذة التعريفية",
  "“With 12 years of experience, the first company in Egypt helping doctors protect and grow their wealth through smart real estate investment.”": "«بخبرة 12 عامًا، أول شركة في مصر تساعد الأطباء على حماية أموالهم وتنميتها عبر استثمار عقاري ذكي.»",
  "“With 12 years of experience, the first company in Egypt specialized in helping doctors protect and grow their wealth through smart real estate investment — Residential | Commercial | Administrative | Coastal.”": "«بخبرة 12 عامًا، أول شركة في مصر متخصصة في مساعدة الأطباء على حماية أموالهم وتنميتها عبر استثمار عقاري ذكي — سكني | تجاري | إداري | ساحلي.»",
  "Strengths": "نقاط القوة",
  "Physical office located inside the": "مكتب فعلي داخل",
  "Doctors Syndicate": "نقابة الأطباء",
  "Integrated portfolio covering every need for doctors.": "محفظة متكاملة تغطي كل احتياجات الأطباء.",
  "Strong perks: discounts, immediate delivery, free finishing.": "مزايا قوية: خصومات، واستلام فوري، وتشطيب مجاني.",
  "Projects in Egypt's strongest growth markets.": "مشروعات في أقوى أسواق النمو في مصر.",
  "Weaknesses": "نقاط الضعف",
  "Difficulty leveraging the Syndicate USP in messaging.": "صعوبة توظيف ميزة نقابة الأطباء في الرسائل التسويقية.",
  "Reliance on developer commissions as primary revenue.": "الاعتماد على عمولات المطوّرين كمصدر الإيراد الأساسي.",
  "No company-owned projects — limited pricing control.": "لا توجد مشروعات مملوكة للشركة — تحكّم محدود في الأسعار.",
  "Long decision cycle requiring continuous follow-up.": "دورة قرار طويلة تتطلب متابعة مستمرة.",
  "Developer delays directly impact reputation.": "تأخيرات المطوّرين تؤثر مباشرة على السمعة.",
  "Low investment awareness among some doctors.": "ضعف الوعي الاستثماري لدى بعض الأطباء.",
  "Opportunities": "الفرص",
  "No direct competitor offers a complete doctor-focused portfolio — a clear gap.": "لا يوجد منافس مباشر يقدّم محفظة متكاملة موجّهة للأطباء — فجوة واضحة في السوق.",
  "Lower interest rates push capital from bank certificates into real estate.": "انخفاض أسعار الفائدة يدفع رؤوس الأموال من شهادات البنوك إلى العقار.",
  "Attending medical events and conferences.": "حضور الفعاليات والمؤتمرات الطبية.",
  "Partnerships with hospitals, suppliers & pharma to sponsor events.": "شراكات مع المستشفيات والموردين وشركات الأدوية لرعاية الفعاليات.",
  "Threats": "التهديدات",
  "Slowing price appreciation (41.9% → 13.25%) lengthens decisions.": "تباطؤ ارتفاع الأسعار (41.9% ← 13.25%) يطيل دورة القرار.",
  "Rising construction & material costs reduce discounts.": "ارتفاع تكاليف البناء والمواد يقلّص الخصومات.",
  "Potential interest-rate or inflation increases.": "احتمال رفع أسعار الفائدة أو التضخم.",
  "New mortgage/tax regulations affecting the market.": "لوائح جديدة للتمويل العقاري أو الضرائب تؤثر على السوق.",
  "Developer reputation risks on delivery delays.": "مخاطر سمعة المطوّر بسبب تأخير التسليم.",
  "4 · Competitive Edge & USP": "4 · الميزة التنافسية وعرض البيع الفريد",
  "Competitive Edge": "الميزة التنافسية",
  "Complimentary Finishing · تشطيب هدية": "تشطيب مجاني (هدية)",
  "Exclusive Discounts · خصومات": "خصومات حصرية",
  "Immediate Delivery · استلام فوري": "استلام فوري",
  "Unique Selling Proposition": "عرض البيع الفريد (USP)",
  "Official partnership with the Doctors Syndicate": "شراكة رسمية مع نقابة الأطباء",
  "A physical office inside the Doctors Syndicate — trust no general agency can claim.": "مكتب فعلي داخل نقابة الأطباء — ثقة لا تستطيع أي وكالة عامة ادّعاءها.",
  "Brand Positioning": "تمركز البراند",
  "“For Class A doctors and medical professionals seeking a real estate investment worthy of their status and hard work, we are the real estate developer/advisor offering an integrated portfolio built on trust and clear numbers — because we understand their time is valuable and their decisions are driven by logic, not ads.”": "«للأطباء وأصحاب المهن الطبية من الفئة العليا (Class A) الباحثين عن استثمار عقاري يليق بمكانتهم وتعبهم، نحن المطوّر والمستشار العقاري الذي يقدّم محفظة متكاملة مبنية على الثقة والأرقام الواضحة — لأننا ندرك أن وقتهم ثمين وأن قراراتهم يحكمها المنطق لا الإعلانات.»",
  "Reasons to Believe": "أسباب تدفعك للثقة",
  "Proven track record & years of experience.": "سجل نجاح مثبت وسنوات من الخبرة.",
  "Trusted partnerships (banks, medical conferences).": "شراكات موثوقة (بنوك ومؤتمرات طبية).",
  "Authentic client testimonials from real doctors.": "شهادات عملاء حقيقية من أطباء فعليين.",
  "Transparent ROI numbers, no exaggeration.": "أرقام عائد واضحة وشفافة بلا مبالغة.",
  "Clear medical specialization.": "تخصص طبي واضح.",
  "Brand Personality": "شخصية البراند",
  "A": "مستشار",
  "calm, confident investment advisor": "استثماري هادئ وواثق",
  "— never a pushy salesperson.": "— وليس مندوب بيع ملحًّا أبدًا.",
  "Calm tone, zero exaggeration, verifiable numbers.": "نبرة هادئة، صفر مبالغة، أرقام قابلة للتحقق.",
  "Clean design, accurate terminology, no clickbait.": "تصميم نظيف ومصطلحات دقيقة بلا عناوين مثيرة.",
  "Genuine understanding of a doctor's workload.": "فهم حقيقي لضغط العمل اليومي للطبيب.",
  "Visual Identity Guide": "دليل الهوية البصرية",
  "Primary Navy": "الأزرق الكحلي الأساسي",
  "Gold": "الذهبي",
  "Light Gold / Cream": "الذهبي الفاتح / الكريمي",
  "Charcoal Gray": "الرمادي الفحمي",
  "(5 profiles)": "(5 نماذج)",
  "1 · Prof. Dr. Khaled El-Masry": "1 · أ.د. خالد المصري",
  "Professor of Surgery & Senior Consultant · Age 58 · ~250,000 EGP/mo · Nasr City": "أستاذ جراحة واستشاري أول · 58 عامًا · نحو 250,000 جنيه شهريًا · مدينة نصر",
  "Best: personal outreach": "الأفضل: التواصل الشخصي",
  "North Coast + Sheikh Zayed": "الساحل الشمالي + الشيخ زايد",
  "“A smart investment today... a lasting legacy for tomorrow's generations.”": "«استثمار ذكي اليوم... وإرث باقٍ لأجيال الغد.»",
  "Goals:": "الأهداف:",
  "diversify wealth into value-stable real estate; own a luxury coastal unit; leave a legacy for his children.": "تنويع الثروة في عقارات تحافظ على قيمتها؛ امتلاك وحدة ساحلية فاخرة؛ ترك إرث لأبنائه.",
  "Pain points:": "نقاط الألم:",
  "no time for complex follow-up; sensitive to exaggeration/pressure; requires high privacy.": "لا وقت لديه لمتابعة معقّدة؛ ينفر من المبالغة والضغط؛ يحتاج خصوصية عالية.",
  "Triggers:": "المحفّزات:",
  "private viewing away from crowds; accurate numbers; peer recommendation.": "معاينة خاصة بعيدًا عن الزحام؛ أرقام دقيقة؛ توصية من طبيب زميل.",
  "Objections:": "الاعتراضات:",
  "“I just need accurate numbers and clear credibility.” / “Is there enough privacy?”": "«أحتاج فقط أرقامًا دقيقة ومصداقية واضحة.» / «هل توجد خصوصية كافية؟»",
  "Platforms:": "المنصات:",
  "LinkedIn 5/5 · Instagram 2/5 · Facebook 2/5 · YouTube 2/5 · TikTok 1/5": "LinkedIn 5/5 · Instagram 2/5 · Facebook 2/5 · YouTube 2/5 · TikTok 1/5",
  "Brand values:": "قيم البراند:",
  "credibility & transparency, privacy, luxury finishing, value preservation.": "المصداقية والشفافية، الخصوصية، التشطيبات الفاخرة، الحفاظ على القيمة.",
  "2 · Dr. Sara Youssef": "2 · د. سارة يوسف",
  "Pediatrician & Working Mother · Age 37 · 40–60k EGP/mo · Nasr City (renting)": "طبيبة أطفال وأم عاملة · 37 عامًا · 40–60 ألف جنيه شهريًا · مدينة نصر (مستأجرة)",
  "Best: Facebook & mothers groups": "الأفضل: فيسبوك ومجموعات الأمهات",
  "Sheikh Zayed / 6th of October": "الشيخ زايد / 6 أكتوبر",
  "“I'm looking for a safe, quiet home that gives my children comfort and security... and keeps me close to work and their schools.”": "«أبحث عن منزل آمن وهادئ يمنح أطفالي الراحة والأمان... ويبقيني قريبة من العمل ومدارسهم.»",
  "safe quiet home; proximity to schools & workplace; reduce commute.": "منزل آمن وهادئ؛ القرب من المدارس والعمل؛ تقليل وقت التنقل.",
  "long shifts leave no time for site visits; security concerns; tight budget.": "المناوبات الطويلة لا تترك وقتًا لزيارة المواقع؛ القلق على الأمان؛ ميزانية محدودة.",
  "virtual video tours; proof of compound security; tailored installments.": "جولات فيديو افتراضية؛ إثباتات أمن الكمباوند؛ أنظمة تقسيط مخصصة.",
  "“Is the area truly safe for my kids?” / “Will installments affect education budget?”": "«هل المنطقة آمنة فعلًا لأطفالي؟» / «هل يؤثر التقسيط على ميزانية التعليم؟»",
  "Facebook 5/5 · Instagram 4/5 · YouTube 4/5 · Google Search 4/5 · TikTok 3/5": "Facebook 5/5 · Instagram 4/5 · YouTube 4/5 · Google Search 4/5 · TikTok 3/5",
  "safety & privacy, proximity, authentic reviews, flexible plans, after-sales support.": "الأمان والخصوصية، القرب، تقييمات حقيقية، خطط مرنة، دعم ما بعد البيع.",
  "3 · Dr. Omar El-Sherif": "3 · د. عمر الشريف",
  "Pharmacist & Chain Owner (3 branches) · Age 42 · 150–200k EGP/mo": "صيدلي ومالك سلسلة صيدليات (3 فروع) · 42 عامًا · 150–200 ألف جنيه شهريًا",
  "Best: direct meetings": "الأفضل: الاجتماعات المباشرة",
  "New Capital / Sheikh Zayed": "العاصمة الجديدة / الشيخ زايد",
  "“I think like a business owner before any investment... ROI, location, and financial flexibility are the keys.”": "«أفكر كصاحب عمل قبل أي استثمار... العائد والموقع والمرونة المالية هي المفاتيح.»",
  "build a parallel property portfolio; open a 4th pharmacy; secure children's future.": "بناء محفظة عقارية موازية؛ افتتاح صيدلية رابعة؛ تأمين مستقبل الأبناء.",
  "compares ROI vs. business; cautious of long commitments; needs accurate data.": "يقارن العائد بالعائد التجاري؛ حذر من الالتزامات الطويلة؛ يحتاج بيانات دقيقة.",
  "ROI comparison proposal; commercial unit in high-density area; cash discount.": "مقترح مقارنة عائد؛ وحدة تجارية في منطقة عالية الكثافة؛ خصم كاش.",
  "“What will the exact annual ROI be?” / “Will this impact liquidity?”": "«ما هو العائد السنوي الدقيق؟» / «هل يؤثر ذلك على السيولة؟»",
  "LinkedIn 5/5 · Google Search 5/5 · Facebook 4/5 · WhatsApp 4/5 · YouTube 3/5": "LinkedIn 5/5 · Google Search 5/5 · Facebook 4/5 · WhatsApp 4/5 · YouTube 3/5",
  "transparent numbers, real ROI, high-growth locations, flexible terms.": "أرقام شفافة، عائد حقيقي، مواقع عالية النمو، شروط مرنة.",
  "4 · Dr. Hany Ramzy": "4 · د. هاني رمزي",
  "Expat Physician in the Gulf (Saudi Arabia) · Age 45 · Family in Egypt": "طبيب مغترب في الخليج (السعودية) · 45 عامًا · أسرته في مصر",
  "Best: WhatsApp & video calls": "الأفضل: واتساب ومكالمات الفيديو",
  "New Capital / Fifth Settlement + North Coast": "العاصمة الجديدة / التجمع الخامس + الساحل الشمالي",
  "“I'm looking for a safe investment that preserves the value of my hard-currency savings and secures my family's future in Egypt.”": "«أبحث عن استثمار آمن يحافظ على قيمة مدخراتي بالعملة الصعبة ويؤمّن مستقبل أسرتي في مصر.»",
  "secure Egyptian asset; family future; personal-use unit during visits.": "أصل مصري آمن؛ مستقبل الأسرة؛ وحدة للاستخدام الشخصي أثناء الزيارات.",
  "can't attend visits; fears unserious developers; needs a trusted representative.": "لا يستطيع حضور المعاينات؛ يخشى المطوّرين غير الجادّين؛ يحتاج ممثلًا موثوقًا.",
  "FX/bank transfer options; 100% remote service (Power of Attorney, video reports); peer referral.": "خيارات التحويل بالعملة الأجنبية أو البنكي؛ خدمة عن بُعد 100% (توكيل، تقارير فيديو)؛ توصية من زملائه.",
  "“Can I track everything remotely?” / “Are transfers and legal procedures clear?”": "«هل يمكنني متابعة كل شيء عن بُعد؟» / «هل التحويلات والإجراءات القانونية واضحة؟»",
  "WhatsApp 5/5 · Google Search 5/5 · YouTube 4/5 · LinkedIn 4/5 · Facebook 2/5": "WhatsApp 5/5 · Google Search 5/5 · YouTube 4/5 · LinkedIn 4/5 · Facebook 2/5",
  "trust, expat experience, clear legal process, periodic reporting.": "الثقة، خبرة التعامل مع المغتربين، إجراءات قانونية واضحة، تقارير دورية.",
  "5 · Dr. Lubna Hassan": "5 · د. لبنى حسن",
  "Veterinarian & Clinic Owner-to-Be · Age 31 · 35–50k EGP/mo · Sheikh Zayed": "طبيبة بيطرية ومقبلة على افتتاح عيادتها · 31 عامًا · 35–50 ألف جنيه شهريًا · الشيخ زايد",
  "Best: Instagram (education)": "الأفضل: Instagram (المحتوى التعليمي)",
  "“I'm looking for an opportunity to launch my own clinic with confidence and make a safe, small investment that guarantees a stable start to my new life.”": "«أبحث عن فرصة لأفتتح عيادتي بثقة وأستثمر مبلغًا صغيرًا وآمنًا يضمن لي بداية مستقرة لحياتي الجديدة.»",
  "open first private clinic; small investment before marriage; aligned location.": "افتتاح أول عيادة خاصة؛ استثمار صغير قبل الزواج؛ موقع مناسب.",
  "limited budget; no legal/contractual experience; anxiety about big commitments.": "ميزانية محدودة؛ لا خبرة قانونية أو تعاقدية؛ قلق من الالتزامات الكبيرة.",
  "small clinic spaces; low down payment; free first-time-buyer consultation.": "مساحات عيادات صغيرة؛ مقدم منخفض؛ استشارة مجانية للمشترين لأول مرة.",
  "“Will this space fit a vet clinic?” / “What legal obligations should I know?”": "«هل تناسب هذه المساحة عيادة بيطرية؟» / «ما الالتزامات القانونية التي يجب أن أعرفها؟»",
  "Instagram 5/5 · Google Search 5/5 · Facebook 4/5 · WhatsApp 4/5 · YouTube 3/5": "Instagram 5/5 · Google Search 5/5 · Facebook 4/5 · WhatsApp 4/5 · YouTube 3/5",
  "clear info, trust, step-by-step support, budget-friendly, flexible plans.": "معلومات واضحة، ثقة، دعم خطوة بخطوة، مناسب للميزانية، خطط مرنة.",
  "7 · Hashtags & SEO Keywords": "7 · الهاشتاجات وكلمات SEO",
  "Hashtags": "الهاشتاجات",
  "Target Keywords": "الكلمات المفتاحية المستهدفة",
  "Real estate investment in Egypt": "الاستثمار العقاري في مصر",
  "Investment for doctors": "استثمار للأطباء",
  "Best real estate developer in Egypt": "أفضل مطوّر عقاري في مصر",
  "Best real estate investment 2026": "أفضل استثمار عقاري 2026",
  "Real estate vs. bank investment": "العقار مقابل الاستثمار البنكي",
  "ROI on real estate": "العائد على العقار",
  "Investment apartment with monthly return": "شقة استثمارية بعائد شهري",
  "Interest-free real estate installments": "تقسيط عقاري بدون فوائد",
  "Apartments for sale with installments": "شقق للبيع بالتقسيط",
  "Luxury residential compound": "كمباوند سكني فاخر",
  "Clinics for sale / near a hospital": "عيادات للبيع / بالقرب من مستشفى",
  "Best location for a private clinic": "أفضل موقع لعيادة خاصة",
  "Administrative offices for sale": "مكاتب إدارية للبيع",
  "Commercial units for sale": "وحدات تجارية للبيع",
  "North Coast chalets for sale": "شاليهات الساحل الشمالي للبيع",
  "Price per meter in [Project]": "سعر المتر في [المشروع]",
  "(12 planned posts)": "(12 بوستًا مخططًا)",
  "Platforms": "المنصات",
  "FB / IG / TikTok": "FB / IG / TikTok",
  "Content idea": "فكرة المحتوى",
  "New Capital project, lowest 7% loading ratio": "مشروع العاصمة الجديدة بأقل نسبة تحميل 7%",
  "Hook / tone": "الهوك / النبرة",
  "“Why do doctors choose our New Capital project before any other new city?”": "«لماذا يختار الأطباء مشروعنا في العاصمة الجديدة قبل أي مدينة أخرى؟»",
  "Visual": "الشكل البصري",
  "Design / Reel": "تصميم / ريل",
  "Poll on next-property priorities": "استطلاع عن أولويات العقار القادم",
  "“What's the #1 thing you look for? (Location / ROI / Design)”": "«ما أهم شيء تبحث عنه؟ (الموقع / العائد / التصميم)»",
  "Design": "تصميم",
  "North Coast (South of the Road) features": "مزايا مشروع الساحل الشمالي (جنوب الطريق)",
  "“A sea-view chalet... with interest-free installments. Why wait?”": "«شاليه بإطلالة بحرية... وتقسيط بدون فوائد. لماذا الانتظار؟»",
  "Old Sheikh Zayed compound features": "مزايا كمباوند الشيخ زايد القديم",
  "“After years of hard work... your address should reflect the status you've earned.”": "«بعد سنوات من العمل الشاق... يجب أن يعكس عنوانك المكانة التي استحققتها.»",
  "North Coast (King Mariout Lake)": "الساحل الشمالي (بحيرة الملك مريوط)",
  "“Owning a chalet now starts from just 8,000 EGP/month.”": "«امتلاك شاليه يبدأ الآن من 8,000 جنيه شهريًا فقط.»",
  "Awareness / Engagement": "الوعي / التفاعل",
  "Shift from active income to investment streams": "الانتقال من الدخل النشط إلى مصادر الدخل الاستثماري",
  "“Your work income is growing... now it's time to make your money work for you.”": "«دخلك من عملك ينمو... والآن حان وقت أن يعمل مالك من أجلك.»",
  "Company history, delivered projects, bank partnerships": "تاريخ الشركة، المشروعات المُسلَّمة، الشراكات البنكية",
  "“Why do so many doctors trust [Company] with their investments?”": "«لماذا يثق كل هؤلاء الأطباء بـ[الشركة] في استثماراتهم؟»",
  "Education": "التثقيف",
  "Real estate vs. bank certificates": "العقار مقابل شهادات البنوك",
  "“Torn between a bank certificate and commercial/admin real estate?”": "«متردد بين شهادة بنكية والعقار التجاري أو الإداري؟»",
  "Reel": "ريل",
  "Awareness / Sales": "الوعي / البيع",
  "Walkthrough of a delivered project": "جولة داخل مشروع مُسلَّم",
  "“See the handover quality yourself.”": "«شاهد جودة التسليم بنفسك.»",
  "Reel (trending audio)": "ريل (صوت تريند)",
  "Portfolio diversity education": "تعريف بتنوّع المحفظة العقارية",
  "“From your clinic... to your chalet and investment. Every doctor's need in one place.”": "«من عيادتك... إلى شاليهك واستثمارك. كل ما يحتاجه الطبيب في مكان واحد.»",
  "Carousel": "كاروسيل",
  "Compound views & green landscapes": "إطلالات الكمباوند والمساحات الخضراء",
  "“You care for others' health... it's time to care for your own comfort.”": "«أنت ترعى صحة الآخرين... وحان وقت الاهتمام براحتك أنت.»",
  "Sidi Heneish (North Coast) features": "مزايا سيدي حنيش (الساحل الشمالي)",
  "“Doctor, dentist, pharmacist, or vet—still deciding where to spend next summer?”": "«طبيب بشري، طبيب أسنان، صيدلي، أم بيطري — ما زلت تختار أين تقضي صيفك القادم؟»",
  "Objective": "الهدف",
  "Content Idea": "فكرة المحتوى",
  "Hook / Tone": "الهوك / النبرة",
  "(8 pillars)": "(8 محاور)",
  "1 · Brand Awareness": "1 · الوعي بالبراند",
  "Objective:": "الهدف:",
  "introduce the company to first-time doctor visitors.": "تعريف الشركة بالأطباء الذين يزورون الصفحة لأول مرة.",
  "KPIs: Reach · Impressions · Video Views · Profile Visits · Followers": "المؤشرات: الوصول · مرات الظهور · مشاهدات الفيديو · زيارات الملف · المتابعون",
  "2 · Brand Trust / Positioning": "2 · الثقة في البراند / التمركز",
  "prove experience and credibility.": "إثبات الخبرة والمصداقية.",
  "KPIs: Saves · Shares · Completion Rate · Engagement": "المؤشرات: الحفظ · المشاركات · نسبة إكمال المشاهدة · التفاعل",
  "3 · Real Estate Education": "3 · التثقيف العقاري",
  "Teach doctors": "تعليم الأطباء",
  "how": "كيف",
  "to buy smartly before “buy this project”.": "يشترون بذكاء قبل «اشترِ هذا المشروع».",
  "KPIs: Saves · Shares · Comments · Watch Time": "المؤشرات: الحفظ · المشاركات · التعليقات · مدة المشاهدة",
  "4 · Market Intelligence": "4 · رؤى السوق",
  "Become a trusted advisor & reference guide, not just a seller.": "أن نصبح مستشارًا موثوقًا ومرجعًا للمعلومة، لا مجرد بائع.",
  "KPIs: Saves · Shares · Profile Visits · Engagement": "المؤشرات: الحفظ · المشاركات · زيارات الملف · التفاعل",
  "5 · Doctor-Specific Content": "5 · محتوى مخصص للأطباء",
  "Show deep understanding of doctors' lifestyle and needs.": "إظهار فهم عميق لنمط حياة الأطباء واحتياجاتهم.",
  "KPIs: Engagement · Shares · Qualified Leads": "المؤشرات: التفاعل · المشاركات · العملاء المحتملون المؤهلون",
  "6 · Properties": "6 · المشروعات العقارية",
  "Showcase units while respecting doctors' schedules.": "عرض الوحدات مع مراعاة جداول الأطباء المزدحمة.",
  "KPIs: Leads · WhatsApp Clicks · Cost Per Lead": "المؤشرات: العملاء المحتملون · نقرات واتساب · تكلفة العميل المحتمل",
  "7 · Objections & Pain Points": "7 · الاعتراضات ونقاط الألم",
  "Remove hesitation to accelerate the purchase decision.": "إزالة التردد لتسريع قرار الشراء.",
  "KPIs: Saves · DMs · Leads · Conversion Rate": "المؤشرات: الحفظ · الرسائل المباشرة · العملاء المحتملون · معدل التحويل",
  "8 · Conversion & Sales": "8 · التحويل والبيع",
  "Convert a warm audience into qualified, closed sales.": "تحويل الجمهور المهتم إلى عملاء مؤهلين وصفقات مُتمَّة.",
  "KPIs: Leads · Cost per Qualified Lead · Revenue": "المؤشرات: العملاء المحتملون · تكلفة العميل المؤهل · الإيراد",
  "10 · Project Fact-Sheet Framework": "10 · إطار بطاقة المشروع",
  "A standardized 8-part checklist defining the exact data points extracted for every new project before marketing begins.": "قائمة موحّدة من 8 أجزاء تحدد البيانات الدقيقة التي تُستخرج لكل مشروع جديد قبل بدء التسويق.",
  "1 · Project Overview:": "1 · نظرة عامة على المشروع:",
  "name, developer, type, location, core concept.": "الاسم، المطوّر، النوع، الموقع، الفكرة الأساسية.",
  "2 · Why This Project:": "2 · لماذا هذا المشروع:",
  "key features, main strength, differentiation, fit for a doctor.": "أبرز المزايا، القوة الأساسية، ما يميّزه، ملاءمته للطبيب.",
  "3 · Location:": "3 · الموقع:",
  "site, roads, surroundings, proximity to hospitals & residences.": "الموقع، الطرق، المحيط، القرب من المستشفيات والمساكن.",
  "4 · Featured Units:": "4 · الوحدات المميزة:",
  "area, view, price, down payment, installment, delivery.": "المساحة، الإطلالة، السعر، المقدم، القسط، التسليم.",
  "5 · Payment Plans:": "5 · خطط السداد:",
  "down payment, installment cadence, duration, delivery.": "المقدم، دورية الأقساط، المدة، التسليم.",
  "6 · Investment Analysis:": "6 · تحليل الاستثمار:",
  "expected ROI, rental yield, resale value, risks.": "العائد المتوقع، عائد الإيجار، قيمة إعادة البيع، المخاطر.",
  "7 · Developer:": "7 · المطوّر:",
  "history, previous projects, execution track record.": "التاريخ، المشروعات السابقة، سجل التنفيذ.",
  "8 · Services & Facilities:": "8 · الخدمات والمرافق:",
  "utilities, parking, security, club, commercial, medical, landscapes.": "المرافق، الجراجات، الأمن، النادي، التجاري، الطبي، المساحات الخضراء.",
  "Explore the delivered work": "استعرض الأعمال المُسلَّمة",
  "See the logo, banner designs, and 4 live Facebook ad campaigns behind this strategy.": "شاهد اللوجو وتصاميم الغلاف و4 حملات إعلانية فعلية على فيسبوك خلف هذه الاستراتيجية.",
  "Open Case Study": "افتح دراسة الحالة",
  "Back to Portfolio": "العودة إلى ملف الأعمال",
  "Download CV (PDF)": "تحميل السيرة (PDF)",
  "WhatsApp ·": "واتساب ·",
  "Email copied!": "تم نسخ البريد الإلكتروني!",
  "Phone number copied!": "تم نسخ رقم الهاتف!",
  "Email copied — mahmoudhassaan910@gmail.com": "تم نسخ البريد الإلكتروني — <bdi>mahmoudhassaan910@gmail.com</bdi>",
  "Read Full Case Study": "اقرأ دراسة الحالة كاملة",
  "View Strategy Deck on Canva": "اعرض ملف الاستراتيجية على Canva",
  "Read Full Written Strategy": "اقرأ الاستراتيجية المكتوبة كاملة",
  "Project Assets (Click to zoom)": "أعمال المشروع (اضغط للتكبير)",
  "Copywriting & Funnel Breakdown": "الكتابة الإعلانية وتفصيل مسار التحويل",
  "Enlarged project asset": "عرض مكبّر لأعمال المشروع",
  "1 reel": "ريل واحد",
  "3 reels": "3 ريلز",
  "Copy the email address:": "انسخ عنوان البريد الإلكتروني:",
  "Email copied —": "تم نسخ البريد الإلكتروني —",
  "Open menu": "فتح القائمة",
  "Close menu": "إغلاق القائمة",
  "Goal": "الهدف",
  "Other projects": "مشاريع أخرى",
  "Enlarge": "تكبير",
  "Enlarge poster": "تكبير الملصق",
  "Play": "تشغيل",
  "Campaign image": "صورة الحملة",
  "View the": "اعرض",
  "strategy deck": "عرض الاستراتيجية"
};

  const AR_ATTR = {
  "alt||Mahmoud Hassaan logo": "شعار محمود حسان",
  "alt||Sakan Al-Mehan Al-Tebya logo": "شعار سكن المهن الطبية",
  "aria-label||Primary navigation": "التنقل الرئيسي",
  "aria-label||WhatsApp Mahmoud Hassaan": "واتساب محمود حسان",
  "title||WhatsApp: +20 155 602 7091": "واتساب: +20 155 602 7091",
  "aria-label||Toggle navigation menu": "فتح قائمة التنقل",
  "aria-label||Mobile navigation": "قائمة التنقل للجوال",
  "aria-label||Close drawer": "إغلاق النافذة",
  "aria-label||Overview": "نظرة عامة",
  "alt||Mahmoud Ahmed Hassaan, digital marketing specialist": "محمود حسان، أخصائي تسويق رقمي",
  "aria-label||Education and Diplomas": "التعليم والدبلومات",
  "aria-label||Client Work": "أعمال العملاء",
  "alt||Sakan Al-Mehan Al-Tebya cover banner design": "تصميم غلاف سكن المهن الطبية",
  "alt||Be Happy Aesthetic Clinic Skin Booster 50% offer ad design": "تصميم إعلان خصم 50% على Skin Booster من عيادة Be Happy",
  "alt||Perde Tex Syrian Curtains brand logo": "شعار براند Perde Tex للستائر السورية",
  "aria-label||Skills and Tools": "المهارات والأدوات",
  "aria-label||Filter skills matrix": "تصفية مصفوفة المهارات",
  "aria-label||Selected Work": "أعمال مختارة",
  "aria-label||Jump to discipline": "الانتقال إلى التخصص",
  "aria-label||More Brands": "براندات أخرى",
  "alt||Capixy logo": "شعار Capixy",
  "alt||First Voc logo": "شعار First Voc",
  "alt||Eva Advanced Care Clinic logo": "شعار عيادة Eva Advanced Care",
  "alt||Glamour Glam Lady logo": "شعار Glamour (Glam Lady)",
  "aria-label||Ad Designs": "تصاميم الإعلانات",
  "alt||Sakan Al-Mehan Al-Tebya social media post design": "تصميم بوست سوشيال ميديا لسكن المهن الطبية",
  "alt||Buffalo Burger Made for Bold Mornings ad design": "تصميم إعلان Buffalo Burger بعنوان Made for Bold Mornings",
  "alt||Cilantro Mornings Just Got Cooler 25% Off ad design": "تصميم إعلان Cilantro بخصم 25% بعنوان Mornings Just Got Cooler",
  "aria-label||Reels and Video": "الريلز والفيديو",
  "alt||Nepit coffee and croissant reel": "ريل Nepit للقهوة والكرواسون",
  "alt||Nepit bakery and pizza reel": "ريل Nepit للمخبز والبيتزا",
  "alt||Stereo Tanta Branch reel": "ريل Stereo لفرع طنطا",
  "alt||Stereo Jumbo Grill reel": "ريل Stereo لوجبات Jumbo Grill",
  "aria-label||Copy and Scripts": "الكوبي والسكريبت",
  "alt||Shutny logo": "شعار Shutny",
  "alt||Cataloug logo": "شعار Cataloug",
  "alt||Elina Fashion logo": "شعار Elina Fashion",
  "aria-label||Strategy Decks and Learning Next": "عروض الاستراتيجية والمهارات القادمة",
  "alt||Mahmoud Ahmed Hassaan portrait": "صورة محمود حسان",
  "aria-label||Enlarged project asset": "عرض مكبّر لأعمال المشروع",
  "aria-label||Close image preview": "إغلاق معاينة الصورة",
  "alt||Enlarged preview": "معاينة مكبّرة",
  "aria-label||Primary": "التنقل الرئيسي",
  "aria-label||Mahmoud Hassaan - home": "محمود حسان — الرئيسية",
  "aria-label||Open menu": "فتح القائمة",
  "aria-label||Other projects": "مشاريع أخرى",
  "aria-label||Copy email address": "نسخ عنوان البريد الإلكتروني",
  "title||Copy email address": "نسخ عنوان البريد الإلكتروني",
  "aria-label||Close image": "إغلاق الصورة",
  "aria-label||Document sections": "أقسام المستند",
  "aria-label||Close menu": "إغلاق القائمة"
};

  /* Page <title> and meta description per language */
  const PAGE_META_AR = {
  "index": {
    "title": "محمود حسان — أخصائي تسويق رقمي وميديا باير",
    "description": "أخصائي تسويق رقمي وصانع محتوى وميديا باير مقيم في القاهرة. عروض استراتيجية وتصاميم إعلانية على Meta وTikTok وريلز وكتابة نصوص مسار التحويل لعملاء حقيقيين وبراندات في ملف الأعمال."
  },
  "sakan-strategy": {
    "title": "سكن المهن الطبية — استراتيجية تسويق عقاري | محمود حسان",
    "description": "استراتيجية سوشيال ميديا مكتوبة بالكامل لشركة سكن المهن الطبية، براند عقاري مصري موجّه للأطباء — التمركز، ومسار التحويل، وجدول المحتوى، وتخطيط الإعلانات."
  },
  "case-study": {
    "title": "مطعم ومخبز Nepit — دراسة حالة · محمود حسان",
    "description": "ريلز وكتابة نصوص مسار التحويل لمطعم ومخبز Nepit، مخبز ساوردو وكافيه في جاردينيا سيتي مول."
  }
};

  /* ---------------------------------------------------------
     Engine internals
     --------------------------------------------------------- */
  const TEXT_SKIP = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA', 'CODE', 'PRE']);
  const ATTRS = ['alt', 'aria-label', 'title', 'placeholder'];
  const textOriginals = new WeakMap();
  const richOriginals = new WeakMap();
  const attrOriginals = new WeakMap();
  const META_ATTRS = [
    ['description', 'meta[name="description"]'],
    ['ogTitle', 'meta[property="og:title"]'],
    ['ogDescription', 'meta[property="og:description"]'],
    ['twitterTitle', 'meta[name="twitter:title"]'],
    ['twitterDescription', 'meta[name="twitter:description"]']
  ];
  const metaOriginals = {};
  const missing = new Set();
  if (typeof window !== 'undefined') window.__MH_I18N_MISSING = missing;

  function pageId() {
    const path = window.location.pathname;
    // v2 pages render their own localized titles/meta in site.js; only the
    // legacy-written strategy document still uses PAGE_META_AR.
    if (/sakan-strategy\.html$/i.test(path)) return 'sakan-strategy';
    return null;
  }

  function lang() {
    return document.documentElement.getAttribute('lang') === 'ar' ? 'ar' : 'en';
  }

  function keyOf(raw) {
    return raw.replace(/\s+/g, ' ').trim();
  }

  /* Dictionary keys come from the approved copy sheet with typographic
     apostrophes/quotes; DOM text often uses straight ones. Try the typographic
     form as a fallback so both spellings resolve to the same entry. */
  function dictKey(key) {
    if (Object.prototype.hasOwnProperty.call(AR_TEXT, key)) return key;
    const typographic = key.replace(/'/g, '\u2019');
    if (typographic !== key && Object.prototype.hasOwnProperty.call(AR_TEXT, typographic)) return typographic;
    return null;
  }

  function isSkipped(el) {
    if (!el) return true;
    if (TEXT_SKIP.has(el.tagName)) return true;
    if (el.closest('[translate="no"], .material-symbols-outlined, .bidi-ltr, .ltr-isolate, [data-mh-i18n-rich]')) return true;
    if (el.closest('dialog:not([open])')) return true;
    return false;
  }

  function translateText(root) {
    if (!root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    let found;
    while ((found = walker.nextNode())) nodes.push(found);
    for (const node of nodes) {
      const parent = node.parentElement;
      if (!parent || isSkipped(parent)) continue;
      if (textOriginals.has(node)) continue;
      const raw = node.nodeValue;
      const key = dictKey(keyOf(raw));
      if (!key) {
        const plain = keyOf(raw);
        if (plain && /[A-Za-z]{2,}/.test(plain) && !/[\u0600-\u06FF]/.test(plain) && !parent.closest('[hidden]')) missing.add(plain);
        continue;
      }
      const val = AR_TEXT[key];
      const lead = (raw.match(/^\s*/) || [''])[0];
      const trail = (raw.match(/\s*$/) || [''])[0];
      if (/<[a-z][^>]*>/i.test(val) && parent.parentNode) {
        /* Values containing <bdi>…</bdi> are rendered as real elements, never raw text. */
        const wrapper = document.createElement('span');
        wrapper.setAttribute('data-mh-i18n-rich', '1');
        wrapper.innerHTML = lead + val + trail;
        parent.replaceChild(wrapper, node);
        richOriginals.set(wrapper, { parent, node: raw });
        continue;
      }
      textOriginals.set(node, raw);
      node.nodeValue = lead + val + trail;
    }
  }

  function restoreText(root) {
    if (!root) return;
    const richList = [];
    if (root.nodeType === 1 && root.matches && root.matches('[data-mh-i18n-rich]')) richList.push(root);
    if (root.querySelectorAll) richList.push(...root.querySelectorAll('[data-mh-i18n-rich]'));
    for (const el of richList) {
      const rec = richOriginals.get(el);
      if (rec && el.parentNode) {
        el.parentNode.replaceChild(document.createTextNode(rec.node), el);
      }
      richOriginals.delete(el);
    }
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (textOriginals.has(node)) {
        node.nodeValue = textOriginals.get(node);
        textOriginals.delete(node);
      }
    }
  }

  function attrElements(root) {
    const list = [];
    if (root.nodeType === 1) list.push(root);
    if (root.querySelectorAll) list.push(...root.querySelectorAll('[alt],[aria-label],[title],[placeholder]'));
    return list;
  }

  function translateAttrs(root) {
    if (!root) return;
    for (const el of attrElements(root)) {
      if (isSkipped(el)) continue;
      let store = attrOriginals.get(el);
      for (const attr of ATTRS) {
        const current = el.getAttribute(attr);
        if (!current) continue;
        const original = store && Object.prototype.hasOwnProperty.call(store, attr) ? store[attr] : current;
        const key = attr + '||' + original;
        if (!Object.prototype.hasOwnProperty.call(AR_ATTR, key)) {
          if (/[A-Za-z]{2,}/.test(original) && !/[\u0600-\u06FF]/.test(original)) missing.add(key);
          continue;
        }
        if (!store) { store = {}; attrOriginals.set(el, store); }
        if (!Object.prototype.hasOwnProperty.call(store, attr)) store[attr] = original;
        if (current !== AR_ATTR[key]) el.setAttribute(attr, AR_ATTR[key]);
      }
    }
  }

  function restoreAttrs(root) {
    if (!root) return;
    for (const el of attrElements(root)) {
      const store = attrOriginals.get(el);
      if (!store) continue;
      for (const attr of Object.keys(store)) el.setAttribute(attr, store[attr]);
      attrOriginals.delete(el);
    }
  }

  function captureMeta() {
    if (metaOriginals.title === undefined) metaOriginals.title = document.title;
    for (const [key, sel] of META_ATTRS) {
      if (Object.prototype.hasOwnProperty.call(metaOriginals, key)) continue;
      const el = document.querySelector(sel);
      metaOriginals[key] = el ? el.getAttribute('content') : null;
    }
  }

  function updateMeta(isAr) {
    captureMeta();
    if (isAr) {
      const meta = PAGE_META_AR[pageId()];
      if (meta) {
        document.title = meta.title;
        for (const [key, sel] of META_ATTRS) {
          const el = document.querySelector(sel);
          if (!el) continue;
          el.setAttribute('content', /Title$/i.test(key) ? meta.title : meta.description);
        }
      }
    } else {
      document.title = metaOriginals.title || '';
      for (const [key, sel] of META_ATTRS) {
        const el = document.querySelector(sel);
        if (el && metaOriginals[key] !== null && metaOriginals[key] !== undefined) {
          el.setAttribute('content', metaOriginals[key]);
        }
      }
    }
  }

  function updateToggles(isAr) {
    document.querySelectorAll('[data-lang-toggle]').forEach((btn) => {
      const label = btn.querySelector('.lang-toggle-label');
      const text = isAr ? 'EN' : 'ع';
      if (label) label.textContent = text;
      else btn.textContent = text;
      btn.setAttribute('aria-label', isAr ? 'Switch to English' : 'Switch to Arabic');
      btn.setAttribute('aria-pressed', String(isAr));
      btn.setAttribute('lang', isAr ? 'en' : 'ar');
    });
  }

  function apply(langCode, options) {
    const opts = options || {};
    const isAr = langCode === 'ar';
    const html = document.documentElement;
    html.setAttribute('lang', isAr ? 'ar' : 'en');
    html.setAttribute('dir', isAr ? 'rtl' : 'ltr');
    html.dataset.lang = isAr ? 'ar' : 'en';
    if (opts.persist !== false) {
      try { localStorage.setItem('mh-lang', isAr ? 'ar' : 'en'); } catch (err) { /* private mode */ }
    }
    if (isAr) {
      missing.clear();
      updateMeta(isAr);
      updateToggles(isAr);
      if (opts.dispatch !== false) {
        document.dispatchEvent(new CustomEvent('mh:lang', { detail: { lang: 'ar' } }));
      }
      translateText(document.body);
      translateAttrs(document.body);
    } else {
      restoreText(document.body);
      restoreAttrs(document.body);
      updateMeta(isAr);
      updateToggles(isAr);
      if (opts.dispatch !== false) {
        document.dispatchEvent(new CustomEvent('mh:lang', { detail: { lang: 'en' } }));
      }
    }
  }

  function set(langCode) {
    apply(langCode === 'ar' ? 'ar' : 'en');
  }

  function t(key) {
    if (lang() !== 'ar') return key;
    const resolved = dictKey(key);
    return resolved ? AR_TEXT[resolved] : key;
  }

  function translate(root) {
    if (!root) return;
    if (lang() === 'ar') {
      translateText(root);
      translateAttrs(root);
    } else {
      restoreText(root);
      restoreAttrs(root);
    }
  }

  /* ---------------------------------------------------------
     Initial language (?lang=ar honoured then cleaned from URL)
     --------------------------------------------------------- */
  function initialLang() {
    let chosen = null;
    try {
      const params = new URLSearchParams(window.location.search);
      const query = params.get('lang');
      if (query === 'ar' || query === 'en') {
        chosen = query;
        try {
          params.delete('lang');
          const rest = params.toString();
          const clean = window.location.pathname + (rest ? '?' + rest : '') + window.location.hash;
          window.history.replaceState(null, '', clean);
        } catch (err) { /* file:// */ }
      }
    } catch (err) { /* ignore */ }
    if (!chosen) {
      try {
        const stored = localStorage.getItem('mh-lang');
        if (stored === 'ar' || stored === 'en') chosen = stored;
      } catch (err) { /* private mode */ }
    }
    if (!chosen) chosen = document.documentElement.getAttribute('lang') === 'ar' ? 'ar' : 'en';
    return chosen;
  }

  function init() {
    captureMeta();
    const chosen = initialLang();
    apply(chosen, { persist: true, dispatch: true });
    // Language switching is owned by assets/js/site.js (shared across v2 pages).
    // The strategy document still uses this engine for its body copy and meta,
    // invoked explicitly through window.MH_I18N.set(lang).
  }

  window.MH_I18N = { lang, set, t, translate };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
