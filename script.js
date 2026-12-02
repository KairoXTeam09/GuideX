// 1. Header scroll effect
const header = document.getElementById("header");
const onScroll = () => {
  if (header) header.classList.toggle("is-scrolled", window.scrollY > 40);
};
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// 2. Mobile burger menu toggle
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");

const setMenu = (open) => {
  if (!nav || !burger) return;
  nav.classList.toggle("is-open", open);
  burger.classList.toggle("is-open", open);
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
};

if (burger && nav) {
  burger.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
}

// 3. Safe scroll reveal (never leaves cards stuck invisible)
const items = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && items.length > 0) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.remove("will-animate");
      entry.target.classList.add("is-visible");
      io.unobserve(entry.target);
    });
  }, { threshold: 0.01, rootMargin: "0px 0px 100px 0px" });

  items.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top > window.innerHeight) {
      el.classList.add("will-animate");
    }
    io.observe(el);
  });

  setTimeout(() => {
    items.forEach((el) => {
      el.classList.remove("will-animate");
      el.classList.add("is-visible");
    });
  }, 800);
} else {
  items.forEach((el) => el.classList.add("is-visible"));
}

// 4. Footer year auto-update
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

// 5. English & Hindi Translations Dictionary (All 5 Pages)
const translations = {
  hi: {
    // Shared Header, Footer & Nav
    nav_dest: "स्थान",
    nav_mood: "मू़ड के अनुसार",
    nav_notes: "यात्रा सुझाव",
    nav_cta: "यात्रा योजना",
    footer_sub: "एक छात्र प्रोजेक्ट, ध्यान से बनाया गया।",
    skip_main: "स्थानों पर जाएँ",
    crumb_home: "होम",

    // Index Page
    hero_kicker: "दिल्ली एनसीआर और ब्रज",
    hero_h1: "चार जगहें जो एक <em>शानदार</em> वीकेंड के लायक हैं।",
    hero_lead: "किले और फ्लाईओवर, संध्या मंदिर प्रकाश और कांच की इमारतें। कहाँ जाएँ, कब जाएँ और क्या छोड़ें—एक दोस्त की सलाह की तरह।",
    btn_start: "एक्सप्लोर करें",
    btn_mood: "मू़ड के हिसाब से चुनें",
    idx_polaroid: "वृंदावन और दिल्ली एनसीआर",
    idx_scribble: "चार स्थान,<br>आसान वीकेंड सफर",
    shortlist_kicker: "शॉर्टलिस्ट",
    shortlist_h2: "कोई भी एक <em>जगह</em> चुनें।",
    season: "उत्तम: अक्टूबर से मार्च",
    idx_delhi_title: "नई दिल्ली / दिल्ली",
    idx_delhi_short: "दिल्ली",
    delhi_desc: "शाम को इंडिया गेट, लाल किला, कुतुब मीनार और शहर के बाज़ार, गलियाँ व संग्रहालय।",
    delhi_tag: "इतिहास और बाज़ार",
    idx_noida_title: "ग्रेटर नोएडा / नोएडा",
    idx_noida_short: "नोएडा",
    noida_desc: "मेट्रो से जुड़े पड़ाव, वेटलैंड, पार्क और शॉपिंग हब।",
    noida_tag: "पार्क और मनोरंजन",
    vr_name: "वृंदावन",
    vrindavan_desc: "प्रेम मंदिर की संध्या रोशनी, इस्कॉन के कीर्तन, बांके बिहारी की गलियाँ और केशी घाट पर सूर्यास्त।",
    vrindavan_tag: "मंदिर और भक्ति",
    gurugram_title: "गुरुग्राम",
    gurugram_desc: "रैपिड और येलो मेट्रो के फूड व हैंगआउट हब तथा सुल्तानपुर व अरावली बायोडायवर्सिटी पार्क जैसे बाहरी पड़ाव।",
    gurugram_tag: "हब और प्रकृति",
    mood_kicker: "तय नहीं कर पा रहे?",
    mood_h2: "अपने <em>मू़ड</em> से चुनें।",
    mood_1: "मुझे थोड़ा सुकून चाहिए",
    mood_2: "मुझे ऐतिहासिक कहानियाँ देखनी हैं",
    mood_3: "मुझे ताज़ी हवा और आसान दिन चाहिए",
    mood_4: "मुझे एक शानदार नाइटआउट चाहिए",
    notes_kicker: "जाने से पहले",
    notes_h2: "छोटे सुझाव जो <em>यात्रा</em> बेहतर बनाते हैं।",
    note_1: "<b>जल्दी निकलें।</b> मंदिर, कुंज और स्मारक सुबह के समय अधिक शांत रहते हैं।",
    note_2: "<b>स्थानीय सफर की योजना बनाएं।</b> एनसीआर में मेट्रो और मंदिर की संकरी गलियों में ई-रिक्शा या पैदल चलना आसान रहता है।",
    note_3: "<b>कैश साथ रखें।</b> छोटे मंदिरों, ई-रिक्शा और स्थानीय गलियों के लिए।",
    note_4: "<b>समय जांचें।</b> दर्शन, आरती और साप्ताहिक बंदी का समय बदल सकता है, निकलने से पहले पुष्टि करें।",

    // Delhi Page
    dl_name: "नई दिल्ली / दिल्ली",
    dl_kicker: "आधार बिंदु: नई दिल्ली रेलवे स्टेशन",
    dl_h1: "पुराने स्मारक, व्यस्त बाज़ार और <em>मेट्रो</em> सफर।",
    dl_lead: "मुगल मकबरों और इंडिया गेट से लेकर चांदनी चौक की गलियों, प्रसिद्ध बाज़ारों और संग्रहालयों तक—निकटतम मेट्रो स्टेशन और नई दिल्ली रेलवे स्टेशन से अनुमानित कैब किराए के साथ।",
    dl_jump_1: "विरासत और मंदिर",
    dl_jump_2: "प्रसिद्ध बाज़ार",
    dl_jump_3: "संग्रहालय",
    dl_polaroid: "पुरानी और नई दिल्ली",
    dl_scribble: "पहले मेट्रो चुनें,<br>बंदी के दिन जांचें",
    dl_f1_b: "23 स्थान",
    dl_f1_s: "स्मारक, विरासत स्थल, मंदिर, उद्यान, बाज़ार और संग्रहालय।",
    dl_f2_b: "2.5 – 19 किमी",
    dl_f2_s: "नई दिल्ली रेलवे स्टेशन से अनुमानित कैब दूरी।",
    dl_f3_b: "₹80 – ₹540",
    dl_f3_s: "अनुमानित एकतरफा ऐप कैब किराया; लाइव ट्रैफिक व किराया जांचें।",
    dl_f4_b: "4 घं / 7 घं",
    dl_f4_s: "सुझाई गई 2-दिवसीय यात्रा (पहला दिन: 4 घंटे, दूसरा दिन: 7 घंटे)।",
    dl_c1_k: "प्रमुख स्थल और वास्तुकला",
    dl_c1_h: "स्मारक, <em>विरासत</em> और मंदिर।",
    dl_c1_p: "पहले दिन लाल किला और जंतर मंतर के साथ शाम को इंडिया गेट देखें; दूसरे दिन कुतुब मीनार, लोटस टेम्पल, हुमायूं का मकबरा और लोधी गार्डन घूमें।",
    dl_c2_k: "खरीदारी और स्ट्रीट फूड",
    dl_c2_h: "प्रसिद्ध <em>बाज़ार</em>।",
    dl_c2_p: "साप्ताहिक बंदी जांचें (सोमवार को कई बाज़ार बंद रहते हैं) और निकलने से पहले मेट्रो मार्ग की पुष्टि करें।",
    dl_c3_k: "दीर्घाएं और इतिहास",
    dl_c3_h: "दिल्ली के <em>संग्रहालय</em>।",
    dl_c3_p: "जाने से पहले खुलने का समय और साप्ताहिक अवकाश जांच लें; कैब किराया नई दिल्ली रेलवे स्टेशन से एकतरफा अनुमान है।",

    // Noida Page
    nd_name: "ग्रेटर नोएडा / नोएडा",
    nd_kicker: "ब्लू, मजेंटा और एक्वा लाइन",
    nd_h1: "चौड़ी सड़कें, बर्ड वॉक, और <em>आसान</em> वीकेंड सैर।",
    nd_lead: "नोएडा और ग्रेटर नोएडा के शॉपिंग हब, पार्क, वेटलैंड और मनोरंजन स्थलों के लिए निकटतम मेट्रो स्टेशन और दूरी।",
    nd_jump_1: "नोएडा",
    nd_jump_2: "ग्रेटर नोएडा",
    nd_polaroid: "डीएलएफ मॉल और बॉटनिकल गार्डन",
    nd_scribble: "मेट्रो लाइन जांचें,<br>आखिरी सफर की योजना बनाएं",
    nd_f1_b: "8 स्थान",
    nd_f1_s: "ब्लू और मजेंटा मेट्रो लाइन के किनारे नोएडा के पड़ाव।",
    nd_f2_b: "8 स्थान",
    nd_f2_s: "एक्वा लाइन और सड़क संपर्क के साथ ग्रेटर नोएडा के पड़ाव।",
    nd_f3_b: "0.2 – 4 किमी",
    nd_f3_s: "केंद्रीय पड़ावों से स्थान की सामान्य दूरी।",
    nd_f4_b: "ऑटो / कैब",
    nd_f4_s: "सूरजपुर वेटलैंड, गौर सिटी मॉल और बीआईसी के लिए उपयुक्त।",
    nd_c1_k: "नोएडा — घूमने की जगहें",
    nd_c1_h: "नोएडा <em>पड़ाव</em>।",
    nd_c1_p: "नोएडा के आकर्षणों के लिए निकटतम मेट्रो स्टेशन, लाइन और अनुमानित दूरी।",
    nd_c2_k: "ग्रेटर नोएडा — घूमने की जगहें",
    nd_c2_h: "ग्रेटर नोएडा <em>पड़ाव</em>।",
    nd_c2_p: "ग्रेटर नोएडा के स्थलों के लिए एक्वा लाइन पड़ाव और सड़क मार्ग नोट्स।",

    // Gurugram Page
    gg_name: "गुरुग्राम",
    gg_kicker: "रैपिड मेट्रो, येलो लाइन और अरावली",
    gg_h1: "कांच के टावर, कैफे गलियाँ, और <em>अरावली</em> के रास्ते।",
    gg_lead: "साइबर हब और सेक्टर 29 के हैंगआउट से लेकर सुल्तानपुर पक्षी अभयारण्य और दमदमा झील तक—मेट्रो लिंक और दूरी के साथ।",
    gg_jump_1: "शहरी हब",
    gg_jump_2: "प्रकृति और बाहरी स्थल",
    gg_polaroid: "साइबर हब और अरावली",
    gg_scribble: "बाहरी पड़ावों के लिए,<br>कैब या ऑटो लें",
    gg_f1_b: "10 स्थान",
    gg_f1_s: "मेट्रो से जुड़े हैंगआउट और बाहरी प्रकृति स्थल।",
    gg_f2_b: "0.2 – 24 किमी",
    gg_f2_s: "केंद्रीय मेट्रो पड़ावों और बाहरी स्थलों की दूरी।",
    gg_f3_b: "रैपिड / येलो",
    gg_f3_s: "साइबर हब, एमजी रोड, गलेरिया और सेक्टर 29 के लिए प्रमुख लाइनें।",
    gg_f4_b: "सुबह / शाम",
    gg_f4_s: "पक्षी अभयारण्य सुबह और फूड हब शाम को सर्वश्रेष्ठ हैं।",
    gg_c1_k: "भोजन, खरीदारी और कला",
    gg_c1_h: "शहरी <em>हब</em>।",
    gg_c1_p: "रैपिड और येलो मेट्रो स्टेशनों के पास प्रमुख हैंगआउट और शॉपिंग पड़ाव।",
    gg_c2_k: "झीलें, ट्रेल्स और अभयारण्य",
    gg_c2_h: "प्रकृति और <em>बाहरी</em> सैर।",
    gg_c2_p: "अरावली और बाहरी स्थलों के लिए अंतिम सफर में कैब या ऑटो लें।",

    // Vrindavan Page
    vr_kicker: "आधार बिंदु: प्रेम मंदिर (0 किमी)",
    vr_h1: "नक्काशीदार संगमरमर, मंदिर की घंटियाँ और <em>भक्तिपूर्ण</em> शामें।",
    vr_lead: "प्रेम मंदिर की संध्या रोशनी और इस्कॉन के कीर्तन से लेकर बांके बिहारी की गलियों और केशी घाट पर सूर्यास्त तक—प्रेम मंदिर से दूरी, समय, ई-रिक्शा किराए और सुझावों के साथ।",
    vr_jump_1: "प्रमुख मंदिर",
    vr_jump_2: "निकुंज और यमुना",
    vr_jump_3: "विरासत मंदिर",
    vr_polaroid: "प्रेम मंदिर और बांके बिहारी",
    vr_scribble: "शहर में मेट्रो नहीं,<br>ई-रिक्शा लें",
    vr_f1_b: "10 स्थान",
    vr_f1_s: "सभी दूरियाँ प्रेम मंदिर (0 किमी शुरुआती बिंदु) से मापी गई हैं।",
    vr_f2_b: "0 – 4 किमी",
    vr_f2_s: "मंदिरों, पवित्र निकुंजों और केशी घाट के बीच 5–20 मिनट का सफर।",
    vr_f3_b: "₹50 – ₹200",
    vr_f3_s: "वृंदावन में मेट्रो उपलब्ध नहीं; स्थानीय ई-रिक्शा / ऑटो किराया।",
    vr_f4_b: "20 मि – 2 घं",
    vr_f4_s: "सुबह, दर्शन और संध्या समय में प्रति पड़ाव अनुमानित समय।",
    vr_c1_k: "संदर्भ बिंदु और दर्शन",
    vr_c1_h: "संगमरमर, कीर्तन और <em>दर्शन</em>।",
    vr_c1_p: "प्रेम मंदिर 0 किमी आधार बिंदु है, जिसके पास इस्कॉन और आगे बांके बिहारी व राधा रमण की गलियाँ पड़ती हैं।",
    vr_s1_t: "प्रेम मंदिर",
    vr_s1_d: "सफेद संगमरमर की वास्तुकला, नक्काशी और संध्या प्रकाश।",
    vr_s1_a: "0 किमी (शुरुआती बिंदु) • मेट्रो: वृंदावन में उपलब्ध नहीं • उत्तम: संध्या • अवधि: 1–2 घंटे • सुझाव: सभी दूरियों के संदर्भ बिंदु के रूप में उपयोग करें",
    vr_s1_tag: "1–2 घंटे",
    vr_s2_t: "इस्कॉन मंदिर (कृष्ण बलराम मंदिर)",
    vr_s2_d: "कीर्तन, भक्तिमय वातावरण और मंदिर परिसर।",
    vr_s2_a: "0.6–1 किमी • 5–10 मि • अनुमानित किराया: ₹50–100 • मेट्रो: वृंदावन में उपलब्ध नहीं • उत्तम: सुबह / संध्या आरती • अवधि: 45–60 मि • सुझाव: जाने से पहले आरती का समय जांचें",
    vr_s2_tag: "₹50–100",
    vr_s3_t: "बांके बिहारी मंदिर",
    vr_s3_d: "वृंदावन के सबसे प्रसिद्ध कृष्ण मंदिरों में से एक।",
    vr_s3_a: "2.5–3 किमी • 10–20 मि • अनुमानित किराया: ₹80–150 • उत्तम: दर्शन समय के दौरान • अवधि: 45–90 मि • सुझाव: संकरी गलियाँ; वाहन प्रवेश द्वार तक नहीं जा सकता—अंतिम हिस्से के लिए पैदल चलें या ई-रिक्शा लें",
    vr_s3_tag: "₹80–150",
    vr_s4_t: "राधा रमण मंदिर",
    vr_s4_d: "ऐतिहासिक मंदिर और पारंपरिक पूजा।",
    vr_s4_a: "3–3.5 किमी • 10–20 मि • अनुमानित किराया: ₹100–180 • मेट्रो: वृंदावन में उपलब्ध नहीं • उत्तम: सुबह / संध्या • अवधि: 20–30 मि • सुझाव: मंदिर के पास संकरी गलियाँ हैं",
    vr_s4_tag: "₹100–180",
    vr_c2_k: "पवित्र निकुंज और नदी तट",
    vr_c2_h: "निकुंज और <em>यमुना</em>।",
    vr_c2_p: "प्रेम मंदिर से 2.5–3.5 किमी दूर दिन के पवित्र निकुंज और यमुना घाट।",
    vr_s5_t: "निधिवन",
    vr_s5_d: "राधा-कृष्ण परंपरा से जुड़ा पवित्र निकुंज।",
    vr_s5_a: "2.5–3 किमी • 10–15 मि • अनुमानित किराया: ₹80–150 • उत्तम: सुबह / दिन के खुलने का समय • अवधि: 30–60 मि • सुझाव: स्थल के नियमों और खुलने के समय का पालन करें",
    vr_s5_tag: "₹80–150",
    vr_s6_t: "सेवा कुंज",
    vr_s6_d: "पवित्र उद्यान और भक्ति विरासत।",
    vr_s6_a: "2.5–3 किमी • 10–15 मि • अनुमानित किराया: ₹80–150 • उत्तम: सुबह / दिन के खुलने का समय • अवधि: 20–30 मि • सुझाव: स्थानीय स्तर पर खुलने का समय जांचें",
    vr_s6_tag: "₹80–150",
    vr_s7_t: "केशी घाट",
    vr_s7_d: "ऐतिहासिक यमुना तट, स्थापत्य और संध्या आरती।",
    vr_s7_a: "2.8–3.5 किमी • 15–20 मि • अनुमानित किराया: ₹100–180 • उत्तम: सूर्यास्त के पास • अवधि: 30–45 मि • सुझाव: आरती का समय बदलता रहता है; उसी दिन पुष्टि करें",
    vr_s7_tag: "₹100–180",
    vr_c3_k: "ऐतिहासिक वास्तुकला",
    vr_c3_h: "विरासत <em>मंदिर</em>।",
    vr_c3_p: "प्रेम मंदिर से लगभग 3.5–4 किमी दूर स्थित दक्षिण भारतीय और लाल बलुआ पत्थर के ऐतिहासिक मंदिर।",
    vr_s8_t: "रंगजी मंदिर",
    vr_s8_d: "दक्षिण भारतीय शैली की विशिष्ट वास्तुकला और विशाल प्रवेश द्वार।",
    vr_s8_a: "3.5–3.7 किमी • 10–20 मि • अनुमानित किराया: ₹100–180 • उत्तम: सुबह • अवधि: 30–45 मि • सुझाव: मंदिर दर्शन का समय जांचें",
    vr_s8_tag: "₹100–180",
    vr_s9_t: "गोविंद देव जी मंदिर",
    vr_s9_d: "ऐतिहासिक लाल बलुआ पत्थर की मंदिर वास्तुकला।",
    vr_s9_a: "लगभग 3.5 किमी • 10–20 मि • अनुमानित किराया: ₹100–180 • उत्तम: सुबह • अवधि: लगभग 30 मि • सुझाव: आसपास के विरासत मंदिरों के साथ देखें",
    vr_s9_tag: "₹100–180",
    vr_s10_t: "मदन मोहन मंदिर",
    vr_s10_d: "वृंदावन के सबसे पुराने मंदिर स्थलों में से एक।",
    vr_s10_a: "3.5–4 किमी • 15–20 मि • अनुमानित किराया: ₹100–200 • उत्तम: सुबह / संध्या • अवधि: लगभग 30 मि • सुझाव: कुछ हिस्सों में पैदल चलना पड़ सकता है",
    vr_s10_tag: "₹100–200"
  }
};

// Built-in offline phrase/term dictionary so EVERY spot, metro line, and word across Delhi, Noida & Gurugram translates instantly without failing
const offlineHiPhrases = {
  // Footer & Nav items without data-i18n
  "Delhi": "दिल्ली",
  "Noida": "नोएडा",
  "Gurugram": "गुरुग्राम",
  "Vrindavan": "वृंदावन",
  "Destinations": "स्थान",
  "Pick by mood": "मू़ड के अनुसार",
  "Travel notes": "यात्रा सुझाव",
  "Plan a trip": "यात्रा योजना",
  "Home": "होम",
  "New Delhi / Delhi": "नई दिल्ली / दिल्ली",
  "Greater Noida / Noida": "ग्रेटर नोएडा / नोएडा",

  // Delhi spots & descriptions
  "India Gate": "इंडिया गेट",
  "Iconic war memorial arch and central promenade, best experienced in the evening.": "प्रसिद्ध युद्ध स्मारक और केंद्रीय सैरगाह, शाम के समय देखने के लिए सर्वश्रेष्ठ।",
  "Red Fort (Lal Qila)": "लाल किला",
  "17th-century Mughal sandstone fortress in Old Delhi (closed Mondays).": "पुरानी दिल्ली में 17वीं सदी का मुगल बलुआ पत्थर का किला (सोमवार को बंद)।",
  "Jama Masjid": "जामा मस्जिद",
  "Historic Mughal congregational mosque overlooking Old Delhi's bustling lanes.": "पुरानी दिल्ली की व्यस्त गलियों के बीच स्थित ऐतिहासिक मुगल मस्जिद।",
  "Qutub Minar": "कुतुब मीनार",
  "UNESCO World Heritage brick minaret and surrounding medieval complex in Mehrauli.": "महरौली में यूनेस्को विश्व धरोहर ईंट की मीनार और मध्यकालीन परिसर।",
  "Humayun's Tomb": "हुमायूं का मकबरा",
  "Garden-tomb architecture that inspired the Taj Mahal (closed Mondays for select sections; verify timings).": "ताजमहल की प्रेरणा रही उद्यान-मकबरा वास्तुकला (चुनिंदा हिस्से सोमवार को बंद; समय जांचें)।",
  "Lotus Temple": "लोटस टेम्पल",
  "Flower-shaped Bahá'í House of Worship set amid landscaped gardens (closed Mondays).": "हरे-भरे बगीचों के बीच कमल के आकार का बहाई उपासना मंदिर (सोमवार को बंद)।",
  "Akshardham Temple": "अक्षरधाम मंदिर",
  "Carved stone temple complex, exhibitions, and evening water show (closed Mondays).": "नक्काशीदार पत्थर का मंदिर परिसर, प्रदर्शनियाँ और संध्या वॉटर शो (सोमवार को बंद)।",
  "Lodhi Garden": "लोधी गार्डन",
  "Breezy 15th-century tombs, walking paths, and shaded lawns in central New Delhi.": "मध्य नई दिल्ली में 15वीं सदी के मकबरे, पैदल रास्ते और छायादार लॉन।",
  "Jantar Mantar": "जंतर मंतर",
  "18th-century astronomical observatory instruments near Connaught Place.": "कनॉट प्लेस के पास 18वीं सदी की खगोलीय वेधशाला।",
  "Agrasen ki Baoli": "अग्रसेन की बावली",
  "Historic stepped well tucked into the lanes off Hailey Road near Connaught Place.": "कनॉट प्लेस के पास हेली रोड की गलियों में स्थित ऐतिहासिक सीढ़ीदार कुआँ।",
  "Bangla Sahib Gurudwara": "गुरुद्वारा बंगला साहिब",
  "Serene Sikh shrine with its sacred sarovar pool and community langar kitchen.": "पवित्र सरोवर और लंगर सेवा वाला शांत सिख गुरुद्वारा।",
  "Chandni Chowk": "चांदनी चौक",
  "Historic Old Delhi wholesale lanes, spice market, and legendary street food.": "पुरानी दिल्ली की ऐतिहासिक थोक गलियाँ, मसाला बाज़ार और प्रसिद्ध स्ट्रीट फूड।",
  "Connaught Place (CP)": "कनॉट प्लेस (सीपी)",
  "Georgian-style colonnades, bookshops, cafes, and central Delhi hangout hub.": "जॉर्जियाई शैली के गलियारे, किताबों की दुकानें, कैफे और मध्य दिल्ली का प्रमुख केंद्र।",
  "Sarojini Nagar Market": "सरोजिनी नगर मार्केट",
  "Bustling export-surplus apparel and accessories street market (closed Mondays).": "कपड़ों और एक्सेसरीज़ का व्यस्त स्ट्रीट मार्केट (सोमवार को बंद)।",
  "Dilli Haat (INA)": "दिल्ली हाट (आईएनए)",
  "Open-air crafts bazaar and regional state food stalls across India.": "खुला हस्तशिल्प बाज़ार और भारत के विभिन्न राज्यों के व्यंजन स्टॉल।",
  "Khan Market": "खान मार्केट",
  "Compact U-shaped market lined with independent bookstores, boutiques, and cafes.": "किताबों की दुकानों, बुटीक और कैफे से सजा प्रसिद्ध बाज़ार।",
  "Janpath Market": "जनपथ मार्केट",
  "Street stalls for handicrafts, silver jewelry, and casual wear off Connaught Place.": "कनॉट प्लेस के पास हस्तशिल्प, चांदी के गहनों और कपड़ों के स्टॉल।",
  "National Museum": "राष्ट्रीय संग्रहालय",
  "Artifacts spanning Indus Valley civilization, Buddhist art, textiles, and manuscripts.": "सिंधु घाटी सभ्यता, बौद्ध कला, वस्त्र और पांडुलिपियों की कलाकृतियाँ।",
  "National Rail Museum": "राष्ट्रीय रेल संग्रहालय",
  "Indoor and outdoor collection of historic locomotives, carriages, and toy train rides.": "ऐतिहासिक रेल इंजनों, डिब्बों और टॉय ट्रेन की सवारी का संग्रह।",
  "National Gallery of Modern Art (NGMA)": "राष्ट्रीय आधुनिक कला संग्रहालय (एनजीएमए)",
  "Modern and contemporary Indian paintings, sculptures, and rotating exhibitions near India Gate.": "इंडिया गेट के पास आधुनिक भारतीय चित्रकला, मूर्तियाँ और प्रदर्शनियाँ।",
  "National Crafts Museum & Hastkala Academy": "राष्ट्रीय हस्तशिल्प संग्रहालय एवं हस्तकला अकादमी",
  "Village-style courtyards showcasing traditional textiles, pottery, and live artisan stalls.": "पारंपरिक वस्त्र, मिट्टी के बर्तन और कारीगरों के स्टॉल दिखाने वाला परिसर।",
  "Pradhanmantri Sangrahalaya": "प्रधानमंत्री संग्रहालय",
  "Interactive museum at Teen Murti Bhavan chronicling India's Prime Ministers.": "तीन मूर्ति भवन में भारत के प्रधानमंत्रियों को समर्पित इंटरैक्टिव संग्रहालय।",
  "Indira Gandhi Memorial Museum": "इंदिरा गांधी स्मारक संग्रहालय",
  "Former residence preserved with archival photographs and personal memorabilia.": "ऐतिहासिक तस्वीरों और स्मृति चिन्हों के साथ संरक्षित पूर्व निवास।"
};

const wordTokensHi = [
  [/\bNearest:/g, "निकटतम:"],
  [/\bEst\. Cab:/g, "अनुमानित कैब:"],
  [/\bEst\. Fare:/g, "अनुमानित किराया:"],
  [/\bYellow Line\b/g, "येलो लाइन"],
  [/\bViolet Line\b/g, "वायलेट लाइन"],
  [/\bBlue Line\b/g, "ब्लू लाइन"],
  [/\bPink Line\b/g, "पिंक लाइन"],
  [/\bMagenta Line\b/g, "मजेंटा लाइन"],
  [/\bAqua Line\b/g, "एक्वा लाइन"],
  [/\bRapid Metro\b/g, "रैपिड मेट्रो"],
  [/\bYellow \/ Violet\b/g, "येलो / वायलेट"],
  [/\bViolet \/ Magenta\b/g, "वायलेट / मजेंटा"],
  [/\bYellow \/ Blue\b/g, "येलो / ब्लू"],
  [/\bBlue \/ Violet\b/g, "ब्लू / वायलेट"],
  [/\bYellow \/ Orange\b/g, "येलो / ऑरेंज"],
  [/\bBlue & Yellow Line\b/g, "ब्लू और येलो लाइन"],
  [/\bBlue \/ Yellow\b/g, "ब्लू / येलो"],
  [/\bYellow & Pink Line\b/g, "येलो और पिंक लाइन"],
  [/\bYellow \/ Pink\b/g, "येलो / पिंक"],
  [/\bApprox\.\s*/g, "लगभग "],
  [/\bkm\b/g, "किमी"],
  [/\bmins?\b/gi, "मि"],
  [/\bhours?\b/gi, "घंटे"],
  [/\bhrs?\b/gi, "घं"]
];

function applyTokenHindi(str) {
  if (offlineHiPhrases[str]) return offlineHiPhrases[str];
  let out = str;
  wordTokensHi.forEach(([regex, rep]) => {
    out = out.replace(regex, rep);
  });
  return out;
}

const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEXTAREA", "INPUT", "SELECT", "OPTION", "CODE", "PRE", "SVG"]);
const textEntries = [];
let activeRequestId = 0;

function scanTextNodes() {
  if (textEntries.length > 0) return textEntries;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent) return NodeFilter.FILTER_REJECT;
      if (SKIP_TAGS.has(parent.tagName)) return NodeFilter.FILTER_REJECT;
      // Never translate GuideX brand name, language picker, or pure index numbers
      if (parent.closest(".language-picker, .brand__name, .footer__brand, .place__num, .cat__no, .spot__no")) {
        return NodeFilter.FILTER_REJECT;
      }
      const trimmed = (node.nodeValue || "").trim();
      if (!trimmed || trimmed.length < 2) return NodeFilter.FILTER_REJECT;
      if (/^GuideX$/i.test(trimmed)) return NodeFilter.FILTER_REJECT;
      if (/^©\s*\d{4}\s*GuideX$/i.test(trimmed)) return NodeFilter.FILTER_REJECT;
      if (/^[\d\s.,:/\-–—•₹()+%]+$/.test(trimmed)) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });

  let n;
  while ((n = walker.nextNode())) {
    const match = n.nodeValue.match(/^(\s*)([\s\S]*?)(\s*)$/);
    if (match && match[2].trim()) {
      textEntries.push({ node: n, prefix: match[1], core: match[2], suffix: match[3] });
    }
  }
  return textEntries;
}

function getLangSelect() {
  return document.getElementById("language-select") || document.querySelector(".language-picker select");
}

function updatePickerUI(langCode, loading = false) {
  const sel = getLangSelect();
  const picker = document.querySelector(".language-picker");
  const badge = document.getElementById("active-lang-badge");
  if (sel) {
    sel.value = langCode;
    sel.dataset.langActive = "true";
  }
  if (badge) badge.textContent = langCode.toUpperCase();
  if (picker) picker.classList.toggle("is-loading", loading);
}

function restoreOriginalEnglish() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    if (el.dataset.enHtml) el.innerHTML = el.dataset.enHtml;
  });
  textEntries.forEach(({ node, prefix, core, suffix }) => {
    node.nodeValue = `${prefix}${core}${suffix}`;
  });
}

async function translateStringToHindi(text) {
  if (offlineHiPhrases[text]) return offlineHiPhrases[text];
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|hi`;
  const res = await fetch(url);
  if (!res.ok) return applyTokenHindi(text);
  const data = await res.json();
  const out = data?.responseData?.translatedText;
  if (!out || /MYMEMORY WARNING|QUERY LENGTH LIMIT|INVALID LANGUAGE PAIR/i.test(out)) {
    return applyTokenHindi(text);
  }
  return out.trim().replace(/गाइडएक्स|गाइड एक्स/gi, "GuideX");
}

async function applyLanguage(selectedLang) {
  const reqId = ++activeRequestId;
  const lang = selectedLang === "hi" ? "hi" : "en";
  document.documentElement.lang = lang;
  try { localStorage.setItem("guidex_lang", lang); } catch {}

  const i18nNodes = [...document.querySelectorAll("[data-i18n]")];
  i18nNodes.forEach((el) => {
    if (!el.dataset.enHtml) el.dataset.enHtml = el.innerHTML;
  });
  scanTextNodes();

  if (lang === "en") {
    updatePickerUI("en", false);
    restoreOriginalEnglish();
    return;
  }

  // Step 1: Apply all curated data-i18n Hindi strings immediately
  i18nNodes.forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (translations.hi[key]) {
      el.innerHTML = translations.hi[key];
    } else if (el.dataset.enHtml) {
      el.innerHTML = applyTokenHindi(el.dataset.enHtml);
    }
  });

  // Step 2: Apply cached & offline Hindi translations to every remaining text node
  const cacheKey = "guidex_tr_hi_v2";
  let cache = {};
  try { cache = JSON.parse(localStorage.getItem(cacheKey) || "{}"); } catch {}

  const uniqueToTranslate = [];
  const seen = new Set();

  textEntries.forEach(({ node, prefix, core, suffix }) => {
    if (offlineHiPhrases[core]) {
      node.nodeValue = `${prefix}${offlineHiPhrases[core]}${suffix}`;
    } else if (cache[core]) {
      node.nodeValue = `${prefix}${cache[core]}${suffix}`;
    } else {
      // Instant token fallback while API completes any remaining sentence
      node.nodeValue = `${prefix}${applyTokenHindi(core)}${suffix}`;
      if (!seen.has(core)) {
        seen.add(core);
        uniqueToTranslate.push(core);
      }
    }
  });

  if (uniqueToTranslate.length === 0) {
    updatePickerUI("hi", false);
    return;
  }

  updatePickerUI("hi", true);

  const workers = 4;
  let idx = 0;

  async function runWorker() {
    while (idx < uniqueToTranslate.length) {
      if (reqId !== activeRequestId) return;
      const str = uniqueToTranslate[idx++];
      try {
        const translated = await translateStringToHindi(str);
        if (reqId !== activeRequestId) return;
        if (translated) {
          cache[str] = translated;
          textEntries.forEach(({ node, prefix, core, suffix }) => {
            if (core === str) node.nodeValue = `${prefix}${translated}${suffix}`;
          });
        }
      } catch {
        // Keep token-translated fallback if offline
      }
    }
  }

  await Promise.all(Array.from({ length: workers }, runWorker));

  if (reqId === activeRequestId) {
    try { localStorage.setItem(cacheKey, JSON.stringify(cache)); } catch {}
    updatePickerUI("hi", false);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  scanTextNodes();
  const sel = getLangSelect();
  if (!sel) return;

  let saved = "en";
  try { saved = localStorage.getItem("guidex_lang") === "hi" ? "hi" : "en"; } catch {}
  updatePickerUI(saved, false);

  if (saved === "hi") {
    applyLanguage("hi");
  }

  sel.addEventListener("change", (e) => {
    applyLanguage(e.target.value);
  });
});
