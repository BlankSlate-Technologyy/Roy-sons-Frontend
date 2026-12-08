// Pakistan-Specific Disease Protection Division, Prospective Western Partners & Quality Assurance / Research

export const PAKISTAN_PRIORITY_DISEASES = [
  {
    id: "fmd",
    name: "Foot and Mouth Disease (FMD)",
    nameUr: "منہ کھر کی بیماری (FMD)",
    severity: "Critical National Priority",
    riskLevel: "Very High",
    species: ["Dairy Cattle", "Buffaloes", "Sheep", "Goats"],
    speciesSlugs: ["dairy-cattle", "buffaloes", "sheep", "goats"],
    recommendedFocus: "Vaccine matching against locally circulating serotypes and strains",
    peakSeason: "Year-round with spikes during winter movement, spring & Eid livestock transit",
    regions: ["Punjab Dairy Belt", "Sindh Karachi Dairy Colonies", "KP", "Balochistan"],
    surveillanceInsight:
      "Pakistan has historically utilized trivalent FMD vaccines targeting serotypes O, A, and Asia-1. However, FAO’s 2026 risk assessment also highlights the threat of SAT1 introduction into the region—demonstrating why continuous field sampling, r1-value vaccine matching, and rapid serotype readiness are critical rather than relying on static generic imports.",
    keyActions: [
      "Evaluate vaccine antigen matching (O, A, Asia-1 + SAT1 preparedness) against current national surveillance reports.",
      "Maintain strict 2°C–8°C cold-chain integrity—oil-adjuvanted FMD emulsions lose potency rapidly if frozen or overheated.",
      "Pair herd immunization with vehicle disinfection and quarantine of newly purchased cattle and buffaloes.",
    ],
    relatedVaccineIds: ["vac-cb-01", "vac-sg-02"],
    relatedPharmaIds: ["disinfectants-biosecurity", "pain-anti-inflammatory", "antibiotics-antibacterials"],
  },
  {
    id: "lsd",
    name: "Lumpy Skin Disease (LSD)",
    nameUr: "لمپی اسکن ڈیزیز (LSD)",
    severity: "High Seasonal Epidemic Risk",
    riskLevel: "Very High — Cattle",
    species: ["Dairy Cattle"],
    speciesSlugs: ["dairy-cattle"],
    recommendedFocus: "Authorized vaccines with demonstrated effectiveness",
    peakSeason: "Late Spring through Monsoon (April – October biting-insect peak)",
    regions: ["Sindh", "Central & Southern Punjab", "KP Riverine Plains"],
    surveillanceInsight:
      "Vector-transmitted Capripoxvirus devastating exotic Holstein, Jersey, and crossbred dairy herds with skin nodules, fever, abortion, permanent hide damage, and severe milk loss. Demands DRAP-authorized homologous or validated effective strains administered before vector emergence.",
    keyActions: [
      "Verify authorized strain potency and cold-chain thermal logs prior to pre-summer vaccination.",
      "Combine immunization with approved fly/tick vector control and skin-lesion supportive care.",
    ],
    relatedVaccineIds: ["vac-cb-02"],
    relatedPharmaIds: ["tick-external-parasite", "pain-anti-inflammatory", "disinfectants-biosecurity"],
  },
  {
    id: "ppr",
    name: "Peste des Petits Ruminants (PPR)",
    nameUr: "بکریوں اور بھیڑوں کا طاعون (PPR)",
    severity: "National Eradication Priority",
    riskLevel: "Very High — Small Ruminants",
    species: ["Sheep", "Goats"],
    speciesSlugs: ["sheep", "goats"],
    recommendedFocus: "Quality-assured vaccines consistent with national control programs",
    peakSeason: "Winter Stress, Dry-to-Wet Transitions & Pre-Qurbani Animal Markets",
    regions: ["Nationwide — Punjab, Sindh, Balochistan, KP, Potohar"],
    surveillanceInsight:
      "Highly contagious morbillivirus causing catastrophic mortality in goats and sheep. MONTEWEST aligns evaluation with WOAH/FAO Global PPR Eradication standards and thermostable/quality-verified cold-chain handling.",
    keyActions: [
      "Source quality-assured homologous PPR vaccines verified for viable viral titer at point of use.",
      "Reconstitute lyophilized vials strictly with chilled sterile diluent and administer within recommended window.",
    ],
    relatedVaccineIds: ["vac-sg-01"],
    relatedPharmaIds: ["fluid-therapy-electrolytes", "antibiotics-antibacterials", "disinfectants-biosecurity"],
  },
  {
    id: "hs",
    name: "Hemorrhagic Septicemia (HS)",
    nameUr: "گل گھوٹو (HS)",
    severity: "Acute Fatal Monsoon Priority",
    riskLevel: "Very High — Buffaloes & Cattle",
    species: ["Buffaloes", "Dairy Cattle"],
    speciesSlugs: ["buffaloes", "dairy-cattle"],
    recommendedFocus: "Protection against locally relevant bacterial types",
    peakSeason: "Pre-Monsoon & Monsoon Humidity (June – September)",
    regions: ["Canal-Irrigated Punjab", "Lower Sindh", "Riverine Buffalo Belts"],
    surveillanceInsight:
      "Peracute Pasteurella multocida B:2 septicemia kills prized Nili-Ravi and Kundi buffaloes within 24 hours. Pre-monsoon oil-adjuvanted immunization matched to regional serotypes prevents catastrophic farmer wipeouts.",
    keyActions: [
      "Complete herd immunization 4–6 weeks ahead of monsoon onset.",
      "Ensure early veterinary intervention with sensitivity-guided antibacterials and anti-inflammatories during acute field outbreaks.",
    ],
    relatedVaccineIds: ["vac-cb-03"],
    relatedPharmaIds: ["antibiotics-antibacterials", "pain-anti-inflammatory"],
  },
  {
    id: "nd",
    name: "Newcastle Disease (ND)",
    nameUr: "رانی کھیت (ND)",
    severity: "Commercial Poultry Critical Threat",
    riskLevel: "Very High — Poultry",
    species: ["Poultry"],
    speciesSlugs: ["poultry"],
    recommendedFocus: "Effectiveness against circulating viral strains",
    peakSeason: "Year-round with severe peaks in Winter & Spring",
    regions: ["Punjab Poultry Corridor", "Karachi/Sindh", "Hazara & KP"],
    surveillanceInsight:
      "Velogenic NDV genotypes circulating across Pakistan’s high-density poultry belts require scientifically matched live-prime and high-potency inactivated/vector programs coupled with HI titer sero-monitoring.",
    keyActions: [
      "Verify cold-chain and drinking-water chlorine neutralization during live spray/water vaccination.",
      "Monitor flock hemagglutination-inhibition (HI) titers via collaborating diagnostic labs.",
    ],
    relatedVaccineIds: ["vac-pl-01"],
    relatedPharmaIds: ["disinfectants-biosecurity", "fluid-therapy-electrolytes"],
  },
  {
    id: "ai",
    name: "Avian Influenza (AI)",
    nameUr: "برڈ فلو / ایویئن انفلوئنزا",
    severity: "Regulated National Surveillance Priority",
    riskLevel: "High — Regulatory Controlled",
    species: ["Poultry"],
    speciesSlugs: ["poultry"],
    recommendedFocus: "Authorized vaccines matched to relevant strains",
    peakSeason: "Cooler Months (October – March) & Migratory Bird Windows",
    regions: ["Commercial Broiler, Layer & Breeder Clusters Nationwide"],
    surveillanceInsight:
      "Both low-pathogenic H9N2 co-infections and regulated subtype surveillance require strict adherence to Pakistani regulatory authorization, clade matching, and uncompromising shed biosecurity.",
    keyActions: [
      "Deploy only DRAP/nationally authorized Avian Influenza vaccine programs matched to confirmed clades.",
      "Enforce wild-bird netting, shower-in biosecurity, and validated virucidal disinfection.",
    ],
    relatedVaccineIds: ["vac-pl-04"],
    relatedPharmaIds: ["disinfectants-biosecurity", "vitamins-minerals"],
  },
  {
    id: "ib",
    name: "Infectious Bronchitis (IB)",
    nameUr: "انفیکشیس برونکائٹس (IB)",
    severity: "High Variant-Driven Poultry Risk",
    riskLevel: "High — Poultry",
    species: ["Poultry"],
    speciesSlugs: ["poultry"],
    recommendedFocus: "Protection against regional viral variants",
    peakSeason: "Autumn, Winter & Poor-Ventilation Periods",
    regions: ["Commercial Broiler & Layer Belts Nationwide"],
    surveillanceInsight:
      "Avian coronaviruses mutate frequently, generating nephropathogenic and oviduct-damaging regional variants. Protectotype evaluation ensures broad cross-protection rather than single classic-strain reliance.",
    keyActions: [
      "Use PCR variant typing in collaborating labs to optimize classic + variant protectotype combinations.",
      "Support affected flocks with kidney-support electrolytes and strict shed ventilation control.",
    ],
    relatedVaccineIds: ["vac-pl-03"],
    relatedPharmaIds: ["fluid-therapy-electrolytes", "disinfectants-biosecurity"],
  },
  {
    id: "mastitis",
    name: "Bovine Mastitis",
    nameUr: "تھنوں کی سوزش / مسٹائٹس",
    severity: "#1 Hidden Dairy Economic Loss",
    riskLevel: "Very High — Dairy Cattle & Buffaloes",
    species: ["Dairy Cattle", "Buffaloes"],
    speciesSlugs: ["dairy-cattle", "buffaloes"],
    recommendedFocus: "Local bacterial surveillance and antimicrobial susceptibility",
    peakSeason: "Year-round (peaks in Humid Monsoon & High-Yield Early Lactation)",
    regions: ["All Commercial & Peri-Urban Dairy Farms"],
    surveillanceInsight:
      "Indiscriminate antibiotic use has driven multi-drug resistance in local Staphylococcus aureus, E. coli, and Streptococcus isolates. MONTEWEST emphasizes milk culture/antibiograms, dry-cow teat sealants, parlor hygiene, and targeted mastitis vaccines.",
    keyActions: [
      "Screen herds monthly via CMT and perform sensitivity testing before intramammary selection.",
      "Implement pre-dip, post-dip, dry-cow therapy, and strict milk-withdrawal compliance.",
    ],
    relatedVaccineIds: ["vac-cb-12"],
    relatedPharmaIds: ["mastitis-udder-care", "antibiotics-antibacterials", "pain-anti-inflammatory"],
  },
  {
    id: "theileriosis",
    name: "Theileriosis",
    nameUr: "تھیلیریوسس (چچڑ بخار)",
    severity: "High Exotic-Cattle Mortality Risk",
    riskLevel: "High — Endemic Corridors",
    species: ["Dairy Cattle", "Buffaloes"],
    speciesSlugs: ["dairy-cattle", "buffaloes"],
    recommendedFocus: "Regional parasite species and disease prevalence",
    peakSeason: "Spring through Late Summer (March – October Hyalomma Tick Season)",
    regions: ["Punjab", "Sindh", "Potohar", "KP"],
    surveillanceInsight:
      "Tropical theileriosis (Theileria annulata) inflicts severe anemia, swollen lymph nodes, and sudden death in imported Holstein and crossbred dairy cattle across Pakistan.",
    keyActions: [
      "Confirm via lymph-node aspirate / blood-smear microscopy or PCR at earliest fever onset.",
      "Combine acaricide tick control, rapid veterinary hemoprotozoal therapy, and endemic vaccine evaluation.",
    ],
    relatedVaccineIds: ["vac-cb-15"],
    relatedPharmaIds: ["tick-external-parasite", "pain-anti-inflammatory", "vitamins-minerals"],
  },
  {
    id: "babesiosis",
    name: "Babesiosis",
    nameUr: "بیبیسیوسس (رت موترہ)",
    severity: "Acute Hemolytic Tick-Borne Threat",
    riskLevel: "High — Regional Tick Zones",
    species: ["Dairy Cattle", "Buffaloes", "Horses", "Pets"],
    speciesSlugs: ["dairy-cattle", "buffaloes", "horses", "pets"],
    recommendedFocus: "Locally relevant parasite species",
    peakSeason: "Warm Humid Tick Seasons (April – October)",
    regions: ["Irrigated & Riverine Districts Nationwide"],
    surveillanceInsight:
      "Tick-transmitted intraerythrocytic Babesia species cause intravascular hemolysis, coffee-colored urine (hemoglobinuria), high fever, and rapid collapse in naive cattle and companion dogs.",
    keyActions: [
      "Maintain strategic acaricide rotation to prevent tick resistance on farm walls and animals.",
      "Administer authorized babesicidal therapy and hematinic/fluid support under veterinary guidance.",
    ],
    relatedVaccineIds: [],
    relatedPharmaIds: ["tick-external-parasite", "fluid-therapy-electrolytes", "vitamins-minerals"],
  },
  {
    id: "anaplasmosis",
    name: "Anaplasmosis",
    nameUr: "ایناپلازموسس",
    severity: "Chronic Anemia & Milk-Drop Threat",
    riskLevel: "High — Regional Surveillance",
    species: ["Dairy Cattle", "Buffaloes", "Sheep", "Goats"],
    speciesSlugs: ["dairy-cattle", "buffaloes", "sheep", "goats"],
    recommendedFocus: "Regional disease surveillance",
    peakSeason: "Warm Biting-Fly & Tick Activity Windows",
    regions: ["Punjab", "Sindh", "KP Commercial & Mixed Herds"],
    surveillanceInsight:
      "Transmitted by ticks, biting flies, and contaminated vaccination needles—causing progressive jaundice, severe anemia, abortion, and hidden herd carrier states.",
    keyActions: [
      "Enforce single-animal sterile needle hygiene during herd injections and dehorning.",
      "Use diagnostic microscopy/serology to differentiate from Babesiosis and Theileriosis before treatment.",
    ],
    relatedVaccineIds: [],
    relatedPharmaIds: ["tick-external-parasite", "antibiotics-antibacterials", "vitamins-minerals"],
  },
  {
    id: "ccpp",
    name: "Contagious Caprine Pleuropneumonia (CCPP)",
    nameUr: "بکریوں کا متعدی نمونیا (CCPP)",
    severity: "High-Mortality Goat Respiratory Threat",
    riskLevel: "High — Goats",
    species: ["Goats"],
    speciesSlugs: ["goats"],
    recommendedFocus: "Diagnostic confirmation and appropriate vaccine selection",
    peakSeason: "Winter Cold Snaps, Transport & Overcrowded Pens",
    regions: ["Balochistan", "KP", "Potohar", "Southern Punjab", "Sindh"],
    surveillanceInsight:
      "Caused by Mycoplasma capricolum subsp. capripneumoniae (Mccp), triggering up to 80% herd morbidity and devastating goat-farming livelihoods when misdiagnosed as generic pneumonia.",
    keyActions: [
      "Perform laboratory PCR/serological confirmation before deploying targeted CCPP vaccination.",
      "Quarantine incoming goats and improve barn ventilation alongside sensitivity-guided veterinary care.",
    ],
    relatedVaccineIds: ["vac-sg-06"],
    relatedPharmaIds: ["antibiotics-antibacterials", "pain-anti-inflammatory", "disinfectants-biosecurity"],
  },
];

export const PROSPECTIVE_PARTNERS = [
  {
    name: "Zoetis",
    country: "United States",
    regionCode: "US",
    regulatoryStandards: "FDA · USDA · EU GMP",
    focus: "Dairy & beef biologics, mastitis care, companion vaccines, anti-infectives & veterinary diagnostics.",
    status: "Prospective Evaluation",
  },
  {
    name: "MSD Animal Health",
    country: "United States",
    regionCode: "US",
    regulatoryStandards: "FDA · EMA · WHO-GMP",
    focus: "Ruminant & poultry vaccines, reproductive hormones, antiparasitics, and connected livestock health tech.",
    status: "Prospective Evaluation",
  },
  {
    name: "Boehringer Ingelheim",
    country: "Germany",
    regionCode: "DE",
    regulatoryStandards: "EMA · EU GMP · WOAH",
    focus: "High-potency FMD & ruminant biologics, poultry vector vaccines, equine therapeutics & pet preventives.",
    status: "Prospective Evaluation",
  },
  {
    name: "Elanco",
    country: "United States",
    regionCode: "US",
    regulatoryStandards: "FDA · EMA · ISO",
    focus: "Dairy transition & metabolic health, poultry anticoccidials, farm animal therapeutics & pet parasitology.",
    status: "Prospective Evaluation",
  },
  {
    name: "Ceva Animal Health",
    country: "France",
    regionCode: "FR",
    regulatoryStandards: "EMA · EU GMP · ANSES",
    focus: "Poultry hatchery vector & immune-complex vaccines, ruminant reproduction & biosecurity solutions.",
    status: "Prospective Evaluation",
  },
  {
    name: "Virbac",
    country: "France",
    regionCode: "FR",
    regulatoryStandards: "EMA · EU GMP",
    focus: "Companion dermatology, veterinary dentistry, cattle vaccines, trace minerals & aquaculture health.",
    status: "Prospective Evaluation",
  },
  {
    name: "HIPRA",
    country: "Spain",
    regionCode: "ES",
    regulatoryStandards: "EMA · EU GMP",
    focus: "Dedicated veterinary vaccine innovation including bovine mastitis, respiratory, poultry coccidiosis & diagnostics.",
    status: "Prospective Evaluation",
  },
  {
    name: "Dechra",
    country: "United Kingdom",
    regionCode: "UK",
    regulatoryStandards: "VMD UK · EMA · FDA",
    focus: "Specialized companion & equine pharmaceuticals, veterinary anesthesia, fluid therapy & endocrinology.",
    status: "Prospective Evaluation",
  },
  {
    name: "Vetoquinol",
    country: "France",
    regionCode: "FR",
    regulatoryStandards: "EMA · EU GMP",
    focus: "Dairy anti-inflammatories, antimicrobials, mastitis management & essential livestock nutrition.",
    status: "Prospective Evaluation",
  },
  {
    name: "Phibro Animal Health",
    country: "United States",
    regionCode: "US",
    regulatoryStandards: "FDA · GMP+ · FAMI-QS",
    focus: "Dairy nutritional specialties, mycotoxin management, trace minerals & commercial poultry vaccines.",
    status: "Prospective Evaluation",
  },
  {
    name: "Huvepharma",
    country: "Bulgaria",
    regionCode: "BG",
    regulatoryStandards: "EMA · EU GMP · FAMI-QS",
    focus: "Anticoccidials, digestive enzymes, probiotics, veterinary antimicrobials & poultry biologicals.",
    status: "Prospective Evaluation",
  },
  {
    name: "Bimeda",
    country: "Ireland",
    regionCode: "IE",
    regulatoryStandards: "HPRA · EMA · FDA",
    focus: "Ruminant antiparasitics, dry-cow teat sealants, calcium/metabolic boluses & equine health solutions.",
    status: "Prospective Evaluation",
  },
];

export const QA_RESEARCH_PILLARS = [
  {
    number: 1,
    title: "Pakistan-Specific Pathogen Surveillance",
    category: "Research & Epidemiology",
    description:
      "Systematic field intelligence tracking circulating serotypes of FMD, LSD, PPR, HS, ND, IB, and blood parasites across provincial dairy and poultry corridors.",
  },
  {
    number: 2,
    title: "Veterinary Vaccine Strain Matching",
    category: "Research & Epidemiology",
    description:
      "Evaluating candidate Western biological antigens against local Pakistani field isolates (including r1-value matching and variant protectotype analysis) prior to commercial onboarding.",
  },
  {
    number: 3,
    title: "Antimicrobial Resistance (AMR) Monitoring",
    category: "Stewardship & Labs",
    description:
      "Supporting culture-and-sensitivity antibiogram workflows for bovine mastitis and respiratory infections to preserve critical veterinary antibiotics.",
  },
  {
    number: 4,
    title: "Veterinary Laboratory Collaborations",
    category: "Stewardship & Labs",
    description:
      "Partnering with accredited Pakistani veterinary universities, provincial diagnostic labs, and reference centers for ELISA, PCR, and pathogen typing.",
  },
  {
    number: 5,
    title: "International Pharmaceutical Sourcing",
    category: "Supply Chain Integrity",
    description:
      "Strict supplier qualification prioritizing EMA, FDA, VMD, and EU-GMP inspected Western manufacturers with full Certificate of Analysis (CoA) documentation.",
  },
  {
    number: 6,
    title: "Vaccine Cold-Chain Management",
    category: "Cold-Chain Excellence",
    description:
      "Continuous digital 2°C–8°C thermal monitoring from port arrival through central hubs, insulated shippers, and refrigerated last-mile delivery.",
  },
  {
    number: 7,
    title: "Product Quality & Batch Verification",
    category: "Quality Assurance",
    description:
      "QR-serialized batch authentication and expiry checking empowering farmers, dealers, and veterinarians to verify genuine stock instantly.",
  },
  {
    number: 8,
    title: "Veterinary Pharmacovigilance",
    category: "Regulatory & Safety",
    description:
      "Post-market safety surveillance monitoring therapeutic efficacy, unexpected lack of immunity, and suspected product quality defects nationwide.",
  },
  {
    number: 9,
    title: "Adverse Reaction Reporting",
    category: "Regulatory & Safety",
    description:
      "Dedicated online and WhatsApp adverse-event intake for DVMs and livestock owners with rapid technical review and manufacturer/regulatory escalation.",
  },
  {
    number: 10,
    title: "Disease Outbreak Monitoring",
    category: "Research & Epidemiology",
    description:
      "Early-warning seasonal outbreak bulletins covering monsoon HS, summer vector LSD/Theileriosis, winter poultry respiratory spikes, and FMD transit alerts.",
  },
  {
    number: 11,
    title: "Farmer & Veterinary Doctor Education",
    category: "Knowledge & Extension",
    description:
      "Bilingual English & Urdu technical workshops, vaccination cold-chain SOPs, withdrawal-period charts, and DVM clinical seminars across Pakistan.",
  },
  {
    number: 12,
    title: "DRAP Registration & Regulatory Compliance",
    category: "Regulatory & Safety",
    description:
      "Commitment that all imported veterinary pharmaceutical and biological products meet applicable Drug Regulatory Authority of Pakistan (DRAP) registration and import requirements.",
  },
];

export const COLD_CHAIN_STAGES = [
  {
    stage: "01",
    title: "Western GMP Release & Reefer Air Cargo",
    temp: "2.0°C – 8.0°C",
    detail:
      "Manufacturer batch Certificate of Analysis (CoA) and calibrated USB temperature data loggers sealed inside validated thermal containers.",
  },
  {
    stage: "02",
    title: "Karachi / Lahore Airport Reefer Customs Clearance",
    temp: "2.0°C – 8.0°C",
    detail:
      "Priority DRAP biological clearance directly into airport cold rooms with excursion verification before warehouse transfer.",
  },
  {
    stage: "03",
    title: "Central Monitored Walk-In Cold Rooms",
    temp: "4.0°C ± 1.5°C",
    detail:
      "Dual-compressor backup power, 24/7 IoT SMS/alarm telemetry, and QR serialization prior to batch release.",
  },
  {
    stage: "04",
    title: "Refrigerated Vans & Validated Passive Coolers",
    temp: "2.0°C – 8.0°C",
    detail:
      "Gel-pack phase-change insulated boxes engineered for 45°C+ Pakistani summer transit with chemical freeze/heat indicators.",
  },
  {
    stage: "05",
    title: "Clinic, Distributor & Farm Handover Verification",
    temp: "2.0°C – 8.0°C",
    detail:
      "Temperature log sign-off and QR scan verification by receiving DVM or authorized distributor prior to herd immunization.",
  },
];
