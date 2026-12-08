// Central Editable Configuration for MONTE VET SERVICES
// Update phone numbers, WhatsApp, addresses, or branch hours in one place.

export const CLINIC_BASE_PATH = "/group-companies/monte-vet-services";

export const CLINIC_CONFIG = {
  brandName: "MONTE VET SERVICES",
  shortName: "MONTE VET",
  category: "Veterinary & Animal Healthcare Services",
  tagline: "Compassionate Care for Every Animal, Every Time.",
  description:
    "MONTE VET SERVICES provides comprehensive veterinary healthcare solutions for pets, livestock, and other animals. Our goal is to promote animal health through professional veterinary care, preventive medicine, advanced diagnostics, modern treatments, and expert consultation.",
  emergencyPhoneDisplay: "0092-42-38924737",
  emergencyPhoneHref: "tel:00924238924737",
  mobilePhoneDisplay: "0092-321-8431665",
  mobilePhoneHref: "tel:00923218431665",
  whatsappDisplay: "0092-304-7527498",
  whatsappNumber: "923047527498",
  email: "care@montevetservices.com",
  hoursRegular: "Mon to Sun: 8:00 AM to 10:00 PM",
  hoursEmergency: "24/7 Emergency & Critical Care Triage",
  establishedYear: 2014,
};

export function getWhatsAppLink(customText) {
  const message =
    customText ||
    "Hello MONTE VET SERVICES, I would like to book a veterinary consultation or inquire about your animal healthcare services.";
  return `https://wa.me/${CLINIC_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const CLINIC_BRANCHES = [
  {
    id: "lahore-flagship",
    name: "Lahore Flagship Veterinary Hospital",
    badge: "24/7 Emergency & Surgical Center",
    city: "Lahore",
    address:
      "Plot 14, Main Boulevard Veterinary Medical Complex, DHA Phase 5 Extension, Ring Road Corridor, Lahore, Pakistan",
    phone: "0092-42-38924737",
    whatsapp: "0092-304-7527498",
    email: "lahore@montevetservices.com",
    hours: "OPD: 8:00 AM to 10:00 PM Daily | Emergency ICU: 24 Hours",
    facilities: [
      "24/7 Emergency Triage & Oxygen ICU",
      "Digital X Ray, Ultrasound & Hematology Lab",
      "Sterile Soft Tissue & Orthopedic Surgical Theater",
      "Mobile Home Visit & Punjab Farm Dispatch Unit",
    ],
    mapUrl: "https://maps.google.com/?q=DHA+Phase+5+Lahore+Pakistan",
  },
  {
    id: "islamabad-referral",
    name: "Islamabad Companion & Livestock Referral Center",
    badge: "Diagnostics, Telemedicine & Export Desk",
    city: "Islamabad",
    address:
      "Suite 8, Green Park Veterinary Plaza, Sector F-7 / Jinnah Avenue Corridor, Islamabad, Pakistan",
    phone: "0092-321-8431665",
    whatsapp: "0092-304-7527498",
    email: "islamabad@montevetservices.com",
    hours: "OPD: 9:00 AM to 9:00 PM Daily | On Call Emergency Support",
    facilities: [
      "Companion Pet Wellness, Dentistry & Cardiology",
      "International Pet Travel Certificates & Microchipping",
      "Potohar Dairy & Goat Farm Reproductive Services",
      "Online Video Telemedicine Studio",
    ],
    mapUrl: "https://maps.google.com/?q=Sector+F-7+Islamabad+Pakistan",
  },
];

export const HERO_SLIDES = [
  {
    id: 1,
    badge: "Companion Pet & Family Care",
    tag: "25 Specialized Veterinary Treatments",
    title: "Compassionate Care for Every Animal, Every Time.",
    subtitle:
      "Complete preventive checkups, gentle puppy and kitten immunization, dental care, dermatology, and personalized wellness plans delivered by licensed DVM doctors in Lahore and Islamabad.",
    image: "/monte-vet/hero-companion-clinic.jpg",
    primaryCta: "Book Appointment",
    primaryLink: `${CLINIC_BASE_PATH}/book-appointment`,
    secondaryCta: "Explore 25 Services",
    secondaryLink: `${CLINIC_BASE_PATH}/services`,
  },
  {
    id: 2,
    badge: "24/7 Emergency, Surgery & Diagnostics",
    tag: "Hospital Grade ICU & Imaging",
    title: "Advanced Veterinary Surgery & Digital Diagnostics",
    subtitle:
      "Equipped with digital radiography, Doppler ultrasound, automated blood chemistry labs, and sterile operating suites for soft tissue surgery, orthopedics, and critical care stabilization.",
    image: "/monte-vet/hero-surgical-diagnostics.jpg",
    primaryCta: "View Surgical & Diagnostic Care",
    primaryLink: `${CLINIC_BASE_PATH}/services?category=Diagnostics%20%26%20Specialties`,
    secondaryCta: "Tour Our Facilities",
    secondaryLink: `${CLINIC_BASE_PATH}/gallery`,
  },
  {
    id: 3,
    badge: "Livestock, Dairy & Mobile Farm Visits",
    tag: "Punjab & Potohar Field Dispatch",
    title: "Modern Livestock Medicine & Farm Herd Health",
    subtitle:
      "On farm veterinary visits, cryogenic artificial insemination, herd vaccination programs, parasite control, and biosecurity planning engineered to protect dairy and livestock productivity across Pakistan.",
    image: "/monte-vet/hero-livestock-mobile.jpg",
    primaryCta: "Schedule Farm or Home Visit",
    primaryLink: `${CLINIC_BASE_PATH}/book-appointment?visitType=Farm%20Veterinary%20Visit`,
    secondaryCta: "Livestock Care Services",
    secondaryLink: `${CLINIC_BASE_PATH}/services?category=Livestock%20%26%20Farm%20Care`,
  },
];

export const ABOUT_MEDIA = {
  hospitalExterior: "/monte-vet/about-hospital-exterior.jpg",
  clinicalTeam: "/monte-vet/about-care-team.jpg",
};

export const CLINIC_STATS = [
  { value: "25+", label: "Specialized Veterinary\nServices Offered", icon: "Stethoscope" },
  { value: "18K+", label: "Pets & Livestock\nPatients Treated", icon: "Heart" },
  { value: "24/7", label: "Emergency Trauma &\nICU Readiness", icon: "ShieldAlert" },
  { value: "12+", label: "Licensed DVM Doctors\n& Vet Specialists", icon: "Users" },
  { value: "99%", label: "Pet Parent & Farm\nTrust Rating", icon: "Award" },
];

export const VET_DOCTORS = [
  {
    id: "dr-salman-tariq",
    name: "Dr. Salman Tariq",
    credentials: "DVM, M.Phil (Veterinary Surgery), RVMP Licensed",
    role: "Chief Veterinary Surgeon & Medical Director",
    branch: "Lahore Flagship Hospital",
    experience: "14+ Years Clinical Experience",
    availability: "Mon to Sat, 10:00 AM to 6:00 PM",
    image: "/monte-vet/doc-dr-salman.jpg",
    specialties: ["Soft Tissue Surgery", "Orthopedic Fracture Repair", "Emergency Trauma"],
    bio: "Leads surgical protocols and critical care operations at MONTE VET SERVICES. Trained in minimally invasive soft tissue surgery, fracture fixation, and modern anesthesia monitoring for companion animals.",
  },
  {
    id: "dr-ayesha-kamran",
    name: "Dr. Ayesha Kamran",
    credentials: "DVM, M.Sc (Clinical Medicine & Diagnostics)",
    role: "Senior Companion Animal & Diagnostics Lead",
    branch: "Lahore Flagship Hospital",
    experience: "11+ Years Clinical Experience",
    availability: "Tue to Sun, 9:00 AM to 5:00 PM",
    image: "/monte-vet/doc-dr-ayesha.jpg",
    specialties: ["Veterinary Cardiology", "Laboratory Pathology", "Dermatology & Allergy"],
    bio: "Specializes in canine and feline internal medicine, echocardiography, complex dermatology workups, and rapid clinical pathology interpretation for accurate early diagnosis.",
  },
  {
    id: "dr-hamza-farooq",
    name: "Dr. Hamza Farooq",
    credentials: "DVM, M.Phil (Theriogenology & Livestock Health)",
    role: "Head of Livestock Medicine & Reproductive Care",
    branch: "Lahore & Islamabad Field Operations",
    experience: "12+ Years Field & Farm Experience",
    availability: "Mon to Sat, 8:00 AM to 6:00 PM",
    image: "/monte-vet/doc-dr-hamza.jpg",
    specialties: ["Artificial Insemination", "Dairy Herd Management", "Disease Prevention"],
    bio: "Directs mobile farm veterinary units across Punjab and Islamabad, delivering reproductive fertility synchronization, cryogenic AI services, herd immunization, and mastitis prevention.",
  },
  {
    id: "dr-hina-mansoor",
    name: "Dr. Hina Mansoor",
    credentials: "DVM, Certified Veterinary Dentistry & Rehab Practitioner",
    role: "Preventive Care, Dentistry & Rehabilitation Lead",
    branch: "Islamabad Referral Center",
    experience: "9+ Years Clinical Experience",
    availability: "Mon to Sat, 11:00 AM to 8:00 PM",
    image: "/monte-vet/doc-dr-hina.jpg",
    specialties: ["Pet Dentistry", "Senior Pet Care", "Physiotherapy & Travel Health"],
    bio: "Champions gentle fear free consultations, ultrasonic pet dentistry, geriatric arthritis rehabilitation, online telemedicine triage, and international pet travel health certification.",
  },
];

export const CLIENT_TESTIMONIALS = [
  {
    id: "t1",
    name: "Fariha Noman",
    petInfo: "Owner of Milo (Golden Retriever), DHA Lahore",
    serviceUsed: "Orthopedic Care & Physiotherapy",
    rating: 5,
    quote:
      "When Milo fractured his leg after a fall, Dr. Salman and the emergency team stabilized him within minutes. The digital X ray diagnosis was crystal clear, surgery went smoothly, and six weeks of physiotherapy brought his joyful run right back.",
  },
  {
    id: "t2",
    name: "Chaudhry Bilal Ahmed",
    petInfo: "Director, Al Noor Dairy Farm, Kasur / Lahore",
    serviceUsed: "Artificial Insemination & Herd Wellness",
    rating: 5,
    quote:
      "MONTE VET SERVICES transformed our 180 head dairy herd. Their scheduled farm visits, cryogenic artificial insemination program, and parasite control calendar lifted our conception rate and cut seasonal mastitis dramatically.",
  },
  {
    id: "t3",
    name: "Zainab & Omer Siddiqui",
    petInfo: "Owners of Luna & Coco (Persian Cats), F-7 Islamabad",
    serviceUsed: "Travel Health Certificates & Microchipping",
    rating: 5,
    quote:
      "Relocating two cats to Europe felt overwhelming until Dr. Hina handled every single step, from ISO microchipping and rabies titer sampling to export health documentation. Everything cleared customs without a single delay.",
  },
  {
    id: "t4",
    name: "Hassan Raza",
    petInfo: "Owner of Bruno (Senior German Shepherd), Bahria Town",
    serviceUsed: "Mobile Home Visits & Senior Pet Care",
    rating: 5,
    quote:
      "Traveling with a 12 year old arthritic dog was stressful. Booking a mobile home veterinary visit through MONTE VET meant gentle blood sampling, pain management adjustment, and cardiology monitoring right in our living room.",
  },
];

export const HOME_FAQS = [
  {
    q: "How quickly can I get emergency veterinary care at MONTE VET SERVICES?",
    a: "Our Lahore Flagship Hospital operates a 24/7 Emergency & Critical Care Triage unit with immediate oxygen support, IV stabilization, and an on call veterinary surgeon. Call 0092-42-38924737 or click the red Emergency button in the header before arriving so our triage team prepares immediately.",
  },
  {
    q: "Do you treat both household pets and commercial livestock farms?",
    a: "Yes. We operate dedicated clinical departments for companion pets (dogs, cats, birds, rabbits, and exotic pets) alongside mobile field veterinary teams serving dairy cattle, buffalo, goat, sheep, equine, and poultry farms across Punjab and Islamabad.",
  },
  {
    q: "Can I book an online video consultation or a home visit veterinarian?",
    a: "Absolutely. Through our Book Appointment page you can choose In Clinic Visit, Mobile Home Visit, Online Telemedicine Video Call, or Farm Veterinary Visit. Home visits cover major Lahore and Islamabad sectors, while telemedicine is available nationwide.",
  },
  {
    q: "Do you issue international pet travel health certificates and ISO microchips?",
    a: "Yes. We implant ISO 11784 / 11785 compliant 15 digit microchips, coordinate accredited rabies antibody titer testing, maintain certified vaccination books, and prepare official veterinary fitness and travel health certificates required for airline export.",
  },
  {
    q: "What diagnostic equipment is available in house for faster results?",
    a: "Our clinics feature in house digital X ray radiography, color Doppler abdominal and cardiac ultrasound, automated hematology and serum biochemistry analyzers, urinalysis, microscopy, and dermatology screening so most results are delivered during the same visit.",
  },
];

export const VISIT_TYPES = [
  "In Clinic Visit",
  "Mobile Home Visit",
  "Online Telemedicine Video Call",
  "Farm Veterinary Visit",
  "Emergency Triage Priority",
];

export const ANIMAL_SPECIES = [
  "Dog",
  "Cat",
  "Bird / Exotic Pet",
  "Rabbit / Small Mammal",
  "Dairy Cow / Buffalo",
  "Goat / Sheep",
  "Horse / Equine",
  "Poultry Flock",
];

export const TIME_SLOTS = [
  "09:00 AM to 11:00 AM",
  "11:00 AM to 01:00 PM",
  "02:00 PM to 04:00 PM",
  "04:00 PM to 06:00 PM",
  "06:00 PM to 08:30 PM",
  "Urgent / First Available Slot",
];
