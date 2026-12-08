// Central Configuration & Bilingual Dictionary (EN / UR) for MONTEWEST DAIRY PHARMA

export const MW_BASE_PATH = "/group-companies/montewest-dairy-pharma";
export const MONTE_VET_PATH = "/group-companies/monte-vet-services";

export const MW_CONFIG = {
  brandName: "MONTEWEST DAIRY PHARMA",
  shortName: "MONTEWEST",
  category: "Veterinary Pharmaceuticals, Animal Vaccines & Animal Healthcare Products",
  targetMarket: "Pakistan",
  tagline: "Western Quality. Local Expertise. Healthier Animals.",
  taglineUr: "مغربی معیار۔ مقامی مہارت۔ صحت مند جانور۔",
  altTagline: "Protecting Precious Animals, Advancing Pakistan’s Livestock Industry.",
  altTaglineUr: "قیمتی جانوروں کا تحفظ، پاکستان کی لائیو اسٹاک انڈسٹری کی ترقی۔",
  vision:
    "To protect Pakistan’s valuable livestock, dairy animals, poultry, pets, and other animals through scientifically validated healthcare products suited to locally circulating viral strains, bacterial pathogens, environmental conditions, and regional disease challenges.",
  visionUr:
    "مقامی طور پر پھیلنے والے وائرل سٹرینز، بیکٹیریل جراثیم، ماحولیاتی حالات اور علاقائی بیماریوں کے چیلنجز کے مطابق سائنسی طور پر مستند صحتِ حیوانات کی مصنوعات کے ذریعے پاکستان کے قیمتی لائیو اسٹاک، ڈیری جانوروں، پولٹری، پالتو اور دیگر جانوروں کا تحفظ۔",
  profile:
    "MONTEWEST DAIRY PHARMA specializes in high-quality veterinary pharmaceuticals, vaccines, nutritional supplements, and advanced animal healthcare solutions sourced from reputable Western manufacturers and evaluated for Pakistani field conditions.",
  phoneDisplay: "+92-42-38924750",
  phoneHref: "tel:+924238924750",
  technicalHotlineDisplay: "+92-304-7527498",
  technicalHotlineHref: "tel:+923047527498",
  whatsappNumber: "923047527498",
  whatsappDisplay: "+92-304-7527498",
  email: "info@montewestdairypharma.com",
  regulatoryEmail: "regulatory@montewestdairypharma.com",
  pvEmail: "pharmacovigilance@montewestdairypharma.com",
  hours: "Mon – Sat: 8:30 AM – 6:30 PM PKT | 24/7 Cold-Chain Monitoring",
  palette: {
    navy: "#103B65",
    teal: "#008D80",
    green: "#70B544",
    clinical: "#EAF4F8",
    white: "#FFFFFF",
  },
};

export function getMWWhatsAppLink(customMessage) {
  const text =
    customMessage ||
    "Assalam-o-Alaikum MONTEWEST DAIRY PHARMA, I would like technical product information or wholesale distribution assistance.";
  return `https://wa.me/${MW_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export const REGIONAL_HUBS = [
  {
    id: "lahore-hq",
    city: "Lahore",
    title: "Corporate Headquarters & Central 2°C–8°C Cold-Chain Hub",
    badge: "Primary Operations & Quality Assurance",
    address:
      "Plot 22-B, Veterinary Pharma & Biologics Enclave, Sundar / Raiwind Industrial Corridor, Lahore, Punjab, Pakistan",
    phone: "+92-42-38924750",
    email: "lahore@montewestdairypharma.com",
    hours: "Mon – Sat: 8:30 AM – 6:30 PM (24/7 Cold-Chain Telemetry)",
    capabilities: [
      "WHO-PQS aligned 2°C–8°C walk-in vaccine cold rooms",
      "Batch QA verification & QR serialization desk",
      "Technical DVM advisory & Punjab commercial dairy dispatch",
      "Veterinary pharmacovigilance & AMR surveillance coordination",
    ],
  },
  {
    id: "islamabad-regulatory",
    city: "Islamabad",
    title: "DRAP Regulatory Affairs & Northern Surveillance Office",
    badge: "Regulatory & Research Liaison",
    address:
      "Level 4, BioScience Corporate Plaza, Blue Area / Jinnah Avenue, Islamabad, Pakistan",
    phone: "+92-51-8442910",
    email: "regulatory@montewestdairypharma.com",
    hours: "Mon – Fri: 9:00 AM – 5:30 PM",
    capabilities: [
      "DRAP veterinary registration & import permit compliance",
      "National surveillance collaboration (FMD, LSD, PPR, AI)",
      "University & diagnostic laboratory research liaison",
      "Potohar, KP & Northern Pakistan distributor coordination",
    ],
  },
  {
    id: "karachi-coldchain",
    city: "Karachi",
    title: "Port Cold-Chain Clearance & Southern Distribution Hub",
    badge: "Western Import & Reefer Logistics",
    address:
      "Cold Logistics Zone, Suite 11, Shahrah-e-Faisal / Airport Cargo Corridor, Karachi, Sindh, Pakistan",
    phone: "+92-21-34592180",
    email: "logistics@montewestdairypharma.com",
    hours: "Mon – Sat: 8:00 AM – 8:00 PM (Airport Reefer Desk)",
    capabilities: [
      "Temperature-logged air & sea reefer customs clearance",
      "Sindh & Balochistan dairy, buffalo & poultry distribution",
      "Validated insulated passive shippers with data loggers",
      "Direct port-to-warehouse excursion auditing",
    ],
  },
];

export const HERO_SLIDES = [
  {
    id: "western-quality",
    badge: "Western Quality · Local Expertise",
    badgeUr: "مغربی معیار · مقامی مہارت",
    tag: "DRAP-Aligned Veterinary Portfolio",
    title: "Western Quality. Local Expertise. Healthier Animals.",
    titleUr: "مغربی معیار۔ مقامی مہارت۔ صحت مند جانور۔",
    subtitle:
      "High-quality veterinary pharmaceuticals, strain-evaluated vaccines, and precision animal nutrition sourced from reputable Western standards and tailored for Pakistan’s dairy, livestock, poultry, equine, and companion animal sectors.",
    subtitleUr:
      "پاکستان کے ڈیری، لائیو اسٹاک، پولٹری، گھوڑوں اور پالتو جانوروں کے شعبوں کے لیے اعلیٰ معیار کی ویٹرنری ادویات، مقامی سٹرینز سے ہم آہنگ ویکسینز اور متوازن غذائی سپلیمنٹس۔",
    image: "/montewest/hero-pakistan-surveillance.jpg",
    primaryCta: { label: "Explore Vaccine Catalogue", labelUr: "ویکسین کیٹلاگ دیکھیں", href: `${MW_BASE_PATH}/vaccines` },
    secondaryCta: { label: "Pakistan Disease Solutions", labelUr: "پاکستان بیماریوں کے حل", href: `${MW_BASE_PATH}/pakistan-disease-solutions` },
  },
  {
    id: "cold-chain",
    badge: "Validated 2°C–8°C Biologics Integrity",
    badgeUr: "تصدیق شدہ 2°C–8°C کولڈ چین نظام",
    tag: "FMD · LSD · HS · PPR · Poultry",
    title: "Protecting Precious Animals, Advancing Pakistan’s Livestock Industry.",
    titleUr: "قیمتی جانوروں کا تحفظ، پاکستان کی لائیو اسٹاک انڈسٹری کی ترقی۔",
    subtitle:
      "Every vaccine batch is evaluated against locally circulating serotypes—including Pakistan FMD O, A, Asia-1 and emerging SAT1 vigilance—and protected through end-to-end refrigerated logistics and QR batch authenticity verification.",
    subtitleUr:
      "ہر ویکسین بیچ کا مقامی سٹرینز (بشمول منہ کھر O, A, Asia-1 اور SAT1 خطرات) کے خلاف جائزہ لیا جاتا ہے اور مکمل کولڈ چین و QR تصدیق کے ساتھ فراہم کیا جاتا ہے۔",
    image: "/montewest/hero-vaccine-coldchain.jpg",
    primaryCta: { label: "Verify Product Batch / QR", labelUr: "بیچ اور QR تصدیق کریں", href: `${MW_BASE_PATH}/product-verification` },
    secondaryCta: { label: "Quality & Cold-Chain Standards", labelUr: "کوالٹی اور کولڈ چین معیار", href: `${MW_BASE_PATH}/quality-assurance` },
  },
  {
    id: "scientific-surveillance",
    badge: "Pakistan Pathogen Surveillance Division",
    badgeUr: "پاکستان جراثیم و وبائی نگرانی ڈویژن",
    tag: "AMR Stewardship & Lab Partnerships",
    title: "Scientifically Validated Protection Against Regional Disease Challenges.",
    titleUr: "علاقائی بیماریوں کے خلاف سائنسی طور پر مستند تحفظ۔",
    subtitle:
      "Rather than assuming imported products automatically match regional pathogens, MONTEWEST DAIRY PHARMA bridges Western GMP pharmacology with Pakistani field epidemiology, mastitis susceptibility monitoring, and DVM education.",
    subtitleUr:
      "مغربی GMP فارماکولوجی کو پاکستانی فیلڈ وبائیات، مسٹائٹس کی نگرانی اور ویٹرنری ڈاکٹروں کی سائنسی تربیت سے جوڑ کر کسانوں کے معاشی نقصانات میں کمی۔",
    image: "/montewest/hero-research-biosecurity.jpg",
    primaryCta: { label: "Pharmaceutical Catalogue", labelUr: "ادویات کا کیٹلاگ", href: `${MW_BASE_PATH}/pharmaceuticals` },
    secondaryCta: { label: "Become a Distributor / DVM Portal", labelUr: "ڈسٹریبیوٹر / ڈاکٹر پورٹل", href: `${MW_BASE_PATH}/distributors` },
  },
];

export const HOME_METRICS = [
  { value: "12", label: "Target Animal Categories", labelUr: "جانوروں کی اقسام", sub: "Dairy, Buffaloes, Poultry, Pets & Wildlife" },
  { value: "78+", label: "Proposed Vaccine Portfolio", labelUr: "مجوزہ ویکسینز", sub: "Evaluated across 7 species groups" },
  { value: "30", label: "Pharmaceutical Divisions", labelUr: "دواسازی ڈویژنز", sub: "10 Primary + 20 Specialized Categories" },
  { value: "2–8°C", label: "Monitored Cold Chain", labelUr: "محفوظ کولڈ چین", sub: "Port clearance to farm delivery" },
  { value: "12", label: "Pakistan Priority Diseases", labelUr: "اہم مقامی بیماریاں", sub: "Strain-matching & AMR vigilance" },
];

export const MASTER_PROJECT_REGISTER = [
  {
    projectNo: "01",
    name: "MONTE VET SERVICES",
    scope: "Comprehensive veterinary and animal healthcare services",
    href: MONTE_VET_PATH,
    badge: "Clinical & Field Services",
  },
  {
    projectNo: "02",
    name: "MONTEWEST DAIRY PHARMA",
    scope: "Western veterinary medicines, vaccines, animal nutrition and Pakistan-specific disease protection",
    href: MW_BASE_PATH,
    badge: "Veterinary Pharmaceuticals & Biologics",
  },
];

export const REGULATORY_DISCLAIMERS = {
  vaccines:
    "Proposed portfolio categories — not universal vaccination schedules. Product availability, DRAP registration status, species approval, and regional disease risk must be confirmed with a licensed veterinarian prior to administration.",
  pharmaceuticals:
    "Prescription veterinary medicines must be supplied and used strictly under applicable veterinary supervision (RVMP licensed DVM), adhering to antimicrobial stewardship guidelines and mandatory milk, meat, and egg withdrawal periods.",
  partners:
    "The international pharmaceutical companies listed represent prospective manufacturing partners being evaluated for authorized distribution, import, and commercial partnerships — not confirmed affiliations or authorized distributorships.",
  masterRegister:
    "Proposed service and product portfolios remain subject to confirmation of actual business capabilities, executed supplier agreements, DRAP regulatory approvals, and local scientific evidence.",
};

export const NAV_ITEMS = [
  { label: "Home", labelUr: "ہوم", href: MW_BASE_PATH },
  {
    label: "Products",
    labelUr: "مصنوعات",
    href: `${MW_BASE_PATH}/pharmaceuticals`,
    children: [
      { label: "Our Vaccines", labelUr: "ویکسینز", desc: "78+ vaccines across 7 animal groups", href: `${MW_BASE_PATH}/vaccines` },
      { label: "Veterinary Pharmaceuticals", labelUr: "ویٹرنری ادویات", desc: "10 primary + 20 specialized divisions", href: `${MW_BASE_PATH}/pharmaceuticals` },
      { label: "Animal Nutrition", labelUr: "جانوروں کی غذائیت", desc: "Vitamins, minerals, rumen & heat stress", href: `${MW_BASE_PATH}/animal-nutrition` },
      { label: "Browse by Animal", labelUr: "جانور کے لحاظ سے تلاش", desc: "All 12 target animal categories", href: `${MW_BASE_PATH}/animals` },
    ],
  },
  {
    label: "Science & Quality",
    labelUr: "تحقیق اور معیار",
    href: `${MW_BASE_PATH}/pakistan-disease-solutions`,
    children: [
      { label: "Pakistan Disease Solutions", labelUr: "پاکستان بیماریوں کے حل", desc: "FMD SAT1, LSD, PPR, HS & local matching", href: `${MW_BASE_PATH}/pakistan-disease-solutions` },
      { label: "Research & Innovation", labelUr: "تحقیق و جدت", desc: "Surveillance, AMR & lab partnerships", href: `${MW_BASE_PATH}/research-innovation` },
      { label: "Quality Assurance", labelUr: "کوالٹی اشورنس", desc: "DRAP compliance, cold-chain & pharmacovigilance", href: `${MW_BASE_PATH}/quality-assurance` },
      { label: "International Partners", labelUr: "عالمی شراکت دار", desc: "12 prospective Western manufacturers", href: `${MW_BASE_PATH}/international-partners` },
    ],
  },
  { label: "Knowledge", labelUr: "علمی مرکز", href: `${MW_BASE_PATH}/knowledge-center` },
  { label: "About Us", labelUr: "ہمارے بارے میں", href: `${MW_BASE_PATH}/about` },
  { label: "Contact", labelUr: "رابطہ", href: `${MW_BASE_PATH}/contact` },
];

export const UI_TRANSLATIONS = {
  en: {
    verifyBatch: "Verify Batch / QR",
    whatsappDesk: "WhatsApp Vet Desk",
    switchLang: "اردو",
    langCode: "EN",
    featuredCatalogue: "Advanced Pharmaceutical & Vaccine Catalogue",
    browseByAnimal: "Browse by Target Animal Category",
    diseaseDifferentiator: "Pakistan-Specific Disease Protection Division",
    coldChainTitle: "End-to-End 2°C–8°C Cold-Chain & DRAP Compliance",
    partnersTitle: "Prospective International Pharmaceutical Partners",
    quickVerifyTitle: "Instant QR & Batch Authenticity Verification",
    downloadDatasheet: "Technical Datasheet",
    requestQuote: "Request Wholesale Quote",
    learnMore: "Explore Division",
    viewAll: "View Full Catalogue",
    reportAdverse: "Pharmacovigilance Reporting",
    vetPortal: "DVM & B2B Portal",
    disclaimerHeading: "Regulatory & Scientific Notice",
  },
  ur: {
    verifyBatch: "بیچ / QR تصدیق",
    whatsappDesk: "واٹس ایپ ویٹرنری ہیلپ",
    switchLang: "English",
    langCode: "اردو",
    featuredCatalogue: "جدید ویٹرنری ادویات اور ویکسینز کا کیٹلاگ",
    browseByAnimal: "جانور کی قسم کے مطابق مصنوعات تلاش کریں",
    diseaseDifferentiator: "پاکستان کی مقامی بیماریوں سے تحفظ کا خصوصی شعبہ",
    coldChainTitle: "مکمل 2°C–8°C کولڈ چین اور DRAP معیار کی پاسداری",
    partnersTitle: "مجوزہ عالمی فارماسیوٹیکل شراکت دار",
    quickVerifyTitle: "فوری QR اور بیچ نمبر کی اصلیت کی تصدیق",
    downloadDatasheet: "تکنیکی ڈیٹا شیٹ",
    requestQuote: "ہول سیل کوٹیشن حاصل کریں",
    learnMore: "تفصیل دیکھیں",
    viewAll: "مکمل کیٹلاگ دیکھیں",
    reportAdverse: "ادویات کے مضر اثرات کی رپورٹ",
    vetPortal: "ڈاکٹر اور ڈسٹریبیوٹر پورٹل",
    disclaimerHeading: "قانونی اور سائنسی وضاحت",
  },
};
