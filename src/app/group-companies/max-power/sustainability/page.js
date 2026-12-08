"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Sun,
  Battery,
  Leaf,
  CheckCircle2,
  ArrowRight,
  Phone,
  ShieldCheck,
  Factory,
} from "lucide-react";
import {
  theme,
  MaxPowerNavbar,
  MaxPowerFooter,
  SectionLabel,
  SectionHeading,
  AnimatedCounter,
} from "../components/MaxPowerShared";

const SUSTAINABILITY_STATS = [
  { value: "2000+", suffix: " MW", label: "Installed Clean Renewable\n& Co Gen Capacity", icon: Sun },
  { value: "3.5M+", label: "Metric Tons CO2\nEmissions Mitigated", icon: Leaf },
  { value: "85%", label: "Thermal Efficiency in\nCaptive Co Gen Systems", icon: Factory },
  { value: "99.8%", label: "Grid Network Uptime\n& System Availability", icon: ShieldCheck },
];

const SUSTAINABILITY_PILLARS = [
  {
    icon: Sun,
    title: "Accelerating Pakistan's Renewable Energy Transition",
    desc: "By building utility solar parks, Gharo Jhimpir wind substations, and clean hybrid microgrids, Max Power replaces expensive imported furnace oil and spot RLNG with indigenous renewable energy.",
    features: [
      "Zero greenhouse gas emissions during solar and wind electricity generation",
      "Supporting Pakistan's 10,101+ MW national renewable capacity expansion",
      "Eliminating tens of millions of dollars in annual national fuel imports",
    ],
  },
  {
    icon: Factory,
    title: "Mine Diesel Displacement & Waste Heat Recovery",
    desc: "Shifting open pit mines in Thar and the Salt Range off diesel generators onto 132kV grid feeders, and deploying HRSG waste heat recovery, dramatically cuts carbon intensity per ton of mineral extracted.",
    features: [
      "Cutting mine power costs from ~33¢/kWh diesel to ~13¢/kWh clean grid electricity",
      "Achieving ≥85% combined thermal efficiency via Heat Recovery Steam Generators",
      "Delivering verified ESG carbon reduction audit trails for export facing industries",
    ],
  },
  {
    icon: Battery,
    title: "Grid Scale BESS & Solar Duck Curve Smoothing",
    desc: "With over 7,319 MW of net metered solar reshaping Pakistan's daytime demand curve, our containerized LFP BESS solutions absorb midday solar surplus and dispatch clean firm capacity during evening peaks.",
    features: [
      "Sub 20ms frequency stabilization meeting NEPRA's 10%+ BESS firm capacity guidelines",
      "Enabling safe integration of intermittent wind and solar into NTDC transmission hubs",
      "Eliminating dirty fossil spinning reserves and cascading grid voltage dips",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Strict Environmental & High Voltage Safety Governance",
    desc: "Our substations implement biodegradable non PCB transformer oils, real time SF6 leak telemetry, and sealed oil containment basins preventing soil and aquifer contamination.",
    features: [
      "100% compliant with EPA Pakistan, NEPRA Grid Code, and World Bank EHS standards",
      "Zero compromise electrical grounding, arc flash PPE, and ISO 45001 worker safety",
      "Circular recycling of end of life copper conductors, steel pylons, and PV silicon",
    ],
  },
];

export default function MaxPowerSustainabilityPage() {
  return (
    <main className="min-h-screen bg-white text-[#0B2545] font-sans antialiased overflow-x-hidden">
      <MaxPowerNavbar />

      {/* Hero Section */}
      <section
        className="relative py-10 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8 border-b bg-gradient-to-b from-[#F8FAFC] to-white"
        style={{ borderColor: theme.border }}
      >
        <div className="w-full max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7">
              <SectionLabel>Clean Energy Transition &amp; ESG</SectionLabel>

              <h1
                className="text-3xl sm:text-4xl lg:text-[46px] font-black tracking-tight leading-[1.14] uppercase mb-4"
                style={{ color: theme.navy }}
              >
                Decarbonizing Heavy Industry,{" "}
                <span style={{ color: theme.teal }}>Mines &amp; Power Grids</span>
              </h1>

              <p
                className="text-base sm:text-lg font-normal leading-relaxed mb-6 max-w-2xl"
                style={{ color: theme.textMuted }}
              >
                At Max Power Corporation, sustainability drives every megawatt we engineer. Through utility solar parks, Gharo Jhimpir wind substations, Thar mine diesel to grid electrification, and containerized BESS storage, we build Pakistan&apos;s resilient low carbon energy backbone.
              </p>

              <div className="flex flex-wrap gap-3.5">
                <Link
                  href="/group-companies/max-power/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-bold text-white shadow-sm transition-all duration-300 hover:opacity-95 cursor-pointer"
                  style={{ backgroundColor: theme.navy }}
                >
                  <span>Inquire About ESG Solutions</span>
                  <ArrowRight size={16} />
                </Link>

                <Link
                  href="/group-companies/max-power/projects"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-bold border transition-all duration-300 hover:bg-slate-50 cursor-pointer bg-white"
                  style={{ borderColor: theme.border, color: theme.navy }}
                >
                  <span>Explore Clean Energy Projects</span>
                </Link>
              </div>
            </div>

            {/* Right Visual Card (Unique Photo) */}
            <div className="lg:col-span-5 w-full flex justify-center">
              <div
                className="mp-img-wrapper relative w-full max-w-[540px] h-[330px] sm:h-[380px] rounded-3xl overflow-hidden shadow-lg border group bg-slate-50"
                style={{ borderColor: theme.border }}
              >
                <Image
                  src="/images/walton/hero_sustainable_infra.jpg"
                  alt="Max Power Clean Energy Engineers Overlooking Solar and Wind Infrastructure"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061527]/85 via-transparent to-transparent flex items-end p-5">
                  <div
                    className="bg-white/95 backdrop-blur-md rounded-2xl p-4 border shadow-md w-full"
                    style={{ borderColor: theme.border }}
                  >
                    <p
                      className="text-xs font-black uppercase tracking-wider mb-1"
                      style={{ color: theme.green }}
                    >
                      Clean Energy Transition · ESG
                    </p>
                    <p className="text-sm sm:text-[15px] font-bold" style={{ color: theme.navy }}>
                      2,000+ MW Clean Capacity · 3.5M+ Tons CO2 Mitigated
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Section */}
      <section className="py-8 sm:py-10 px-4 sm:px-6 lg:px-8 border-b bg-white" style={{ borderColor: theme.border }}>
        <div className="w-full max-w-[1400px] mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
            {SUSTAINABILITY_STATS.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="max-power-counter-box rounded-2xl p-5 text-center flex flex-col items-center justify-center bg-white shadow-2xs"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-2.5"
                    style={{ backgroundColor: `${theme.green}14` }}
                  >
                    <Icon size={21} style={{ color: theme.green }} />
                  </div>
                  <div className="mb-1" style={{ color: theme.navy }}>
                    <AnimatedCounter targetValue={stat.value} duration={1400 + i * 100} />
                    {stat.suffix && (
                      <span className="font-black text-xl sm:text-2xl" style={{ color: theme.teal }}>
                        {stat.suffix}
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm font-bold uppercase tracking-wide whitespace-pre-line" style={{ color: theme.textMuted }}>
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sustainability Pillars Grid */}
      <section className="py-11 sm:py-14 px-4 sm:px-6 lg:px-8 border-b bg-[#F8FAFC]" style={{ borderColor: theme.border }}>
        <div className="w-full max-w-[1400px] mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
            <SectionLabel center>Strategic Framework</SectionLabel>
            <SectionHeading center className="mb-3">Our 4 Pillars of Energy Sustainability</SectionHeading>
            <p className="text-base sm:text-[17px] font-normal" style={{ color: theme.textMuted }}>
              Proven electrical engineering, mine diesel displacement, and grid scale storage protocols built for permanent carbon reduction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SUSTAINABILITY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="max-power-card-hover p-6 sm:p-7 rounded-2xl flex flex-col justify-between bg-white shadow-2xs"
                >
                  <div>
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                      style={{ backgroundColor: `${theme.teal}14` }}
                    >
                      <Icon size={24} style={{ color: theme.teal }} />
                    </div>

                    <h3 className="text-xl font-extrabold mb-2.5 leading-snug" style={{ color: theme.navy }}>
                      {pillar.title}
                    </h3>

                    <p className="text-sm sm:text-[15.5px] font-normal leading-relaxed mb-5" style={{ color: theme.textMuted }}>
                      {pillar.desc}
                    </p>

                    <div className="space-y-2.5 pt-4 border-t" style={{ borderColor: theme.border }}>
                      {pillar.features.map((f) => (
                        <div key={f} className="flex items-start gap-2.5">
                          <CheckCircle2 size={16} className="flex-shrink-0 mt-0.5" style={{ color: theme.green }} />
                          <span className="text-sm font-medium text-slate-700 leading-snug">{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="w-full max-w-[1400px] mx-auto">
          <div
            className="rounded-3xl p-6 sm:p-10 flex flex-col lg:flex-row gap-6 lg:gap-8 items-center justify-between shadow-md border bg-[#F8FAFC]"
            style={{ borderColor: theme.border }}
          >
            <div>
              <span
                className="text-xs sm:text-[13px] font-black uppercase tracking-widest block mb-2"
                style={{ color: theme.teal }}
              >
                ACHIEVE YOUR CORPORATE ESG CARBON TARGETS
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold mb-2" style={{ color: theme.navy }}>
                Deploy Clean Solar, BESS &amp; Co Gen At Your Facility
              </h2>
              <p className="text-sm sm:text-base font-normal max-w-2xl" style={{ color: theme.textMuted }}>
                Receive full lifecycle carbon offset calculations, clean energy certification, diesel to grid feasibility modeling, and Power Purchase Agreements (PPA).
              </p>
            </div>

            <div className="flex flex-wrap gap-3.5 flex-shrink-0 w-full lg:w-auto">
              <Link
                href="/group-companies/max-power/contact"
                className="flex-1 lg:flex-none justify-center px-6 py-3.5 rounded-xl text-sm sm:text-base font-bold text-white flex items-center gap-2 transition-all duration-300 shadow-sm hover:opacity-95 cursor-pointer"
                style={{ backgroundColor: theme.navy }}
              >
                <span>Request ESG Consultation</span>
                <ArrowRight size={16} />
              </Link>
              <a
                href="tel:00924238924737"
                className="flex-1 lg:flex-none justify-center px-6 py-3.5 rounded-xl text-sm sm:text-base font-bold border-2 flex items-center gap-2 transition-all duration-300 hover:bg-white cursor-pointer"
                style={{ borderColor: theme.navy, color: theme.navy }}
              >
                <Phone size={16} />
                <span>0092-42-38924737</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <MaxPowerFooter />
    </main>
  );
}
