"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Settings,
  Package,
  ClipboardList,
  Truck,
  Building2,
  Factory,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  ClipboardCheck,
} from "lucide-react";
import {
  theme,
  MaxPakNavbar,
  MaxPakFooter,
  MaxPakCTABanner,
  SectionLabel,
  SectionHeading,
  AnimatedCounter,
} from "../components/MaxPakShared";
import { MaxPakTeamSection } from "../components/MaxPakTeamSection";

const ABOUT_STATS = [
  { value: "30+", label: "Years of Industrial\nTrading Experience", icon: ClipboardCheck },
  { value: "10000+", label: "Industrial Products\nSupplied Nationwide", icon: Package },
  { value: "2500+", label: "Completed Engineering\n& Sourcing Projects", icon: ClipboardList },
  { value: "800+", label: "Corporate Industrial\n& EPC Clients", icon: Building2 },
  { value: "99%", label: "On Time Supply Chain\nDelivery Reliability", icon: ShieldCheck },
];

const CORE_VALUES = [
  {
    icon: ShieldCheck,
    title: "Uncompromising Quality Assurance",
    desc: "Every product supplied complies strictly with ASTM, DIN, BS, and ISO standards with comprehensive EN 10204 3.1 mill test certificates (MTCs).",
  },
  {
    icon: Truck,
    title: "Rapid & Reliable Logistics",
    desc: "Operating dedicated heavy transportation fleets and strategic regional warehouses ensuring zero downtime on critical industrial sites.",
  },
  {
    icon: Settings,
    title: "Turnkey EPC Procurement",
    desc: "End to end technical sourcing, global vendor negotiations, import clearance, and site delivery for complex megawatt and heavy civil projects.",
  },
  {
    icon: Factory,
    title: "Long Term Industrial Partnerships",
    desc: "Providing dedicated technical consultation, installation supervision, and round the clock spare parts support across 12+ industry sectors.",
  },
];

export default function MaxPakAboutPage() {
  return (
    <main className="min-h-screen bg-white text-[#334155] font-sans antialiased overflow-x-hidden">
      <MaxPakNavbar />

      {/* Hero Section */}
      <section
        className="relative py-10 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8 border-b bg-gradient-to-b from-[#F8FAFC] to-white"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              <SectionLabel>About Max Pak Corporation</SectionLabel>

              <h1
                className="text-[32px] sm:text-[42px] lg:text-[48px] font-black tracking-tight leading-[1.12] uppercase mb-5"
                style={{ color: theme.navyDark }}
              >
                Powering Industries.{" "}
                <span style={{ color: theme.green }}>Supplying Excellence.</span>
              </h1>

              <p
                className="text-[16px] sm:text-[18px] font-medium leading-relaxed mb-7"
                style={{ color: theme.textMuted }}
              >
                Max Pak Corporation is a premier industrial trading, heavy machinery, construction materials, and commercial supplies enterprise. Combining 30+ years of technical procurement expertise with global supply chain partnerships, we empower manufacturers, contractors, and national infrastructure projects with certified engineering supplies.
              </p>

              <div className="flex flex-wrap gap-3.5">
                <Link
                  href="/group-companies/max-pak-corrpration/solutions"
                  className="mp-btn inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-[15px] font-extrabold uppercase tracking-wide text-white shadow-md transition-all duration-300 hover:opacity-95 cursor-pointer"
                  style={{ backgroundColor: theme.navy }}
                >
                  <span>Explore Product Suites</span>
                  <ArrowRight size={17} />
                </Link>

                <Link
                  href="/group-companies/max-pak-corrpration/contact"
                  className="mp-btn inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-[15px] font-extrabold uppercase tracking-wide border-2 transition-all duration-300 hover:bg-slate-50 cursor-pointer"
                  style={{ borderColor: theme.navy, color: theme.navy }}
                >
                  <span>Request Industrial RFQ</span>
                </Link>
              </div>
            </div>

            {/* Right Hero Visual Card */}
            <div className="lg:col-span-5 w-full flex justify-center">
              <div
                className="relative w-full max-w-[520px] h-[340px] sm:h-[400px] rounded-3xl overflow-hidden shadow-xl border group bg-slate-50"
                style={{ borderColor: theme.border }}
              >
                <Image
                  src="/maxpak/about_corporate_hub.jpg"
                  alt="Max Pak Corporation Corporate Industrial Hub"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover mp-img-zoom"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/85 via-transparent to-transparent flex items-end p-5">
                  <div
                    className="bg-white/95 backdrop-blur-md rounded-2xl p-4 border shadow-lg w-full"
                    style={{ borderColor: theme.border }}
                  >
                    <p
                      className="text-[13px] font-extrabold uppercase tracking-wider mb-1"
                      style={{ color: theme.green }}
                    >
                      ISO 9001:2015 Quality Certified
                    </p>
                    <p
                      className="text-[15.5px] font-extrabold"
                      style={{ color: theme.navyDark }}
                    >
                      10,000+ Products &middot; 2,500+ Projects Executed
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Animated Number Counters */}
      <section
        className="py-8 sm:py-10 px-4 sm:px-6 lg:px-8 border-b bg-white"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
            {ABOUT_STATS.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="mp-counter-box rounded-2xl border p-5 text-center flex flex-col items-center justify-center bg-[#F8FAFC] shadow-2xs"
                  style={{ borderColor: theme.border }}
                >
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center mb-2.5"
                    style={{ backgroundColor: `${theme.navy}12` }}
                  >
                    <Icon size={22} style={{ color: theme.navy }} />
                  </div>
                  <div className="mb-1.5" style={{ color: theme.navyDark }}>
                    <AnimatedCounter
                      targetValue={stat.value}
                      duration={1350 + idx * 100}
                    />
                  </div>
                  <p
                    className="text-[13.5px] font-bold uppercase tracking-wide whitespace-pre-line leading-snug"
                    style={{ color: theme.textMuted }}
                  >
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section
        className="py-10 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8 border-b bg-[#F8FAFC]"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div
              className="relative w-full h-[340px] sm:h-[390px] rounded-3xl overflow-hidden border shadow-lg group bg-slate-50"
              style={{ borderColor: theme.border }}
            >
              <Image
                src="/maxpak/quality_inspection.jpg"
                alt="Industrial Quality Assurance & Precision Inspection"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover mp-img-zoom"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/85 via-transparent to-transparent flex items-end p-6">
                <div className="text-white">
                  <span className="text-[13px] font-extrabold uppercase tracking-wider text-[#4ADE80] block mb-1">
                    Industrial Supply Leadership
                  </span>
                  <h4 className="text-[19px] font-black">
                    30+ Years of Zero Defect Procurement Dependability
                  </h4>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <SectionLabel>Our Core Purpose</SectionLabel>
                <SectionHeading className="mb-3">Mission Statement</SectionHeading>
                <p
                  className="text-[15.5px] sm:text-[17px] font-medium leading-relaxed"
                  style={{ color: theme.textMuted }}
                >
                  To deliver highest quality industrial equipment, certified construction materials, and turnkey procurement solutions that drive manufacturing productivity, enhance infrastructure longevity, and eliminate supply chain bottlenecks.
                </p>
              </div>

              <div className="pt-5 border-t" style={{ borderColor: theme.border }}>
                <SectionLabel>Industrial Horizon</SectionLabel>
                <SectionHeading className="mb-3">Our Vision</SectionHeading>
                <p
                  className="text-[15.5px] sm:text-[17px] font-medium leading-relaxed"
                  style={{ color: theme.textMuted }}
                >
                  To be South Asia&apos;s most dependable and technologically integrated industrial trading partner, recognized for global sourcing excellence, zero defect quality control, and rapid multi modal logistics.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Grid */}
      <section
        className="py-10 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8 border-b bg-white"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="text-center max-w-3xl mx-auto mb-8 lg:mb-10">
            <SectionLabel center>Guiding Principles</SectionLabel>
            <SectionHeading center className="mb-3">
              Our Core Values
            </SectionHeading>
            <p
              className="text-[16px] sm:text-[17px] font-medium leading-relaxed"
              style={{ color: theme.textMuted }}
            >
              The technical rigor, engineering integrity, and customer dedication that guide every industrial procurement contract we fulfill.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="mp-card-hover p-6 sm:p-7 rounded-2xl border flex flex-col justify-between bg-[#F8FAFC] shadow-2xs"
                  style={{ borderColor: theme.border }}
                >
                  <div>
                    <div
                      className="w-13 h-13 rounded-2xl flex items-center justify-center mb-5 bg-white border shadow-2xs"
                      style={{ borderColor: theme.border }}
                    >
                      <Icon size={25} style={{ color: theme.navy }} />
                    </div>
                    <h3
                      className="text-[19px] font-black mb-2.5 leading-snug"
                      style={{ color: theme.navyDark }}
                    >
                      {val.title}
                    </h3>
                    <p
                      className="text-[15px] font-medium leading-relaxed"
                      style={{ color: theme.textMuted }}
                    >
                      {val.desc}
                    </p>
                  </div>

                  <div
                    className="mt-5 pt-4 border-t flex items-center gap-2"
                    style={{ borderColor: theme.border }}
                  >
                    <CheckCircle2 size={16} style={{ color: theme.green }} />
                    <span
                      className="text-[13px] font-extrabold uppercase tracking-wide"
                      style={{ color: theme.navy }}
                    >
                      ASTM / DIN Certified
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Executive Leadership & Procurement Team Section */}
      <MaxPakTeamSection variant="about" bgClass="bg-[#F8FAFC]" />

      {/* Executive Dark-Navy CTA */}
      <MaxPakCTABanner
        eyebrow="PROCURING HEAVY MACHINERY, STRUCTURAL STEEL, OR PLANT EQUIPMENT?"
        title="Schedule An Industrial Sourcing Consultation"
        description="Connect with our senior procurement engineers and supply chain specialists to review technical specifications, mill test certificates, and bulk delivery schedules."
        primaryLabel="Submit RFQ Specifications"
      />

      <MaxPakFooter />
    </main>
  );
}
