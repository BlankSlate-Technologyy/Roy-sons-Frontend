// Gallery Items (8 Unique Facility & Activity Visuals) and Blog Articles (6 Unique Educational Guides)

export const GALLERY_CATEGORIES = [
  "All Photos",
  "Hospital Facilities",
  "Diagnostics & Surgery",
  "Livestock & Field Care",
  "Pharmacy & Labs",
];

export const GALLERY_ITEMS = [
  {
    id: "gal-01",
    title: "Welcoming Veterinary Reception & Waiting Lounge",
    category: "Hospital Facilities",
    location: "Lahore Flagship Hospital",
    image: "/monte-vet/gal-01-reception.png",
    caption:
      "Bright, hygienic, calm reception space designed with separate check in zones to keep dogs, cats, and pet parents completely relaxed from the moment they arrive.",
  },
  {
    id: "gal-02",
    title: "24/7 Emergency ICU & Patient Monitoring Ward",
    category: "Hospital Facilities",
    location: "Lahore Flagship Hospital",
    image: "/monte-vet/gal-02-icu-ward.jpg",
    caption:
      "Dedicated intensive care unit equipped with oxygen therapy delivery, infusion pumps, thermal recovery beds, and round the clock veterinary observation.",
  },
  {
    id: "gal-03",
    title: "Sterile Veterinary Surgical Theater",
    category: "Diagnostics & Surgery",
    location: "Lahore Flagship Hospital",
    image: "/monte-vet/gal-03-operation-suite.png",
    caption:
      "Hospital grade operating room fitted with twin LED dome surgical lights, isoflurane gas anesthesia workstation, and continuous vital sign telemetry.",
  },
  {
    id: "gal-04",
    title: "In House Veterinary Clinical Pathology Lab",
    category: "Pharmacy & Labs",
    location: "Lahore Flagship Hospital",
    image: "/monte-vet/gal-04-diagnostic-lab.jpg",
    caption:
      "Automated hematology, serum biochemistry, cytology microscopy, and rapid infectious disease screening delivering accurate results during the same visit.",
  },
  {
    id: "gal-05",
    title: "Digital Radiography & Ultrasound Imaging Suite",
    category: "Diagnostics & Surgery",
    location: "Lahore & Islamabad Clinics",
    image: "/monte-vet/gal-05-imaging-room.jpg",
    caption:
      "High definition digital imaging bay enabling instant orthopedic, thoracic, cardiac, and prenatal diagnostic scans with minimal handling stress.",
  },
  {
    id: "gal-06",
    title: "Modern Dairy Farm Parlor & Udder Health Audit",
    category: "Livestock & Field Care",
    location: "Punjab Dairy Corridor",
    image: "/monte-vet/gal-06-dairy-parlor.jpg",
    caption:
      "Field veterinary doctors performing mastitis prevention audits, milking hygiene inspections, and herd wellness monitoring at partner dairy farms.",
  },
  {
    id: "gal-07",
    title: "Commercial Poultry Biosecurity & Flock Health",
    category: "Livestock & Field Care",
    location: "Islamabad & Punjab Field Unit",
    image: "/monte-vet/gal-07-poultry-biosecurity.jpg",
    caption:
      "Strict protective biosecurity rounds conducted by our preventive medicine specialists to safeguard commercial flocks against seasonal viral outbreaks.",
  },
  {
    id: "gal-08",
    title: "Cold Chain Veterinary Pharmacy & Vaccine Storage",
    category: "Pharmacy & Labs",
    location: "Lahore Flagship Hospital",
    image: "/monte-vet/gal-08-coldchain-pharmacy.jpg",
    caption:
      "Continuously monitored 2 to 8°C pharmaceutical cold storage ensuring every vaccine, biologic, and prescription medicine maintains 100 percent potency.",
  },
];

export const BLOG_CATEGORIES = [
  "All Articles",
  "Preventive Care",
  "Seasonal Pet Safety",
  "Diagnostics & Wellness",
  "Livestock & Dairy",
  "Pet Travel & Compliance",
];

export const BLOG_POSTS = [
  {
    slug: "complete-puppy-kitten-vaccination-schedule-pakistan",
    title: "Complete Puppy & Kitten Vaccination Schedule for Pet Parents in Pakistan",
    category: "Preventive Care",
    author: "Dr. Ayesha Kamran",
    authorRole: "Senior Companion Animal & Diagnostics Lead",
    date: "November 2026",
    readTime: "6 Min Read",
    image: "/monte-vet/blog-01-vaccination-guide.jpg",
    excerpt:
      "Protect your new puppy or kitten from parvovirus, distemper, panleukopenia, and rabies with this clear week by week immunization and deworming guide.",
    keywords: ["puppy vaccination Pakistan", "kitten vaccine schedule", "rabies vaccine Lahore", "parvo prevention"],
    keyTakeaways: [
      "Begin deworming at 2 to 4 weeks and start core vaccinations at 6 to 8 weeks of age.",
      "Keep puppies off public parks and streets until 10 days after their 16 week final booster.",
      "Always verify that vaccines are stored strictly between 2 and 8°C for full protection.",
    ],
    sections: [
      {
        heading: "Why Early Immunization Matters in Our Local Climate",
        body: "Canine parvovirus, distemper, and feline panleukopenia are resilient viruses that survive for months in soil and warm urban environments across Lahore, Islamabad, and Karachi. Newborn puppies and kittens receive temporary maternal antibodies through mother's milk, which naturally fade between 6 and 16 weeks of age. Timed booster vaccinations bridge that immunity gap safely.",
      },
      {
        heading: "Recommended Puppy Immunization Timeline",
        body: "At 6 to 8 weeks, puppies receive their first combination core vaccine (DHPPiL) following a thorough wellness exam and deworming. Boosters follow every 3 to 4 weeks at 10 to 12 weeks and 14 to 16 weeks, with the mandatory anti rabies vaccination given at 12 to 16 weeks. Adult dogs then require a simple single annual booster to keep immunity rock solid.",
      },
      {
        heading: "Recommended Kitten Immunization Timeline",
        body: "Even strictly indoor cats need core protection because viral particles travel indoors on shoes and clothing. Kittens receive FVRCP (protecting against panleukopenia, rhinotracheitis, and calicivirus) starting at 8 weeks, boosted at 12 and 16 weeks, alongside rabies vaccination at 12 to 16 weeks. Annual wellness checkups keep indoor cats protected for life.",
      },
      {
        heading: "Cold Chain Quality Makes All the Difference",
        body: "A vaccine exposed to heat during transport or power outages loses effectiveness even if its expiry date looks fine. At MONTE VET SERVICES, our pharmacy refrigerators run on continuous digital temperature logging with backup power so every dose provides reliable immunity.",
      },
    ],
  },
  {
    slug: "protecting-pets-livestock-pakistan-summer-heatstroke",
    title: "Protecting Pets & Livestock During Peak Summer Heatwaves in Pakistan",
    category: "Seasonal Pet Safety",
    author: "Dr. Salman Tariq",
    authorRole: "Chief Veterinary Surgeon & Medical Director",
    date: "October 2026",
    readTime: "5 Min Read",
    image: "/monte-vet/blog-02-heatstroke-summer.png",
    excerpt:
      "Recognize early signs of heat exhaustion in dogs, flat faced cats, and dairy cattle, plus urgent first aid steps before reaching our 24/7 emergency room.",
    keywords: ["pet heatstroke Pakistan", "summer dog care Lahore", "dairy cattle heat stress", "emergency vet"],
    keyTakeaways: [
      "Walk dogs only before 7:30 AM or after sunset; hot asphalt burns paw pads within seconds.",
      "Cool an overheated pet with tepid (never ice cold) water on paws, belly, and neck while driving to the vet.",
      "High yielding dairy cows experience heat stress starting at just 25°C with humidity, requiring shade, fans, and electrolytes.",
    ],
    sections: [
      {
        heading: "Why Heatstroke Escalates So Rapidly",
        body: "Unlike humans, dogs and cats cannot sweat across their bodies to release heat; they rely almost entirely on panting and tiny paw sweat glands. Short nosed breeds such as Pugs, French Bulldogs, Shih Tzus, and Persian cats face extreme heatstroke risk whenever temperatures climb above 35°C.",
      },
      {
        heading: "Early Warning Signs Every Owner Must Know",
        body: "Watch closely for heavy frantic panting, bright red or pale gums, thick ropy drool, staggering, sudden vomiting, or glazed eyes. If you see these signs, move the animal into air conditioning immediately, place cool damp towels over the belly and groin, offer small sips of water if alert, and contact our 24/7 Emergency Desk right away.",
      },
      {
        heading: "Preventing Summer Milk Drop in Dairy Herds",
        body: "For dairy farms across Punjab, heat stress lowers feed intake, slashes daily milk production by 15 to 25 percent, and suppresses fertility. Installing cross ventilation fans, timed sprinkler misting cycles, ample cool clean drinking troughs, and veterinary electrolyte mineral buffers preserves both herd health and farm income.",
      },
    ],
  },
  {
    slug: "why-annual-blood-tests-save-pet-lives",
    title: "Why Annual Veterinary Blood Tests & Early Diagnostics Save Lives",
    category: "Diagnostics & Wellness",
    author: "Dr. Ayesha Kamran",
    authorRole: "Senior Companion Animal & Diagnostics Lead",
    date: "September 2026",
    readTime: "5 Min Read",
    image: "/monte-vet/blog-03-clinical-diagnostics.jpg",
    excerpt:
      "Animals instinctively hide discomfort until illness is advanced. Discover what routine CBC, liver, and kidney panels reveal before outward symptoms appear.",
    keywords: ["veterinary blood test", "pet diagnostic lab Lahore", "early kidney disease pets", "preventive vet care"],
    keyTakeaways: [
      "Up to 75 percent of kidney function can be lost before an animal visibly looks sick.",
      "Annual baseline blood work helps your vet spot subtle upward trends years earlier.",
      "In house laboratory panels take less than 40 minutes during your routine checkup.",
    ],
    sections: [
      {
        heading: "The Silent Nature of Early Organ Decline",
        body: "By evolutionary instinct, both companion pets and farm animals mask weakness as long as possible. A cat with early chronic kidney disease or a dog with rising liver enzymes may continue eating and wagging its tail normally for months while silent internal changes progress.",
      },
      {
        heading: "What a Complete Preventive Panel Measures",
        body: "A standard wellness lab profile includes a Complete Blood Count (checking red blood cells for hidden anemia or tick parasites, white blood cells for infection, and platelets for clotting safety) paired with a serum chemistry panel evaluating kidney markers (BUN, creatinine), liver enzymes, blood glucose, and electrolytes.",
      },
      {
        heading: "Faster, Gentler Care With Same Visit Lab Testing",
        body: "Because MONTE VET SERVICES runs calibrated veterinary analyzers right inside our hospital, we rarely make pet parents wait days for critical answers. Early findings allow gentle dietary adjustments or targeted therapy that add healthy years to your pet's life.",
      },
    ],
  },
  {
    slug: "boosting-dairy-herd-fertility-artificial-insemination",
    title: "Boosting Dairy Herd Fertility Through Modern Artificial Insemination & Ultrasound",
    category: "Livestock & Dairy",
    author: "Dr. Hamza Farooq",
    authorRole: "Head of Livestock Medicine & Reproductive Care",
    date: "August 2026",
    readTime: "7 Min Read",
    image: "/monte-vet/blog-04-dairy-herd-fertility.jpg",
    excerpt:
      "Practical field strategies for Pakistani dairy farms to shorten calving intervals, improve AI conception rates, and confirm early pregnancy via ultrasound.",
    keywords: ["dairy herd fertility Pakistan", "artificial insemination cattle", "livestock vet Punjab", "dairy farm management"],
    keyTakeaways: [
      "Proper heat detection and optimal insemination timing are the biggest drivers of conception success.",
      "Early 30 day ultrasound confirms pregnancy quickly so open cows can be rebred without losing months.",
      "Balanced mineral supplementation directly strengthens ovulation and embryo survival.",
    ],
    sections: [
      {
        heading: "Closing the Calving Interval Gap",
        body: "Every extra open month beyond the ideal 12 to 13 month calving interval costs a dairy farm significant lifetime milk yield. Systematic reproductive herd management transforms erratic breeding outcomes into predictable seasonal milk flows.",
      },
      {
        heading: "Precision Cryogenic Semen Handling Matters",
        body: "Even the finest proven bull genetics fail if liquid nitrogen levels drop or straws are thawed at inconsistent temperatures. Our mobile reproductive teams strictly follow calibrated 35 to 37°C water bath thawing protocols and sterile single use sheathing to maximize sperm vitality.",
      },
      {
        heading: "Combining Nutrition, Biosecurity & Ultrasound",
        body: "Fertility never operates in isolation. Negative energy balance after calving, trace mineral deficiencies (phosphorus, selenium, zinc), or mild uterine infections quickly reduce conception rates. Pairing monthly on farm veterinary visits with 30 day pregnancy ultrasound catches repeat breeders immediately.",
      },
    ],
  },
  {
    slug: "biosecurity-sanitation-checklist-kennels-and-farms",
    title: "Essential Biosecurity & Hygiene Checklist for Multi Pet Homes, Kennels & Farms",
    category: "Preventive Care",
    author: "Dr. Hamza Farooq",
    authorRole: "Head of Livestock Medicine & Reproductive Care",
    date: "July 2026",
    readTime: "6 Min Read",
    image: "/monte-vet/blog-05-clean-biosecurity.jpg",
    excerpt:
      "Stop contagious outbreaks before they start with simple veterinary grade disinfection, quarantine routines, and airflow practices that keep every animal safe.",
    keywords: ["animal biosecurity Pakistan", "kennel disinfection", "poultry farm hygiene", "disease prevention vet"],
    keyTakeaways: [
      "Always isolate new animals for 21 days with screening tests before introducing them to resident pets or herds.",
      "Clean organic dirt first before applying veterinary virucidal disinfectants so surfaces truly sanitize.",
      "Control rodents, mosquitoes, and visitor footwear to block common invisible disease carriers.",
    ],
    sections: [
      {
        heading: "The Golden Rule of Two Step Disinfection",
        body: "Spraying disinfectant over muddy or soiled floors wastes effort because organic matter rapidly deactivates most sanitizers. True veterinary biosecurity always follows two steps: first wash with detergent and water, rinse clean, and then apply a broad spectrum veterinary virucide for the full recommended contact time.",
      },
      {
        heading: "Smart Quarantine Protects Your Entire Facility",
        body: "Animals incubating Parvovirus, Foot and Mouth Disease, or respiratory flu often appear completely vibrant on arrival day. Maintaining a dedicated quarantine room or paddock with separate bowls, boots, and feeding tools for 2 to 3 weeks protects your entire household, cattery, or commercial herd.",
      },
      {
        heading: "Partnering With Preventive Veterinarians",
        body: "MONTE VET SERVICES offers custom on site biosecurity audits and staff workshops for breeding kennels, pet boarding studios, dairy farms, and poultry facilities across Pakistan.",
      },
    ],
  },
  {
    slug: "international-pet-travel-health-certificate-checklist",
    title: "International Pet Travel Checklist: Microchips, Rabies Titer & Health Certificates",
    category: "Pet Travel & Compliance",
    author: "Dr. Hina Mansoor",
    authorRole: "Preventive Care, Dentistry & Rehabilitation Lead",
    date: "June 2026",
    readTime: "6 Min Read",
    image: "/monte-vet/blog-06-pet-travel-export.jpg",
    excerpt:
      "Planning to fly with your dog or cat from Pakistan to the UAE, UK, Europe, or North America? Follow this step by step veterinary documentation timeline.",
    keywords: ["pet travel certificate Pakistan", "pet microchip Lahore", "rabies titer test Pakistan", "export pet Islamabad"],
    keyTakeaways: [
      "Step 1 must always be an ISO 11784 / 11785 15 digit microchip implanted before the rabies vaccine.",
      "Wait 30 days after rabies vaccination to draw serum for the accredited RNATT / FAVN antibody test.",
      "Book your pre flight clinical fitness exam and parasite treatment 3 to 7 days before departure.",
    ],
    sections: [
      {
        heading: "Start Planning 4 Months Ahead",
        body: "Because Pakistan is classified as a high risk rabies region by the EU, UK, UAE, and several other countries, international pet travel requires an accredited rabies antibody titer blood test (RNATT / FAVN) followed by a mandatory 90 day waiting period before entry. Starting early keeps your relocation completely stress free.",
      },
      {
        heading: "The Exact Sequence That Prevents Rejections",
        body: "First, implant an ISO 15 digit microchip and verify it with a scanner. Second, administer a registered inactivated rabies vaccine on or after the microchip date. Third, 30 days later, visit MONTE VET SERVICES for blood serum collection sent to an approved lab. Once passing antibody levels (>= 0.5 IU/mL) are certified, complete final deworming and obtain your clinical fitness certificate within your airline's window.",
      },
      {
        heading: "Preparing Your Pet Emotionally for the Flight",
        body: "Introduce your airline approved IATA travel crate at least 3 weeks prior with cozy bedding and favorite treats inside so it feels like a safe den. Avoid heavy sedatives before flights unless specifically prescribed, as altitude changes affect breathing.",
      },
    ],
  },
];

export function getBlogBySlug(slug) {
  return BLOG_POSTS.find((p) => p.slug === slug) || null;
}
