"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  ArrowRight,
  Building2,
  Wind,
  Gauge,
  Leaf,
  Droplets,
  Check,
} from "lucide-react";
import {
  theme,
  PakMedicalNavbar,
  PakMedicalFooter,
  SectionLabel,
  SectionHeading,
  AnimatedCounter,
} from "../components/PakMedicalShared";

const SUSTAINABILITY_STATS = [
  { value: "150+", label: "Sustainable Healthcare\nFacilities Delivered", icon: Building2 },
  { value: "40%", label: "HVAC Energy Savings via\nHeat Recovery Chilling", icon: Leaf },
  { value: "99.9%", label: "Sterile Air Particulate\nFiltration via H14 HEPA", icon: Wind },
  { value: "100%", label: "HTM 02 to 01 Zero Gas Leak\nValidation Standard", icon: ShieldCheck },
];

const SUSTAINABILITY_PILLARS = [
  {
    icon: Wind,
    title: "Energy Efficiency & Smart HVAC",
    desc: "We integrate specialized hygienic run around heat recovery coils and variable speed EC plug fans in hospital AHUs, reducing thermal energy consumption by up to 40% while maintaining 100% sterile fresh air ventilation in surgical suites.",
    features: [
      "Zero cross contamination run around heat recovery loop systems",
      "Demand controlled airflow and automated night setback cycles",
      "Substantially reducing operating electricity consumption for multi bed hospitals",
    ],
    image: "/biomax_header_rnd_ai.jpg",
  },
  {
    icon: Leaf,
    title: "Eco Friendly & Non VOC Cleanroom Materials",
    desc: "Our cleanroom wall partitions and hospital cladding utilize zero VOC, formaldehyde free polyurethane cores and silver ion antimicrobial coatings that actively inhibit bacterial growth without toxic chemical off gassing.",
    features: [
      "Non porous, seamless coved joints resistant to harsh hospital disinfectants",
      "Silver ion nanotechnology preventing MRSA and microbial colonization",
      "100% recyclable aluminum mounting systems and lead free radiation shielding glass",
    ],
    image: "/pakmedical-card5.png",
  },
  {
    icon: Gauge,
    title: "Zero Leak Medical Gas Conservation",
    desc: "Every medical gas pipeline we install undergoes vacuum retention and helium leak detection to guarantee zero oxygen or nitrous oxide escape, protecting clinical staff and conserving costly medical gases.",
    features: [
      "Microprocessor telemetry monitoring line pressure loss down to 0.01 bar",
      "Duplex automatic manifolds preventing residual gas wastage during cylinder swaps",
      "Annual preventative maintenance reducing hospital gas operational expenditures",
    ],
    image: "/biomax_scientific_instruments_ai.jpg",
  },
  {
    icon: Droplets,
    title: "Water Efficiency & Clinical Waste Reduction",
    desc: "We engineer low flow sensor scrub sinks, continuous thermal water sterilization loops preventing legionella, and specialized segregation channels for cytotoxic and infectious wastewater.",
    features: [
      "Automatic infrared surgical scrub sinks with 60% water conservation",
      "Point of use ultraviolet sterilization for sterile processing CSSD water loops",
      "Dedicated neutralization sumps prior to municipal wastewater discharge",
    ],
    image: "/gateway/gateway_header_services.jpg",
  },
];

export default function PakMedicalSustainabilityPage() {
  return (
    <main className="min-h-screen bg-white text-[#1E2A3A] font-sans antialiased overflow-x-hidden">
      <PakMedicalNavbar />

      {/* 1. SUSTAINABILITY HERO SECTION */}
      <section className="relative py-10 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8 border-b border-[#D2E4F5] bg-[#F4F8FD]">
        <div className="mx-auto max-w-screen-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              <SectionLabel>Sustainable Healthcare Engineering</SectionLabel>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.12] uppercase mb-4 text-[#0A2540]">
                BUILDING HEALTHCARE INFRASTRUCTURE <span className="text-[#0D7C85]">FOR TOMORROW</span>
              </h1>

              <p className="text-[17px] font-extrabold text-[#1A4FA0] mb-3">
                &ldquo;Smarter Healthcare Infrastructure. Better Efficiency.&rdquo;
              </p>

              <p className="text-[16px] sm:text-[17.5px] font-medium leading-relaxed mb-7 max-w-2xl" style={{ color: theme.textMuted }}>
                At Pakistan Medical Supplies, sustainable healthcare engineering means designing hospital environments that are sterile, energy efficient, safe for healthcare workers, and compliant with the highest international environmental and clinical protocols.
              </p>

              <div className="flex flex-wrap gap-3.5">
                <Link
                  href="/group-companies/pak-janitorial/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-[15px] font-extrabold text-white bg-[#1A4FA0] hover:bg-[#0E3570] shadow-md transition-all cursor-pointer"
                >
                  <span>Request Energy &amp; ESG Audit</span>
                  <ArrowRight size={17} />
                </Link>
                <Link
                  href="/group-companies/pak-janitorial/services"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-[15px] font-extrabold border-2 border-[#0A2540] bg-white text-[#0A2540] hover:bg-[#F4F8FD] transition-all cursor-pointer"
                >
                  <span>View Green HVAC Solutions</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 w-full flex justify-center">
              <div className="relative w-full max-w-[520px] h-[320px] sm:h-[380px] rounded-3xl overflow-hidden shadow-xl border border-[#D2E4F5] group bg-white">
                <Image
                  src="/gateway/industry_biotech.jpg"
                  alt="High Efficiency ISO Cleanroom Bio Suite and Sustainable Containment"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  priority
                  sizes="(max-width: 1024px) 100vw, 520px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540]/90 via-transparent to-transparent flex items-end p-5">
                  <div className="bg-white/95 backdrop-blur-md rounded-2xl p-4 border border-[#D2E4F5] shadow-lg w-full">
                    <p className="text-[13px] font-black uppercase tracking-wider mb-1 text-[#0D7C85]">
                      Green Healthcare Architecture
                    </p>
                    <p className="text-[15px] font-extrabold text-[#0A2540]">
                      Energy Efficient HVAC · Zero VOC Materials
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DEEP MEDICAL NAVY SUSTAINABILITY METRICS */}
      <section
        className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 border-b"
        style={{
          backgroundColor: theme.navy,
          borderColor: "rgba(255,255,255,0.12)",
          color: "#FFFFFF",
        }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
            {SUSTAINABILITY_STATS.map((stat, idx) => {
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
                    style={{ backgroundColor: "rgba(45, 212, 191, 0.16)" }}
                  >
                    <Icon size={22} style={{ color: theme.tealBright }} />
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

      {/* 3. BUILDING MANAGEMENT CONTROL ROOM SECTION */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 border-b border-[#D2E4F5] bg-white">
        <div className="mx-auto max-w-screen-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6">
              <div className="relative w-full h-[340px] sm:h-[400px] rounded-3xl overflow-hidden border border-[#D2E4F5] shadow-lg group">
                <Image
                  src="/biomax_hero_slide_1.jpg"
                  alt="Digital Cleanroom Telemetry and Automated Building Management Monitoring"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 1024px) 100vw, 600px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540]/85 via-transparent to-transparent flex items-end p-5">
                  <div className="bg-white/95 backdrop-blur-md rounded-2xl px-4 py-3.5 border border-[#D2E4F5] shadow-md w-full">
                    <p className="text-[13px] font-black uppercase tracking-wider text-[#0D7C85]">
                      Smart Building Management (BMS)
                    </p>
                    <p className="text-[14.5px] font-semibold text-[#0A2540]">
                      Real time telemetry of hospital energy, pressure, and air cascades
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <SectionLabel>Intelligent Operations</SectionLabel>
              <SectionHeading>CONTINUOUS ENERGY &amp; PERFORMANCE MONITORING</SectionHeading>
              <p className="text-[15.5px] sm:text-[16.5px] font-medium leading-relaxed mt-4 mb-4" style={{ color: theme.textMuted }}>
                Modern hospital facilities operate 24 hours a day, 365 days a year. Our integrated building management systems (BMS) continuously audit surgical air pressures, chiller plant loads, and medical gas pipeline pressures.
              </p>
              <p className="text-[15.5px] sm:text-[16.5px] font-medium leading-relaxed mb-6" style={{ color: theme.textMuted }}>
                By pairing high efficiency equipment with smart automation, we assist hospitals in cutting lifecycle operational costs while guaranteeing uninterrupted patient safety and pristine indoor air quality.
              </p>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl border border-[#D2E4F5] bg-[#F4F8FD]">
                  <p className="text-2xl sm:text-3xl font-black text-[#1A4FA0] mb-1">24/7</p>
                  <p className="text-[13.5px] font-extrabold text-[#0A2540] uppercase">Automated BMS Telemetry</p>
                </div>
                <div className="p-4 rounded-2xl border border-[#D2E4F5] bg-[#F4F8FD]">
                  <p className="text-2xl sm:text-3xl font-black text-[#0D7C85] mb-1">40%</p>
                  <p className="text-[13.5px] font-extrabold text-[#0A2540] uppercase">Lower Carbon Footprint</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SUSTAINABILITY PILLARS (4 Unique Verified Visuals) */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 border-b border-[#D2E4F5] bg-[#F4F8FD]">
        <div className="mx-auto max-w-screen-xl">
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-9">
            <SectionLabel center>Core Environmental Pillars</SectionLabel>
            <SectionHeading center>SUSTAINABLE ENGINEERING IN ACTION</SectionHeading>
            <p className="text-[15.5px] sm:text-[16.5px] font-medium leading-relaxed mt-3" style={{ color: theme.textMuted }}>
              Explore how our engineering specifications conserve resources without ever compromising clinical sterility.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SUSTAINABILITY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="pakmed-card-hover rounded-3xl border border-[#D2E4F5] bg-white overflow-hidden shadow-xs group flex flex-col"
                >
                  <div className="relative w-full h-56 overflow-hidden bg-slate-100">
                    <Image
                      src={pillar.image}
                      alt={pillar.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540]/55 via-transparent to-transparent" />
                  </div>

                  <div className="p-6 sm:p-7 flex flex-col flex-grow justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-3.5">
                        <div className="w-11 h-11 rounded-xl bg-[#0D7C85]/10 flex items-center justify-center text-[#0D7C85] shrink-0">
                          <Icon size={22} />
                        </div>
                        <h3 className="text-[19px] font-black uppercase tracking-tight text-[#0A2540] leading-snug">
                          {pillar.title}
                        </h3>
                      </div>

                      <p className="text-[14.5px] sm:text-[15px] font-medium leading-relaxed mb-5" style={{ color: theme.textMuted }}>
                        {pillar.desc}
                      </p>

                      <div className="space-y-2.5 border-t border-[#D2E4F5] pt-4">
                        {pillar.features.map((f) => (
                          <div key={f} className="flex items-start gap-2.5 text-[14px] text-[#1E2A3A] font-medium leading-snug">
                            <Check size={16} className="text-[#0D7C85] flex-shrink-0 mt-0.5" />
                            <span>{f}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. SUSTAINABILITY CTA BANNER */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-screen-xl">
          <div className="rounded-3xl p-7 sm:p-10 bg-[#0A2540] text-white shadow-xl border border-[#38BDF8]/30 flex flex-col lg:flex-row items-center justify-between gap-7">
            <div className="max-w-2xl">
              <SectionHeading dark className="mb-2">
                LET&apos;S BUILD BETTER HEALTHCARE ENVIRONMENTS
              </SectionHeading>
              <p className="text-[#DCEAF8] text-[15.5px] font-medium">
                Request an engineering audit to optimize HVAC energy efficiency, reduce medical gas loss, and enhance indoor air quality in your hospital.
              </p>
            </div>
            <Link
              href="/group-companies/pak-janitorial/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-[15px] font-extrabold text-[#0A2540] bg-white hover:bg-[#F4F8FD] transition-all cursor-pointer shrink-0"
            >
              <span>Request Energy &amp; ESG Audit</span>
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <PakMedicalFooter />
    </main>
  );
}
