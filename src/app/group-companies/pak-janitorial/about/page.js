"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  Award,
  ArrowRight,
  Building2,
  Hammer,
  Wind,
  Cpu,
  HeartPulse,
  Users2,
  FileCheck,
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
} from "../components/PakMedicalShared";

const ABOUT_STATS = [
  { value: "20+", label: "Years of Medical\nEngineering Heritage", icon: Award },
  { value: "300+", label: "Completed Medical\n& Cleanroom Projects", icon: HeartPulse },
  { value: "150+", label: "Hospital Facilities\nDelivered Nationwide", icon: Building2 },
  { value: "500+", label: "Biomedical & HVAC\nEngineers on Staff", icon: Users2 },
  { value: "99.9%", label: "ISO 14644 & HTM 02 to 01\nCompliance Rate", icon: ShieldCheck },
];

const CORE_VALUES = [
  {
    icon: ShieldCheck,
    title: "Patient Safety & Sterility First",
    desc: "Adhering strictly to international HTM 02 to 01, ISO 14644, and WHO GMP regulations to ensure absolute sterility, zero cross contamination, and fail safe medical gas delivery.",
  },
  {
    icon: Wind,
    title: "Precision Environmental Control",
    desc: "Engineering positive pressure laminar airflow ceilings, multi stage HEPA filtration, and micro regulated temperature and humidity cascades for surgical and cleanroom environments.",
  },
  {
    icon: Cpu,
    title: "Biomedical Innovation & Telemetry",
    desc: "Integrating digital surgeon control panels, automated medical gas alarms, real time pressure differential telemetry, and smart hospital building management systems (BMS).",
  },
  {
    icon: Hammer,
    title: "Turnkey EPC Accountability",
    desc: "Taking single point responsibility from initial architectural healthcare planning and clinical MEP to cleanroom fabrication, ISO qualification, and 24/7 preventive AMC.",
  },
];

const EXPERTISE_AREAS = [
  {
    title: "Modular Operation Theatres (MOT)",
    desc: "Pre fabricated hermetic surgical envelopes with antimicrobial cladding, articulated ceiling pendants, and integrated digital consoles.",
  },
  {
    title: "ISO 14644 & cGMP Clean Rooms",
    desc: "Turnkey cleanroom envelopes for pharmaceutical manufacturing, vaccine suites, sterile fill finish, and clinical microbiology.",
  },
  {
    title: "Medical Gas Pipeline Systems (MGPS)",
    desc: "Complete HTM 02 to 01 central cryogenic oxygen plants, medical vacuum, compressed air, and zone alarm distribution networks.",
  },
  {
    title: "Hospital HVAC & HEPA Filtration",
    desc: "Hygienic air handling units with run around coil heat recovery, variable air volume, and terminal H14 HEPA filtration.",
  },
  {
    title: "Hospital Electrical & Isolated Power",
    desc: "Isolated power systems (IPS), medical line isolation monitors (LIM), and fail safe uninterruptible power for critical care surgical suites.",
  },
  {
    title: "Testing, DOP & Validation",
    desc: "Comprehensive airborne particle counting, DOP/PAO HEPA integrity audits, air volume balancing, and compliance certification.",
  },
];

export default function PakMedicalAboutPage() {
  return (
    <main className="min-h-screen bg-white text-[#1E2A3A] font-sans antialiased overflow-x-hidden">
      <PakMedicalNavbar />

      {/* 1. EDITORIAL HERO SECTION */}
      <section className="relative py-10 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8 border-b border-[#D2E4F5] bg-[#F4F8FD]">
        <div className="mx-auto max-w-screen-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              <SectionLabel>Institutional Healthcare Engineering</SectionLabel>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.12] uppercase mb-5 text-[#0A2540]">
                Engineering Healthcare. <span className="text-[#1A4FA0]">Advancing Patient Care.</span>
              </h1>

              <p className="text-[16px] sm:text-[17.5px] font-medium leading-relaxed mb-7 max-w-2xl" style={{ color: theme.textMuted }}>
                Pakistan Medical Supplies is a premier healthcare engineering and infrastructure corporation specializing in modular operating theatres, ISO clean room technology, hospital HVAC engineering, medical gas pipeline systems (MGPS), and turnkey healthcare facility development across Pakistan.
              </p>

              <div className="flex flex-wrap gap-3.5">
                <Link
                  href="/group-companies/pak-janitorial/solutions"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-[15px] font-extrabold text-white bg-[#1A4FA0] hover:bg-[#0E3570] shadow-md transition-all cursor-pointer"
                >
                  <span>Explore Healthcare Solutions</span>
                  <ArrowRight size={17} />
                </Link>

                <Link
                  href="/group-companies/pak-janitorial/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-[15px] font-extrabold border-2 border-[#0A2540] bg-white text-[#0A2540] hover:bg-[#F4F8FD] transition-all cursor-pointer"
                >
                  <span>Consult Bio Engineer</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 w-full flex justify-center">
              <div className="relative w-full max-w-[520px] h-[320px] sm:h-[380px] rounded-3xl overflow-hidden shadow-xl border border-[#D2E4F5] group bg-white">
                <Image
                  src="/neomrecruitment/healthcare_clinical_team.jpg"
                  alt="Pakistan Medical Supplies Clinical & Hospital Engineering Specialists"
                  fill
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  priority
                  sizes="(max-width: 1024px) 100vw, 520px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540]/90 via-transparent to-transparent flex items-end p-5">
                  <div className="bg-white/95 backdrop-blur-md rounded-2xl p-4 border border-[#D2E4F5] shadow-lg w-full">
                    <p className="text-[13px] font-black uppercase tracking-wider mb-1 text-[#0D7C85]">
                      ISO 14644 &amp; HTM 02 to 01 Certified
                    </p>
                    <p className="text-[15px] font-extrabold text-[#0A2540]">
                      150+ Hospital Facilities · Clean Room Systems
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DEEP MEDICAL NAVY ANIMATED NUMBER COUNTERS */}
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
            {ABOUT_STATS.map((stat, idx) => {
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
                    <AnimatedCounter targetValue={stat.value} duration={1400 + idx * 100} />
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

      {/* 3. WHO WE ARE */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 border-b border-[#D2E4F5] bg-white">
        <div className="mx-auto max-w-screen-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6">
              <div className="relative w-full h-[340px] sm:h-[400px] rounded-3xl overflow-hidden border border-[#D2E4F5] shadow-lg group">
                <Image
                  src="/biomax_header_about_ai.jpg"
                  alt="Pakistan Medical Supplies Biomedical Engineering & R&D Center"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 1024px) 100vw, 600px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540]/85 via-transparent to-transparent flex items-end p-5">
                  <div className="bg-white/95 backdrop-blur-md rounded-2xl px-4 py-3.5 border border-[#D2E4F5] shadow-md w-full">
                    <p className="text-[13px] font-black uppercase tracking-wider text-[#0D7C85]">
                      Engineering Consultation &amp; Plan Review
                    </p>
                    <p className="text-[14.5px] font-semibold text-[#0A2540]">
                      Multi disciplinary biomedical, cleanroom, and HVAC coordination
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <SectionLabel>Who We Are</SectionLabel>
              <SectionHeading>CRITICAL INFRASTRUCTURE FOR MODERN MEDICINE</SectionHeading>
              <p className="text-[15.5px] sm:text-[16.5px] font-medium leading-relaxed mt-4 mb-4" style={{ color: theme.textMuted }}>
                Pakistan Medical Supplies operates as the specialized healthcare engineering subsidiary of the Roy &amp; Sons Group. For more than two decades, we have partnered with public sector health departments, teaching hospitals, armed forces medical institutions, and leading private healthcare groups to deliver mission critical clinical environments.
              </p>
              <p className="text-[15.5px] sm:text-[16.5px] font-medium leading-relaxed mb-6" style={{ color: theme.textMuted }}>
                Our multidisciplinary teams of biomedical engineers, cleanroom HVAC specialists, piping engineers, and certified project managers ensure every cubic meter of clinical space conforms to stringent ISO 14644 and HTM 02 to 01 specifications.
              </p>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl border border-[#D2E4F5] bg-[#F4F8FD]">
                  <p className="text-2xl sm:text-3xl font-black text-[#1A4FA0] mb-1">300+</p>
                  <p className="text-[13.5px] font-extrabold text-[#0A2540] uppercase">Modular Suites Built</p>
                </div>
                <div className="p-4 rounded-2xl border border-[#D2E4F5] bg-[#F4F8FD]">
                  <p className="text-2xl sm:text-3xl font-black text-[#0D7C85] mb-1">100%</p>
                  <p className="text-[13.5px] font-extrabold text-[#0A2540] uppercase">Sterility Pass Rate</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. MISSION & VISION */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 border-b border-[#D2E4F5] bg-[#F4F8FD]">
        <div className="mx-auto max-w-screen-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-3xl border border-[#D2E4F5] p-7 sm:p-8 bg-white shadow-xs">
              <div className="w-13 h-13 rounded-2xl bg-[#1A4FA0]/10 flex items-center justify-center text-[#1A4FA0] mb-5">
                <HeartPulse size={25} />
              </div>
              <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-[#0A2540] mb-3">
                Our Mission
              </h3>
              <p className="text-[15.5px] sm:text-[16px] font-medium leading-relaxed" style={{ color: theme.textMuted }}>
                To engineer world class, sterile, and energy efficient healthcare environments that empower medical clinicians to save lives with utmost confidence, combining precision biomedical engineering, uncompromising regulatory compliance, and sustained operational reliability.
              </p>
            </div>

            <div className="rounded-3xl border border-[#D2E4F5] p-7 sm:p-8 bg-white shadow-xs">
              <div className="w-13 h-13 rounded-2xl bg-[#0D7C85]/10 flex items-center justify-center text-[#0D7C85] mb-5">
                <ShieldCheck size={25} />
              </div>
              <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-[#0A2540] mb-3">
                Our Vision
              </h3>
              <p className="text-[15.5px] sm:text-[16px] font-medium leading-relaxed" style={{ color: theme.textMuted }}>
                To be South Asia&apos;s most respected healthcare engineering and cleanroom turnkey contractor, recognized for establishing benchmark clinical environments that elevate healthcare standards, protect surgical teams, and foster sustainable medical infrastructure.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. OUR EXPERTISE */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 border-b border-[#D2E4F5] bg-white">
        <div className="mx-auto max-w-screen-xl">
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-9">
            <SectionLabel center>Core Capabilities</SectionLabel>
            <SectionHeading center>SPECIALIZED MEDICAL ENGINEERING PRACTICES</SectionHeading>
            <p className="text-[15.5px] sm:text-[16.5px] font-medium leading-relaxed mt-3" style={{ color: theme.textMuted }}>
              Comprehensive turnkey capabilities spanning critical care surgery, sterile pharmaceuticals, and hospital MEP.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {EXPERTISE_AREAS.map((item) => (
              <div
                key={item.title}
                className="p-6 rounded-3xl border border-[#D2E4F5] bg-[#F4F8FD]/70 hover:bg-white hover:border-[#2B8DD6] transition-all duration-300 group shadow-xs hover:shadow-md"
              >
                <div className="w-11 h-11 rounded-xl bg-[#1A4FA0]/10 flex items-center justify-center text-[#1A4FA0] mb-4 group-hover:bg-[#1A4FA0] group-hover:text-white transition-colors">
                  <Check size={21} />
                </div>
                <h4 className="text-[18px] font-black uppercase tracking-tight text-[#0A2540] mb-2">
                  {item.title}
                </h4>
                <p className="text-[14.5px] sm:text-[15px] font-medium leading-relaxed" style={{ color: theme.textMuted }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. QUALITY & SAFETY ASSURANCE MATRIX */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 border-b border-[#D2E4F5] bg-[#F4F8FD]">
        <div className="mx-auto max-w-screen-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6">
              <SectionLabel>Quality &amp; Safety</SectionLabel>
              <SectionHeading>RIGOROUS STANDARDS. ZERO COMPROMISE.</SectionHeading>
              <p className="text-[15.5px] sm:text-[16.5px] font-medium leading-relaxed mt-4 mb-5" style={{ color: theme.textMuted }}>
                In surgical suites, intensive care units, and vaccine production clean rooms, there is no margin for error. We follow standardized engineering protocols backed by international certifiers.
              </p>

              <div className="space-y-3.5">
                <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-[#D2E4F5] shadow-xs">
                  <FileCheck size={22} className="text-[#1A4FA0] flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-[15.5px] font-extrabold text-[#0A2540]">ISO 14644 to 1 Cleanroom Qualification</h4>
                    <p className="text-[14px] font-medium mt-0.5" style={{ color: theme.textMuted }}>
                      Airborne particle count verification from ISO Class 4 to Class 8.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-[#D2E4F5] shadow-xs">
                  <FileCheck size={22} className="text-[#0D7C85] flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-[15.5px] font-extrabold text-[#0A2540]">HTM 02 to 01 &amp; NFPA 99 MGPS Standards</h4>
                    <p className="text-[14px] font-medium mt-0.5" style={{ color: theme.textMuted }}>
                      Medical gas copper pipeline degreasing, nitrogen purged brazing, and zero leak pressure testing.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-[#D2E4F5] shadow-xs">
                  <FileCheck size={22} className="text-[#1A4FA0] flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-[15.5px] font-extrabold text-[#0A2540]">EN 1822 DOP / PAO HEPA Filter Integrity</h4>
                    <p className="text-[14px] font-medium mt-0.5" style={{ color: theme.textMuted }}>
                      100% challenge testing for all terminal ceiling filters prior to clinical handover.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative w-full h-[340px] sm:h-[400px] rounded-3xl overflow-hidden border border-[#D2E4F5] shadow-lg group">
                <Image
                  src="/biomax_header_quality_ai.jpg"
                  alt="ISO Certified Quality Assurance and Cleanroom Metrology Validation Lab"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 1024px) 100vw, 600px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540]/85 via-transparent to-transparent flex items-end p-5">
                  <div className="bg-white/95 backdrop-blur-md rounded-2xl p-4 border border-[#D2E4F5] w-full shadow-md">
                    <p className="text-[13px] font-black uppercase text-[#1A4FA0] mb-0.5">
                      ISO Certified Metrology &amp; QA Lab
                    </p>
                    <p className="text-[14.5px] font-semibold text-[#0A2540]">
                      Seamless antimicrobial envelopes and verified HEPA laminar flow
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CORE VALUES */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 border-b border-[#D2E4F5] bg-white">
        <div className="mx-auto max-w-screen-xl">
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-9">
            <SectionLabel center>Ethical Foundation</SectionLabel>
            <SectionHeading center>OUR CORE ENGINEERING VALUES</SectionHeading>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {CORE_VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="pakmed-card-hover p-6 rounded-3xl border border-[#D2E4F5] bg-[#F4F8FD]/70 hover:bg-white transition-all group shadow-xs"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#1A4FA0]/10 flex items-center justify-center text-[#1A4FA0] mb-4 group-hover:bg-[#1A4FA0] group-hover:text-white transition-colors">
                    <Icon size={24} />
                  </div>
                  <h4 className="text-[18px] font-black uppercase tracking-tight text-[#0A2540] mb-2">
                    {val.title}
                  </h4>
                  <p className="text-[14.5px] sm:text-[15px] font-medium leading-relaxed" style={{ color: theme.textMuted }}>
                    {val.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. EXECUTIVE LEADERSHIP & BIOMEDICAL ENGINEERING TEAM */}
      <PakMedicalLeadershipSection
        eyebrow="Executive Leadership"
        title="Biomedical & Cleanroom Leadership Council"
        subtitle="Meet the ROYSONS Group directors, cleanroom engineers, and HTM 02 to 01 biomedical leads directing hospital infrastructure delivery across Pakistan."
      />

      {/* 9. CONSULTATION CTA BANNER */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 bg-[#F4F8FD]">
        <div className="mx-auto max-w-screen-xl">
          <div className="rounded-3xl p-7 sm:p-10 bg-[#0A2540] text-white shadow-xl border border-[#38BDF8]/30 flex flex-col lg:flex-row items-center justify-between gap-7">
            <div className="max-w-2xl">
              <span className="text-[13px] font-black uppercase tracking-widest text-[#38BDF8] block mb-2">
                HOSPITAL INFRASTRUCTURE CONSULTATION
              </span>
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight mb-2 text-white">
                LET&apos;S BUILD BETTER HEALTHCARE ENVIRONMENTS
              </h2>
              <p className="text-[#DCEAF8] text-[15.5px] font-medium">
                Discuss your hospital expansion, modular OT upgrade, or cleanroom project with our senior healthcare engineers.
              </p>
            </div>
            <div className="flex flex-wrap gap-3.5 shrink-0 w-full lg:w-auto">
              <Link
                href="/group-companies/pak-janitorial/contact"
                className="flex-1 lg:flex-none justify-center inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-[15px] font-extrabold text-[#0A2540] bg-white hover:bg-[#F4F8FD] transition-all cursor-pointer"
              >
                <span>Consult Bio Engineer</span>
                <ArrowRight size={17} />
              </Link>
              <Link
                href="/group-companies/pak-janitorial/projects"
                className="flex-1 lg:flex-none justify-center inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-[15px] font-extrabold text-white border-2 border-white/80 hover:bg-white/10 transition-all cursor-pointer"
              >
                <span>View Past Projects</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <PakMedicalFooter />
    </main>
  );
}
