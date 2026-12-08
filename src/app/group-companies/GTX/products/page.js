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
  GTXNavbar,
  GTXFooter,
  SectionLabel,
  SectionHeading,
} from "../components/GTXShared";

const CATEGORIES = [
  "All",
  "DC Fast Chargers",
  "AC Destination Chargers",
  "Battery Storage (BESS)",
  "Solar EV Carports",
  "Cloud CMS Software",
];

const EV_PRODUCTS = [
  {
    name: "GTX HyperCharge 360kW DC Ultra Fast Station",
    category: "DC Fast Chargers",
    specs: [
      "Output Power: 360 kW Split Power Matrix",
      "Max Current: 500A Liquid Cooled CCS2",
      "Voltage Range: 150V · 1000V DC (800V EVs)",
    ],
    desc: "Flagship ultra fast modular power cabinet engineered for NHA motorway service areas and high traffic commercial hubs, delivering up to 300 km of driving range in 10 to 12 minutes.",
    image: "/maxpak/electrical_switchgear.jpg",
    tag: "360kW Ultra Fast",
  },
  {
    name: "GTX DualSpeed 180kW / 240kW CCS2 & GB/T Charger",
    category: "DC Fast Chargers",
    specs: [
      "Output: 180kW / 240kW Dual Dynamic Load",
      "Connectors: Dual CCS2 + GB/T Standard",
      "Applications: Passenger EVs & Provincial E Buses",
    ],
    desc: "Purpose built for Pakistan's dual standard fleet, simultaneously serving European/Korean CCS2 cars (Audi, MG, Kia) and Chinese GB/T EVs & electric transit buses (BYD, Yutong, Deepal).",
    image: "/images/walton/hero_transportation.jpg",
    tag: "Dual CCS2 + GB/T",
  },
  {
    name: "GTX ProWallbox 22kW Commercial AC Charger",
    category: "AC Destination Chargers",
    specs: [
      "Power: 22 kW Three Phase AC (IP65 Rated)",
      "Socket: Universal Type 2 Locking Shutter",
      "Access: RFID / NFC / QR Mobile Wallet App",
    ],
    desc: "Weatherproof smart destination charger designed for DHA, Bahria & Capital Smart City societies, hotels, and corporate parking bays with automatic load protection.",
    image: "/neomcity/hero_eco_residential.jpg",
    tag: "AC Destination Charging",
  },
  {
    name: "GTX PowerVault 2MWh Industrial LFP BESS",
    category: "Battery Storage (BESS)",
    specs: [
      "Capacity: 2 MWh · 5 MWh Containerized",
      "Chemistry: Tier 1 LFP (6,000+ Deep Cycles)",
      "Cooling: Active Liquid Loop (Rated 50°C+)",
    ],
    desc: "Utility grade containerized battery storage engineered for EV charging buffer power, peak tariff shaving, transformer capacity relief, and grid blackout immunity.",
    image: "/images/pakconsult/sector_energy.jpg",
    tag: "Industrial LFP BESS",
  },
  {
    name: "GTX SolarFleet Bifacial Photovoltaic EV Canopy",
    category: "Solar EV Carports",
    specs: [
      "Structure: Hot Dip Galvanized Steel Cantilever",
      "Modules: 600W+ High Yield Bifacial PV",
      "Wind Load: Certified up to 160 km/h",
    ],
    desc: "Heavy duty solar carport canopy generating zero carbon electricity directly for EV charging stations while shielding parked vehicles from Pakistan's summer sun.",
    image: "/desertdev/renewable_solar_park.jpg",
    tag: "Solar EV Carport",
  },
  {
    name: "GTX CloudConnect OCPP 2.0.1 CMS Platform",
    category: "Cloud CMS Software",
    specs: [
      "Protocols: OCPP 1.6J & OCPP 2.0.1 Native",
      "Payments: JazzCash, Easypaisa, Raast & Cards",
      "Analytics: NEPRA Tariff & Revenue Reporting",
    ],
    desc: "Full stack network operations software allowing charging hosts to track live telemetry, configure time of use pricing, run remote resets, and reconcile operator payouts.",
    image: "/services/it-ai-2.jpg",
    tag: "Cloud Telemetry CMS",
  },
];

export default function GTXProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = EV_PRODUCTS.filter((p) => {
    const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tag.toLowerCase().includes(searchQuery.toLowerCase());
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
            <SectionLabel center>Hardware &amp; Software Catalog</SectionLabel>

            <h1
              className="text-3xl sm:text-4xl lg:text-[46px] font-black tracking-tight leading-[1.12] uppercase mb-5"
              style={{ color: theme.charcoal }}
            >
              German Engineered{" "}
              <span style={{ color: theme.primary }}>EV Chargers &amp; Battery Storage</span>
            </h1>

            <p
              className="text-base sm:text-lg font-medium leading-relaxed mb-7"
              style={{ color: theme.textMuted }}
            >
              Supplying high efficiency CCS2 &amp; GB/T DC fast chargers, 22kW smart AC wallboxes, containerized LFP BESS storage, bifacial solar canopies, and OCPP 2.0.1 cloud software across Pakistan.
            </p>

            {/* Live Search */}
            <div className="flex justify-center">
              <div className="relative w-full max-w-md">
                <Search size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search products (e.g. 360kW, GB/T, BESS, Solar, Wallbox)..."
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

      {/* Category Pills */}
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

      {/* Products Grid */}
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
                No EV products matched your filter criteria.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="text-sm font-bold text-[#16A34A] hover:underline cursor-pointer"
              >
                Show All Products
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
              {filtered.map((prod) => (
                <div
                  key={prod.name}
                  className="gtx-card-hover rounded-3xl border overflow-hidden flex flex-col justify-between bg-white shadow-xs"
                  style={{ borderColor: theme.border }}
                >
                  <div>
                    {/* Card Image */}
                    <div className="gtx-img-wrapper relative w-full h-56 bg-slate-100">
                      <Image
                        src={prod.image}
                        alt={prod.name}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover"
                      />
                      <div className="absolute top-4 left-4">
                        <span
                          className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-white/95 border shadow-sm text-[#1E293B]"
                          style={{ borderColor: theme.border }}
                        >
                          {prod.tag}
                        </span>
                      </div>
                    </div>

                    {/* Body Content */}
                    <div className="p-6">
                      <h3 className="text-xl font-black mb-2.5 leading-snug" style={{ color: theme.charcoal }}>
                        {prod.name}
                      </h3>

                      <p className="text-sm sm:text-[15px] font-medium leading-relaxed mb-5" style={{ color: theme.textMuted }}>
                        {prod.desc}
                      </p>

                      {/* Specs List */}
                      <div
                        className="space-y-2.5 pt-4 border-t"
                        style={{ borderColor: "rgba(214, 226, 240, 0.85)" }}
                      >
                        <p className="text-xs sm:text-[13px] font-extrabold uppercase tracking-wider" style={{ color: theme.charcoal }}>
                          Technical Specifications:
                        </p>
                        {prod.specs.map((s) => (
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
                      <span>Request Datasheet &amp; Pricing</span>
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
                VOLUME PROCUREMENT &amp; OMC PARTNERSHIPS
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold mb-2 text-white">
                Looking For Bulk EV Charger Hardware Supply?
              </h2>
              <p className="text-sm sm:text-base font-medium max-w-xl text-slate-300">
                We offer OEM and distributor pricing for oil marketing companies (OMCs), provincial transport authorities, and real estate developers nationwide.
              </p>
            </div>

            <div className="flex flex-wrap gap-3.5 flex-shrink-0 w-full lg:w-auto">
              <Link
                href="/group-companies/GTX/contact"
                className="gtx-link-arrow flex-1 lg:flex-none justify-center px-6 py-3.5 rounded-xl text-sm sm:text-[15px] font-bold text-white flex items-center gap-2 transition-all duration-300 shadow-md hover:bg-[#15803D] cursor-pointer"
                style={{ backgroundColor: theme.primary }}
              >
                <span>Request B2B Pricing</span>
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
