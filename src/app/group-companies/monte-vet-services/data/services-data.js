// Complete 25 Modern Veterinary Services Catalog for MONTE VET SERVICES
// Every single service has a unique AI/verified visual in /public/monte-vet/

export const SERVICE_CATEGORIES = [
  "All Services",
  "Preventive & General Care",
  "Emergency & Surgery",
  "Diagnostics & Specialties",
  "Livestock & Farm Care",
  "Wellness, Mobile & Travel",
];

export const VETERINARY_SERVICES = [
  {
    number: 1,
    slug: "general-veterinary-consultation-checkups",
    title: "General Veterinary Consultation & Checkups",
    category: "Preventive & General Care",
    species: "Dogs, Cats, Birds & Farm Animals",
    duration: "30 to 45 Mins",
    feeEstimate: "PKR 2,500 ($9)",
    badge: "Most Booked",
    featured: true,
    icon: "Stethoscope",
    image: "/monte-vet/svc-01-consultation.jpg",
    summary:
      "Thorough nose to tail physical examinations, vital sign evaluations, growth tracking, and personalized medical advice for pets and animals at every life stage.",
    overview:
      "Routine veterinary consultations are the foundation of a long, healthy life for every animal. During each checkup, our licensed DVM doctors evaluate temperature, heart and lung auscultation, coat health, eyes, ears, dental status, weight score, and behavioral changes to catch subtle health concerns early.",
    procedures: [
      "Complete physical examination covering cardiovascular, respiratory, ophthalmic, and abdominal checks",
      "Body condition scoring, weight tracking, and parasite risk review",
      "Review of vaccination status, diet suitability, and behavioral milestones",
      "Written clinical summary with tailored preventive care recommendations",
    ],
    benefits: [
      "Detects hidden illnesses early before costly complications develop",
      "Builds calm, stress free clinic familiarity for puppies, kittens, and adult pets",
      "Provides direct one on one time with an experienced DVM doctor",
      "Includes digital medical record logging for seamless future follow ups",
    ],
    preparation: [
      "Bring any previous vaccination booklets or prescription records",
      "Transport cats in a secure breathable carrier and dogs on a snug leash",
      "Note any recent changes in appetite, water intake, energy, or stool",
    ],
    faqs: [
      {
        q: "How often should a healthy adult pet receive a general checkup?",
        a: "We recommend a comprehensive wellness examination once every 6 to 12 months for adult pets, and every 6 months for senior pets aged 7 years and older.",
      },
      {
        q: "Can I discuss multiple symptoms during a single consultation?",
        a: "Yes. Every consultation includes dedicated time to review medical history, nutrition, behavior, and any immediate symptoms.",
      },
    ],
  },
  {
    number: 2,
    slug: "animal-vaccination-immunization",
    title: "Animal Vaccination & Immunization",
    category: "Preventive & General Care",
    species: "Pets, Puppies, Kittens & Livestock",
    duration: "20 to 30 Mins",
    feeEstimate: "PKR 3,000 to 6,500 ($11 to $24)",
    badge: "Cold Chain Certified",
    featured: true,
    icon: "Syringe",
    image: "/monte-vet/svc-02-vaccination.jpg",
    summary:
      "Core and lifestyle immunization schedules using strictly monitored cold chain vaccines protecting against rabies, parvovirus, distemper, panleukopenia, FMD, and seasonal outbreaks.",
    overview:
      "Safe immunization saves lives across both household companion animals and commercial dairy herds. MONTE VET SERVICES maintains continuously logged 2 to 8°C pharmaceutical refrigeration for all imported vaccines, administering each dose only after a pre vaccination wellness exam ensures your animal is fit for immunization.",
    procedures: [
      "Pre vaccination temperature and physical fitness examination",
      "Selection of species specific core and lifestyle vaccine protocols (DHPPiL, Rabies, FVRCP, FMD, HS, ETV)",
      "Gentle low stress administration with single use sterile syringes",
      "Official stamped vaccination passport with automated booster reminders",
    ],
    benefits: [
      "Guaranteed 2 to 8°C cold chain integrity for full vaccine potency",
      "Prevents fatal contagious diseases including rabies, parvo, and foot and mouth disease",
      "Customized schedules for young puppies, kittens, breeding stock, and herds",
      "Accepted documentation for boarding facilities and travel preparation",
    ],
    preparation: [
      "Ensure pets are dewormed 5 to 7 days prior to vaccination when possible",
      "Bring your existing immunization card for accurate booster dating",
      "Avoid bathing your pet for 48 hours after vaccination",
    ],
    faqs: [
      {
        q: "At what age should puppies and kittens begin vaccinations?",
        a: "Puppies and kittens typically start their core immunization series at 6 to 8 weeks of age, followed by boosters every 3 to 4 weeks until 16 weeks.",
      },
      {
        q: "Are mild drowsiness or soreness normal after a vaccine?",
        a: "Mild quietness for 12 to 24 hours can occur as immunity builds. Call our desk immediately if facial swelling or vomiting appears.",
      },
    ],
  },
  {
    number: 3,
    slug: "emergency-critical-veterinary-care",
    title: "Emergency & Critical Veterinary Care",
    category: "Emergency & Surgery",
    species: "Dogs, Cats & Urgent Animal Cases",
    duration: "Immediate 24/7 Triage",
    feeEstimate: "PKR 4,000+ ($15+)",
    badge: "24/7 Urgent Care",
    featured: true,
    icon: "ShieldAlert",
    image: "/monte-vet/svc-03-emergency.jpg",
    summary:
      "Round the clock emergency triage, trauma stabilization, oxygen therapy, toxin antidotes, IV fluid resuscitation, and intensive ICU vital monitoring.",
    overview:
      "When sudden trauma, poisoning, breathing difficulty, seizures, heatstroke, or bloat strikes, every minute counts. Our emergency triage hospital operates 24 hours a day with rapid triage assessment, oxygen chambers, multiparameter cardiac monitors, blood transfusion readiness, and an on call surgical team.",
    procedures: [
      "Immediate ABC airway, breathing, and circulation triage upon arrival",
      "Rapid IV catheterization, pain relief, shock fluids, and oxygen supplementation",
      "Bedside point of care blood gas, glucose, packed cell volume, and ultrasound scans",
      "Continuous 24 hour ICU inpatient observation with doctor progress updates",
    ],
    benefits: [
      "Zero wait prioritization for life threatening trauma and respiratory distress",
      "In house laboratory and digital X ray available during emergencies",
      "Experienced critical care doctors trained in poisoning, heatstroke, and dystocia",
      "Direct phone and WhatsApp arrival alert so our team prepares before you reach",
    ],
    preparation: [
      "Call 0092-42-38924737 on your way so our triage bay is ready immediately",
      "If poisoning is suspected, bring a photo or packaging of the ingested substance",
      "Keep injured animals warm and gently supported on a flat towel or carrier",
    ],
    faqs: [
      {
        q: "Do I need an appointment for an emergency visit?",
        a: "No appointment is required for emergencies. Walk in immediately or call ahead so our triage team can prepare oxygen or stabilization equipment.",
      },
      {
        q: "What signs indicate a true veterinary emergency?",
        a: "Difficulty breathing, collapse, continuous bleeding, suspected poisoning, repeated vomiting, seizures, heatstroke, or inability to urinate require urgent immediate care.",
      },
    ],
  },
  {
    number: 4,
    slug: "veterinary-surgery-soft-tissue-procedures",
    title: "Veterinary Surgery & Soft Tissue Procedures",
    category: "Emergency & Surgery",
    species: "Dogs, Cats & Small Ruminants",
    duration: "1 to 3 Hours",
    feeEstimate: "PKR 12,000 to 45,000 ($43 to $160)",
    badge: "Sterile OT Suite",
    featured: true,
    icon: "Scissors",
    image: "/monte-vet/svc-04-surgery.jpg",
    summary:
      "Modern sterile operating suites for spay and neuter, tumor removals, cesarean sections, gastrointestinal foreign body retrieval, and complex soft tissue surgery.",
    overview:
      "Our surgical department combines hospital grade aseptic theater standards with modern isoflurane gas anesthesia, continuous pulse oximetry, ECG monitoring, and multimodal pain management. Every patient receives pre anesthetic blood screening to maximize procedural safety.",
    procedures: [
      "Pre surgical physical check and organ function blood safety panel",
      "Balanced gas anesthesia induction with dedicated anesthesia monitoring technician",
      "Aseptic soft tissue surgery (spay, neuter, mass excision, bladder stones, C section, hernia repair)",
      "Heated recovery bay monitoring with take home pain relief and wound care guide",
    ],
    benefits: [
      "Dedicated positive pressure sterile surgical theater reduces infection risk",
      "Continuous heart rate, oxygen saturation, and blood pressure monitoring",
      "Gentle pain management protocols for faster, more comfortable healing",
      "Complimentary post operative suture inspection and recovery check",
    ],
    preparation: [
      "Fast adult pets from food for 8 to 10 hours prior to anesthesia (water allowed until 2 hours before)",
      "Inform our surgeon of all current medications or allergies",
      "Prepare a quiet, clean indoor recovery corner at home",
    ],
    faqs: [
      {
        q: "Is gas anesthesia safer than injectable anesthesia?",
        a: "Yes. Isoflurane gas anesthesia allows instant depth control and smooth, rapid waking, especially for senior pets and delicate breeds.",
      },
      {
        q: "Will my pet stay overnight after soft tissue surgery?",
        a: "Routine procedures like spay or neuter usually go home the same evening once fully awake, while major abdominal surgeries stay in our monitored ICU overnight.",
      },
    ],
  },
  {
    number: 5,
    slug: "digital-xray-ultrasound-diagnostics",
    title: "Digital X Ray & Ultrasound Diagnostics",
    category: "Diagnostics & Specialties",
    species: "Dogs, Cats & Livestock",
    duration: "25 to 45 Mins",
    feeEstimate: "PKR 3,500 to 7,000 ($13 to $25)",
    badge: "Instant HD Imaging",
    featured: true,
    icon: "Scan",
    image: "/monte-vet/svc-05-xray-ultrasound.jpg",
    summary:
      "Low radiation digital radiography and high definition abdominal and pregnancy ultrasound imaging delivering instant internal visualization with minimal stress.",
    overview:
      "Accurate imaging eliminates guesswork. Our in house digital radiography system produces crisp skeletal, thoracic, and abdominal images in seconds with minimal radiation exposure, while our real time ultrasound scanner evaluates internal organs, fluid accumulation, bladder stones, and pregnancy viability painlessly.",
    procedures: [
      "Calm positioning and gentle handling for low stress image acquisition",
      "Multi view digital X ray imaging for chest, spine, joints, and foreign objects",
      "Real time abdominal and reproductive ultrasound with color Doppler flow mapping",
      "Immediate veterinarian review and digital copy sharing via WhatsApp or email",
    ],
    benefits: [
      "Results ready within minutes during the same consultation",
      "Painless, non invasive diagnostics with ultra low radiation dose",
      "High accuracy for fractures, heart enlargement, tumors, and pregnancy counts",
      "Shareable digital diagnostic files for transparent pet parent understanding",
    ],
    preparation: [
      "For abdominal ultrasound, a 6 to 8 hour fast helps reduce gas interference",
      "Keep a moderately full bladder if urinary or pelvic ultrasound is requested",
      "Mild gentle sedation is available if an injured animal is anxious or in pain",
    ],
    faqs: [
      {
        q: "Does my pet need to be shaved for an ultrasound?",
        a: "A small neat patch on the belly may be clipped to ensure crisp probe contact and crystal clear organ imaging.",
      },
      {
        q: "Can I receive copies of my pet's X ray images?",
        a: "Yes. We provide high resolution digital copies and a written diagnostic interpretation after your scan.",
      },
    ],
  },
  {
    number: 6,
    slug: "veterinary-laboratory-testing",
    title: "Veterinary Laboratory Testing",
    category: "Diagnostics & Specialties",
    species: "All Companion & Farm Animals",
    duration: "15 to 60 Mins (Same Day)",
    feeEstimate: "PKR 1,800 to 8,500 ($7 to $31)",
    badge: "In House Pathology",
    featured: true,
    icon: "Microscope",
    image: "/monte-vet/svc-06-laboratory.jpg",
    summary:
      "Automated CBC hematology, liver and kidney biochemistry panels, tick fever PCR, fecal parasitology, urinalysis, cytology, and milk mastitis testing.",
    overview:
      "Fast, reliable clinical pathology empowers precise treatment. Our on site veterinary laboratory runs automated Complete Blood Counts, full organ chemistry profiles, rapid infectious disease snap tests (Parvo, Distemper, FIV, FeLV, Ehrlichia, Babesia), skin scrapings, and herd microbiology with strict quality calibration.",
    procedures: [
      "Gentle, low stress venous blood draw or sterile specimen collection",
      "Automated veterinary species calibrated CBC and serum biochemistry analysis",
      "Microscopic evaluation of blood smears, ear swabs, urine sediment, and skin scrapings",
      "Detailed pathology report explained clearly by your attending veterinarian",
    ],
    benefits: [
      "Same visit results for urgent cases within 20 to 30 minutes",
      "Species specific reference intervals for dogs, cats, cattle, horses, and birds",
      "Essential pre anesthetic safety screening before surgery or dental scaling",
      "Accurate antibiotic sensitivity testing prevents medication resistance",
    ],
    preparation: [
      "Fasting for 6 to 8 hours yields the clearest lipid and glucose blood readings",
      "Bring a fresh stool sample (within 4 hours) for parasite checks if requested",
      "List any current antibiotics or steroids given in the past week",
    ],
    faqs: [
      {
        q: "How fast are routine blood test results ready?",
        a: "In house CBC, liver, kidney, and rapid infectious tests are typically ready within 20 to 45 minutes.",
      },
      {
        q: "Do you offer mastitis and brucellosis screening for dairy farms?",
        a: "Yes. Our lab conducts California Mastitis Tests, milk culture and sensitivity, brucellosis screening, and hemoparasite microscopy for farms.",
      },
    ],
  },
  {
    number: 7,
    slug: "pet-dental-care-oral-surgery",
    title: "Pet Dental Care & Oral Surgery",
    category: "Diagnostics & Specialties",
    species: "Dogs & Cats",
    duration: "45 to 90 Mins",
    feeEstimate: "PKR 8,500 to 22,000 ($31 to $79)",
    badge: "Ultrasonic Scaling",
    featured: false,
    icon: "Smile",
    image: "/monte-vet/svc-07-dental.png",
    summary:
      "Ultrasonic tartar scaling, enamel polishing, periodontal gum therapy, tooth extractions, and bad breath treatment to safeguard heart and kidney health.",
    overview:
      "Over 70 percent of dogs and cats show signs of dental disease by age three. Left untreated, oral bacteria enter the bloodstream and damage the heart, liver, and kidneys. Our veterinary dental suite provides safe ultrasonic scaling above and below the gumline, enamel polishing, and surgical extractions.",
    procedures: [
      "Comprehensive oral cavity charting for gingivitis, tartar, and fractured teeth",
      "Safe gas anesthesia with endotracheal airway protection during cleaning",
      "Ultrasonic subgingival scaling, root planing, and smooth enamel polishing",
      "Gentle surgical extractions for painful loose or resorptive teeth with pain control",
    ],
    benefits: [
      "Eliminates chronic bad breath and painful hidden tooth infections",
      "Protects vital heart, kidney, and liver organs from oral bacterial spread",
      "Restores comfortable eating and playful energy in adult and senior pets",
      "Includes a home tooth brushing and dental chew prevention plan",
    ],
    preparation: [
      "Fast your pet for 8 hours before scheduled dental scaling",
      "Pre anesthetic blood screening is recommended for pets over 5 years",
      "Plan to feed soft wet meals for 3 to 5 days if extractions are performed",
    ],
    faqs: [
      {
        q: "Why is anesthesia needed for proper pet dental scaling?",
        a: "Anesthesia allows thorough, painless cleaning beneath the gumline where periodontal disease hides, while protecting the airway from water and bacteria.",
      },
      {
        q: "What warning signs suggest my pet needs dental care?",
        a: "Bad breath, yellow or brown tartar buildup, red bleeding gums, pawing at the mouth, or dropping kibble while eating are key warning signs.",
      },
    ],
  },
  {
    number: 8,
    slug: "animal-dermatology-allergy-treatment",
    title: "Animal Dermatology & Allergy Treatment",
    category: "Diagnostics & Specialties",
    species: "Dogs, Cats & Farm Animals",
    duration: "30 to 45 Mins",
    feeEstimate: "PKR 3,000 ($11)",
    badge: "Skin & Coat Specialist",
    featured: false,
    icon: "Sparkles",
    image: "/monte-vet/svc-08-dermatology.jpg",
    summary:
      "Targeted diagnosis and relief for chronic itching, hot spots, fungal ringworm, mange mites, ear infections, and food or seasonal environmental allergies.",
    overview:
      "Persistent scratching, hair loss, and recurring ear infections make animals miserable and often return unless the underlying cause is pinpointed. Our dermatology service utilizes Wood's lamp screening, deep skin scrapings, cytology, fungal culture, and modern targeted anti itch therapy to restore healthy skin and radiant coats.",
    procedures: [
      "Dermatoscopic skin, coat, paw, and otoscopic ear canal examination",
      "In house skin scraping, tape cytology, and fungal ringworm assessment",
      "Targeted anti pruritic medication, medicated bath therapy, and ear flushing",
      "Structured hypoallergenic food elimination trials and seasonal flare management",
    ],
    benefits: [
      "Rapid relief from intense itching, redness, and painful skin lesions",
      "Differentiates bacterial, fungal, parasitic, and allergy triggers accurately",
      "Prevents recurring chronic ear infections and secondary skin trauma",
      "Safe protocols tailored to sensitive breeds like Persian cats and German Shepherds",
    ],
    preparation: [
      "Avoid bathing your pet with medicated shampoo 48 hours before skin testing",
      "Bring a complete list of pet foods, treats, and supplements currently fed",
      "Take clear photos of rashes if they fluctuate between clinic visits",
    ],
    faqs: [
      {
        q: "Can ringworm or mange spread from pets to family members?",
        a: "Certain fungal infections like ringworm and sarcoptic mange can spread to people. Prompt veterinary diagnosis and hygiene guidance protect the entire household.",
      },
      {
        q: "Why do my dog's skin allergies get worse during summer and monsoon?",
        a: "High humidity, pollen, dust mites, and fleas peak in Pakistan's summer and monsoon months, making preventive parasite control and targeted skin therapy essential.",
      },
    ],
  },
  {
    number: 9,
    slug: "veterinary-cardiology",
    title: "Veterinary Cardiology",
    category: "Diagnostics & Specialties",
    species: "Dogs & Cats",
    duration: "45 to 60 Mins",
    feeEstimate: "PKR 6,500 to 12,000 ($24 to $43)",
    badge: "Heart & Echo Suite",
    featured: false,
    icon: "HeartPulse",
    image: "/monte-vet/svc-09-cardiology.png",
    summary:
      "Specialized heart murmur assessment, digital ECG rhythm analysis, blood pressure measurement, and color Doppler echocardiography for canine and feline heart care.",
    overview:
      "Heart conditions in dogs and cats often progress silently before coughing or exercise intolerance appears. Our cardiology unit offers compassionate diagnostic evaluations including Doppler echocardiography, thoracic radiography, ECG monitoring, and tailored cardiac medication plans that dramatically extend quality of life.",
    procedures: [
      "Precision cardiopulmonary auscultation and Doppler blood pressure reading",
      "Multi lead Electrocardiogram (ECG) for arrhythmia detection",
      "Color Doppler echocardiography visualizing heart valves and pumping strength",
      "Long term congestive heart failure medication management and follow up plan",
    ],
    benefits: [
      "Early detection of mitral valve disease, DCM, and feline HCM",
      "Painless, calm cardiac imaging performed without general anesthesia",
      "Clear resting respiratory rate home monitoring plan for pet parents",
      "Pre surgical cardiac clearance for senior pets requiring procedures",
    ],
    preparation: [
      "Keep your pet calm and rested before the cardiology appointment",
      "Give regular heart medications on schedule unless advised otherwise",
      "Bring any previous chest X rays or cardiology notes",
    ],
    faqs: [
      {
        q: "Which dog and cat breeds benefit most from early heart screening?",
        a: "Cavalier King Charles Spaniels, Dobermans, Boxers, Golden Retrievers, Persian cats, and Maine Coons benefit strongly from periodic heart screening.",
      },
      {
        q: "What symptoms might indicate a heart condition in my pet?",
        a: "Soft dry coughing (especially at night), rapid resting breathing, tiring quickly on walks, fainting episodes, or abdominal fluid buildup warrant a heart exam.",
      },
    ],
  },
  {
    number: 10,
    slug: "orthopedic-care-fracture-management",
    title: "Orthopedic Care & Fracture Management",
    category: "Emergency & Surgery",
    species: "Dogs, Cats & Working Animals",
    duration: "1 to 3 Hours",
    feeEstimate: "PKR 18,000 to 65,000 ($65 to $232)",
    badge: "Bone & Joint Experts",
    featured: false,
    icon: "Bone",
    image: "/monte-vet/svc-10-orthopedics.png",
    summary:
      "Comprehensive bone fracture fixation, bone plating and pinning, cruciate ligament repair, patellar luxation correction, hip dysplasia management, and casting.",
    overview:
      "Road accidents, high falls, and joint injuries require skilled orthopedic precision so animals regain pain free mobility. Our surgical orthopedic team pairs high resolution radiography with titanium bone plates, intramedullary pinning, external fixators, and structured post operative rehabilitation.",
    procedures: [
      "Multi angle orthopedic radiography and lameness gait evaluation",
      "Surgical fracture stabilization using medical grade plates, screws, or pins",
      "Custom fiberglass splinting and casting for suitable stable fractures",
      "Scheduled bone healing X ray checks integrated with physiotherapy",
    ],
    benefits: [
      "Restores proper bone alignment and full functional limb use",
      "Reduces risk of long term chronic joint arthritis after trauma",
      "Medical grade stainless and titanium implants for high strength",
      "Coordinated pain control and rehabilitation from surgery to full recovery",
    ],
    preparation: [
      "Restrict movement immediately if limping or fracture is suspected",
      "Never give human painkillers like ibuprofen or paracetamol, as they are toxic to pets",
      "Support the injured limb gently with a folded towel during transport",
    ],
    faqs: [
      {
        q: "How long does a pet fracture typically take to heal?",
        a: "Puppies and kittens often heal in 4 to 6 weeks, while adult dogs and cats generally require 6 to 10 weeks of controlled rest with follow up X rays.",
      },
      {
        q: "Do orthopedic bone plates need to be removed later?",
        a: "In most cases internal plates and screws remain comfortably for life unless they cause irritation or are placed in very young growing animals.",
      },
    ],
  },
  {
    number: 11,
    slug: "pet-nutrition-diet-planning",
    title: "Pet Nutrition & Diet Planning",
    category: "Wellness, Mobile & Travel",
    species: "Dogs, Cats & Livestock",
    duration: "30 to 40 Mins",
    feeEstimate: "PKR 2,500 ($9)",
    badge: "Clinical Dietetics",
    featured: false,
    icon: "Apple",
    image: "/monte-vet/svc-11-nutrition.png",
    summary:
      "Scientifically balanced meal plans for weight management, kidney or urinary disease, sensitive stomachs, puppy growth, pregnancy, and dairy ration formulation.",
    overview:
      "Nutrition directly shapes immunity, coat luster, organ longevity, and athletic performance. Whether formulating a safe home cooked diet using locally available Pakistani ingredients, choosing therapeutic prescription kibble, or managing pet obesity, our doctors craft realistic, sustainable meal blueprints.",
    procedures: [
      "Body condition score, lean muscle mass, and daily calorie calculation",
      "Clinical review of food sensitivities, urinary crystals, or organ needs",
      "Customized diet chart combining commercial or balanced home cooked recipes",
      "Monthly weight check ins and portion adjustments as your pet thrives",
    ],
    benefits: [
      "Prevents obesity driven diabetes, joint strain, and heart disease",
      "Supports chronic kidney, liver, pancreatic, and gastrointestinal recovery",
      "Eliminates nutritional deficiencies common in unbalanced homemade meals",
      "Practical meal plans tailored to locally available ingredients and budget",
    ],
    preparation: [
      "Note the exact brand and daily cup or gram quantity your pet currently eats",
      "Include all snacks, bones, table scraps, and vitamin supplements",
      "Bring recent blood or urine test results if managing a medical condition",
    ],
    faqs: [
      {
        q: "Can you design a nutritionally complete home cooked diet for my dog or cat?",
        a: "Yes. We balance protein, healthy fats, fiber, calcium, taurine (vital for cats), and essential micronutrients using safe locally sourced foods.",
      },
      {
        q: "Which common household foods are dangerous for dogs and cats?",
        a: "Onions, garlic, chocolate, grapes, raisins, xylitol sweeteners, cooked splintering bones, and heavily spiced dishes are toxic and must always be avoided.",
      },
    ],
  },
  {
    number: 12,
    slug: "animal-reproductive-health-breeding",
    title: "Animal Reproductive Health & Breeding",
    category: "Livestock & Farm Care",
    species: "Dogs, Cats, Cattle, Buffalo & Equine",
    duration: "30 to 60 Mins",
    feeEstimate: "PKR 3,500 to 9,000 ($13 to $32)",
    badge: "Theriogenology",
    featured: false,
    icon: "HeartHandshake",
    image: "/monte-vet/svc-12-reproductive.jpg",
    summary:
      "Ovulation timing, progesterone testing, fertility soundness exams, pregnancy ultrasound monitoring, whelping assistance, and reproductive disorder treatment.",
    overview:
      "Responsible breeding and productive dairy herds depend on expert reproductive medicine. Our theriogenology specialists provide precision estrus detection, semen quality evaluation, prenatal ultrasound tracking, dystocia obstetric care, and treatment of uterine or ovarian fertility conditions.",
    procedures: [
      "Vaginal cytology, progesterone timing, and breeding soundness assessment",
      "Semen motility and morphology microscopy evaluation for stud males",
      "Early pregnancy confirmation ultrasound and fetal vitality monitoring",
      "Obstetric delivery support, neonatal care, and post partum checkups",
    ],
    benefits: [
      "Improves conception success rates for both pedigree pets and dairy herds",
      "Detects high risk pregnancies early to protect mother and offspring",
      "Identifies and treats subclinical uterine infections like pyometra or metritis",
      "Reduces calving intervals and improves lifetime farm profitability",
    ],
    preparation: [
      "Record exact start dates of heat cycles and prior breeding history",
      "Ensure breeding animals are current on vaccinations and deworming",
      "Schedule pregnancy ultrasound 28 to 35 days after mating",
    ],
    faqs: [
      {
        q: "How early can pregnancy be confirmed by ultrasound?",
        a: "In dogs and cats, ultrasound reliably detects pregnancy around 25 to 28 days post breeding, and in dairy cattle around 28 to 32 days.",
      },
      {
        q: "Do you provide emergency C sections if labor stalls?",
        a: "Yes. Our 24/7 surgical team is fully equipped for emergency cesarean deliveries and newborn resuscitation.",
      },
    ],
  },
  {
    number: 13,
    slug: "artificial-insemination-services",
    title: "Artificial Insemination Services",
    category: "Livestock & Farm Care",
    species: "Dairy Cattle, Buffalo, Goats & Pedigree Dogs",
    duration: "30 to 45 Mins",
    feeEstimate: "PKR 3,500 to 12,000 ($13 to $43)",
    badge: "Certified Genetics",
    featured: true,
    icon: "Dna",
    image: "/monte-vet/svc-13-ai-breeding.jpg",
    summary:
      "Precision cryogenic artificial insemination using verified superior dairy and pedigree genetics, estrus synchronization protocols, and ultrasound pregnancy follow up.",
    overview:
      "Upgrade herd milk yield and genetic health safely without transmitting venereal diseases. MONTE VET SERVICES delivers certified liquid nitrogen cryogenic semen handling, strict sterile thawing protocols, timed artificial insemination for Sahiwal, Holstein, Jersey, and Nili Ravi buffalo herds, as well as canine artificial insemination.",
    procedures: [
      "Reproductive tract palpation or ultrasound check confirming optimal ovulation",
      "Precision straw thawing in digitally controlled warm water baths",
      "Hygienic cervical or transcervical insemination using single use sterile sheaths",
      "30 day ultrasound pregnancy verification and breeding ledger recording",
    ],
    benefits: [
      "Accelerates genetic improvement for high milk yield and disease resilience",
      "Eliminates physical injury and sexually transmitted herd infections",
      "Supports sexed semen protocols for faster dairy heifer replacement",
      "Available both at clinic and directly on your farm across Punjab and Potohar",
    ],
    preparation: [
      "Notify our AI technician immediately when standing heat signs begin",
      "Ensure animals have clean, calm restraining chutes on farm visits",
      "Provide ear tag ID numbers for accurate pedigree and calving tracking",
    ],
    faqs: [
      {
        q: "Do you offer estrus synchronization for batch breeding on dairy farms?",
        a: "Yes. We implement safe veterinary synchronization protocols so multiple cows can be inseminated on a predictable schedule.",
      },
      {
        q: "Do you perform artificial insemination for purebred dogs?",
        a: "Yes. We provide fresh, chilled, and progesterone timed canine AI in a clean private suite with high conception success.",
      },
    ],
  },
  {
    number: 14,
    slug: "livestock-health-farm-veterinary-visits",
    title: "Livestock Health & Farm Veterinary Visits",
    category: "Livestock & Farm Care",
    species: "Cattle, Buffalo, Goats, Sheep, Horses & Poultry",
    duration: "Scheduled & Emergency Field Visits",
    feeEstimate: "PKR 5,000+ ($18+ per visit)",
    badge: "On Farm Dispatch",
    featured: false,
    icon: "Tractor",
    image: "/monte-vet/svc-14-livestock.jpg",
    summary:
      "Scheduled farm rounds and urgent on site veterinary care covering mastitis control, metabolic milk fever, hoof care, lameness, calf health, and herd audits.",
    overview:
      "Healthy herds are the backbone of profitable farming. Our mobile livestock doctors travel directly to commercial and family dairy, fattening, goat, and poultry farms across Lahore, Kasur, Sheikhupura, Okara, and Islamabad regions to deliver clinical treatments, herd health audits, and preventive protocols.",
    procedures: [
      "On farm clinical examinations, fever diagnosis, and mastitis screening",
      "IV calcium, dextrose, fluid therapy, and targeted antimicrobial treatment",
      "Calf scours prevention, colostrum management, and dehorning / hoof care",
      "Monthly herd performance reporting covering milk yield and fertility metrics",
    ],
    benefits: [
      "Eliminates the stress and transport risk of moving large animals",
      "Reduces herd mortality and protects daily milk output",
      "Tailored seasonal planning for summer heat stress and monsoon outbreaks",
      "Flexible monthly retainer contracts available for commercial dairy farms",
    ],
    preparation: [
      "Share approximate herd size, species, and urgent symptoms when booking",
      "Ensure basic water access and shaded handling space on the farm",
      "Keep recent feed formulas and vaccination logs ready for review",
    ],
    faqs: [
      {
        q: "Which regions do your mobile livestock veterinarians cover?",
        a: "Our field units regularly serve Lahore, Raiwind, Bedian, Kasur, Sheikhupura, Muridke, Islamabad, Rawalpindi, Chakwal, and surrounding farming belts.",
      },
      {
        q: "Can you set up an annual preventive calendar for our entire dairy farm?",
        a: "Yes. We design custom 12 month vaccination, deworming, mineral supplementation, and fertility schedules for farms of 20 to 1,000+ head.",
      },
    ],
  },
  {
    number: 15,
    slug: "deworming-parasite-control",
    title: "Deworming & Parasite Control",
    category: "Preventive & General Care",
    species: "Dogs, Cats, Goats, Sheep & Cattle",
    duration: "15 to 25 Mins",
    feeEstimate: "PKR 1,200 to 3,500 ($4 to $13)",
    badge: "Tick, Flea & Worm Shield",
    featured: false,
    icon: "Bug",
    image: "/monte-vet/svc-15-deworming.jpg",
    summary:
      "Year round internal deworming and external tick, flea, and mite protection safeguarding pets and livestock from anemia, weight loss, and tick borne fever.",
    overview:
      "Internal worms (roundworms, hookworms, tapeworms, liver flukes) and external parasites (ticks, fleas, lice, mites) thrive in Pakistan's warm climate and transmit life threatening illnesses like tick fever. We prescribe weight accurate, veterinarian approved dewormers and long acting tick preventives tailored to each animal's lifestyle.",
    procedures: [
      "Accurate body weight measurement to ensure exact safe dosing",
      "Optional microscopic fecal egg count to detect resistant parasite species",
      "Administration of broad spectrum oral dewormers or spot on / chewable tick shields",
      "Household and kennel environmental hygiene advice to break reinfestation cycles",
    ],
    benefits: [
      "Prevents dangerous tick borne diseases like Ehrlichiosis and Babesiosis",
      "Protects children and families from zoonotic pet worms",
      "Improves nutrient absorption, coat shine, and livestock weight gain",
      "Safe protocols for young puppies, kittens, and pregnant or nursing mothers",
    ],
    preparation: [
      "Weigh or let us weigh your animal before dosing for complete accuracy",
      "Bring any ticks or worms found in stool in a small sealed vial if unsure",
      "Treat all pets in the same household simultaneously to prevent reinfection",
    ],
    faqs: [
      {
        q: "How often should adult dogs and cats be dewormed?",
        a: "Most adult pets should be dewormed every 3 months, while puppies and kittens need more frequent deworming starting at 2 weeks of age.",
      },
      {
        q: "Are chewable tick and flea preventives safe for dogs?",
        a: "Yes. Modern veterinary approved chewables provide 1 to 3 months of reliable protection when prescribed accurately by weight and health status.",
      },
    ],
  },
  {
    number: 16,
    slug: "animal-disease-prevention-management",
    title: "Animal Disease Prevention & Management",
    category: "Livestock & Farm Care",
    species: "Livestock, Poultry, Kennels & Shelters",
    duration: "Custom Protocol / Consultation",
    feeEstimate: "PKR 4,000+ ($15+)",
    badge: "Biosecurity & Herd Shield",
    featured: false,
    icon: "ShieldCheck",
    image: "/monte-vet/svc-16-disease-prevention.jpg",
    summary:
      "Proactive outbreak prevention, quarantine planning, farm and kennel biosecurity audits, zoonotic risk control, and chronic illness management.",
    overview:
      "Preventing disease is always safer and far more economical than fighting an outbreak. Our preventive medicine team works with multi pet homes, breeders, shelters, dairy farms, and poultry sheds to design biosecurity barriers, sanitation cycles, isolation protocols, and long term management plans for chronic diseases.",
    procedures: [
      "Comprehensive risk audit of housing ventilation, water quality, and footbaths",
      "Quarantine protocol design for newly introduced pets or livestock stock",
      "Targeted outbreak containment for FMD, Lumpy Skin Disease, Parvo, and Newcastle Disease",
      "Ongoing chronic condition monitoring for diabetes, thyroid, and kidney patients",
    ],
    benefits: [
      "Drastically lowers contagious outbreak losses across farms and kennels",
      "Protects human handlers from zoonotic diseases like brucellosis and rabies",
      "Reduces unnecessary antibiotic usage through stronger herd immunity",
      "Provides documented biosecurity compliance for commercial milk and meat buyers",
    ],
    preparation: [
      "Share recent mortality, morbidity, or recurring illness logs before the audit",
      "List current disinfectants and vaccination brands used on site",
      "Identify key farm staff so we can include practical team training",
    ],
    faqs: [
      {
        q: "How long should newly purchased livestock be quarantined?",
        a: "We recommend a minimum 21 day quarantine with screening tests and vaccination updates before mixing new stock with your main herd.",
      },
      {
        q: "Do you help pet breeders prevent Parvovirus outbreaks?",
        a: "Yes. We provide medical grade disinfection guidance, maternal immunity timing, and strict visitor hygiene protocols for breeding kennels.",
      },
    ],
  },
  {
    number: 17,
    slug: "mobile-veterinary-services-home-visits",
    title: "Mobile Veterinary Services & Home Visits",
    category: "Wellness, Mobile & Travel",
    species: "Dogs, Cats & Household Pets",
    duration: "45 to 60 Mins",
    feeEstimate: "PKR 4,500 ($16) + Treatment",
    badge: "Doorstep Vet Care",
    featured: true,
    icon: "Ambulance",
    image: "/monte-vet/svc-17-mobile-vet.jpg",
    summary:
      "Stress free doorstep veterinary examinations, vaccinations, blood sampling, wound dressings, and gentle senior pet care delivered in the comfort of your home.",
    overview:
      "Many cats, anxious dogs, multi pet households, and frail senior pets become deeply stressed by car rides and clinic lobbies. Our fully equipped mobile veterinary unit brings a licensed doctor, cold chain vaccines, diagnostic sample kits, and essential medications right to your living room or garden.",
    procedures: [
      "Scheduled doorstep arrival by a DVM doctor and trained veterinary assistant",
      "Unhurried wellness exam, immunization, deworming, or microchipping at home",
      "In home blood draw and sample transport to our clinic pathology lab",
      "Direct coordinated transfer to our hospital if X ray or surgery is needed",
    ],
    benefits: [
      "Zero car ride anxiety for fearful cats and large or arthritic dogs",
      "Ideal for busy families or households with multiple pets needing boosters",
      "Protects unvaccinated young puppies and kittens from public exposure",
      "Same clinical excellence and digital medical records as our flagship hospital",
    ],
    preparation: [
      "Keep cats in a single quiet room 15 minutes before the doctor arrives",
      "Share your exact house location pin via WhatsApp upon booking confirmation",
      "Have your pet's previous vaccination card ready",
    ],
    faqs: [
      {
        q: "What services can be performed during a home visit?",
        a: "Consultations, vaccinations, deworming, microchipping, blood and urine sampling, ear and skin treatments, bandage changes, and humane palliative care.",
      },
      {
        q: "Which areas are covered by your mobile home vet?",
        a: "We cover DHA, Gulberg, Model Town, Johar Town, Bahria Town, Cantt, and Askari in Lahore, plus F, G, E, and Bahria sectors in Islamabad and Rawalpindi.",
      },
    ],
  },
  {
    number: 18,
    slug: "online-veterinary-consultation-telemedicine",
    title: "Online Veterinary Consultation & Telemedicine",
    category: "Wellness, Mobile & Travel",
    species: "All Pets & Livestock Nationwide",
    duration: "20 to 30 Mins Video Call",
    feeEstimate: "PKR 1,500 ($6)",
    badge: "Instant Video Consult",
    featured: false,
    icon: "Video",
    image: "/monte-vet/svc-18-telemedicine.jpg",
    summary:
      "Convenient live video consultations via WhatsApp or Zoom for triage guidance, second opinions, lab report reviews, diet planning, and post surgery follow ups.",
    overview:
      "Need trusted veterinary advice from anywhere in Pakistan or while traveling? Our online telemedicine service connects you face to face with a licensed MONTE VET doctor to evaluate mild symptoms, review existing lab reports or X rays, guide urgent first aid triage, and follow up on ongoing treatments.",
    procedures: [
      "Easy online slot booking with photo or lab report upload via WhatsApp",
      "Live 20 to 30 minute video assessment observing your pet in its natural home setting",
      "Clear triage decision: home care guidance, nutrition plan, or priority clinic referral",
      "Written digital consultation summary sent straight to your WhatsApp and email",
    ],
    benefits: [
      "Access experienced Lahore and Islamabad specialists from any city in Pakistan",
      "Ideal for post surgery incision checks without an extra road trip",
      "Fast reassurance when unsure whether a symptom requires emergency travel",
      "Affordable, convenient, and completely stress free for nervous pets",
    ],
    preparation: [
      "Have bright lighting ready so the doctor can clearly see skin, eyes, or gait",
      "Send clear photos, short symptom videos, and prior test reports before the call",
      "Keep a stable Wi Fi or 4G connection during your booked slot",
    ],
    faqs: [
      {
        q: "Can a veterinarian prescribe medications during an online consultation?",
        a: "Our doctors provide detailed supportive care, nutrition, over the counter guidance, and follow up adjustments for established patients; severe cases are directed to an in person physical exam.",
      },
      {
        q: "Can livestock farm managers book telemedicine consultations?",
        a: "Yes. Farm supervisors across Pakistan use our video consultations for rapid herd second opinions, lab report reviews, and ration troubleshooting.",
      },
    ],
  },
  {
    number: 19,
    slug: "pet-grooming-hygiene-services",
    title: "Pet Grooming & Hygiene Services",
    category: "Wellness, Mobile & Travel",
    species: "Dogs & Cats",
    duration: "60 to 120 Mins",
    feeEstimate: "PKR 3,000 to 7,500 ($11 to $27)",
    badge: "Vet Supervised Spa",
    featured: false,
    icon: "Bath",
    image: "/monte-vet/svc-19-grooming.jpg",
    summary:
      "Hygienic veterinarian supervised bathing, medicated dermatology washes, breed styling, nail trimming, ear cleaning, deshedding, and sanitary trims.",
    overview:
      "Clean coats and trimmed nails are essential for health, not just appearance. Unlike ordinary pet shops, our grooming studio is veterinarian supervised, uses hospital grade equipment sanitization between every pet, offers gentle medicated shampoos for sensitive skin, and keeps cats and dogs in calm separated zones.",
    procedures: [
      "Pre groom skin, coat, ear, and tick inspection before bathing begins",
      "Warm hydrobath using pH balanced hypoallergenic or vet prescribed medicated shampoo",
      "Low noise gentle blow drying, mat detangling, and breed appropriate coat trim",
      "Safe nail clipping, paw pad balm, gentle ear cleansing, and sanitary tidy",
    ],
    benefits: [
      "Zero cross contamination with strict disinfection of every tub and clipper blade",
      "Immediate veterinarian availability for sensitive, allergic, or elderly pets",
      "Dramatically reduces indoor shedding and summer heat discomfort",
      "Cat friendly low stress handling without harsh restraints",
    ],
    preparation: [
      "Confirm vaccinations are up to date for your pet's safety",
      "Mention any skin sensitivities, tender joints, or grooming dislikes at drop off",
      "Walk dogs briefly before arrival so they are relaxed during bathing",
    ],
    faqs: [
      {
        q: "Do you offer medicated antifungal and anti tick baths?",
        a: "Yes. Our groomers work hand in hand with our dermatology doctors to administer therapeutic chlorhexidine, antifungal, and oatmeal soothing baths.",
      },
      {
        q: "How often should long haired dogs and Persian cats be groomed?",
        a: "Every 4 to 6 weeks keeps coats free of painful mats, prevents skin infections, and keeps nails at a comfortable walking length.",
      },
    ],
  },
  {
    number: 20,
    slug: "animal-microchipping-identification",
    title: "Animal Microchipping & Identification",
    category: "Wellness, Mobile & Travel",
    species: "Dogs, Cats, Horses & Livestock",
    duration: "10 to 15 Mins",
    feeEstimate: "PKR 3,500 ($13)",
    badge: "ISO 11784 / 11785",
    featured: false,
    icon: "Cpu",
    image: "/monte-vet/svc-20-microchipping.jpg",
    summary:
      "Quick, painless ISO 15 digit RFID microchip implantation and permanent ownership registration for lost pet recovery, international travel, and pedigree verification.",
    overview:
      "Collars can slip off, but a rice grain sized ISO microchip lasts a lifetime. Implanted gently between the shoulder blades in seconds, the passive 15 digit RFID transponder permanently links your pet or prize livestock to your ownership record and fulfills mandatory international airline export requirements.",
    procedures: [
      "Pre scan check verifying no existing microchip is present",
      "Instant sterile implantation using a slim single use applicator needle",
      "Verification scan reading the unique 15 digit ISO number on our digital reader",
      "Issuance of official signed Microchip Certificate and clinic database entry",
    ],
    benefits: [
      "100 percent compliant with EU, UK, UAE, USA, and international travel standards",
      "Permanently protects against loss or ownership disputes for valuable breeds",
      "Painless procedure comparable to a routine vaccine requiring zero anesthesia",
      "Essential first step prior to rabies vaccination for export compliance",
    ],
    preparation: [
      "Bring the owner's CNIC or passport copy for exact certificate spelling",
      "Microchipping can easily be combined with a routine checkup or vaccine visit",
      "Verify the microchip number is recorded accurately on your pet's passport",
    ],
    faqs: [
      {
        q: "Does a pet microchip require a battery or GPS charging?",
        a: "No. ISO microchips are passive RFID transponders with no battery; they last your animal's entire life and are read instantly by any vet scanner.",
      },
      {
        q: "Should microchipping happen before rabies vaccination for travel?",
        a: "Yes. Most international destinations require the ISO microchip to be implanted before or on the exact same day as the rabies vaccine.",
      },
    ],
  },
  {
    number: 21,
    slug: "senior-pet-healthcare",
    title: "Senior Pet Healthcare",
    category: "Preventive & General Care",
    species: "Senior Dogs & Cats (7+ Years)",
    duration: "45 Mins",
    feeEstimate: "PKR 4,000 ($15)",
    badge: "Golden Years Care",
    featured: false,
    icon: "Heart",
    image: "/monte-vet/svc-21-senior-pet.png",
    summary:
      "Dedicated twice yearly geriatric wellness exams, arthritis pain relief, kidney and thyroid screening, cognitive support, and compassionate comfort care.",
    overview:
      "Older dogs and cats deserve extra gentleness and proactive monitoring. Because pets age faster than humans, subtle kidney decline, arthritis stiffness, dental pain, heart murmurs, or vision loss can develop quietly. Our Senior Pet Program detects age related changes early so your loyal companion enjoys vibrant golden years.",
    procedures: [
      "Comprehensive semi annual senior exam including joint flexibility and eye checks",
      "Geriatric blood chemistry, thyroid, urinalysis, and blood pressure screening",
      "Personalized arthritis comfort plan combining joint supplements and safe pain relief",
      "Home comfort coaching covering orthopedic bedding, ramps, and easy access bowls",
    ],
    benefits: [
      "Catches silent kidney, heart, and endocrine conditions months earlier",
      "Significantly improves daily mobility, sleep quality, and playful spirit",
      "Tailored low stress handling with cushioned examination tables",
      "Includes compassionate quality of life counseling and mobile home visit option",
    ],
    preparation: [
      "Bring a fresh morning urine sample if advised for senior kidney screening",
      "Note changes in stair climbing, jumping, drinking, appetite, or nighttime restlessness",
      "Bring all current medications and joint supplements",
    ],
    faqs: [
      {
        q: "At what age is a dog or cat considered a senior pet?",
        a: "Large and giant breed dogs enter their senior years around age 6, while small dogs and cats typically become seniors around age 7 to 8.",
      },
      {
        q: "Is slowing down just normal aging, or could my pet be in pain?",
        a: "Stiffness, hesitation on stairs, or sleeping more often indicates treatable osteoarthritis rather than mere aging. Modern safe joint care brings remarkable relief.",
      },
    ],
  },
  {
    number: 22,
    slug: "animal-rehabilitation-physiotherapy",
    title: "Animal Rehabilitation & Physiotherapy",
    category: "Diagnostics & Specialties",
    species: "Dogs, Cats & Athletic Animals",
    duration: "45 to 60 Mins per Session",
    feeEstimate: "PKR 3,500 ($13) per Session",
    badge: "Mobility Recovery",
    featured: false,
    icon: "Activity",
    image: "/monte-vet/svc-22-rehab-physio.jpg",
    summary:
      "Structured post surgical recovery, therapeutic massage, passive range of motion exercises, cold laser / thermal therapy, and arthritis mobility conditioning.",
    overview:
      "Surgery or neurological injury is only half the journey; guided physical rehabilitation restores strength, balance, and confidence. Our rehabilitation specialists design progressive, gentle physiotherapy routines for post orthopedic surgery dogs, spinal disc recovery patients, and stiff senior companions.",
    procedures: [
      "Baseline muscle mass measurement, joint goniometry, and gait assessment",
      "Therapeutic massage, passive range of motion stretching, and warm / cold packs",
      "Controlled balance board, cavaletti pole, and weight shifting strength exercises",
      "Illustrated home exercise sheet so owners can reinforce healing safely daily",
    ],
    benefits: [
      "Accelerates healing and muscle rebuilding after fracture or ligament surgery",
      "Improves nerve recovery and coordination in spinal or disc injury patients",
      "Relieves chronic hip dysplasia and osteoarthritis stiffness naturally",
      "Prevents compensatory strain on healthy limbs during recovery",
    ],
    preparation: [
      "Bring high value soft treats to motivate your pet during balance exercises",
      "Use a supportive chest harness rather than a neck collar for mobility sessions",
      "Share recent orthopedic or neurology discharge notes if referred from elsewhere",
    ],
    faqs: [
      {
        q: "How soon after orthopedic surgery can physiotherapy start?",
        a: "Gentle cryotherapy and passive joint movement often start within 3 to 5 days post surgery under surgeon approval, progressing to active exercises as healing advances.",
      },
      {
        q: "How many rehabilitation sessions are typically needed?",
        a: "Most post surgical and arthritis plans run 1 to 2 sessions per week over 4 to 8 weeks, paired with simple 10 minute home exercises.",
      },
    ],
  },
  {
    number: 23,
    slug: "veterinary-pharmacy-medication",
    title: "Veterinary Pharmacy & Medication",
    category: "Preventive & General Care",
    species: "All Companion & Livestock Animals",
    duration: "Walk In & Prescription Refills",
    feeEstimate: "Transparent Retail Pricing",
    badge: "Genuine Cold Chain Stock",
    featured: false,
    icon: "Pill",
    image: "/monte-vet/svc-23-pharmacy.png",
    summary:
      "Fully stocked in house veterinary pharmacy supplying authentic cold chain vaccines, targeted antibiotics, heart and allergy medicines, supplements, and prescription diets.",
    overview:
      "Counterfeit or poorly stored veterinary drugs put animals at serious risk. Our licensed in house dispensary sources genuine, temperature controlled veterinary pharmaceuticals, topical treatments, joint nutraceuticals, therapeutic pet foods, and livestock health solutions with clear pharmacist dosage labeling.",
    procedures: [
      "Verification of active veterinary prescription and accurate body weight dosing",
      "Dispensing authentic batch tracked pharmaceuticals and cold chain biologics",
      "Clear written administration instructions (with food, timing, duration)",
      "Convenient WhatsApp prescription refill verification and local delivery dispatch",
    ],
    benefits: [
      "100 percent authentic registered veterinary brands with verified expiry dates",
      "Strict 2 to 8°C cold storage for vaccines, insulin, and sensitive biologics",
      "Immediate medication start right after your clinic consultation",
      "Expert guidance on pill administration techniques for fussy cats and dogs",
    ],
    preparation: [
      "Bring your valid veterinary prescription for controlled or refill medications",
      "Bring a small cool pack if transporting refrigerated vaccines or insulin home",
      "Let our pharmacist know if your pet refuses tablets so liquid or chewable options can be checked",
    ],
    faqs: [
      {
        q: "Can I order prescription diet food and refills via WhatsApp?",
        a: "Yes. Established clinic clients can verify refills on WhatsApp for quick clinic pickup or courier delivery across Lahore and Islamabad.",
      },
      {
        q: "Why should I avoid giving human pharmacy drugs to my pet?",
        a: "Many human medicines (including paracetamol, ibuprofen, and aspirin) are highly toxic or fatal to dogs and cats even in small doses.",
      },
    ],
  },
  {
    number: 24,
    slug: "preventive-healthcare-wellness-plans",
    title: "Preventive Healthcare & Wellness Plans",
    category: "Preventive & General Care",
    species: "Puppies, Kittens, Adult & Senior Pets",
    duration: "Annual Membership Plans",
    feeEstimate: "From PKR 18,000 / Year ($65)",
    badge: "Best Value Care",
    featured: false,
    icon: "ClipboardCheck",
    image: "/monte-vet/svc-24-wellness-plans.jpg",
    summary:
      "All inclusive annual pet and herd wellness bundles combining routine checkups, core vaccinations, deworming, blood screening, dental checks, and member discounts.",
    overview:
      "Make proactive healthcare effortless and budget friendly. Our structured annual Wellness Plans bundle essential preventive visits, core vaccines, quarterly deworming, annual lab screening, and priority appointment access into one transparent package so you never miss a crucial health milestone.",
    procedures: [
      "Enrollment assessment selecting Puppy/Kitten, Adult Care, Senior Gold, or Farm Retainer tier",
      "Automated WhatsApp reminders for every vaccine, parasite shield, and wellness exam",
      "Scheduled preventive blood panels and dental checks included in your tier",
      "Exclusive member savings on grooming, diagnostic imaging, and surgery",
    ],
    benefits: [
      "Saves up to 25 percent compared to paying for individual preventive visits",
      "Removes guesswork with an automated year round protection calendar",
      "Catches health issues early for longer, happier animal lifespans",
      "Priority booking access for both clinic and mobile home visits",
    ],
    preparation: [
      "Bring your pet for an initial enrollment baseline wellness check",
      "Share any known allergies or chronic needs so we pick the right plan tier",
      "Multi pet households receive additional family enrollment savings",
    ],
    faqs: [
      {
        q: "Can I enroll a brand new puppy or kitten in a Wellness Plan?",
        a: "Yes! Our Puppy & Kitten Starter Plan covers the entire initial vaccination series, deworming rounds, nutrition guidance, and microchipping.",
      },
      {
        q: "Do you offer annual preventive plans for commercial livestock farms?",
        a: "Yes. Our Farm Retainer Plans include monthly vet rounds, herd immunization scheduling, fertility checks, and discounted laboratory screening.",
      },
    ],
  },
  {
    number: 25,
    slug: "animal-health-certificates-travel-documentation",
    title: "Animal Health Certificates & Travel Documentation",
    category: "Wellness, Mobile & Travel",
    species: "Dogs, Cats, Birds & Export Livestock",
    duration: "30 to 45 Mins + Lab Timeline",
    feeEstimate: "PKR 8,000 to 18,000 ($29 to $65)",
    badge: "Airline & Export Ready",
    featured: true,
    icon: "FileCheck2",
    image: "/monte-vet/svc-25-travel-certificates.jpg",
    summary:
      "Complete domestic and international pet relocation support including ISO microchipping, rabies titer sampling, airline fitness exams, and government quarantine guidance.",
    overview:
      "Relocating a beloved pet internationally requires precise timing and zero paperwork mistakes. Our veterinary travel desk guides you step by step through destination country rules (UAE, UK, EU, USA, Canada, Australia, Saudi Arabia), coordinating ISO microchipping, rabies vaccination, RNATT blood titer sampling, parasite treatment, and official clinical health certificates.",
    procedures: [
      "Destination specific timeline mapping (starting 1 to 4 months prior to departure)",
      "ISO microchip verification, vaccination audit, and rabies antibody blood sampling",
      "Pre flight physical fitness inspection and required anti tapeworm / tick treatments",
      "Issuance of signed veterinary health certificate and Quarantine Department dossier guidance",
    ],
    benefits: [
      "Eliminates heartbreaking airport rejections or costly quarantine holds",
      "Up to date familiarity with UAE, EU, UK, US CDC, and Gulf entry rules",
      "Single point coordination for blood sampling, vaccines, and crate sizing tips",
      "Calm pre flight travel anxiety and hydration advice for safe air journeys",
    ],
    preparation: [
      "Contact us at least 3 to 4 months ahead for EU, UK, or UAE travel (for rabies titer wait times)",
      "Bring owner's passport copy, flight itinerary, and all historical vaccine records",
      "Ensure your airline approved IATA travel crate allows your pet to stand and turn comfortably",
    ],
    faqs: [
      {
        q: "How far in advance should I start international pet travel paperwork?",
        a: "For EU, UK, and certain Gulf routes requiring a rabies titer blood test, begin 3.5 to 4 months before travel. For domestic flights, 5 to 7 days notice is usually sufficient.",
      },
      {
        q: "Do you handle the rabies antibody titer (FAVN / RNATT) blood draw?",
        a: "Yes. We draw and centrifuge the serum sample under strict protocol and guide submission to approved international reference laboratories.",
      },
    ],
  },
];

export function getServiceBySlug(slug) {
  return VETERINARY_SERVICES.find((s) => s.slug === slug) || null;
}

export function getFeaturedServices() {
  return VETERINARY_SERVICES.filter((s) => s.featured);
}
