// Veterinary Knowledge Center Articles & Product Batch/QR Verification Registry

export const KNOWLEDGE_ARTICLES = [
  {
    slug: "fmd-sat1-surveillance-vaccine-matching-pakistan",
    category: "Disease Surveillance",
    species: "Dairy Cattle & Buffaloes",
    readTime: "7 min read",
    date: "November 2026",
    image: "/montewest/hero-pakistan-surveillance.jpg",
    title: "FMD Vaccine Matching in Pakistan: Beyond O, A & Asia-1 Toward SAT1 Preparedness",
    titleUr: "پاکستان میں منہ کھر (FMD) ویکسین میچنگ اور SAT1 سے بچاؤ کی تیاری",
    summary:
      "Why static imported vaccines cannot be assumed effective without local serotype evaluation, and what FAO’s 2026 SAT1 regional risk assessment means for Pakistani commercial dairy farms.",
    keyTakeaways: [
      "Pakistan’s historical trivalent FMD coverage targets O, A, and Asia-1, yet viral evolution and regional SAT1 threats require active surveillance.",
      "Vaccine potency depends equally on antigenic r1 matching and unbroken 2°C–8°C cold-chain handling.",
      "High-yielding Holstein and Nili-Ravi herds require biosecurity quarantine alongside veterinarian-supervised immunization schedules.",
    ],
    sections: [
      {
        heading: "Why Western Origin Alone Is Not Enough Without Strain Matching",
        body: "Foot and Mouth Disease virus exhibits seven distinct immunologically separate serotypes with limited cross-protection. A high-purity Western-manufactured vaccine built around European or South American sub-lineages must be rigorously verified against Pakistan’s field isolates through vaccine matching (r1-value) data before deployment.",
      },
      {
        heading: "Understanding the 2026 SAT1 Vigilance Signal",
        body: "Following FAO regional risk assessments noting the movement risk of SAT1 alongside endemic O, A, and Asia-1 circulation, progressive dairy managers and provincial veterinary teams must pair routine vaccination with rapid diagnostic sampling whenever post-vaccination outbreaks occur.",
      },
      {
        heading: "Cold-Chain & Farm Biosecurity Checklist",
        body: "Never freeze oil-adjuvanted FMD vaccines—freezing breaks the emulsion and destroys immunogenicity. Verify the batch QR code, check temperature indicator logs at receipt, use clean needles, and quarantine newly acquired livestock for 21 days.",
      },
    ],
  },
  {
    slug: "vaccine-cold-chain-sops-pakistan-summers",
    category: "Cold-Chain & Quality",
    species: "All Livestock & Poultry",
    readTime: "6 min read",
    date: "October 2026",
    image: "/montewest/hero-vaccine-coldchain.jpg",
    title: "Protecting 2°C–8°C Vaccine Potency in 46°C Pakistani Summer Conditions",
    titleUr: "پاکستان کی شدید گرمی میں 2°C–8°C ویکسین کولڈ چین کی حفاظت",
    summary:
      "Practical cold-chain Standard Operating Procedures (SOPs) for distributors, veterinary clinics, and farm managers to prevent silent heat or freeze damage to biologicals.",
    keyTakeaways: [
      "Both overheating (>8°C) and accidental freezing (<0°C) permanently destroy vaccine efficacy.",
      "Condition ice packs to 0°C before packing to avoid freezing adjacent aluminum- or oil-adjuvanted vials.",
      "Always reconstitute lyophilized vaccines (LSD, PPR, ND, IBD) with chilled diluent and shield from direct sunlight.",
    ],
    sections: [
      {
        heading: "The Two Silent Killers of Vaccine Potency",
        body: "In field audits across South Asia, vaccine failure often stems from preventable handling gaps: exposing live freeze-dried vaccines to sunlight during farm rounds, or placing oil-emulsion vials directly against hard-frozen -18°C ice bricks.",
      },
      {
        heading: "Clinic & Farm Refrigerator Best Practices",
        body: "Store vaccines on middle shelves—never in refrigerator door racks or directly under freezer evaporators. Maintain a calibrated min/max digital thermometer with twice-daily logs and UPS/inverter backup against load-shedding.",
      },
    ],
  },
  {
    slug: "bovine-mastitis-amr-stewardship-guide",
    category: "Antimicrobial Stewardship",
    species: "Dairy Cattle & Buffaloes",
    readTime: "8 min read",
    date: "October 2026",
    image: "/montewest/dairy-parlor.jpg",
    title: "Evidence-Based Mastitis Control: Milk Culture, Antibiograms & Withdrawal Compliance",
    titleUr: "مسٹائٹس کا سائنسی کنٹرول: کلچر ٹیسٹ اور دودھ کی محفوظ مدت",
    summary:
      "How Pakistani dairy farms can slash clinical mastitis losses, curb antimicrobial resistance (AMR), and protect consumer milk quality using diagnostics, dry-cow sealants, and responsible veterinary prescribing.",
    keyTakeaways: [
      "Up to 35% of mild clinical mastitis quarters yield no bacterial growth on culture and benefit more from NSAIDs and supportive care than blind broad-spectrum antibiotics.",
      "Internal teat sealants paired with selective dry-cow therapy cut fresh-cow udder infections dramatically.",
      "Strict adherence to milk withdrawal periods protects public health and dairy processor acceptance.",
    ],
    sections: [
      {
        heading: "Moving Beyond Trial-and-Error Intramammary Therapy",
        body: "Blindly rotating critically important antibiotics drives multi-drug resistant Staphylococcus aureus and coliform strains on dairy farms. Submitting aseptic pre-treatment milk samples to collaborating veterinary laboratories identifies exact pathogens and effective drugs.",
      },
      {
        heading: "Parlor Hygiene & Dry-Cow Prevention",
        body: "Prevention delivers 5x higher return than treatment. Standardize pre-milking teat dipping, single-use paper towels, vacuum-pulsation maintenance, post-milking barrier dips, and clean dry bedding.",
      },
    ],
  },
  {
    slug: "dairy-heat-stress-rumen-buffering-pakistan",
    category: "Animal Nutrition",
    species: "Dairy Cattle & Buffaloes",
    readTime: "6 min read",
    date: "September 2026",
    image: "/montewest/pharma-nutrition.jpg",
    title: "Combating Summer Heat Stress & Sub-Acute Ruminal Acidosis (SARA) in Dairy Herds",
    titleUr: "گرمی کے تناؤ اور معدے کی تیزابیت (SARA) سے ڈیری جانوروں کا تحفظ",
    summary:
      "Nutritional pharmacology strategies combining electrolytes, betaine, live yeast probiotics, and rumen buffers to protect milk production and fertility when THI exceeds 78.",
    keyTakeaways: [
      "Panting cows lose salivary bicarbonate, triggering dangerous drops in rumen pH and butterfat depression.",
      "Potassium carbonate, betaine osmoprotectants, and Vitamin C restore cellular hydration and feed intake.",
      "Mycotoxin binders are essential during hot humid monsoon storage to block aflatoxin M1 in milk.",
    ],
    sections: [
      {
        heading: "Why Heat Stress Triggers Rumen Acidosis",
        body: "Under Pakistani summer heat (42°C–48°C), dairy cattle and dark-skinned buffaloes reduce forage intake while panting heavily. Drooling depletes natural bicarbonate buffering, rapidly lowering rumen pH below 5.8 and causing laminitis and milk-fat inversion.",
      },
      {
        heading: "Integrated Cooling & Precision Supplementation",
        body: "Combine sprinkler-and-fan evaporative cooling with high-density night feeding, multi-stage rumen buffers, live yeast cultures, and balanced potassium/sodium electrolytes.",
      },
    ],
  },
  {
    slug: "ppr-ccpp-biosecurity-small-ruminants",
    category: "Small Ruminant Health",
    species: "Sheep & Goats",
    readTime: "5 min read",
    date: "September 2026",
    image: "/montewest/livestock-pasture.jpg",
    title: "Protecting Beetal Goats & Kajli Sheep: PPR, CCPP & Enterotoxemia Field Guide",
    titleUr: "بیتل بکریوں اور کجلی بھیڑوں میں PPR، CCPP اور انٹیروٹاکسیمیا سے بچاؤ",
    summary:
      "A practical herd health blueprint for commercial goat and sheep farms addressing respiratory outbreaks, diagnostic confirmation of CCPP, and sudden-death clostridial prevention.",
    keyTakeaways: [
      "Differentiate CCPP from Pasteurellosis and PPR via veterinary diagnostics prior to targeted therapy.",
      "Pre-vaccinate kids and lambs against Enterotoxemia before transitioning to grain/wanda fattening rations.",
      "Quarantine all new mandi/market purchases for 21 days with strategic deworming.",
    ],
    sections: [
      {
        heading: "Diagnostic Clarity Saves Entire Flocks",
        body: "Goat respiratory outbreaks in Pakistan are frequently misattributed to a single pathogen. Confirming Mycoplasma capricolum subsp. capripneumoniae (CCPP) vs. viral PPR guides accurate vaccination and prevents devastating flock losses.",
      },
      {
        heading: "Nutrition & Clostridial Readiness",
        body: "Rapid dietary energy jumps trigger Clostridium perfringens Type D toxin release (Enterotoxemia). Timely multivalent clostridial toxoid immunization protects the healthiest, fastest-growing stock.",
      },
    ],
  },
  {
    slug: "poultry-nd-ib-biosecurity-antimicrobial-reduction",
    category: "Poultry Science",
    species: "Poultry",
    readTime: "7 min read",
    date: "August 2026",
    image: "/montewest/animal-poultry.jpg",
    title: "Modern Poultry Immunization: Matching ND & IB Variants While Reducing Antibiotic Use",
    titleUr: "پولٹری میں ND اور IB کی جدید ویکسینیشن اور اینٹی بائیوٹکس کا محفوظ استعمال",
    summary:
      "Aligning broiler and layer vaccination against locally circulating Newcastle and Infectious Bronchitis variants with coccidiosis vaccines, mycotoxin management, and validated biosecurity.",
    keyTakeaways: [
      "Regional IB variant protectotypes prevent false layers, nephritis, and secondary E. coli airsacculitis.",
      "Hatchery coccidiosis vaccination restores anticoccidial sensitivity and improves gut integrity.",
      "Always verify egg and broiler meat withdrawal periods strictly prior to market harvest.",
    ],
    sections: [
      {
        heading: "Sero-Monitoring & Variant Intelligence",
        body: "Effective poultry immunization relies on maternal antibody profiling (especially for IBD/Gumboro timing) and periodic PCR surveillance of circulating ND and IB strains across Pakistan’s poultry estates.",
      },
      {
        heading: "Biosecurity & Virucidal Hygiene",
        body: "No vaccine compensates for broken biosecurity. Standardize vehicle tire-dips, dedicated shed footwear, water-line biofilm sanitation, and validated broad-spectrum virucidal disinfection between flocks.",
      },
    ],
  },
];

export function getArticleBySlug(slug) {
  return KNOWLEDGE_ARTICLES.find((a) => a.slug === slug);
}

// Product Batch & QR Authenticity Verification Registry (Demo Reference Batches for Live Testing)
export const VERIFIABLE_BATCHES = [
  {
    batchNumber: "MW-FMD-2604A",
    qrCode: "MWDP-QR-8841-FMD2604A",
    productName: "FMD Multivalent Inactivated Vaccine (O, A, Asia-1 Surveillance-Evaluated)",
    category: "Cattle & Buffalo Vaccines",
    targetSpecies: "Dairy Cattle, Buffaloes, Sheep & Goats",
    origin: "Western EU-GMP Partner Facility (Evaluation Batch Format)",
    drapRef: "DRAP-VET-BIO-REF-2026-0412 (Illustrative Verification Format)",
    mfgDate: "2026-04-15",
    expiryDate: "2028-04-14",
    status: "VERIFIED_AUTHENTIC",
    coldChainStatus: "2.4°C – 6.1°C Continuously Logged (Zero Excursions)",
    hub: "Lahore Central Cold-Chain Hub — Vault B2",
    withdrawalPeriod: "Zero milk/meat withdrawal (inactivated biological — verify registered label)",
    stewardshipNote: "Administer under licensed DVM guidance. Do not freeze.",
  },
  {
    batchNumber: "MW-LSD-2608B",
    qrCode: "MWDP-QR-5219-LSD2608B",
    productName: "Lumpy Skin Disease (LSD) Homologous Live-Attenuated Vaccine",
    category: "Cattle & Buffalo Vaccines",
    targetSpecies: "Dairy Cattle",
    origin: "Western EU-GMP Partner Facility (Evaluation Batch Format)",
    drapRef: "DRAP-VET-BIO-REF-2026-0835 (Illustrative Verification Format)",
    mfgDate: "2026-08-01",
    expiryDate: "2028-07-31",
    status: "VERIFIED_AUTHENTIC",
    coldChainStatus: "3.1°C – 5.8°C Continuously Logged (Zero Excursions)",
    hub: "Karachi Reefer Clearance -> Lahore Vault A1",
    withdrawalPeriod: "Zero milk/meat withdrawal (verify local label)",
    stewardshipNote: "Reconstitute with supplied sterile diluent; protect from direct sunlight.",
  },
  {
    batchNumber: "MW-HS-2602C",
    qrCode: "MWDP-QR-3194-HS2602C",
    productName: "Hemorrhagic Septicemia (HS) Oil-Adjuvanted Bacterin (Local Type Matched)",
    category: "Cattle & Buffalo Vaccines",
    targetSpecies: "Buffaloes & Dairy Cattle",
    origin: "Western GMP Evaluated Biological",
    drapRef: "DRAP-VET-BIO-REF-2026-0219 (Illustrative Verification Format)",
    mfgDate: "2026-02-20",
    expiryDate: "2027-02-19",
    status: "EXPIRING_SOON",
    coldChainStatus: "2.8°C – 6.5°C Continuously Logged (Zero Excursions)",
    hub: "Lahore Central Cold-Chain Hub — Vault C1",
    withdrawalPeriod: "Verify product label prior to slaughter.",
    stewardshipNote: "Batch is authentic but approaching expiry window — prioritize timely use under DVM guidance.",
  },
  {
    batchNumber: "MW-MAST-2611D",
    qrCode: "MWDP-QR-7742-MAST2611D",
    productName: "Dry-Cow Internal Teat Sealant & Udder Protection Pack",
    category: "Mastitis & Udder Healthcare",
    targetSpecies: "Dairy Cattle & Buffaloes",
    origin: "European Veterinary Pharmaceutical Facility (Evaluation Format)",
    drapRef: "DRAP-VET-PH-REF-2026-1104 (Illustrative Verification Format)",
    mfgDate: "2026-06-10",
    expiryDate: "2029-06-09",
    status: "VERIFIED_AUTHENTIC",
    coldChainStatus: "Ambient Controlled 15°C – 25°C Verified",
    hub: "Lahore Dry Pharma Warehouse — Zone D4",
    withdrawalPeriod: "Follow strict milk & meat withdrawal instructions per prescription label.",
    stewardshipNote: "Prescription veterinary product — dispense under licensed DVM supervision.",
  },
  {
    batchNumber: "MW-PPR-2401E",
    qrCode: "MWDP-QR-1098-PPR2401E",
    productName: "Peste des Petits Ruminants (PPR) Homologous Vaccine (Historical Sample)",
    category: "Sheep & Goat Vaccines",
    targetSpecies: "Sheep & Goats",
    origin: "Western GMP Evaluated Biological",
    drapRef: "DRAP-VET-BIO-REF-2024-0102 (Illustrative Verification Format)",
    mfgDate: "2024-01-15",
    expiryDate: "2026-01-14",
    status: "EXPIRED",
    coldChainStatus: "Historical Batch — Past Expiry Date",
    hub: "Archived Batch Record",
    withdrawalPeriod: "DO NOT ADMINISTER — EXPIRED STOCK",
    stewardshipNote:
      "WARNING: This batch is past its labeled expiry date. Quarantine immediately and contact MONTEWEST Quality Assurance for safe disposal guidance.",
  },
];

export function lookupBatchOrQr(rawQuery) {
  const cleaned = String(rawQuery || "")
    .trim()
    .toUpperCase()
    .replace(/\s+/g, "");
  if (!cleaned) return null;

  return (
    VERIFIABLE_BATCHES.find(
      (b) =>
        b.batchNumber.toUpperCase() === cleaned ||
        b.qrCode.toUpperCase() === cleaned ||
        b.batchNumber.replace(/-/g, "").toUpperCase() === cleaned.replace(/-/g, "")
    ) || null
  );
}
