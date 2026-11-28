"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronRight,
  ChevronDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Building2,
  ShieldCheck,
  Award,
  Users,
  Target,
  Eye,
  Microscope,
  Stethoscope,
  HeartPulse,
  BriefcaseMedical,
  FlaskConical,
  Pill,
  Globe,
  Lightbulb,
  Leaf,
  Clock,
  Layers,
  Wrench,
  Activity,
  Flame,
  FileCheck,
  Hammer,
  GraduationCap,
  Building,
  Factory,
  Zap,
  Truck,
  Package,
} from "lucide-react";

import { RoysNavbar, RoysFooter } from "./_shared";
import RoysTeamSection from "./components/RoysTeamSection";
import HealthcarePortfolio from "@/components/healthcare/HealthcarePortfolio";

// ─── Static Data ─────────────────────────────────────────────────────────────

const HERO_STATS = [
  { value: "30+",   label: "Countries\nServed",         icon: Globe },
  { value: "250+",  label: "Projects\nDelivered",       icon: Building2 },
  { value: "30+",   label: "Years of\nExperience",      icon: Award },
  { value: "1000+", label: "Healthcare\nExperts",       icon: Users },
];

const TRUSTED_LOGOS = [
  { name: "World Health Organization", abbr: "WHO",              img: "/logos/worldhealth.png" },
  { name: "UNICEF",                    abbr: "UNICEF",           img: "/logos/unicef.png" },
  { name: "Government of Pakistan",    abbr: "Govt of Pakistan", img: "/logos/pak.png" },
  { name: "SIEMENS Healthineers",      abbr: "Siemens",          img: "/logos/siemens.png" },
];

const WORKFLOW_STEPS = [
  {
    num: "01",
    icon: Stethoscope,
    title: "Consult & Assess",
    desc: "Understanding your needs, site analysis & feasibility study.",
  },
  {
    num: "02",
    icon: FileCheck,
    title: "Design & Plan",
    desc: "Architectural planning, engineering design & regulatory compliance.",
  },
  {
    num: "03",
    icon: Wrench,
    title: "Build & Integrate",
    desc: "Precision construction, equipment integration & quality assurance.",
  },
  {
    num: "04",
    icon: ShieldCheck,
    title: "Commission & Support",
    desc: "Testing, commissioning & ongoing maintenance for seamless operations.",
  },
];

const SERVICE_OFFERINGS_12 = [
  { title: "Healthcare Infrastructure Development", icon: Building2,        slug: "hospital-engineering-infrastructure" },
  { title: "MEP (Mechanical, Electrical & Plumbing)", icon: Wrench,         slug: "hospital-engineering" },
  { title: "Modular OT & ICU Solutions",             icon: BriefcaseMedical, slug: "medical-devices-equipment" },
  { title: "Medical Gas Pipeline Systems",           icon: Activity,         slug: "hospital-engineering-infrastructure" },
  { title: "Healthcare Equipment Supply & Installation", icon: Stethoscope,  slug: "medical-devices-equipment" },
  { title: "Hospital Renovation & Upgrades",         icon: Hammer,           slug: "hospital-engineering-infrastructure" },
  { title: "Facility Management Services",           icon: Building,         slug: "hospital-engineering" },
  { title: "Biomedical Engineering Solutions",       icon: Microscope,       slug: "biomedical-services" },
  { title: "Cleanroom & HVAC Solutions",             icon: Layers,           slug: "clean-room-hvac" },
  { title: "Radiation Protection Solutions",         icon: ShieldCheck,      slug: "hospital-engineering" },
  { title: "Fire Safety & Life Safety Systems",      icon: Flame,            slug: "hospital-engineering" },
  { title: "Lab & Diagnostic Solutions",             icon: FlaskConical,     slug: "laboratory-solutions" },
];

const CORE_BUSINESS_7 = [
  { title: "Hospital\nInfrastructure", icon: Building2,   slug: "hospital-infrastructure" },
  { title: "Medical\nEngineering",      icon: Stethoscope, slug: "medical-engineering" },
  { title: "Facility\nManagement",      icon: Building,    slug: "facility-management" },
  { title: "Turnkey\nProjects",         icon: Layers,      slug: "turnkey-projects" },
  { title: "Consultancy &\nAdvisory",   icon: Lightbulb,   slug: "consultancy-advisory" },
  { title: "Equipment\nSolutions",      icon: Activity,    slug: "equipment-solutions" },
  { title: "Institutional\nSupport",    icon: ShieldCheck, slug: "institutional-support" },
];

const CONFIGURATOR_ACCORDIONS = [
  {
    id: 1,
    title: "1. Modular Operating Theatre & ICU Suite",
    featuredTitle: "MODULAR OPERATING THEATRE & ICU SUITE",
    featuredDesc: "Engineered for efficiency, safety, and flexibility. Our modular OT & ICU solutions ensure faster deployment and optimal clinical performance.",
    points: [
      "Modular & Scalable Design",
      "International Safety Standards",
      "Fast Installation & Handover",
    ],
    img: "/images/pakmedical/solution_ot.jpg",
  },
  {
    id: 2,
    title: "2. MEP & Utility Infrastructure",
    featuredTitle: "CENTRAL MEDICAL GAS & CLEANROOM HVAC",
    featuredDesc: "Complete HTM 02-01 compliant medical gas distribution, HEPA filtration air handling units, and positive pressure airflow containment.",
    points: [
      "HTM 02-01 & NFPA 99 Compliance",
      "Class 100 HEPA Filtration",
      "Continuous Monitoring Panels",
    ],
    img: "/images/pakmedical/hero_medgas.jpg",
  },
  {
    id: 3,
    title: "3. Equipment Supply & Integration",
    featuredTitle: "DIAGNOSTIC RADIOLOGY & CLINICAL SYSTEMS",
    featuredDesc: "Turnkey diagnostic imaging suites including 1.5T MRI, 128-slice CT, ceiling digital X-ray, and PACS network integration.",
    points: [
      "Direct OEM Global Sourcing",
      "Lead-Lined Radiation Shielding",
      "Biomedical SAT Calibration",
    ],
    img: "/images/roys/hospital_diagnostic_suite.jpg",
  },
  {
    id: 4,
    title: "4. Facility Management Services",
    featuredTitle: "BIOMEDICAL PREVENTIVE & SLA SUPPORT",
    featuredDesc: "Comprehensive Annual Maintenance Contracts (AMC/CMC), hospital engineering facility maintenance, and 24/7 technical emergency response.",
    points: [
      "24/7 Rapid Emergency Response",
      "Certified Biomedical Engineers",
      "OEM Genuine Parts Warranty",
    ],
    img: "/biomax_qa_scientist_ai.jpg",
  },
];

const INDUSTRIES_8 = [
  { title: "Hospitals",                 icon: Building2,     slug: "hospitals" },
  { title: "Government",                icon: Building,      slug: "government" },
  { title: "Military & Defence",        icon: ShieldCheck,   slug: "military-defence" },
  { title: "Research Institutions",     icon: Microscope,    slug: "research-institutions" },
  { title: "Educational Institutions",  icon: GraduationCap, slug: "educational-institutions" },
  { title: "Pharma Companies",          icon: Pill,          slug: "pharma-companies" },
  { title: "Diagnostic Labs",           icon: FlaskConical,  slug: "diagnostic-labs" },
  { title: "Industrial & Corporate",    icon: Factory,       slug: "industrial-corporate" },
];

const WHY_CHOOSE_8 = [
  { title: "Global Experience",    desc: "Serving clients in 30+ countries.",            icon: Globe },
  { title: "End-to-End Solutions", desc: "From concept to commissioning.",               icon: FileCheck },
  { title: "Quality & Compliance", desc: "International standards assured.",             icon: ShieldCheck },
  { title: "Innovation-Driven",    desc: "Cutting-edge technology for better outcomes.", icon: Lightbulb },
  { title: "Experienced Team",     desc: "1000+ professionals & experts.",               icon: Users },
  { title: "Timely Delivery",      desc: "On time, every time.",                         icon: Clock },
  { title: "Customer-Centric",     desc: "Tailored solutions for every client.",         icon: HeartPulse },
  { title: "Sustainable Approach", desc: "Eco-friendly & future-ready solutions.",       icon: Leaf },
];

const VALUES_5 = [
  { label: "Integrity",   icon: ShieldCheck },
  { label: "Excellence",  icon: Award },
  { label: "Innovation",  icon: Lightbulb },
  { label: "Teamwork",    icon: Users },
  { label: "Commitment",  icon: Target },
];

const BUSINESS_VERTICALS = [
  { title: "Medical Equipment",              icon: Stethoscope,      desc: "Comprehensive medical equipment supply for hospitals and clinical settings." },
  { title: "Surgical Equipment",             icon: BriefcaseMedical, desc: "Precision surgical tools and instruments for modern operating theatres." },
  { title: "Medical Devices",                icon: Activity,         desc: "Advanced medical devices including diagnostic and monitoring systems." },
  { title: "Laboratory & Research",          icon: FlaskConical,     desc: "Analytical, research, and quality control laboratory equipment and glassware." },
  { title: "Pharmaceutical & Vaccines",      icon: Pill,             desc: "Vaccine production solutions, oil adjuvants, and pharmaceutical support systems." },
  { title: "Healthcare Infrastructure",      icon: Building2,        desc: "End-to-end healthcare facility planning, design, and development." },
  { title: "Hospital Engineering",           icon: Wrench,           desc: "MEP, utilities, biomedical and hospital engineering solutions." },
  { title: "Clean Room & HVAC",              icon: Layers,           desc: "ISO-classified clean rooms, HEPA filtration and HVAC systems for healthcare." },
  { title: "Institutional Supply",           icon: Package,          desc: "Disposables, consumables, and general healthcare institutional procurement." },
  { title: "Electrical Equipment",           icon: Zap,              desc: "Industrial and general electrical equipment supply." },
  { title: "Security Equipment",             icon: ShieldCheck,      desc: "Professional security systems and equipment for institutions." },
  { title: "Fresh Fruit & Vegetable Export", icon: Truck,            desc: "Export of quality fresh produce for international markets." },
];

export default function RoysRoysPage() {
  const [activeAccordion, setActiveAccordion] = useState(1);

  const selectedAccordionData =
    CONFIGURATOR_ACCORDIONS.find((a) => a.id === activeAccordion) ||
    CONFIGURATOR_ACCORDIONS[0];

  return (
    <main className="min-h-screen bg-white text-[#0f2b48] font-sans antialiased selection:bg-[#2563eb] selection:text-white overflow-hidden">
      {/* ─── 1. TOP NAVBAR ─────────────────────────────────────────────────── */}
      <RoysNavbar active="Home" />

      {/* ─── 2. HERO SECTION (DARK NAVY GRADIENT + ARCHITECTURAL BUILDING) ─── */}
      <section className="relative bg-[#07152b] text-white pt-10 pb-12 lg:pt-12 lg:pb-14 px-6 overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute inset-0 z-0 select-none pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#2563eb]/12 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-screen-xl">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left: Content */}
            <div className="lg:col-span-7">
              <div
                data-aos="fade-down"
                data-aos-duration="600"
                className="inline-block px-3.5 py-1 rounded-full border border-[#B49438]/50 bg-[#B49438]/15 text-[#d4af37] text-xs sm:text-[13px] font-bold uppercase tracking-wider mb-3.5"
              >
                GLOBAL HEALTHCARE ENGINEERING &amp; INSTITUTIONAL CONTRACTING
              </div>

              {/* H1 Heading */}
              <h1
                data-aos="fade-up"
                data-aos-delay="100"
                data-aos-duration="700"
                className="text-3xl sm:text-4xl lg:text-[46px] font-black leading-[1.15] tracking-tight text-white mb-4"
              >
                Delivering Excellence in{" "}
                <span className="block text-[#38bdf8] mt-1">
                  Turnkey Healthcare Solutions
                </span>
              </h1>

              {/* Subtitle */}
              <p
                data-aos="fade-up"
                data-aos-delay="200"
                data-aos-duration="700"
                className="text-[15.5px] sm:text-[17px] text-slate-200 leading-relaxed max-w-2xl mb-6 font-normal"
              >
                Roys &amp; Roys International is a diversified enterprise specializing in turnkey hospital engineering, integrated healthcare infrastructure, and institutional contracting solutions across 30+ nations.
              </p>

              {/* Hero Action Buttons */}
              <div data-aos="fade-up" data-aos-delay="300" className="flex flex-wrap items-center gap-3 mb-7">
                <Link
                  href="/group-companies/roys-roys/what-we-do"
                  className="roys-quote-btn px-6 py-3 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-bold text-sm uppercase tracking-wider transition-all duration-200 shadow flex items-center gap-2"
                >
                  <span>Explore Our Capabilities</span>
                  <ArrowRight size={15} />
                </Link>
                <Link
                  href="/group-companies/roys-roys/contact"
                  className="roys-quote-btn px-6 py-3 rounded-lg border border-white/40 bg-white/10 hover:bg-white/20 text-white font-bold text-sm uppercase tracking-wider transition-all duration-200 flex items-center gap-2"
                >
                  <span>Request Proposal</span>
                  <ArrowUpRight size={15} />
                </Link>
              </div>

              {/* 4 Stat Cards in Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-5 border-t border-white/15">
                {HERO_STATS.map((st, idx) => {
                  const Icon = st.icon;
                  return (
                    <div
                      key={st.label}
                      data-aos="fade-up"
                      data-aos-delay={350 + idx * 80}
                      className="p-3.5 rounded-xl bg-white/5 border border-white/15 backdrop-blur-xs flex items-center gap-3"
                    >
                      <div className="w-9 h-9 rounded-lg bg-blue-500/20 text-[#38bdf8] flex items-center justify-center shrink-0">
                        <Icon size={18} />
                      </div>
                      <div>
                        <p className="text-xl sm:text-2xl font-black text-white leading-none mb-1">
                          {st.value}
                        </p>
                        <p className="text-[11px] sm:text-xs text-slate-200 font-bold uppercase tracking-wider whitespace-pre-line leading-tight">
                          {st.label}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Hospital Building Showcase */}
            <div className="lg:col-span-5" data-aos="fade-left" data-aos-delay="200" data-aos-duration="800">
              <div className="relative h-[280px] sm:h-[360px] lg:h-[420px] w-full rounded-2xl overflow-hidden border border-white/20 shadow-2xl bg-gradient-to-b from-blue-950 to-slate-950">
                <Image
                  src="/ROYS & ROYS INTERNATIONAL HERO IMAGE.jpeg"
                  alt="Modern Healthcare Infrastructure Building"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 3. TRUSTED BY LEADING ORGANIZATIONS (ANIMATED INFINITE SLIDER) ─── */}
      <section className="py-7 sm:py-8 bg-white border-b border-[#e2e8f0] overflow-hidden" data-aos="fade-up" data-aos-duration="600">
        <div className="mx-auto max-w-screen-xl text-center mb-5 px-6">
          <p className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.22em] text-[#0f2b48]">
            TRUSTED BY LEADING ORGANIZATIONS
          </p>
        </div>

        <div className="relative w-full overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-white via-white/80 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-white via-white/80 to-transparent z-10 pointer-events-none" />

          <div className="flex items-center gap-12 sm:gap-20 w-max roys-logo-track">
            {[...TRUSTED_LOGOS, ...TRUSTED_LOGOS, ...TRUSTED_LOGOS, ...TRUSTED_LOGOS].map((logo, idx) => (
              <div
                key={`${logo.name}-${idx}`}
                className="flex-shrink-0 h-18 sm:h-20 w-44 sm:w-56 px-4 flex items-center justify-center transition-transform duration-300 hover:scale-105 select-none"
              >
                {logo.img ? (
                  <div className="relative w-full h-14 sm:h-16">
                    <Image
                      src={logo.img}
                      alt={logo.name}
                      fill
                      className="object-contain"
                      sizes="(max-width: 768px) 180px, 240px"
                    />
                  </div>
                ) : (
                  <span className="text-sm sm:text-base font-black text-slate-700 tracking-wider">
                    {logo.abbr}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        <style>{`
          @keyframes roysLogoSlide {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }
          .roys-logo-track {
            animation: roysLogoSlide 25s linear infinite;
          }
          .roys-logo-track:hover {
            animation-play-state: paused;
          }
        `}</style>
      </section>

      {/* ─── 4. ABOUT US SECTION ───────────────────────────────────────────── */}
      <section className="py-10 sm:py-12 px-6 bg-white">
        <div className="mx-auto max-w-screen-xl grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left: Content */}
          <div className="lg:col-span-6 flex flex-col justify-between" data-aos="fade-right" data-aos-duration="700">
            <div>
              <span className="inline-block px-3.5 py-1 rounded bg-blue-50 text-[#2563eb] text-xs sm:text-[13px] font-bold uppercase tracking-wider mb-3">
                ABOUT US
              </span>

              <h2 className="text-2xl sm:text-3xl font-black text-[#0f2b48] leading-[1.2] tracking-tight mb-3.5">
                Integrated Healthcare Solutions, Medical Equipment &amp; Infrastructure
              </h2>

              <p className="text-[15px] sm:text-base text-slate-600 leading-relaxed mb-5 font-normal">
                Roys &amp; Roys International is a diversified healthcare company operating across medical equipment supply, laboratory solutions, pharmaceutical products, healthcare infrastructure, hospital engineering and institutional procurement. We combine strategic supplier relationships with end-to-end project execution to deliver complete solutions for hospitals, laboratories, and healthcare institutions.
              </p>

              <div className="space-y-3 mb-6">
                {[
                  { title: "Medical & Surgical Equipment", desc: "Supply of medical devices, surgical instruments, diagnostic and hospital equipment." },
                  { title: "Laboratory Solutions", desc: "Analytical, research and quality control laboratory equipment and glassware." },
                  { title: "Healthcare Infrastructure", desc: "Turnkey hospital planning, engineering, clean rooms and HVAC systems." },
                  { title: "Institutional Procurement", desc: "Disposables, consumables and general institutional healthcare supply." },
                ].map((point, idx) => (
                  <div
                    key={point.title}
                    data-aos="fade-up"
                    data-aos-delay={idx * 70}
                    className="flex items-start gap-3"
                  >
                    <div className="w-5 h-5 rounded-full bg-blue-100 text-[#2563eb] flex items-center justify-center shrink-0 mt-1">
                      <Check size={12} strokeWidth={3} />
                    </div>
                    <p className="text-[14.5px] sm:text-[15.5px] text-slate-700 leading-relaxed">
                      <strong className="text-[#0f2b48] font-bold">{point.title}:</strong> {point.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <Link
                href="/group-companies/roys-roys/about"
                data-aos="fade-up"
                data-aos-delay="250"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0f2b48] hover:bg-[#2563eb] text-white font-bold text-sm uppercase tracking-wider transition-colors duration-200 shadow-sm"
              >
                <span>More About Us</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          {/* Right: Hospital Image Showcase with Floating Badge */}
          <div className="lg:col-span-6 flex flex-col h-full" data-aos="fade-left" data-aos-duration="800">
            <div className="relative w-full h-full min-h-[380px] sm:min-h-[440px] lg:min-h-[490px] flex-1 rounded-2xl overflow-hidden shadow-xl border border-slate-200">
              <Image
                src="/logos/R&R About Image.jpeg"
                alt="ROYS & ROYS International Healthcare Solutions"
                fill
                priority
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061527]/90 via-transparent to-transparent" />

              <div
                data-aos="zoom-in"
                data-aos-delay="300"
                className="absolute bottom-5 left-5 right-5 p-4 rounded-xl bg-[#0f2b48]/95 backdrop-blur-md border border-white/15 text-white flex items-center justify-between shadow-xl"
              >
                <div>
                  <p className="text-[15px] sm:text-base font-bold text-white">
                    Turnkey Healthcare &amp; Global Trade
                  </p>
                  <p className="text-xs sm:text-sm text-slate-200">
                    ISO 9001 &amp; ISO 13485 Compliant Operations
                  </p>
                </div>
                <div className="text-right pl-4 border-l border-white/20 shrink-0">
                  <span className="text-2xl font-black text-[#d4af37]">30+</span>
                  <p className="text-[11px] text-slate-200 uppercase font-bold tracking-wider">
                    Countries Served
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 5. OUR MISSION & OUR VISION ───────────────────────────────────── */}
      <section className="pb-10 px-6 bg-white">
        <div className="mx-auto max-w-screen-xl grid md:grid-cols-2 gap-5">
          {/* Mission Card */}
          <div
            data-aos="fade-right"
            data-aos-delay="100"
            className="p-6 rounded-xl border border-slate-200 bg-[#f8fafc] shadow-xs flex items-start gap-4 hover:shadow-md transition-shadow"
          >
            <div className="w-11 h-11 rounded-lg bg-blue-100 text-[#2563eb] flex items-center justify-center shrink-0">
              <Target size={22} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#0f2b48] mb-1.5">Our Mission</h3>
              <p className="text-[15px] text-slate-600 leading-relaxed">
                To extend services beyond client expectations to ensure we supply the right products, at the right prices, at the right time.
              </p>
            </div>
          </div>

          {/* Vision Card */}
          <div
            data-aos="fade-left"
            data-aos-delay="200"
            className="p-6 rounded-xl border border-slate-200 bg-[#f8fafc] shadow-xs flex items-start gap-4 hover:shadow-md transition-shadow"
          >
            <div className="w-11 h-11 rounded-lg bg-blue-100 text-[#2563eb] flex items-center justify-center shrink-0">
              <Eye size={22} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#0f2b48] mb-1.5">Our Vision</h3>
              <p className="text-[15px] text-slate-600 leading-relaxed">
                To be a reputable and diversified healthcare company in Pakistan and international markets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 6. HOW WE DELIVER HEALTHCARE INFRASTRUCTURE ────────────────────── */}
      <section className="py-10 sm:py-12 px-6 bg-[#f8fafc] border-t border-slate-200">
        <div className="mx-auto max-w-screen-xl text-center">
          <h2
            data-aos="fade-up"
            className="text-2xl sm:text-3xl font-black uppercase tracking-wider text-[#0f2b48] mb-7"
          >
            HOW WE DELIVER HEALTHCARE INFRASTRUCTURE
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 text-left">
            {WORKFLOW_STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  data-aos="fade-up"
                  data-aos-delay={idx * 80}
                  className="p-6 rounded-xl border border-slate-200 bg-white shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-3xl sm:text-4xl font-black text-slate-300 font-mono">
                        {step.num}
                      </span>
                      <div className="w-12 h-12 rounded-full bg-[#2563eb] text-white flex items-center justify-center shadow-md">
                        <Icon size={22} />
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-[#0f2b48] mb-2">
                      {step.title}
                    </h3>
                    <p className="text-[14.5px] sm:text-[15px] text-slate-600 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── 7. OUR SERVICE OFFERINGS (12 CARDS GRID) ──────────────────────── */}
      <section className="py-10 sm:py-12 px-6 bg-white border-t border-slate-200">
        <div className="mx-auto max-w-screen-xl text-center">
          <h2
            data-aos="fade-up"
            className="text-2xl sm:text-3xl font-black uppercase tracking-wider text-[#0f2b48] mb-7"
          >
            OUR SERVICE OFFERINGS
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left mb-7">
            {SERVICE_OFFERINGS_12.map((srv, idx) => {
              const Icon = srv.icon;
              return (
                <Link
                  key={srv.title}
                  href={"/group-companies/roys-roys/what-we-do/" + srv.slug}
                  data-aos="fade-up"
                  data-aos-delay={(idx % 4) * 50 + Math.floor(idx / 4) * 40}
                  className="p-4 rounded-xl border border-slate-200 bg-[#f8fafc] hover:bg-white hover:border-[#2563eb] hover:shadow-md transition-all duration-200 flex items-center justify-between group no-underline"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-blue-50 text-[#2563eb] group-hover:bg-[#2563eb] group-hover:text-white transition-colors flex items-center justify-center shrink-0">
                      <Icon size={18} />
                    </div>
                    <p className="text-sm font-bold text-[#0f2b48] group-hover:text-[#2563eb] transition-colors leading-snug">
                      {srv.title}
                    </p>
                  </div>
                  <ChevronRight size={16} className="text-slate-400 group-hover:text-[#2563eb] group-hover:translate-x-0.5 transition-all shrink-0 ml-2" />
                </Link>
              );
            })}
          </div>

          <Link
            href="/group-companies/roys-roys/what-we-do"
            data-aos="fade-up"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0f2b48] hover:bg-[#2563eb] text-white font-bold text-sm uppercase tracking-wider transition-colors duration-200 shadow-sm"
          >
            <span>View All Offerings</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      {/* ─── 8. CORE BUSINESS AREAS (7 PILL CARDS) ─────────────────────────── */}
      <section className="py-10 sm:py-12 px-6 bg-[#f8fafc] border-t border-slate-200">
        <div className="mx-auto max-w-screen-xl text-center">
          <h2
            data-aos="fade-up"
            className="text-2xl sm:text-3xl font-black uppercase tracking-wider text-[#0f2b48] mb-2.5"
          >
            CORE BUSINESS AREAS
          </h2>
          <p
            data-aos="fade-up"
            data-aos-delay="100"
            className="text-[15px] sm:text-base text-slate-600 max-w-xl mx-auto mb-7"
          >
            Delivering specialized healthcare engineering, turnkey project execution, and institutional contracting.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3.5 sm:gap-4">
            {CORE_BUSINESS_7.map((area, idx) => {
              const Icon = area.icon;
              return (
                <Link
                  key={area.title}
                  href={`/group-companies/roys-roys/core-business/${area.slug}`}
                  data-aos="zoom-in"
                  data-aos-delay={idx * 50}
                  className="p-4 sm:p-5 rounded-2xl border border-slate-200 bg-white hover:border-[#2563eb] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-center justify-between text-center group cursor-pointer no-underline min-h-[160px]"
                >
                  <div className="w-14 h-14 rounded-2xl bg-blue-50 text-[#2563eb] group-hover:bg-[#2563eb] group-hover:text-white group-hover:scale-105 transition-all duration-300 flex items-center justify-center mb-3 shadow-xs">
                    <Icon size={26} />
                  </div>
                  <p className="text-sm font-bold text-[#0f2b48] group-hover:text-[#2563eb] transition-colors whitespace-pre-line leading-snug">
                    {area.title}
                  </p>
                  <span className="mt-2 text-xs font-bold text-[#2563eb] opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center gap-0.5">
                    Explore <ChevronRight size={12} />
                  </span>
                </Link>
              );
            })}
          </div>

          <div data-aos="fade-up" data-aos-delay="200" className="mt-7">
            <Link
              href="/group-companies/roys-roys/core-business"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0f2b48] hover:bg-[#2563eb] text-white font-bold text-sm uppercase tracking-wider transition-colors duration-200 shadow-sm"
            >
              <span>Explore All 7 Divisions</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── 9. HEALTHCARE INFRASTRUCTURE & CLINICAL EQUIPMENT SUPPLY PORTFOLIO ─── */}
      <HealthcarePortfolio />

      {/* ─── 10. INTERACTIVE CONFIGURATOR BOX ───────────────────────────────── */}
      <section id="cta-consultation" className="py-10 sm:py-12 px-6 bg-white">
        <div className="mx-auto max-w-screen-xl">
          <div
            data-aos="fade-up"
            data-aos-duration="700"
            className="rounded-2xl bg-[#091d34] text-white p-6 sm:p-8 lg:p-10 shadow-2xl grid lg:grid-cols-12 gap-8 items-center"
          >
            {/* Left: Accordion Selection */}
            <div className="lg:col-span-6 space-y-4" data-aos="fade-right" data-aos-delay="100">
              <span className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.2em] text-[#d4af37] block">
                CUSTOMIZED. SCALABLE. RELIABLE.
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight">
                Configure Your Healthcare &amp; Institutional Solution
              </h2>
              <p className="text-[15px] sm:text-base text-slate-200 leading-relaxed font-normal">
                We offer tailor-made solutions to meet the unique demands of your healthcare facility. From design to deployment, we&apos;ve got you covered.
              </p>

              {/* Accordions */}
              <div className="space-y-2.5 pt-1">
                {CONFIGURATOR_ACCORDIONS.map((acc) => {
                  const active = acc.id === activeAccordion;
                  return (
                    <div
                      key={acc.id}
                      onClick={() => setActiveAccordion(acc.id)}
                      className={
                        "p-3.5 rounded-lg border transition-all duration-200 cursor-pointer flex items-center justify-between " +
                        (active
                          ? "bg-[#2563eb] border-[#38bdf8] text-white shadow-sm"
                          : "bg-white/5 border-white/15 text-slate-200 hover:bg-white/10 hover:text-white")
                      }
                    >
                      <span className="text-sm sm:text-[15px] font-semibold">{acc.title}</span>
                      <ChevronDown
                        size={16}
                        className={
                          "transition-transform duration-200 " +
                          (active ? "rotate-180 text-white" : "text-slate-300")
                        }
                      />
                    </div>
                  );
                })}
              </div>

              <div className="pt-1">
                <Link
                  href="/group-companies/roys-roys/contact"
                  className="roys-quote-btn inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#B49438] hover:bg-[#9a7d2d] text-white font-bold text-sm uppercase tracking-wider transition-colors shadow-sm"
                >
                  <span>Tailor-Made Proposal</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>

            {/* Right: Featured Preview Card */}
            <div className="lg:col-span-6" data-aos="fade-left" data-aos-delay="200">
              <div className="p-6 rounded-xl bg-white/10 border border-white/20 backdrop-blur-md space-y-4 shadow-xl">
                <div>
                  <h3 className="text-lg font-bold text-white mb-1.5">
                    {selectedAccordionData.featuredTitle}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-slate-200 leading-relaxed">
                    {selectedAccordionData.featuredDesc}
                  </p>
                </div>

                <div className="space-y-2">
                  {selectedAccordionData.points.map((pt) => (
                    <div key={pt} className="flex items-center gap-2.5 text-sm text-slate-100">
                      <div className="w-5 h-5 rounded-full bg-[#38bdf8]/20 text-[#38bdf8] flex items-center justify-center shrink-0">
                        <Check size={12} strokeWidth={3} />
                      </div>
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>

                <Link
                  href="/group-companies/roys-roys/contact"
                  className="roys-quote-btn inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#B49438] hover:bg-[#9a7d2d] text-white font-bold text-xs sm:text-sm uppercase tracking-wider transition-colors shadow-xs"
                >
                  <span>Request a Feature Solution</span>
                  <ArrowUpRight size={14} />
                </Link>

                <div className="relative h-48 sm:h-56 w-full rounded-xl overflow-hidden border border-white/20 mt-2">
                  <Image
                    src={selectedAccordionData.img}
                    alt={selectedAccordionData.featuredTitle}
                    fill
                    className="object-cover"
                    sizes="500px"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 11. INDUSTRIES WE SERVE (8 GRID CARDS) ────────────────────────── */}
      <section className="py-10 sm:py-12 px-6 bg-[#f8fafc] border-t border-slate-200">
        <div className="mx-auto max-w-screen-xl text-center">
          <h2
            data-aos="fade-up"
            className="text-2xl sm:text-3xl font-black uppercase tracking-wider text-[#0f2b48] mb-7"
          >
            INDUSTRIES WE SERVE
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5 mb-7">
            {INDUSTRIES_8.map((ind, idx) => {
              const Icon = ind.icon;
              return (
                <Link
                  key={ind.title}
                  href={"/group-companies/roys-roys/industries/" + ind.slug}
                  data-aos="zoom-in"
                  data-aos-delay={idx * 45}
                  className="p-5 rounded-2xl border border-slate-200 bg-white hover:border-[#009688] hover:shadow-lg transition-all duration-200 flex flex-col items-center justify-center text-center group no-underline"
                >
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-blue-50 text-[#0077b6] group-hover:bg-gradient-to-r group-hover:from-[#0077b6] group-hover:via-[#009688] group-hover:to-[#02b875] group-hover:text-white group-hover:scale-105 group-hover:shadow-[0_4px_16px_rgba(0,150,136,0.35)] transition-all duration-200 flex items-center justify-center mb-3 shadow-xs">
                    <Icon size={32} strokeWidth={1.8} />
                  </div>
                  <span className="text-sm sm:text-[15px] font-bold uppercase tracking-wide text-[#0f2b48] group-hover:text-[#009688] transition-colors leading-snug">
                    {ind.title}
                  </span>
                </Link>
              );
            })}
          </div>

          <Link
            href="/group-companies/roys-roys/industries"
            data-aos="fade-up"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-lg bg-[#0f2b48] hover:bg-[#2563eb] text-white font-bold text-sm uppercase tracking-wider transition-colors duration-200 shadow-sm"
          >
            <span>Explore All Industries</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* ─── 12. LEADERSHIP & EXECUTIVE TEAM SECTION ───────────────────────── */}
      <RoysTeamSection variant="home" bgClass="bg-white" />

      {/* ─── 13. WHY CHOOSE ROYS & ROYS INTERNATIONAL? (8 CARDS) ───────────── */}
      <section className="py-10 sm:py-12 px-6 bg-[#f8fafc] border-t border-slate-200">
        <div className="mx-auto max-w-screen-xl text-center">
          <h2
            data-aos="fade-up"
            className="text-2xl sm:text-3xl font-black uppercase tracking-wider text-[#0f2b48] mb-7"
          >
            WHY CHOOSE ROYS &amp; ROYS INTERNATIONAL?
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 text-left">
            {WHY_CHOOSE_8.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  data-aos="fade-up"
                  data-aos-delay={(idx % 4) * 60 + Math.floor(idx / 4) * 50}
                  className="p-6 rounded-2xl border border-slate-200 bg-white shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#2563eb] flex items-center justify-center mb-3.5">
                      <Icon size={24} />
                    </div>
                    <h3 className="text-lg font-bold text-[#0f2b48] mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-[14.5px] sm:text-[15px] text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── 14. 3-PANEL CORPORATE BAR (VALUES, INFO, CERTIFICATIONS) ───────── */}
      <section className="py-8 sm:py-10 px-6 bg-white border-t border-b border-slate-200">
        <div className="mx-auto max-w-screen-xl grid lg:grid-cols-12 gap-5 items-stretch">
          {/* Panel 1: Our Values */}
          <div
            data-aos="fade-up"
            data-aos-delay="100"
            className="lg:col-span-4 p-6 rounded-2xl bg-[#f8fafc] border border-slate-200 shadow-xs flex flex-col justify-between"
          >
            <div>
              <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#2563eb] block mb-3.5">
                OUR VALUES
              </span>
              <div className="flex flex-wrap gap-2.5">
                {VALUES_5.map((v) => {
                  const Icon = v.icon;
                  return (
                    <span
                      key={v.label}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white border border-slate-200 hover:bg-blue-50 text-slate-800 hover:text-[#2563eb] text-sm font-bold transition-colors shadow-xs"
                    >
                      <Icon size={17} className="text-[#2563eb]" />
                      <span>{v.label}</span>
                    </span>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Panel 2: Corporate Info */}
          <div
            data-aos="fade-up"
            data-aos-delay="200"
            className="lg:col-span-4 p-6 rounded-2xl bg-[#f8fafc] border border-slate-200 shadow-xs flex flex-col justify-between"
          >
            <div>
              <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#2563eb] block mb-3.5">
                CORPORATE INFO
              </span>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm sm:text-[15px] text-slate-700 font-medium">
                <Link href="/group-companies/roys-roys/about" className="hover:text-[#2563eb] transition-colors">About Us</Link>
                <Link href="/group-companies/roys-roys/core-business" className="hover:text-[#2563eb] transition-colors">Core Divisions</Link>
                <Link href="/group-companies/roys-roys/about#leadership" className="hover:text-[#2563eb] transition-colors">Leadership</Link>
                <Link href="/group-companies/roys-roys/about#team" className="hover:text-[#2563eb] transition-colors">Specialist Teams</Link>
                <Link href="/group-companies/roys-roys/services" className="hover:text-[#2563eb] transition-colors">Services</Link>
                <Link href="/group-companies/roys-roys/solutions" className="hover:text-[#2563eb] transition-colors">Solutions</Link>
                <Link href="/group-companies/roys-roys/contact" className="hover:text-[#2563eb] transition-colors">Contact Us</Link>
              </div>
            </div>
          </div>

          {/* Panel 3: Certifications */}
          <div
            data-aos="fade-up"
            data-aos-delay="300"
            className="lg:col-span-4 p-6 rounded-2xl bg-[#f8fafc] border border-slate-200 shadow-xs flex flex-col justify-between"
          >
            <div>
              <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#2563eb] block mb-3.5">
                CERTIFICATIONS &amp; MEMBERSHIPS
              </span>
              <ul className="text-sm sm:text-[15px] text-slate-700 space-y-2.5 font-medium">
                <li className="flex items-center gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#2563eb] shrink-0" />
                  <span>ISO 9001:2015 Certified Organization</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#2563eb] shrink-0" />
                  <span>Registered with Pakistan Engineering Council (PEC)</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#2563eb] shrink-0" />
                  <span>Member: FPCCI, PHA &amp; Other Associations</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 15. BUSINESS VERTICALS ─────────────────────────────────────────── */}
      <section className="py-10 sm:py-12 px-6 bg-[#f8fafc]">
        <div className="mx-auto max-w-screen-xl text-center">
          <span className="inline-block px-3.5 py-1 rounded bg-blue-50 text-[#2563eb] text-xs sm:text-[13px] font-bold uppercase tracking-wider mb-2.5" data-aos="fade-up">
            WHAT WE DO
          </span>
          <h2
            data-aos="fade-up"
            data-aos-delay="100"
            className="text-2xl sm:text-3xl font-black uppercase tracking-wider text-[#0f2b48] mb-2.5"
          >
            OUR BUSINESS VERTICALS
          </h2>
          <p data-aos="fade-up" data-aos-delay="150" className="text-[15px] sm:text-base text-slate-600 max-w-2xl mx-auto mb-7 leading-relaxed">
            ROYS &amp; ROYS International operates across a broad spectrum of healthcare, laboratory, pharmaceutical, and institutional business verticals.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 text-left">
            {BUSINESS_VERTICALS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  data-aos="fade-up"
                  data-aos-delay={(idx % 4) * 50}
                  className="p-5 rounded-xl border border-slate-200 bg-white hover:border-[#2563eb] hover:shadow-md transition-all duration-200 flex flex-col gap-3 group"
                >
                  <div className="w-11 h-11 rounded-lg bg-blue-50 text-[#2563eb] group-hover:bg-[#2563eb] group-hover:text-white transition-all duration-200 flex items-center justify-center shrink-0">
                    <Icon size={22} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#0f2b48] group-hover:text-[#2563eb] transition-colors mb-1.5 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── 16. FOOTER ─────────────────────────────────────────────────────── */}
      <RoysFooter />
    </main>
  );
}
