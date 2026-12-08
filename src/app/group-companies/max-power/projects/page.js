"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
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
  "Mining Electrification",
  "High Voltage Substations",
  "Wind & Grid BESS",
  "Industrial Microgrids",
];

const SIGNATURE_PROJECTS = [
  {
    name: "100MW Quaid e Azam Solar Photovoltaic Park Expansion",
    category: "Utility Solar Farms",
    location: "Lal Sohanra, Bahawalpur Desert, Punjab",
    status: "Operational · Synchronized to National Grid",
    desc: "Turnkey EPC execution of a 100MW utility solar PV plant utilizing Tier 1 bifacial panels, automated single axis trackers, central inverter skids, and dedicated 132kV step up substation.",
    specs: [
      "Capacity: 100 MWp Bifacial Utility Solar",
      "Annual Output: 185 Million kWh Clean Energy",
      "Substation: 132kV Step Up NTDC Grid Yard",
    ],
    image: "/images/pakconsult/sustainability_energy.jpg",
    imgPos: "object-center",
    tag: "100MW Utility Solar",
  },
  {
    name: "220kV Gharo Jhimpir Wind Corridor GIS Substation",
    category: "High Voltage Substations",
    location: "Gharo Jhimpir Wind Corridor, Thatta, Sindh",
    status: "Commissioned · 220kV/132kV GIS Grid",
    desc: "Construction of a heavy 220kV Gas Insulated Switchgear (GIS) substation evacuating 300MW of renewable wind power from Sindh IPPs directly into the NTDC national transmission backbone.",
    specs: [
      "Voltage: 220kV / 132kV Dual GIS Busbar",
      "Power Transformers: 2x 250 MVA Auto Transformers",
      "Protection: Full IEC 61850 Substation Automation",
    ],
    image: "/images/pakconsult/project_wind.jpg",
    imgPos: "object-center",
    tag: "220kV Wind Grid Substation",
  },
  {
    name: "60MW Thar Coalfield Block I & II 132kV Mine Electrification",
    category: "Mining Electrification",
    location: "Islamkot & Thar Coalfield, Tharparkar, Sindh",
    status: "Active · Replacing Heavy Diesel Generators",
    desc: "High voltage 132kV grid feeder and step down mine substation engineered to shift Thar open pit lignite operations off ~33¢/kWh diesel generators onto ~13¢/kWh steady grid electricity.",
    specs: [
      "Supply: 60 MW Dedicated 132kV Mine Grid Link",
      "Forex Impact: $25M to $30M Annual Diesel Savings",
      "Coal Cost Cut: ~$0.70/Ton Lower Extraction Energy Cost",
    ],
    image: "/logos/mining and mineral.jpg.jpeg",
    imgPos: "object-right",
    tag: "Thar Mine Electrification",
  },
  {
    name: "35MW Chagai Mining Corridor Hybrid Solar + BESS Plant",
    category: "Mining Electrification",
    location: "Reko Diq & Saindak Belt, Chagai, Balochistan",
    status: "Engineered · Off Grid Mineral Belt Microgrid",
    desc: "Rugged desert hybrid power architecture pairing bifacial utility solar arrays with liquid cooled LFP BESS and thermal backup to energize remote Balochistan copper gold operations 24/7.",
    specs: [
      "Architecture: 35 MW Hybrid Solar + 15 MWh LFP BESS",
      "Desert Rating: 55°C Ambient Dust Sealed Enclosures",
      "Reliability: 99.7% Islanded Continuous Crusher Load",
    ],
    image: "/neomrecruitment/mega_project_engineers.jpg",
    imgPos: "object-center",
    tag: "Chagai Mining Hybrid Power",
  },
  {
    name: "30MW Port Qasim & Korangi Rooftop Solar Microgrid",
    category: "Industrial Microgrids",
    location: "Port Qasim & Korangi Industrial Zones, Karachi",
    status: "Operational · Net Metered Clean Industrial Solar",
    desc: "Multi facility distributed solar photovoltaic rooftop microgrid across 12 coastal logistics and heavy manufacturing complexes with zero export reverse power protection and smart SCADA.",
    specs: [
      "Capacity: 30 MWp Across 12 Industrial Facilities",
      "Inverters: Smart String Inverters + Cloud Telemetry",
      "Carbon Offset: 42,000 Metric Tons CO2 / Year",
    ],
    image: "/neomcity/card_industrial_sez.jpg",
    imgPos: "object-center",
    tag: "30MW Coastal Industrial Solar",
  },
  {
    name: "Coastal Wind Evacuation & 20MWh Grid BESS Pilot",
    category: "Wind & Grid BESS",
    location: "Sheikhupura 500kV Hub & Coastal Wind Corridor",
    status: "Operational · Sub 20ms Frequency Stabilization",
    desc: "Pakistan's landmark containerized 20MWh Battery Energy Storage System delivering synthetic inertia, primary frequency regulation, and renewable wind/solar duck curve balancing.",
    specs: [
      "Storage: 20 MWh / 10 MW Four Quadrant PCS",
      "Chemistry: Tier 1 Liquid Cooled LFP Racks",
      "Response: < 20ms Grid Frequency & Voltage Support",
    ],
    image: "/images/pakconsult/project_solar.jpg",
    imgPos: "object-center",
    tag: "20MWh Grid BESS & Wind",
  },
];

export default function MaxPowerProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = SIGNATURE_PROJECTS.filter((p) => {
    const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.location.toLowerCase().includes(searchQuery.toLowerCase());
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
            <SectionLabel center>Landmark Energy Infrastructure</SectionLabel>

            <h1
              className="text-3xl sm:text-4xl lg:text-[46px] font-black tracking-tight leading-[1.14] uppercase mb-4"
              style={{ color: theme.navy }}
            >
              Signature Power Projects &amp;{" "}
              <span style={{ color: theme.teal }}>Mine Grid Stations</span>
            </h1>

            <p
              className="text-base sm:text-lg font-normal leading-relaxed mb-6"
              style={{ color: theme.textMuted }}
            >
              Explore our flagship deployments spanning Quaid e Azam Solar Park, Gharo Jhimpir 220kV wind substations, Thar Coalfield 132kV mine electrification, Chagai hybrid mining microgrids, and 500kV grid BESS.
            </p>

            {/* Live Search */}
            <div className="flex justify-center">
              <div className="relative w-full max-w-md">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search projects (Thar, Chagai, Bahawalpur, Gharo, 220kV)..."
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

      {/* Category Filter Pills */}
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

      {/* Projects Grid */}
      <section className="py-11 sm:py-14 px-4 sm:px-6 lg:px-8 border-b bg-white" style={{ borderColor: theme.border }}>
        <div className="w-full max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((proj) => (
              <div
                key={proj.name}
                className="max-power-card-hover rounded-2xl overflow-hidden flex flex-col justify-between bg-white shadow-2xs"
              >
                <div>
                  <div className="mp-img-wrapper relative w-full h-56 bg-slate-100">
                    <Image
                      src={proj.image}
                      alt={proj.name}
                      fill
                      className={`object-cover ${proj.imgPos || "object-center"}`}
                    />
                    <div className="absolute top-3.5 left-3.5">
                      <span
                        className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-white/95 border shadow-xs"
                        style={{ borderColor: theme.border, color: theme.navy }}
                      >
                        {proj.tag}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6">
                    <h3 className="text-lg sm:text-xl font-black mb-2 leading-snug" style={{ color: theme.navy }}>
                      {proj.name}
                    </h3>

                    <div className="flex items-start gap-1.5 text-sm font-semibold text-slate-600 mb-3">
                      <MapPin size={16} className="flex-shrink-0 mt-0.5" style={{ color: theme.teal }} />
                      <span>{proj.location}</span>
                    </div>

                    <div className="mb-3.5">
                      <span
                        className="inline-block text-xs font-bold uppercase px-2.5 py-1 rounded-md"
                        style={{ backgroundColor: `${theme.teal}14`, color: theme.teal }}
                      >
                        {proj.status}
                      </span>
                    </div>

                    <p className="text-sm sm:text-[15px] font-normal leading-relaxed mb-5" style={{ color: theme.textMuted }}>
                      {proj.desc}
                    </p>

                    <div className="space-y-2 pt-3.5 border-t" style={{ borderColor: theme.border }}>
                      <p className="text-xs sm:text-[13px] font-extrabold uppercase tracking-wider" style={{ color: theme.navy }}>
                        Engineering Metrics &amp; Scope:
                      </p>
                      {proj.specs.map((s) => (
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
                    <span>Request Project Case Study</span>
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
                DEVELOPING A HIGH VOLTAGE OR MINE POWER INFRASTRUCTURE PROJECT?
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold mb-2" style={{ color: theme.navy }}>
                Partner With Pakistan&apos;s Leading Power EPC Enterprise
              </h2>
              <p className="text-sm sm:text-base font-normal max-w-2xl" style={{ color: theme.textMuted }}>
                From NTDC grid interconnection studies and 132kV mine feeders to high voltage equipment procurement and commercial COD commissioning.
              </p>
            </div>

            <div className="flex flex-wrap gap-3.5 flex-shrink-0 w-full lg:w-auto">
              <Link
                href="/group-companies/max-power/contact"
                className="flex-1 lg:flex-none justify-center px-6 py-3.5 rounded-xl text-sm sm:text-base font-bold text-white flex items-center gap-2 transition-all duration-300 shadow-sm hover:opacity-95 cursor-pointer"
                style={{ backgroundColor: theme.navy }}
              >
                <span>Request Project Evaluation</span>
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
