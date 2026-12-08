"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  ArrowRight,
  Phone,
  Search,
} from "lucide-react";
import {
  theme,
  MaxPowerNavbar,
  MaxPowerFooter,
  SectionLabel,
  SectionHeading,
} from "../components/MaxPowerShared";

const CATEGORIES = [
  "All",
  "Utility Solar Farms",
  "High Voltage Substations",
  "Battery Storage (BESS)",
  "Co Generation & Mine Power",
  "Switchgear & SCADA",
];

const POWER_SOLUTIONS = [
  {
    name: "MaxSolar Utility 100MW Photovoltaic Farm EPC",
    category: "Utility Solar Farms",
    specs: [
      "Capacity: 50MW to 200MW Utility Scale",
      "Modules: Tier 1 Bifacial N Type Monocrystalline",
      "Tracking: AI Smart Single Axis Trackers",
    ],
    desc: "Complete turnkey design, procurement, civil construction, and 132kV grid connection for mega utility solar parks across Bahawalpur, Sindh, and Balochistan.",
    image: "/desertdev/renewable_solar_park.jpg",
    tag: "Utility Solar EPC",
  },
  {
    name: "MaxGrid 220kV / 132kV AIS & GIS Substation Package",
    category: "High Voltage Substations",
    specs: [
      "Voltage: 132kV / 220kV / 500kV NTDC Compliant",
      "Transformers: Up to 250 MVA Step Up Auto Transformers",
      "Protection: Redundant IEC 61850 Numerical Relays",
    ],
    desc: "Engineered high voltage transmission substations and mine electrification feeders featuring air insulated (AIS) or compact gas insulated (GIS) switchgear.",
    image: "/maxpak/electrical_switchgear_substation.jpg",
    tag: "High Voltage Substations",
  },
  {
    name: "MaxStorage PowerVault 20MWh Containerized BESS",
    category: "Battery Storage (BESS)",
    specs: [
      "Capacity: 5 MWh · 50 MWh Modular LFP",
      "Cycle Life: 6,000+ Deep Cycles (Liquid Cooled)",
      "Response: < 20ms Primary Frequency Regulation",
    ],
    desc: "Utility and mining grade containerized battery storage engineered for NEPRA's 10%+ firm capacity mandate, solar duck curve management, and zero interruption islanding.",
    image: "/maxpak/hero_heavy_industry.jpg",
    tag: "Utility Scale BESS",
  },
  {
    name: "MaxGen 50MW Captive & Mine Mouth Co Generation Plant",
    category: "Co Generation & Mine Power",
    specs: [
      "Configuration: Combined Cycle Gas / Coal Co Gen",
      "Efficiency: ≥ 85% Total Combined Thermal",
      "Steam: Heat Recovery Steam Generator (HRSG)",
    ],
    desc: "High efficiency captive and mine site power blocks built for mineral processing complexes, cement plants, textile estates, and heavy steel furnaces.",
    image: "/industry.png",
    tag: "Industrial & Mine Co Gen",
  },
  {
    name: "MaxSwitch 11kV / 33kV Vacuum Circuit Breaker Switchgear",
    category: "Switchgear & SCADA",
    specs: [
      "Rating: 11kV · 33kV, 630A · 4000A Busbar",
      "Short Circuit: 31.5 kA for 3 Seconds",
      "Standard: IEC 62271 to 200 Type Tested",
    ],
    desc: "Metal clad indoor and outdoor vacuum switchgear cabinets engineered for extreme industrial duty, mining crusher feeders, and substation distribution.",
    image: "/maxpak/electrical_switchgear.jpg",
    tag: "Medium Voltage Switchgear",
  },
  {
    name: "MaxSCADA Enterprise Grid Telemetry Platform",
    category: "Switchgear & SCADA",
    specs: [
      "Protocol: IEC 61850, DNP3 & Modbus TCP/IP",
      "Telemetry: Redundant Fiber Optic & Satellite Links",
      "Analytics: AI Load Forecasting & Fault Isolation",
    ],
    desc: "Centralized plant and regional grid SCADA platform delivering real time power quality telemetry, automated generation dispatch, and predictive relay diagnostics.",
    image: "/images/digitalzone/sustainability_datacenter.jpg",
    tag: "Grid SCADA Automation",
  },
];

export default function MaxPowerSolutionsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = POWER_SOLUTIONS.filter((p) => {
    const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-white text-[#0B2545] font-sans antialiased overflow-x-hidden">
      <MaxPowerNavbar />

      {/* Hero Section */}
      <section
        className="relative py-10 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8 border-b bg-gradient-to-b from-[#F8FAFC] to-white"
        style={{ borderColor: theme.border }}
      >
        <div className="w-full max-w-[1400px] mx-auto">
          <div className="text-center max-w-3xl mx-auto">
            <SectionLabel center>Engineered Systems &amp; Hardware Packages</SectionLabel>

            <h1
              className="text-3xl sm:text-4xl lg:text-[46px] font-black tracking-tight leading-[1.14] uppercase mb-4"
              style={{ color: theme.navy }}
            >
              Turnkey Power Systems &amp;{" "}
              <span style={{ color: theme.teal }}>Hardware Solutions</span>
            </h1>

            <p
              className="text-base sm:text-lg font-normal leading-relaxed mb-6"
              style={{ color: theme.textMuted }}
            >
              Supplying utility solar packages, 132kV 500kV substations, containerized BESS battery systems, captive mine site co gen blocks, and IEC-certified medium voltage switchgear.
            </p>

            {/* Live Search */}
            <div className="flex justify-center">
              <div className="relative w-full max-w-md">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search solutions (Solar 100MW, 220kV Substation, BESS, Switchgear)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-xl border text-sm sm:text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#0D7A82] transition-all bg-white shadow-xs"
                  style={{ borderColor: theme.border }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Pills */}
      <section className="py-4 px-4 sm:px-6 lg:px-8 border-b bg-[#F8FAFC]" style={{ borderColor: theme.border }}>
        <div className="w-full max-w-[1400px] mx-auto">
          <div className="flex items-center gap-2.5 overflow-x-auto pb-1 no-scrollbar">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider whitespace-nowrap transition-all duration-200 cursor-pointer ${
                    active
                      ? "text-white shadow-sm"
                      : "bg-white border text-slate-700 hover:border-[#0D7A82]"
                  }`}
                  style={{
                    backgroundColor: active ? theme.navy : undefined,
                    borderColor: active ? theme.navy : theme.border,
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-11 sm:py-14 px-4 sm:px-6 lg:px-8 border-b bg-white" style={{ borderColor: theme.border }}>
        <div className="w-full max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((prod) => (
              <div
                key={prod.name}
                className="max-power-card-hover rounded-2xl overflow-hidden flex flex-col justify-between bg-white shadow-2xs"
              >
                <div>
                  <div className="mp-img-wrapper relative w-full h-56 bg-slate-100">
                    <Image
                      src={prod.image}
                      alt={prod.name}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-3.5 left-3.5">
                      <span
                        className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-white/95 border shadow-xs"
                        style={{ borderColor: theme.border, color: theme.navy }}
                      >
                        {prod.tag}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6">
                    <h3 className="text-lg sm:text-xl font-black mb-2.5 leading-snug" style={{ color: theme.navy }}>
                      {prod.name}
                    </h3>

                    <p className="text-sm sm:text-[15px] font-normal leading-relaxed mb-5" style={{ color: theme.textMuted }}>
                      {prod.desc}
                    </p>

                    <div className="space-y-2 pt-3.5 border-t" style={{ borderColor: theme.border }}>
                      <p className="text-xs sm:text-[13px] font-extrabold uppercase tracking-wider" style={{ color: theme.navy }}>
                        Technical Specifications:
                      </p>
                      {prod.specs.map((s) => (
                        <div key={s} className="flex items-start gap-2">
                          <CheckCircle2 size={16} className="flex-shrink-0 mt-0.5" style={{ color: theme.green }} />
                          <span className="text-sm font-medium text-slate-700">{s}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-5 sm:p-6 pt-0">
                  <Link
                    href="/group-companies/max-power/contact"
                    className="w-full py-3 rounded-xl border text-xs sm:text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors cursor-pointer"
                    style={{ borderColor: theme.border, color: theme.navy }}
                  >
                    <span>Request Engineering Datasheet</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 bg-[#F8FAFC]">
        <div className="w-full max-w-[1400px] mx-auto">
          <div
            className="rounded-3xl p-6 sm:p-10 flex flex-col lg:flex-row gap-6 lg:gap-8 items-center justify-between shadow-md border bg-white"
            style={{ borderColor: theme.border }}
          >
            <div>
              <span
                className="text-xs sm:text-[13px] font-black uppercase tracking-widest block mb-2"
                style={{ color: theme.teal }}
              >
                CUSTOM POWER PACKAGES &amp; TENDER BIDDING
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold mb-2" style={{ color: theme.navy }}>
                Require Specialized High Voltage Equipment Supply?
              </h2>
              <p className="text-sm sm:text-base font-normal max-w-2xl" style={{ color: theme.textMuted }}>
                We provide OEM and turnkey EPC equipment packages for NTDC, DISCOs, K Electric, mining operators, and private independent power producers (IPPs).
              </p>
            </div>

            <div className="flex flex-wrap gap-3.5 flex-shrink-0 w-full lg:w-auto">
              <Link
                href="/group-companies/max-power/contact"
                className="flex-1 lg:flex-none justify-center px-6 py-3.5 rounded-xl text-sm sm:text-base font-bold text-white flex items-center gap-2 transition-all duration-300 shadow-sm hover:opacity-95 cursor-pointer"
                style={{ backgroundColor: theme.navy }}
              >
                <span>Request B2B Equipment Quote</span>
                <ArrowRight size={16} />
              </Link>
              <a
                href="tel:00924238924737"
                className="flex-1 lg:flex-none justify-center px-6 py-3.5 rounded-xl text-sm sm:text-base font-bold border-2 flex items-center gap-2 transition-all duration-300 hover:bg-slate-50 cursor-pointer"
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
