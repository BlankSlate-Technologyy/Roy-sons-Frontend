"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Zap,
  Truck,
  Sun,
  ShieldCheck,
  Award,
  CheckCircle2,
  ArrowRight,
  Phone,
  PlugZap,
  LineChart,
  Users2,
  Building2,
  Compass,
  Landmark,
} from "lucide-react";
import {
  theme,
  GTXNavbar,
  GTXFooter,
  GTXTeamSection,
  SectionLabel,
  SectionHeading,
  AnimatedCounter,
} from "../components/GTXShared";

const ABOUT_STATS = [
  { value: "15+", label: "Years of German\nEngineering Precision", icon: Award },
  { value: "500+", label: "DC Fast Chargers\nDeployed Nationwide", icon: PlugZap },
  { value: "200+", label: "Commercial & Fleet\nEV Projects Delivered", icon: Truck },
  { value: "100+", label: "PEC Certified EV &\nPower Engineers", icon: Users2 },
  { value: "99.8%", label: "OCPP Grid Network\nUptime Reliability", icon: ShieldCheck },
];

const CORE_VALUES = [
  {
    icon: ShieldCheck,
    title: "German Engineering Precision",
    desc: "Adhering to strict European DIN, IEC 61851, and NEECA standards for galvanic electrical safety, surge protection, and thermal efficiency in 50°C+ summer climates.",
    badge: "DIN / IEC 61851 Compliant",
  },
  {
    icon: Zap,
    title: "Ultra Fast Dual Standard Speeds",
    desc: "Pioneering 60kW to 360kW liquid cooled DC charging stations supporting both European CCS2 and Chinese GB/T connectors across highways and city centers.",
    badge: "CCS2 & GB/T Native",
  },
  {
    icon: Sun,
    title: "Solar & BESS Grid Resilience",
    desc: "Direct coupling with bifacial photovoltaic carports and industrial LFP Battery Energy Storage Systems to shield sites from load shedding and peak tariffs.",
    badge: "Autonomous Microgrids",
  },
  {
    icon: LineChart,
    title: "Cloud Telemetry & Smart EMS",
    desc: "OCPP 2.0.1 compliant management software delivering real time dynamic load balancing, local wallet billing, and predictive remote diagnostics.",
    badge: "OCPP 2.0.1 Certified",
  },
];

const PAKISTAN_POLICY_PILLARS = [
  {
    icon: Landmark,
    region: "Federal Policy & NEECA",
    title: "NEV Policy 2025 to 2030 Alignment",
    highlight: "30% NEVs by 2030 · 3,000 Public Chargers",
    desc: "Engineering hardware and turnkey civil builds directly calibrated for Pakistan's National Electric Vehicle Policy targets across 2/3 wheelers, passenger EVs, and heavy transit.",
  },
  {
    icon: Compass,
    region: "NHA Motorway Corridors",
    title: "M-2, M-3, M-4, M-5 & N-5 Fast Hubs",
    highlight: "40 Strategic Highway Sites (50 to 100 km)",
    desc: "Delivering high power 180kW to 360kW highway forecourt chargers paired with BESS peak buffers at service areas including Bhera, Sukheke, Kallar Kahar, and Sial Mor.",
  },
  {
    icon: Truck,
    region: "Punjab & Sindh Provinces",
    title: "E Bus & Mass Transit Electrification",
    highlight: "Rs. 40B Punjab EV Rollout · 1,900 E Buses",
    desc: "Specialized 240kW dual gun GB/T bus depot systems serving metropolitan public transport upgrades in Lahore, Rawalpindi, Multan, Gujranwala, Sialkot, and Karachi.",
  },
  {
    icon: Building2,
    region: "NEPRA & DISCO Integration",
    title: "Dedicated EVCS Tariff & Utility EPC",
    highlight: "Base Rate ~Rs. 23.57/kWh Framework",
    desc: "End to end load sanctioning, 11kV transformer installations, and dedicated EVCS metering with LESCO, IESCO, MEPCO, FESCO, GEPCO, and K Electric.",
  },
];

export default function GTXAboutPage() {
  return (
    <main className="min-h-screen bg-white text-[#1E293B] font-sans antialiased overflow-x-hidden">
      <GTXNavbar />

      {/* Hero Section */}
      <section
        className="relative py-10 sm:py-14 lg:py-16 px-4 sm:px-6 lg:px-8 border-b bg-white"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7">
              <SectionLabel>About German Technology Xpert</SectionLabel>

              <h1
                className="text-3xl sm:text-4xl lg:text-[46px] font-black tracking-tight leading-[1.12] uppercase mb-5"
                style={{ color: theme.charcoal }}
              >
                Engineering Future{" "}
                <span style={{ color: theme.primary }}>Electric Mobility &amp; Smart Grids</span>
              </h1>

              <p
                className="text-base sm:text-lg font-medium leading-relaxed mb-7 max-w-2xl"
                style={{ color: theme.textMuted }}
              >
                German Technology Xpert (GTX) (Pvt) Ltd, a flagship clean tech subsidiary of Roy &amp; Sons Group, delivers turnkey EV charging infrastructure, 60kW to 360kW DC fast chargers, megawatt LFP Battery Energy Storage Systems (BESS), and OCPP 2.0.1 cloud telemetry across Pakistan. We combine German engineering rigor with deep local utility expertise to decarbonize transport nationwide.
              </p>

              <div className="flex flex-wrap gap-3.5">
                <Link
                  href="/group-companies/GTX/products"
                  className="gtx-link-arrow inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm sm:text-[15px] font-bold text-white shadow-md transition-all duration-300 hover:bg-[#15803D] cursor-pointer"
                  style={{ backgroundColor: theme.primary }}
                >
                  <span>Explore EV Products</span>
                  <ArrowRight size={17} />
                </Link>

                <Link
                  href="/group-companies/GTX/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm sm:text-[15px] font-bold border-2 transition-all duration-300 hover:bg-slate-50 cursor-pointer"
                  style={{ borderColor: theme.border, color: theme.charcoal }}
                >
                  <span>Contact Engineering Desk</span>
                </Link>
              </div>
            </div>

            {/* Right Hero Visual Card — Distinct from Home */}
            <div className="lg:col-span-5 w-full flex justify-center">
              <div
                className="gtx-img-wrapper relative w-full max-w-[520px] h-[340px] sm:h-[410px] rounded-3xl overflow-hidden shadow-xl border bg-slate-50"
                style={{ borderColor: theme.border }}
              >
                <Image
                  src="/images/walton/hero_sustainable_infra.jpg"
                  alt="GTX Pakistani Power Engineers Overseeing Clean Electric Transit Corridor"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/85 via-transparent to-transparent flex items-end p-5">
                  <div
                    className="bg-white/95 backdrop-blur-md rounded-2xl p-4 border shadow-lg w-full"
                    style={{ borderColor: theme.border }}
                  >
                    <p
                      className="text-xs sm:text-[13px] font-black uppercase tracking-wider mb-1"
                      style={{ color: theme.primaryDark }}
                    >
                      German Precision · Local Execution
                    </p>
                    <p className="text-sm sm:text-[15px] font-bold" style={{ color: theme.charcoal }}>
                      360kW DC Fast Corridors · E Bus Depots · Solar BESS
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
        className="py-9 sm:py-11 px-4 sm:px-6 lg:px-8 border-b"
        style={{ borderColor: theme.border, backgroundColor: theme.bgLight }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
            {ABOUT_STATS.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="gtx-counter-box rounded-2xl border p-5 sm:p-6 text-center flex flex-col items-center justify-center bg-white shadow-xs"
                  style={{ borderColor: theme.border }}
                >
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center mb-3"
                    style={{ backgroundColor: `${theme.primary}14` }}
                  >
                    <Icon size={22} style={{ color: theme.primary }} />
                  </div>
                  <div className="mb-1.5" style={{ color: theme.charcoal }}>
                    <AnimatedCounter targetValue={stat.value} duration={1350 + idx * 100} />
                  </div>
                  <p
                    className="text-xs sm:text-[13px] font-bold uppercase tracking-wide whitespace-pre-line leading-snug"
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
        className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b bg-white"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Graphic — Distinct Smart City Transit Visual */}
            <div
              className="gtx-img-wrapper relative w-full h-[350px] sm:h-[420px] rounded-3xl overflow-hidden border shadow-lg bg-slate-50"
              style={{ borderColor: theme.border }}
            >
              <Image
                src="/neomcity/hero_smart_city.jpg"
                alt="Zero Emission Smart City Electric Transit Ecosystem"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/85 via-transparent to-transparent flex items-end p-6">
                <div className="text-white">
                  <span className="text-xs sm:text-[13px] font-black uppercase tracking-widest text-[#4ADE80] block mb-1">
                    National Clean Mobility Backbone
                  </span>
                  <h4 className="text-lg font-bold">Powering Zero Emission Cities &amp; Corridors</h4>
                </div>
              </div>
            </div>

            {/* Right Text */}
            <div className="space-y-7">
              <div>
                <SectionLabel>Our Core Purpose</SectionLabel>
                <SectionHeading className="mb-3">Mission Statement</SectionHeading>
                <p className="text-base sm:text-[17px] font-medium leading-relaxed" style={{ color: theme.textMuted }}>
                  To accelerate Pakistan&apos;s transition to zero emission electric transportation and resilient clean energy by engineering ultra reliable, DIN/IEC-certified DC fast charging networks, provincial e bus depots, and solar coupled BESS storage that reduce imported fuel dependence and urban smog.
                </p>
              </div>

              <div className="pt-6 border-t" style={{ borderColor: theme.border }}>
                <SectionLabel>Strategic Horizon</SectionLabel>
                <SectionHeading className="mb-3">Our Vision</SectionHeading>
                <p className="text-base sm:text-[17px] font-medium leading-relaxed" style={{ color: theme.textMuted }}>
                  To lead South Asia&apos;s clean tech EV infrastructure sector, delivering global benchmarks in charging speed, dual CCS2/GB/T interoperability, grid stabilization, and smart cloud mobility intelligence across every highway and metropolitan corridor.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pakistan Regulatory & Provincial Readiness Section */}
      <section
        className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b"
        style={{ backgroundColor: theme.charcoalDark, borderColor: "#1E293B" }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="text-center max-w-3xl mx-auto mb-9 sm:mb-11">
            <SectionLabel dark>National Footprint &amp; Readiness</SectionLabel>
            <SectionHeading dark className="mb-3">
              Built For Pakistan&apos;s EV Policy &amp; Grid Realities
            </SectionHeading>
            <p className="text-base sm:text-[17px] font-medium text-slate-300">
              Every GTX charging station and depot is designed for Pakistan&apos;s climate extremes, utility voltage profiles, dual vehicle standards, and federal/provincial regulatory frameworks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PAKISTAN_POLICY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-3xl border border-slate-700/80 bg-[#1E293B]/90 p-6 sm:p-7 hover:border-[#22C55E] transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-400/25 flex items-center justify-center flex-shrink-0">
                      <Icon size={23} className="text-[#4ADE80]" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-400 mb-1">
                        {pillar.region}
                      </p>
                      <h3 className="text-xl font-black text-white mb-2">{pillar.title}</h3>
                      <span className="inline-block text-xs font-extrabold uppercase tracking-wide px-3 py-1 rounded-full bg-emerald-500/20 text-[#86EFAC] mb-3">
                        {pillar.highlight}
                      </span>
                      <p className="text-sm sm:text-[15px] font-medium leading-relaxed text-slate-300">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core Values Grid */}
      <section
        className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b bg-white"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="text-center max-w-3xl mx-auto mb-9 sm:mb-11">
            <SectionLabel center>Guiding Principles</SectionLabel>
            <SectionHeading center className="mb-3">Our Core Engineering Values</SectionHeading>
            <p className="text-base sm:text-[17px] font-medium" style={{ color: theme.textMuted }}>
              The non negotiable technical pillars that guide our power engineers, software architects, and field EPC teams.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="gtx-card-hover p-6 sm:p-7 rounded-3xl border flex flex-col justify-between bg-white shadow-xs"
                  style={{ borderColor: theme.border }}
                >
                  <div>
                    <div
                      className="w-13 h-13 rounded-2xl flex items-center justify-center mb-5"
                      style={{ backgroundColor: `${theme.primary}14` }}
                    >
                      <Icon size={25} style={{ color: theme.primary }} />
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold mb-2.5" style={{ color: theme.charcoal }}>
                      {val.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] font-medium leading-relaxed" style={{ color: theme.textMuted }}>
                      {val.desc}
                    </p>
                  </div>

                  <div
                    className="mt-5 pt-4 border-t flex items-center gap-2"
                    style={{ borderColor: theme.border }}
                  >
                    <CheckCircle2 size={16} style={{ color: theme.primary }} />
                    <span
                      className="text-xs font-extrabold uppercase tracking-wider"
                      style={{ color: theme.primaryDark }}
                    >
                      {val.badge}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Leadership & Technical Divisions Team Section */}
      <GTXTeamSection showDisciplines />

      {/* CTA Section */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-screen-xl">
          <div
            className="rounded-3xl p-7 sm:p-10 flex flex-col lg:flex-row gap-7 items-center justify-between shadow-lg border"
            style={{ backgroundColor: theme.charcoalDark, borderColor: "#1E293B" }}
          >
            <div>
              <span className="text-xs sm:text-[13px] font-black uppercase tracking-widest block mb-2 text-[#4ADE80]">
                PLANNING AN EV CHARGING NETWORK OR FLEET DEPOT?
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold mb-2 text-white">
                Schedule An EV Infrastructure Consultation
              </h2>
              <p className="text-sm sm:text-base font-medium max-w-xl text-slate-300">
                Contact our senior power engineers to conduct site capacity audits, 11kV transformer sizing, and full turnkey deployment schedules.
              </p>
            </div>

            <div className="flex flex-wrap gap-3.5 flex-shrink-0 w-full lg:w-auto">
              <Link
                href="/group-companies/GTX/contact"
                className="gtx-link-arrow flex-1 lg:flex-none justify-center px-6 py-3.5 rounded-xl text-sm sm:text-[15px] font-bold text-white flex items-center gap-2 transition-all duration-300 shadow-md hover:bg-[#15803D] cursor-pointer"
                style={{ backgroundColor: theme.primary }}
              >
                <span>Request Site Audit</span>
                <ArrowRight size={16} />
              </Link>
              <a
                href="tel:00924238924737"
                className="flex-1 lg:flex-none justify-center px-6 py-3.5 rounded-xl text-sm sm:text-[15px] font-bold border border-slate-500 text-white flex items-center gap-2 transition-all duration-300 hover:bg-white/10 cursor-pointer"
              >
                <Phone size={16} />
                <span>0092-42-38924737</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <GTXFooter />
    </main>
  );
}
