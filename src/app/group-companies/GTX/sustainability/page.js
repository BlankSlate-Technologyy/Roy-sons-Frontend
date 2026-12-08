"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Sun,
  Zap,
  Battery,
  Leaf,
  CheckCircle2,
  ArrowRight,
  Phone,
  LineChart,
  Wind,
} from "lucide-react";
import {
  theme,
  GTXNavbar,
  GTXFooter,
  SectionLabel,
  SectionHeading,
  AnimatedCounter,
} from "../components/GTXShared";

const SUSTAINABILITY_STATS = [
  { value: "500K+", label: "Liters Fossil Fuel\nDisplaced Annually", icon: Zap },
  { value: "1,200+", label: "Metric Tons CO2\nMitigated Each Year", icon: Leaf },
  { value: "100%", label: "Solar Coupled Clean\nCharging Integration", icon: Sun },
  { value: "6,000+", label: "Battery Lifecycles via\nLiquid Cooled BESS", icon: Battery },
];

const SUSTAINABILITY_PILLARS = [
  {
    icon: Leaf,
    title: "Combating Pakistan's Urban Smog & PM2.5",
    desc: "Transport emissions account for a major share of severe winter smog across Lahore, Multan, Faisalabad, and Karachi. Electrifying buses, fleets, and commuters eliminates tailpipe PM2.5 and NOx at the source.",
    features: [
      "Zero tailpipe particulate matter (PM2.5) and greenhouse gas emissions",
      "Direct support for Punjab & Sindh electric mass transit decarbonization",
      "Verified annual ESG carbon offset reports for corporate station hosts",
    ],
  },
  {
    icon: Sun,
    title: "100% Solar Coupled Autonomous Microgrids",
    desc: "Combining bifacial photovoltaic canopies with containerized LFP battery storage allows GTX stations to deliver pure solar electricity, slashing dependence on imported furnace oil and diesel backup generators.",
    features: [
      "Direct DC coupled solar charging minimizing electrical conversion losses",
      "Eliminates diesel generator noise and exhaust at motorway service hubs",
      "Net metering export of surplus daytime green power to host facilities",
    ],
  },
  {
    icon: Battery,
    title: "Circular Battery Lifecycle & Second Life BESS",
    desc: "Aligned with Pakistan's NEV Policy 2025 to 2030 battery stewardship guidelines, we test and repurpose retired automotive lithium packs into stationary BESS units before closed loop recycling.",
    features: [
      "Extends lithium battery useful life by 8 to 10+ years in stationary storage",
      "Closed loop recovery partnerships for lithium, iron, and copper fractions",
      "Zero hazardous battery disposal in municipal or industrial landfills",
    ],
  },
  {
    icon: LineChart,
    title: "Smart Peak Shaving & DISCO Grid Stability",
    desc: "Our AI driven Dynamic Load Management (DLM) and off peak battery buffering protect regional feeders during peak summer demand while optimizing host economics under NEPRA EVCS tariffs.",
    features: [
      "Eliminates sudden feeder voltage sags during simultaneous fast charges",
      "Automated reactive power control and power factor correction",
      "Nighttime off peak charging buffering lowering overall grid stress",
    ],
  },
];

export default function GTXSustainabilityPage() {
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
              <SectionLabel>Zero Emission Clean Tech &amp; ESG</SectionLabel>

              <h1
                className="text-3xl sm:text-4xl lg:text-[46px] font-black tracking-tight leading-[1.12] uppercase mb-5"
                style={{ color: theme.charcoal }}
              >
                Zero Emission Mobility &amp;{" "}
                <span style={{ color: theme.primary }}>Clean Air For Pakistan</span>
              </h1>

              <p
                className="text-base sm:text-lg font-medium leading-relaxed mb-7 max-w-2xl"
                style={{ color: theme.textMuted }}
              >
                At German Technology Xpert (GTX), climate resilience drives every engineering decision. Through solar coupled fast charging corridors, circular LFP battery storage, and zero emission e bus depots, we help Pakistan cut imported oil bills and reclaim breathable skies.
              </p>

              <div className="flex flex-wrap gap-3.5">
                <Link
                  href="/group-companies/GTX/contact"
                  className="gtx-link-arrow inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm sm:text-[15px] font-bold text-white shadow-md transition-all duration-300 hover:bg-[#15803D] cursor-pointer"
                  style={{ backgroundColor: theme.primary }}
                >
                  <span>Inquire About ESG Solutions</span>
                  <ArrowRight size={17} />
                </Link>

                <Link
                  href="/group-companies/GTX/projects"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm sm:text-[15px] font-bold border-2 transition-all duration-300 hover:bg-slate-50 cursor-pointer"
                  style={{ borderColor: theme.border, color: theme.charcoal }}
                >
                  <span>View Green Solar Hubs</span>
                </Link>
              </div>
            </div>

            {/* Right Visual Card — Distinct Sweeping Renewable Grid */}
            <div className="lg:col-span-5 w-full flex justify-center">
              <div
                className="gtx-img-wrapper relative w-full max-w-[520px] h-[340px] sm:h-[410px] rounded-3xl overflow-hidden shadow-xl border bg-slate-50"
                style={{ borderColor: theme.border }}
              >
                <Image
                  src="/maxpower/hero_renewable_energy.jpg"
                  alt="Solar and Wind Clean Energy Powering GTX EV Charging Networks"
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
                    <p className="text-xs sm:text-[13px] font-black uppercase tracking-wider mb-1 text-[#15803D]">
                      Clean Mobility Ecosystem
                    </p>
                    <p className="text-sm sm:text-[15px] font-bold" style={{ color: theme.charcoal }}>
                      100% Solar Coupled EV Fast Charging · LFP BESS
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Section */}
      <section
        className="py-9 sm:py-11 px-4 sm:px-6 lg:px-8 border-b"
        style={{ borderColor: theme.border, backgroundColor: theme.bgLight }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
            {SUSTAINABILITY_STATS.map((stat, i) => {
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
                    <AnimatedCounter targetValue={stat.value} duration={1350 + i * 100} />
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

      {/* Sustainability Pillars Grid */}
      <section
        className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b bg-white"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="text-center max-w-3xl mx-auto mb-9 sm:mb-11">
            <SectionLabel center>Strategic ESG Framework</SectionLabel>
            <SectionHeading center className="mb-3">
              Our 4 Pillars of Clean Energy Mobility
            </SectionHeading>
            <p className="text-base sm:text-[17px] font-medium" style={{ color: theme.textMuted }}>
              Measurable engineering and renewable storage protocols built for permanent transport decarbonization.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
            {SUSTAINABILITY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="gtx-card-hover p-6 sm:p-8 rounded-3xl border flex flex-col justify-between bg-white shadow-xs"
                  style={{ borderColor: theme.border }}
                >
                  <div>
                    <div
                      className="w-13 h-13 rounded-2xl flex items-center justify-center mb-5"
                      style={{ backgroundColor: `${theme.primary}14` }}
                    >
                      <Icon size={25} style={{ color: theme.primary }} />
                    </div>

                    <h3 className="text-xl font-black mb-3" style={{ color: theme.charcoal }}>
                      {pillar.title}
                    </h3>

                    <p className="text-sm sm:text-[15px] font-medium leading-relaxed mb-5" style={{ color: theme.textMuted }}>
                      {pillar.desc}
                    </p>

                    <div
                      className="space-y-2.5 pt-4 border-t"
                      style={{ borderColor: "rgba(214, 226, 240, 0.85)" }}
                    >
                      {pillar.features.map((f) => (
                        <div key={f} className="flex items-start gap-2.5">
                          <CheckCircle2 size={16} className="flex-shrink-0 mt-0.5 text-[#16A34A]" />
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

      {/* Pakistan 2030 Clean-Energy Vision Feature Banner */}
      <section
        className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b"
        style={{ borderColor: theme.border, backgroundColor: theme.bgLight }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div
            className="rounded-3xl border overflow-hidden grid grid-cols-1 lg:grid-cols-12 bg-white shadow-md"
            style={{ borderColor: theme.border }}
          >
            <div className="gtx-img-wrapper relative lg:col-span-5 min-h-[280px] sm:min-h-[340px] bg-slate-100">
              <Image
                src="/logos/Renewable Energy.jpg.jpeg"
                alt="GTX Renewable Energy Engineers Inspecting Solar and Wind Power Array"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-right"
              />
            </div>

            <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center">
              <SectionLabel>Pakistan NEV 2030 Commitment</SectionLabel>
              <h3 className="text-2xl sm:text-3xl font-extrabold uppercase mb-4" style={{ color: theme.charcoal }}>
                From Imported Fuel Burden To Indigenous Clean Power
              </h3>
              <p className="text-base font-medium leading-relaxed mb-5" style={{ color: theme.textMuted }}>
                Transitioning 30% of Pakistan&apos;s new vehicles to electric power by 2030 unlocks over $1 billion in annual petroleum import savings while slashing urban respiratory smog. GTX pairs high efficiency solar arrays with LFP battery storage so every fast charge multiplies national energy independence.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl border bg-slate-50" style={{ borderColor: theme.border }}>
                  <Wind size={20} className="text-[#16A34A] mb-2" />
                  <p className="text-lg font-black" style={{ color: theme.charcoal }}>30% NEVs</p>
                  <p className="text-xs font-bold uppercase text-slate-500">2030 Sales Target</p>
                </div>
                <div className="p-4 rounded-2xl border bg-slate-50" style={{ borderColor: theme.border }}>
                  <Zap size={20} className="text-[#16A34A] mb-2" />
                  <p className="text-lg font-black" style={{ color: theme.charcoal }}>$1B+ / Yr</p>
                  <p className="text-xs font-bold uppercase text-slate-500">Fuel Import Relief</p>
                </div>
                <div className="p-4 rounded-2xl border bg-slate-50" style={{ borderColor: theme.border }}>
                  <Leaf size={20} className="text-[#16A34A] mb-2" />
                  <p className="text-lg font-black" style={{ color: theme.charcoal }}>Net Zero</p>
                  <p className="text-xs font-bold uppercase text-slate-500">2060 Mobility Goal</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-screen-xl">
          <div
            className="rounded-3xl p-7 sm:p-10 flex flex-col lg:flex-row gap-7 items-center justify-between shadow-lg border"
            style={{ backgroundColor: theme.charcoalDark, borderColor: "#1E293B" }}
          >
            <div>
              <span className="text-xs sm:text-[13px] font-black uppercase tracking-widest block mb-2 text-[#4ADE80]">
                ACHIEVE YOUR CORPORATE ESG CARBON TARGETS
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold mb-2 text-white">
                Deploy Green Solar EV Stations At Your Enterprise
              </h2>
              <p className="text-sm sm:text-base font-medium max-w-xl text-slate-300">
                Receive lifecycle carbon offset projections, clean energy certification, and solar plus BESS deployment proposals.
              </p>
            </div>

            <div className="flex flex-wrap gap-3.5 flex-shrink-0 w-full lg:w-auto">
              <Link
                href="/group-companies/GTX/contact"
                className="gtx-link-arrow flex-1 lg:flex-none justify-center px-6 py-3.5 rounded-xl text-sm sm:text-[15px] font-bold text-white flex items-center gap-2 transition-all duration-300 shadow-md hover:bg-[#15803D] cursor-pointer"
                style={{ backgroundColor: theme.primary }}
              >
                <span>Request ESG Consultation</span>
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
