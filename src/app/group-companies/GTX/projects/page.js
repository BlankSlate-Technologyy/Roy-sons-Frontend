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
  GTXNavbar,
  GTXFooter,
  SectionLabel,
  SectionHeading,
} from "../components/GTXShared";

const CATEGORIES = [
  "All",
  "Highway Fast Corridors",
  "E-Bus & Fleet Depots",
  "Smart City Networks",
  "Solar EV Hubs",
  "Commercial Malls",
];

const SIGNATURE_PROJECTS = [
  {
    name: "National Motorway M-2 / M-3 EV Fast Charging Corridor",
    category: "Highway Fast Corridors",
    location: "Bhera, Sukheke, Sial Mor & Kallar Kahar Service Areas",
    status: "NHA 40-Site Phase-1 Aligned · 24/7 Active",
    desc: "Deployment of 360kW liquid-cooled CCS2 & GB/T fast chargers paired with bifacial solar canopies and 1MWh LFP BESS buffers across Pakistan's busiest Lahore–Islamabad motorway link.",
    specs: [
      "Chargers: 360kW Dual Liquid-Cooled Guns",
      "Storage: 1MWh LFP BESS Peak Buffer",
      "Turnaround: 12-Minute Intercity Fast Charge",
    ],
    image: "/images/walton/project_01_interchange.jpg",
    tag: "Motorway Fast Corridor",
  },
  {
    name: "Punjab E-Bus Rapid Transit Charging Depot",
    category: "E-Bus & Fleet Depots",
    location: "Lahore, Rawalpindi & Multan Transit Corridors",
    status: "Supporting Punjab's 1,900 E-Bus Expansion",
    desc: "High-voltage heavy-duty transit depot engineered with 240kW dual GB/T bus chargers, automated overnight load shifting under NEPRA EVCS tariffs, and live battery diagnostics.",
    specs: [
      "Depot Power: 240kW Dual-Gun GB/T Dispensers",
      "Capacity: 60+ Simultaneous Electric Buses",
      "Uptime SLA: 99.9% Continuous Transit Readiness",
    ],
    image: "/images/walton/service_04_infrastructure.jpg",
    tag: "Provincial E-Bus Depot",
  },
  {
    name: "Capital Smart City & Islamabad Urban EV Network",
    category: "Smart City Networks",
    location: "Main Boulevard & Commercial Zones, Islamabad",
    status: "50+ Stations Live via OCPP 2.0.1 CMS",
    desc: "Integrated urban smart-city charging backbone combining 180kW DC fast chargers and 22kW AC destination wallboxes with live mobile reservations and digital wallet settlement.",
    specs: [
      "Network: 50+ Cloud-Connected EV Points",
      "Software: OCPP 2.0.1 Dynamic Load Balancing",
      "Billing: JazzCash, Easypaisa, Raast & Cards",
    ],
    image: "/images/walton/project_06_urban.jpg",
    tag: "Smart City Network",
  },
  {
    name: "Karachi Port Qasim & Clifton Solar EV Logistics Hub",
    category: "Solar EV Hubs",
    location: "Port Qasim Industrial Zone & Clifton Corridor, Karachi",
    status: "Zero-Carbon Coastal Solar Microgrid",
    desc: "Salt-mist-resistant 200kW bifacial solar carport and containerized BESS hub powering commercial logistics trucks and corporate EV fleets with surplus clean power exported to the facility grid.",
    specs: [
      "Solar PV: 200kW Corrosion-Resistant Canopy",
      "Chargers: 8x 22kW AC + 4x 180kW DC Fast",
      "Carbon Offset: 240 Metric Tons CO2 / Year",
    ],
    image: "/neomcity/card_industrial_sez.jpg",
    tag: "Coastal Solar EV Hub",
  },
  {
    name: "Allama Iqbal International Airport VIP Shuttle Hub",
    category: "E-Bus & Fleet Depots",
    location: "Allama Iqbal International Airport, Lahore",
    status: "Mission-Critical 180kW Fast Charging",
    desc: "Dedicated airside and terminal-access DC fast-charging bay supporting zero-emission passenger shuttle buses, ground-support vehicles, and executive airport EV transfers.",
    specs: [
      "Chargers: 180kW High-Voltage Dual Dispensers",
      "Fleet: Electric Airport Shuttles & Executive EVs",
      "Operation: 24/7 NOC Monitored Mission-Critical",
    ],
    image: "/images/walton/hero_infrastructure.jpg",
    tag: "Airport Transit Hub",
  },
  {
    name: "Emporium & Gulberg Retail Fast Charging Plaza",
    category: "Commercial Malls",
    location: "Johar Town & Gulberg Commercial District, Lahore",
    status: "High-Footfall Public EV Destination Hub",
    desc: "Flagship retail destination hub offering dual CCS2/GB/T rapid top-ups for shoppers and diners alongside 22kW AC parking slots with instant tap-to-charge NFC convenience.",
    specs: [
      "Bays: 12 Dedicated Illuminated EV Parking Slots",
      "Chargers: 2x 180kW DC + 8x 22kW AC Wallboxes",
      "Throughput: 5,000+ Monthly Charging Sessions",
    ],
    image: "/images/walton/project_02_commercial.jpg",
    tag: "Retail Destination Hub",
  },
];

export default function GTXProjectsPage() {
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
    <main className="min-h-screen bg-white text-[#1E293B] font-sans antialiased overflow-x-hidden">
      <GTXNavbar />

      {/* Hero Section */}
      <section
        className="relative py-10 sm:py-14 lg:py-16 px-4 sm:px-6 lg:px-8 border-b bg-white"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="text-center max-w-3xl mx-auto">
            <SectionLabel center>Deployed EV Infrastructure</SectionLabel>

            <h1
              className="text-3xl sm:text-4xl lg:text-[46px] font-black tracking-tight leading-[1.12] uppercase mb-5"
              style={{ color: theme.charcoal }}
            >
              Signature Projects &amp;{" "}
              <span style={{ color: theme.primary }}>Pakistan Charging Networks</span>
            </h1>

            <p
              className="text-base sm:text-lg font-medium leading-relaxed mb-7"
              style={{ color: theme.textMuted }}
            >
              Explore landmark GTX deployments across NHA motorways, provincial electric bus depots, smart cities, logistics hubs, and premier commercial malls accelerating Pakistan&apos;s NEV Policy 2030 goals.
            </p>

            {/* Live Search */}
            <div className="flex justify-center">
              <div className="relative w-full max-w-md">
                <Search size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search projects by city, motorway, or sector..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-xl border text-sm sm:text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#16A34A] transition-all bg-white shadow-xs"
                  style={{ borderColor: theme.border }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter Pills */}
      <section
        className="py-5 px-4 sm:px-6 lg:px-8 border-b"
        style={{ borderColor: theme.border, backgroundColor: theme.bgLight }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="flex items-center justify-start md:justify-center gap-2.5 overflow-x-auto pb-1 scrollbar-none">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-[13px] font-extrabold uppercase tracking-wider whitespace-nowrap transition-all duration-200 cursor-pointer ${
                    active
                      ? "bg-[#16A34A] text-white shadow-md"
                      : "bg-white border text-slate-700 hover:border-[#16A34A] hover:text-[#15803D]"
                  }`}
                  style={{ borderColor: active ? theme.primary : theme.border }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section
        className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b bg-white"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          {filtered.length === 0 ? (
            <div
              className="text-center py-12 px-6 rounded-3xl border bg-slate-50 max-w-xl mx-auto"
              style={{ borderColor: theme.border }}
            >
              <p className="text-base font-bold mb-2" style={{ color: theme.charcoal }}>
                No projects found matching your filter.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="text-sm font-bold text-[#16A34A] hover:underline cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
              {filtered.map((proj) => (
                <div
                  key={proj.name}
                  className="gtx-card-hover rounded-3xl border overflow-hidden flex flex-col justify-between bg-white shadow-xs"
                  style={{ borderColor: theme.border }}
                >
                  <div>
                    {/* Card Image */}
                    <div className="gtx-img-wrapper relative w-full h-56 bg-slate-100">
                      <Image
                        src={proj.image}
                        alt={proj.name}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover"
                      />
                      <div className="absolute top-4 left-4">
                        <span
                          className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-white/95 border shadow-sm text-[#1E293B]"
                          style={{ borderColor: theme.border }}
                        >
                          {proj.tag}
                        </span>
                      </div>
                    </div>

                    {/* Body Content */}
                    <div className="p-6">
                      <h3 className="text-xl font-black mb-2 leading-snug" style={{ color: theme.charcoal }}>
                        {proj.name}
                      </h3>

                      <div className="flex items-start gap-2 text-sm font-semibold text-slate-600 mb-3">
                        <MapPin size={16} className="flex-shrink-0 mt-0.5 text-[#16A34A]" />
                        <span>{proj.location}</span>
                      </div>

                      <div className="mb-4">
                        <span className="inline-block text-xs font-extrabold uppercase tracking-wide px-3 py-1 rounded-full bg-[#16A34A]/12 text-[#15803D]">
                          {proj.status}
                        </span>
                      </div>

                      <p className="text-sm sm:text-[15px] font-medium leading-relaxed mb-5" style={{ color: theme.textMuted }}>
                        {proj.desc}
                      </p>

                      {/* Specs List */}
                      <div
                        className="space-y-2.5 pt-4 border-t"
                        style={{ borderColor: "rgba(214, 226, 240, 0.85)" }}
                      >
                        <p className="text-xs sm:text-[13px] font-extrabold uppercase tracking-wider" style={{ color: theme.charcoal }}>
                          Engineering Specifications:
                        </p>
                        {proj.specs.map((s) => (
                          <div key={s} className="flex items-start gap-2.5">
                            <CheckCircle2 size={16} className="flex-shrink-0 mt-0.5 text-[#16A34A]" />
                            <span className="text-sm font-medium text-slate-700 leading-snug">{s}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-1">
                    <Link
                      href="/group-companies/GTX/contact"
                      className="gtx-link-arrow w-full py-3 rounded-xl border text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-emerald-50 hover:border-[#16A34A] hover:text-[#15803D] transition-colors cursor-pointer"
                      style={{ borderColor: theme.border, color: theme.charcoal }}
                    >
                      <span>Request Case Study</span>
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: theme.bgLight }}>
        <div className="mx-auto max-w-screen-xl">
          <div
            className="rounded-3xl p-7 sm:p-10 flex flex-col lg:flex-row gap-7 items-center justify-between shadow-lg border"
            style={{ backgroundColor: theme.charcoalDark, borderColor: "#1E293B" }}
          >
            <div>
              <span className="text-xs sm:text-[13px] font-black uppercase tracking-widest block mb-2 text-[#4ADE80]">
                ELECTRIFY YOUR COMMERCIAL PREMISES
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold mb-2 text-white">
                Partner With Pakistan&apos;s Leading EV Engineering Team
              </h2>
              <p className="text-sm sm:text-base font-medium max-w-xl text-slate-300">
                From site load assessment and DISCO sanctions to hardware commissioning and CMS monetization, we deliver turnkey charging networks.
              </p>
            </div>

            <div className="flex flex-wrap gap-3.5 flex-shrink-0 w-full lg:w-auto">
              <Link
                href="/group-companies/GTX/contact"
                className="gtx-link-arrow flex-1 lg:flex-none justify-center px-6 py-3.5 rounded-xl text-sm sm:text-[15px] font-bold text-white flex items-center gap-2 transition-all duration-300 shadow-md hover:bg-[#15803D] cursor-pointer"
                style={{ backgroundColor: theme.primary }}
              >
                <span>Request Site Evaluation</span>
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
