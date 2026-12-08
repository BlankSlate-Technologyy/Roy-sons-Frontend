"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Building2,
  Trees,
  Droplet,
  CheckCircle2,
  ArrowRight,
  Phone,
  Award,
  Sun,
} from "lucide-react";
import {
  theme,
  NeomCityNavbar,
  NeomCityFooter,
  SectionLabel,
  SectionHeading,
  AnimatedCounter,
} from "../components/NeomCityShared";

const SUSTAINABILITY_STATS = [
  {
    value: "150+",
    label: "Sustainable Infrastructure\nDevelopments Delivered",
    icon: Building2,
  },
  {
    value: "100%",
    label: "Municipal Wastewater Recycled\nFor Urban Green Belts",
    icon: Droplet,
  },
  {
    value: "98.4%",
    label: "Peak Clean Solar Energy\nMicrogrid Integration",
    icon: Sun,
  },
  {
    value: "25+",
    label: "Years of Eco Engineering\nUrban Leadership",
    icon: Award,
  },
];

const SUSTAINABILITY_PILLARS = [
  {
    icon: Building2,
    title: "LEED Platinum Net Zero Energy Buildings",
    desc: "We engineer commercial towers and residential complexes with high efficiency envelopes, passive thermal ventilation, solar photovoltaic facade glass, and centralized district cooling.",
    features: [
      "High efficiency building envelopes cutting thermal cooling loads by over 40%",
      "Solar facade and rooftop photovoltaic arrays generating localized clean power",
      "Building Information Modeling (BIM) lifecycle carbon footprint tracking",
    ],
  },
  {
    icon: Sun,
    title: "100% Clean Energy Microgrids & BESS",
    desc: "Our smart cities integrate localized renewable energy generation with utility scale Battery Energy Storage Systems (BESS) and AI synchronized demand response microgrid controllers.",
    features: [
      "Rooftop and ground mount solar PV arrays integrated across public facilities",
      "Smart microgrid frequency stabilization and automated peak shaving",
      "Transitioning municipal transit and maintenance fleets to 100% electric",
    ],
  },
  {
    icon: Droplet,
    title: "Sponge City Stormwater & Water Recycling",
    desc: "Transforming urban surfaces into absorbent sponge ecosystems with permeable pavements, bioswales, retention reservoirs, and closed loop membrane wastewater treatment.",
    features: [
      "Permeable concrete walkways and natural bioswales recharging local aquifers",
      "Urban retention lakes preventing flash flooding during extreme monsoon downpours",
      "100% tertiary treated effluent recycled for urban forest and park irrigation",
    ],
  },
  {
    icon: Trees,
    title: "Zero Emission Mobility & Biophilic Green Belts",
    desc: "Designing 15 minute walkable cities connected by grade separated electric transit, dedicated cycling highways, and continuous shaded linear urban parks.",
    features: [
      "Dedicated electric Bus Rapid Transit (BRT) and autonomous feeder loops",
      "Continuous shaded urban forest greenways cutting urban heat island effect by 3.5°C",
      "Preservation of native flora and integrated biodiversity conservation zones",
    ],
  },
];

export default function NeomCitySustainabilityPage() {
  return (
    <main className="min-h-screen bg-white text-[#334155] font-sans antialiased overflow-x-hidden">
      <NeomCityNavbar />

      {/* Hero Section */}
      <section
        className="relative py-10 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8 border-b bg-white"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <SectionLabel>Sustainable Urban Infrastructure &amp; ESG</SectionLabel>

              <h1
                className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight uppercase mb-4"
                style={{ color: theme.navyDark }}
              >
                Smart Sustainable Cities For A{" "}
                <span style={{ color: theme.teal }}>Carbon Neutral Future</span>
              </h1>

              <p className="text-[15.5px] sm:text-lg font-medium leading-relaxed mb-6 text-slate-600">
                At Neom City Corporation, environmental sustainability is the foundation of modern urban engineering. Through LEED Platinum architecture, utility solar microgrids, sponge city hydrology, and zero emission transit, we craft cities where humanity and nature thrive.
              </p>

              <div className="flex flex-wrap gap-3.5">
                <Link
                  href="/group-companies/neom-city/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-[14.5px] font-bold text-white shadow-md transition-all duration-300 hover:opacity-95 cursor-pointer"
                  style={{ backgroundColor: theme.navy }}
                >
                  <span>Request ESG &amp; LEED Review</span>
                  <ArrowRight size={16} />
                </Link>

                <Link
                  href="/group-companies/neom-city/projects"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-[14.5px] font-bold border transition-all duration-300 hover:bg-slate-50 cursor-pointer"
                  style={{ borderColor: theme.border, color: theme.navyDark }}
                >
                  <span>Explore Smart Developments</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 w-full flex justify-center">
              <div
                className="relative w-full h-[330px] sm:h-[380px] rounded-3xl overflow-hidden shadow-xl border group bg-slate-50"
                style={{ borderColor: theme.border }}
              >
                <Image
                  src="/services/renewable-2.jpg"
                  alt="Neom City Solar Microgrid and Battery Energy Storage Operations"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05172A]/85 via-transparent to-transparent flex items-end p-5">
                  <div
                    className="bg-white/95 backdrop-blur-md rounded-2xl p-4 border shadow-lg w-full"
                    style={{ borderColor: theme.border }}
                  >
                    <p
                      className="text-[12.5px] font-black uppercase tracking-wider mb-1"
                      style={{ color: theme.teal }}
                    >
                      LEED Platinum Framework
                    </p>
                    <p
                      className="text-[15px] font-bold"
                      style={{ color: theme.navyDark }}
                    >
                      100% Clean Solar Microgrid · Sponge City Hydrology
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Executive Deep Navy Metrics Strip */}
      <section className="py-8 sm:py-10 px-4 sm:px-6 lg:px-8 bg-[#0A2540] text-white border-b border-white/10">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
            {SUSTAINABILITY_STATS.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="neom-counter-box rounded-2xl border border-white/15 p-5 text-center flex flex-col items-center justify-center bg-[#102F52]"
                >
                  <div className="w-11 h-11 rounded-full flex items-center justify-center mb-2.5 bg-white/10">
                    <Icon size={21} className="text-[#2DD4BF]" />
                  </div>
                  <div className="mb-1.5 text-white">
                    <AnimatedCounter
                      targetValue={stat.value}
                      duration={1400 + i * 100}
                    />
                  </div>
                  <p className="text-[13px] font-bold uppercase tracking-wide text-slate-200 whitespace-pre-line leading-snug">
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
        className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 border-b bg-[#F8FAFC]"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-8">
            <SectionLabel center>Sustainable Urban Framework</SectionLabel>
            <SectionHeading center className="mb-3">
              Our 4 Pillars of Sustainable City Engineering
            </SectionHeading>
            <p className="text-[15.5px] font-medium text-slate-600">
              Proven municipal civil practices engineered to mitigate urban heat islands, eliminate stormwater flooding, and power cities cleanly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SUSTAINABILITY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="neom-card-hover p-6 sm:p-7 rounded-2xl border flex flex-col justify-between bg-white shadow-xs"
                  style={{ borderColor: theme.border }}
                >
                  <div>
                    <div
                      className="w-13 h-13 rounded-2xl flex items-center justify-center mb-4"
                      style={{ backgroundColor: `${theme.navy}10` }}
                    >
                      <Icon size={25} style={{ color: theme.navy }} />
                    </div>

                    <h3
                      className="text-xl font-black mb-2.5 leading-snug"
                      style={{ color: theme.navyDark }}
                    >
                      {pillar.title}
                    </h3>

                    <p className="text-[15px] font-medium leading-relaxed mb-5 text-slate-600">
                      {pillar.desc}
                    </p>

                    <div
                      className="space-y-2.5 pt-4 border-t"
                      style={{ borderColor: theme.border }}
                    >
                      {pillar.features.map((f) => (
                        <div key={f} className="flex items-start gap-2.5">
                          <CheckCircle2
                            size={16}
                            className="flex-shrink-0 mt-0.5 text-[#008080]"
                          />
                          <span className="text-[14.5px] font-medium text-slate-700 leading-snug">
                            {f}
                          </span>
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
        <div className="mx-auto max-w-7xl">
          <div className="rounded-3xl p-7 sm:p-10 flex flex-col lg:flex-row gap-6 items-center justify-between shadow-lg bg-[#0A2540] text-white">
            <div>
              <span className="text-[12.5px] font-black uppercase tracking-widest block mb-2 text-[#2DD4BF]">
                ELEVATE YOUR METROPOLIS WITH SUSTAINABLE MASTER PLANNING
              </span>
              <h2 className="text-2xl sm:text-3xl font-black mb-2 text-white">
                Switch To Certified Smart Eco Infrastructure
              </h2>
              <p className="text-[15px] font-medium max-w-xl text-slate-200 leading-relaxed">
                Receive full LEED Platinum compliance scoping, sponge stormwater modeling, and utility solar microgrid integration studies.
              </p>
            </div>

            <div className="flex flex-wrap gap-3.5 flex-shrink-0 w-full lg:w-auto">
              <Link
                href="/group-companies/neom-city/contact"
                className="flex-1 lg:flex-none justify-center px-6 py-3.5 rounded-xl text-[14.5px] font-bold text-white bg-[#008080] hover:bg-[#0D9488] flex items-center gap-2 transition-all shadow-md cursor-pointer"
              >
                <span>Request Green Scoping</span>
                <ArrowRight size={16} />
              </Link>
              <a
                href="tel:00924238924737"
                className="flex-1 lg:flex-none justify-center px-6 py-3.5 rounded-xl text-[14.5px] font-bold border border-white/35 text-white hover:bg-white/10 flex items-center gap-2 transition-all cursor-pointer"
              >
                <Phone size={16} />
                <span>0092-42-38924737</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <NeomCityFooter />
    </main>
  );
}
