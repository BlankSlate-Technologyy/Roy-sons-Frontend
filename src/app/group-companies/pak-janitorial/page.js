"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Award,
  Building2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  HeartPulse,
  Phone,
  ShieldCheck,
  Users2,
  ArrowRight,
  Check,
} from "lucide-react";
import {
  theme,
  PakMedicalNavbar,
  PakMedicalFooter,
  PakMedicalLeadershipSection,
  SectionLabel,
  SectionHeading,
  AnimatedCounter,
} from "./components/PakMedicalShared";
import { MEDICAL_SERVICES, HEALTHCARE_SOLUTIONS } from "./pak-medical-data";

// ─── Hero Slider Data (5 Unique Editorial Slides) ───────────────────
const HERO_SLIDES = [
  {
    image: "/images/roys/hospital_engineering_hero.jpg",
    eyebrow: "Turnkey Hospital Engineering & Critical Infrastructure",
    title: "ENGINEERING THE FUTURE OF HEALTHCARE",
    desc: "Advanced hospital engineering, clean room environments, and critical healthcare infrastructure designed for safety, efficiency, and uncompromising clinical performance.",
  },
  {
    image: "/images/pharma/cleanroom-facility.jpg",
    eyebrow: "ISO 14644 & cGMP Cleanroom Environments",
    title: "SMARTER HOSPITALS. ENGINEERED FOR EXCELLENCE.",
    desc: "Precision laminar airflow ceilings, negative and positive pressure airlocks, and ultra sterile biocontainment suites for surgical centers and pharmaceutical production.",
  },
  {
    image: "/images/roys/hospital_mgps_infrastructure.jpg",
    eyebrow: "HTM 02 to 01 & NFPA 99 Certified MGPS Networks",
    title: "FAIL SAFE MEDICAL GAS INFRASTRUCTURE",
    desc: "Life supporting medical gas distribution systems, duplex cryogenic oxygen manifolds, digital alarm telemetry, and zero leak copper pipeline networks.",
  },
  {
    image: "/pakmedical-card1.png",
    eyebrow: "Turnkey Modular Operating Theatres",
    title: "MODULAR SURGICAL SUITES OF TOMORROW",
    desc: "Pre engineered hermetic surgical suites equipped with articulated surgical pendants, touchless glass door systems, and integrated surgeon control panels.",
  },
  {
    image: "/images/roys/hospital_tertiary_hero.jpg",
    eyebrow: "National Healthcare Facility Development",
    title: "COMPREHENSIVE HEALTHCARE FACILITY EPC",
    desc: "Architectural planning, biomedical mechanical engineering, and turnkey execution for multi specialty hospitals and tertiary medical centers across Pakistan.",
  },
];

// ─── Live Statistics ────────────────────────────────────────────────
const STATS = [
  { icon: Award, value: "20+", label: "Years of Medical\nEngineering Heritage" },
  { icon: HeartPulse, value: "300+", label: "Completed Healthcare\n& Cleanroom Projects" },
  { icon: Building2, value: "150+", label: "Hospital Facilities\nDelivered Nationwide" },
  { icon: Users2, value: "500+", label: "Biomedical & HVAC\nEngineers on Staff" },
  { icon: ShieldCheck, value: "99.9%", label: "ISO 14644 & HTM 02 to 01\nCompliance Rate" },
];

// ─── 6-Stage Engineering Lifecycle ──────────────────────────────────
const LIFECYCLE_STAGES = [
  {
    step: "01",
    title: "Clinical Feasibility & Layout",
    desc: "Architectural zoning, cleanroom air cascade planning, and workflow isolation audits to prevent hospital cross contamination.",
  },
  {
    step: "02",
    title: "Detailed Biomedical MEP",
    desc: "Engineering calculations for medical gas sizing, laminar airflow CFM, heat loads, and isolated electrical grounding.",
  },
  {
    step: "03",
    title: "Modular Enclosure Fabrication",
    desc: "Precision manufacturing of antimicrobial wall panels, hermetic doors, ceiling plenums, and antistatic flooring.",
  },
  {
    step: "04",
    title: "MEP & Pipeline Installation",
    desc: "On site installation of degreased copper gas lines, AHU ducting networks, surgical pendants, and electrical panels.",
  },
  {
    step: "05",
    title: "Testing, DOP & Validation",
    desc: "Rigorous ISO 14644 airborne particle counting, DOP HEPA challenge tests, and HTM 02 to 01 gas pressure retention certification.",
  },
  {
    step: "06",
    title: "Handover & 24/7 AMC Support",
    desc: "Staff operation training, comprehensive documentation dossiers, and 24/7 emergency response service contracts.",
  },
];

// ─── FAQ Accordion Data ─────────────────────────────────────────────
const FAQS = [
  {
    q: "What standards do Pakistan Medical Supplies clean rooms comply with?",
    a: "Our clean rooms strictly adhere to ISO 14644 to 1 (Classes 4 through 8), EU cGMP (Grades A, B, C, D), PIC/S guidelines, and WHO Good Manufacturing Practice standards. Every installation undergoes rigorous particle counting, air velocity testing, and DOP/PAO HEPA integrity audits.",
  },
  {
    q: "Does Pakistan Medical Supplies deliver full Turnkey Modular Operation Theatres (MOT)?",
    a: "Yes. We deliver complete turnkey Modular Operation Theatres, encompassing pre fabricated antimicrobial wall paneling (HPL or Stainless Steel 304), laminar airflow ceiling plenums, hermetically sealed automatic doors, surgical control panels, surgical pendants, medical gas terminal outlets, and conductive antistatic vinyl flooring.",
  },
  {
    q: "How do you ensure medical gas pipeline safety and leak prevention?",
    a: "All medical gas installations follow HTM 02 to 01 and NFPA 99 engineering codes. We utilize medical grade degreased copper piping, silver brazed joints with nitrogen purge, and multi stage pressure retention leak testing before commissioning. Master digital alarm panels continuously monitor pressure in clinical zones.",
  },
  {
    q: "Do you provide scheduled maintenance and re validation contracts?",
    a: "Yes. We provide scheduled preventive maintenance (PPM), HEPA filter replacement, periodic air velocity balancing, DOP challenge audits, and 24/7 on call emergency engineering support for critical care hospitals across Pakistan.",
  },
];

export default function PakMedicalHomePage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [isSliderHovered, setIsSliderHovered] = useState(false);

  const featuredSolutions = HEALTHCARE_SOLUTIONS.filter((s) => s.isFeatured);

  useEffect(() => {
    if (isSliderHovered) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isSliderHovered]);

  return (
    <main className="min-h-screen bg-white text-[#1E2A3A] font-sans antialiased overflow-x-hidden">
      <PakMedicalNavbar />

      {/* 1. FULL-WIDTH HERO IMAGE SLIDER (5 Unique Slides) */}
      <section
        className="relative w-full h-[490px] sm:h-[530px] lg:h-[580px] bg-slate-950 overflow-hidden select-none"
        onMouseEnter={() => setIsSliderHovered(true)}
        onMouseLeave={() => setIsSliderHovered(false)}
      >
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.title}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === activeSlide ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              priority={idx === 0}
              className="object-cover object-center"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0A2540]/95 via-[#0A2540]/80 to-[#0A2540]/35" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540]/80 via-transparent to-black/25" />

            <div className="relative z-20 h-full mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-[13px] font-extrabold uppercase tracking-[0.14em] text-[#38BDF8] mb-4">
                  <HeartPulse size={15} className="text-[#2DD4BF]" />
                  <span>{slide.eyebrow}</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white uppercase leading-[1.12] mb-4">
                  {slide.title}
                </h1>

                <p className="text-[16px] sm:text-[18px] text-[#E2EEF9] font-medium leading-relaxed mb-7 max-w-2xl">
                  {slide.desc}
                </p>

                <div className="flex flex-wrap items-center gap-3.5">
                  <Link
                    href="/group-companies/pak-janitorial/solutions"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-[15px] font-extrabold text-white bg-[#1A4FA0] hover:bg-[#0E3570] transition-all duration-200 shadow-lg cursor-pointer"
                  >
                    <span>Explore Solutions</span>
                    <ArrowRight size={17} />
                  </Link>
                  <Link
                    href="/group-companies/pak-janitorial/contact"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-[15px] font-extrabold text-[#0A2540] bg-white hover:bg-[#F4F8FD] transition-all duration-200 shadow-lg cursor-pointer"
                  >
                    <span>Consult Bio Engineer</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Slider Controls */}
        <div className="absolute inset-y-0 left-3 sm:left-5 flex items-center z-30">
          <button
            onClick={() => setActiveSlide((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1))}
            className="p-2.5 rounded-full bg-white/15 hover:bg-white/30 backdrop-blur-md border border-white/25 text-white transition-all cursor-pointer"
            aria-label="Previous Slide"
          >
            <ChevronLeft size={22} />
          </button>
        </div>
        <div className="absolute inset-y-0 right-3 sm:right-5 flex items-center z-30">
          <button
            onClick={() => setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
            className="p-2.5 rounded-full bg-white/15 hover:bg-white/30 backdrop-blur-md border border-white/25 text-white transition-all cursor-pointer"
            aria-label="Next Slide"
          >
            <ChevronRight size={22} />
          </button>
        </div>

        {/* Dots & Slide Counter */}
        <div className="absolute bottom-5 inset-x-0 z-30 mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.title}
                onClick={() => setActiveSlide(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === activeSlide ? "w-9 bg-[#38BDF8]" : "w-2.5 bg-white/45 hover:bg-white/80"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
          <div className="text-[13.5px] font-mono font-extrabold tracking-widest text-white bg-black/45 backdrop-blur-md px-3.5 py-1 rounded-full border border-white/15">
            0{activeSlide + 1} / 0{HERO_SLIDES.length}
          </div>
        </div>
      </section>

      {/* 2. DEEP MEDICAL NAVY KPI COUNTER STRIP */}
      <section
        className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 border-b"
        style={{
          backgroundColor: theme.navy,
          borderColor: "rgba(255,255,255,0.12)",
          color: "#FFFFFF",
        }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
            {STATS.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="pakmed-counter-box rounded-2xl border p-5 text-center flex flex-col items-center justify-center shadow-sm"
                  style={{
                    backgroundColor: theme.navyCard,
                    borderColor: "rgba(56, 189, 248, 0.25)",
                  }}
                >
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center mb-3"
                    style={{ backgroundColor: "rgba(56, 189, 248, 0.16)" }}
                  >
                    <Icon size={22} style={{ color: theme.cyan }} />
                  </div>
                  <div className="mb-1.5 text-white">
                    <AnimatedCounter targetValue={stat.value} duration={1400 + i * 100} />
                  </div>
                  <p className="text-[13.5px] font-bold uppercase tracking-wide text-[#DCEAF8] whitespace-pre-line leading-snug">
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. SERVICES SECTION (6 Unique Verified Engineering Images) */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 border-b border-[#D2E4F5] bg-white">
        <div className="mx-auto max-w-screen-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-9">
            <div className="max-w-3xl">
              <SectionLabel>Specialized Medical Practices</SectionLabel>
              <SectionHeading>ENGINEERED FOR CRITICAL HEALTHCARE</SectionHeading>
              <p className="text-[15.5px] sm:text-[16.5px] font-medium leading-relaxed mt-3" style={{ color: theme.textMuted }}>
                From hospital infrastructure to sterile environments and medical gas systems, we deliver integrated engineering solutions built around safety, reliability, and performance.
              </p>
            </div>
            <Link
              href="/group-companies/pak-janitorial/services"
              className="inline-flex items-center gap-2 text-[15px] font-extrabold uppercase tracking-wider text-[#1A4FA0] hover:text-[#0E3570] shrink-0"
            >
              <span>All 6 Services</span>
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MEDICAL_SERVICES.map((srv) => (
              <div
                key={srv.id}
                className="pakmed-card-hover rounded-3xl border border-[#D2E4F5] bg-white overflow-hidden flex flex-col group shadow-xs"
              >
                <div className="relative w-full h-52 overflow-hidden bg-slate-100">
                  <Image
                    src={srv.image}
                    alt={srv.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute top-3.5 left-3.5 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-[12.5px] font-extrabold uppercase tracking-wider text-[#0A2540] border border-[#D2E4F5] shadow-xs">
                    {srv.category}
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-grow justify-between">
                  <div>
                    <h3 className="text-[19px] font-black uppercase tracking-tight text-[#0A2540] mb-2.5 group-hover:text-[#1A4FA0] transition-colors leading-snug">
                      {srv.title}
                    </h3>
                    <p className="text-[14.5px] sm:text-[15px] font-medium leading-relaxed mb-4" style={{ color: theme.textMuted }}>
                      {srv.desc}
                    </p>

                    <div className="space-y-2 mb-5">
                      {srv.highlights.map((h) => (
                        <div key={h} className="flex items-center gap-2 text-[14px] font-semibold text-[#1E2A3A]">
                          <Check size={16} className="text-[#0D7C85] flex-shrink-0" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Link
                    href={srv.href}
                    className="inline-flex items-center gap-2 text-[14px] font-extrabold uppercase tracking-wider text-[#1A4FA0] hover:text-[#0E3570] group-hover:translate-x-1 transition-all"
                  >
                    <span>View Specifications</span>
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURED TURNKEY SOLUTIONS (3 Unique Verified Visuals) */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 border-b border-[#D2E4F5] bg-[#F4F8FD]">
        <div className="mx-auto max-w-screen-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-9 gap-4">
            <div className="max-w-2xl">
              <SectionLabel>Flagship Turnkey Packages</SectionLabel>
              <SectionHeading>COMPLETE HEALTHCARE ENGINEERING SOLUTIONS</SectionHeading>
              <p className="text-[15.5px] sm:text-[16.5px] font-medium leading-relaxed mt-3" style={{ color: theme.textMuted }}>
                Engineered for uncompromising clinical uptime, zero microbial infiltration, and full international certification compliance.
              </p>
            </div>
            <Link
              href="/group-companies/pak-janitorial/solutions"
              className="inline-flex items-center gap-2 text-[15px] font-extrabold uppercase tracking-wider text-[#1A4FA0] hover:text-[#0E3570] transition-colors shrink-0"
            >
              <span>Explore All 7 Solutions</span>
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredSolutions.map((item) => (
              <div
                key={item.id}
                className="pakmed-card-hover rounded-3xl border border-[#D2E4F5] bg-white overflow-hidden flex flex-col group shadow-xs"
              >
                <div className="relative w-full h-56 overflow-hidden bg-slate-100">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute top-3.5 left-3.5 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-[12.5px] font-extrabold uppercase tracking-wider text-[#0D7C85] border border-[#D2E4F5] shadow-xs">
                    {item.category}
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-grow justify-between">
                  <div>
                    <h3 className="text-[19px] font-black uppercase tracking-tight text-[#0A2540] mb-2.5 group-hover:text-[#1A4FA0] transition-colors leading-snug">
                      {item.name}
                    </h3>
                    <p className="text-[14.5px] sm:text-[15px] font-medium leading-relaxed mb-4" style={{ color: theme.textMuted }}>
                      {item.desc}
                    </p>

                    <div className="border-t border-[#D2E4F5] pt-4 space-y-2 mb-5">
                      {item.specs.slice(0, 3).map((s) => (
                        <div key={s} className="flex items-start gap-2 text-[14px] font-semibold text-[#1E2A3A]">
                          <Check size={16} className="text-[#1A4FA0] flex-shrink-0 mt-0.5" />
                          <span>{s}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Link
                    href="/group-companies/pak-janitorial/solutions"
                    className="inline-flex items-center gap-2 text-[14px] font-extrabold uppercase tracking-wider text-[#1A4FA0] hover:text-[#0E3570] group-hover:translate-x-1 transition-all"
                  >
                    <span>Solution Details</span>
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. EXECUTIVE LEADERSHIP & BIOMEDICAL ENGINEERING TEAM */}
      <PakMedicalLeadershipSection showProfileLink />

      {/* 6. 6-STAGE HEALTHCARE ENGINEERING LIFECYCLE */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 border-b border-[#D2E4F5] bg-white">
        <div className="mx-auto max-w-screen-xl">
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-9">
            <SectionLabel center>Integrated Turnkey EPC</SectionLabel>
            <SectionHeading center>END-TO-END HEALTHCARE ENGINEERING LIFECYCLE</SectionHeading>
            <p className="text-[15.5px] sm:text-[16.5px] font-medium leading-relaxed mt-3" style={{ color: theme.textMuted }}>
              From concept feasibility and clinical MEP sizing to cleanroom fabrication, ISO qualification, and 24/7 ongoing AMC.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {LIFECYCLE_STAGES.map((stg) => (
              <div
                key={stg.step}
                className="rounded-3xl border border-[#D2E4F5] p-6 bg-[#F4F8FD]/70 hover:bg-white hover:border-[#2B8DD6] transition-all duration-300 group shadow-xs hover:shadow-md"
              >
                <div className="flex items-center justify-between mb-3.5">
                  <span className="w-11 h-11 rounded-2xl bg-[#0A2540] text-[#38BDF8] font-black font-mono text-[16px] flex items-center justify-center shadow-xs">
                    {stg.step}
                  </span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#2B8DD6]" />
                </div>
                <h4 className="text-[18px] font-black uppercase tracking-tight text-[#0A2540] mb-2">
                  {stg.title}
                </h4>
                <p className="text-[14.5px] sm:text-[15px] font-medium leading-relaxed" style={{ color: theme.textMuted }}>
                  {stg.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. INTERACTIVE FAQ ACCORDION */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 border-b border-[#D2E4F5] bg-[#F4F8FD]">
        <div className="mx-auto max-w-screen-lg">
          <div className="text-center mb-8">
            <SectionLabel center>Standards &amp; Assurance</SectionLabel>
            <SectionHeading center>FREQUENTLY ASKED QUESTIONS</SectionHeading>
          </div>

          <div className="space-y-3.5">
            {FAQS.map((faq, i) => (
              <div
                key={faq.q}
                className="border rounded-2xl bg-white overflow-hidden transition-all shadow-xs"
                style={{ borderColor: openFaq === i ? theme.royalBlue : theme.border }}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-extrabold text-[15.5px] sm:text-[16.5px] text-[#0A2540] hover:text-[#1A4FA0] transition-colors cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    size={20}
                    className={`flex-shrink-0 transition-transform duration-300 text-[#0D7C85] ${
                      openFaq === i ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5 pt-3.5 text-[15px] font-medium leading-relaxed border-t border-[#D2E4F5]" style={{ color: theme.textMuted }}>
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CONVERSION CTA BANNER */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-screen-xl">
          <div className="rounded-3xl p-7 sm:p-10 bg-gradient-to-r from-[#0A2540] via-[#0E3570] to-[#0A2540] text-white shadow-xl border border-[#38BDF8]/30 flex flex-col lg:flex-row items-center justify-between gap-7">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-[13px] font-black uppercase tracking-widest text-[#38BDF8] mb-2">
                <HeartPulse size={15} className="text-[#2DD4BF]" />
                <span>Consultation &amp; Hospital Facility Scoping</span>
              </span>
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight mb-2 text-white">
                LET&apos;S BUILD BETTER HEALTHCARE ENVIRONMENTS
              </h2>
              <p className="text-[15.5px] text-[#DCEAF8] font-medium leading-relaxed">
                Partner with Pakistan&apos;s foremost hospital engineering, modular clean room, and medical gas specialists. Connect with our principal biomedical engineers today.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 shrink-0 w-full lg:w-auto">
              <Link
                href="/group-companies/pak-janitorial/contact"
                className="flex-1 lg:flex-none justify-center inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-[15px] font-extrabold uppercase tracking-wider text-[#0A2540] bg-white hover:bg-[#F4F8FD] transition-all shadow-lg cursor-pointer"
              >
                <span>Schedule Consultation</span>
                <ArrowRight size={17} />
              </Link>
              <a
                href="tel:00924238924737"
                className="flex-1 lg:flex-none justify-center inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-[15px] font-extrabold uppercase tracking-wider text-white border-2 border-white/80 hover:bg-white/10 transition-all cursor-pointer"
              >
                <Phone size={16} />
                <span>0092-42-38924737</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <PakMedicalFooter />
    </main>
  );
}
