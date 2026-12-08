"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Zap,
  Battery,
  Truck,
  Sun,
  PlugZap,
  LineChart,
  ClipboardList,
  CheckCircle2,
  ArrowRight,
  Phone,
  Search,
  Award,
  ShieldCheck,
} from "lucide-react";
import {
  theme,
  GTXNavbar,
  GTXFooter,
  SectionLabel,
  SectionHeading,
  AnimatedCounter,
} from "../components/GTXShared";

const EV_SERVICES = [
  {
    id: "dc-fast-charging",
    title: "DC Ultra Fast EV Charging (60kW to 360kW)",
    subtitle: "Liquid Cooled Dual CCS2 & GB/T High Power Dispensing",
    desc: "Designing and installing modular DC fast chargers delivering up to 360kW with 96.5% peak conversion efficiency, tailored for NHA motorways, OMC fuel forecourts, and metropolitan hubs.",
    image: "/logos/Electric Mobility.jpg.jpeg",
    imagePos: "object-right",
    tag: "Ultra Fast EV Charging",
    icon: Zap,
    deliverables: [
      "Modular power cabinets scalable from 60kW up to 360kW ultra fast output",
      "Liquid cooled lightweight charging cables rated up to 500A continuous",
      "Dual European CCS2 and Chinese GB/T dispensers serving all Pakistan EVs",
      "15 inch sunlight readable touchscreen with RFID, QR & contactless billing",
    ],
  },
  {
    id: "fleet-electrification",
    title: "E Bus & Commercial Fleet Electrification",
    subtitle: "Turnkey Mass Transit Depots & Overnight Load Balancing",
    desc: "Supporting Punjab and Sindh's electric bus expansions and private logistics operators with 240kW heavy vehicle depots, staggered off peak charging, and fleet battery health telemetry.",
    image: "/GTX-card4.png",
    imagePos: "object-center",
    tag: "Fleet & E Bus Depots",
    icon: Truck,
    deliverables: [
      "Turnkey depot layout engineering optimized for 80 passenger e bus turnarounds",
      "AI driven overnight staggered scheduling reducing peak demand tariff penalties",
      "Live fleet telematics tracking State of Charge (SoC), range & energy/km",
      "Guaranteed 99.8% fleet depot uptime SLA with rapid on site field technicians",
    ],
  },
  {
    id: "battery-storage",
    title: "Battery Energy Storage Systems (BESS)",
    subtitle: "Containerized Lithium Iron Phosphate (LFP) Grid Buffers",
    desc: "Deploying utility scale containerized BESS units (0.5 MWh to 10 MWh) for EV peak shaving, transformer relief, uninterrupted load shedding backup, and renewable energy arbitrage.",
    image: "/maxpower/svc_battery_storage.jpg",
    imagePos: "object-center",
    tag: "BESS & Grid Storage",
    icon: Battery,
    deliverables: [
      "Tier 1 Lithium Iron Phosphate (LFP) cells engineered for 6,000+ deep cycles",
      "Active liquid cooling engineered for Pakistan's 50°C+ summer temperatures",
      "Multi tier BMS protection with automated aerosol fire suppression modules",
      "Seamless microgrid islanding shielding EV chargers from DISCO outages",
    ],
  },
  {
    id: "solar-charging",
    title: "Solar Powered EV Canopy Integration",
    subtitle: "Bifacial Solar Carports & Zero Carbon Microgrids",
    desc: "Constructing architectural steel solar PV carports that generate low cost clean electricity directly above EV bays, lowering per kWh costs while shading vehicles from intense heat.",
    image: "/maxpower/svc_renewable_energy.jpg",
    imagePos: "object-center",
    tag: "Solar EV Carports",
    icon: Sun,
    deliverables: [
      "Hot dip galvanized cantilever structures wind rated up to 160 km/h",
      "High yield 600W+ bifacial monocrystalline PV panels maximizing output",
      "Direct DC coupling with LFP battery buffers for highest round trip efficiency",
      "Net metering export of surplus daytime solar power back to commercial buildings",
    ],
  },
  {
    id: "energy-management",
    title: "Smart Charging Software (EMS & CMS)",
    subtitle: "OCPP 2.0.1 Cloud Management & Local Payment Gateways",
    desc: "Delivering an enterprise Charging Management System (CMS) with dynamic load balancing, automated NEPRA tariff configuration, white label driver apps, and instant Pakistani digital wallets.",
    image: "/services/electrical-2.jpg",
    imagePos: "object-center",
    tag: "Cloud Telemetry",
    icon: LineChart,
    deliverables: [
      "Full OCPP 1.6J and OCPP 2.0.1 compliance ensuring vendor agnostic scaling",
      "Dynamic Load Management (DLM) preventing facility transformer overloads",
      "Branded iOS/Android driver apps with live charger availability & reservation",
      "Automated settlement via JazzCash, Easypaisa, Raast & Visa/Mastercard",
    ],
  },
  {
    id: "ev-consultancy",
    title: "DISCO Grid Interconnection & Turnkey EPC",
    subtitle: "NEPRA EVCS Tariff Approvals & High Voltage Commissioning",
    desc: "Handling end to end electrical EPC from load flow modeling, 11kV transformer upgrades, and LESCO/IESCO/KE dedicated EVCS sanctions to civil trenching and IEC safety sign off.",
    image: "/maxpower/svc_operations_maintenance.jpg",
    imagePos: "object-center",
    tag: "Turnkey Grid EPC",
    icon: ClipboardList,
    deliverables: [
      "Site electrical load flow analysis, harmonic studies & transformer sizing",
      "Complete DISCO utility applications for NEPRA EVCS promotional tariffs",
      "Civil foundation pads, underground armored XLPE cabling & earthing grids",
      "Thermal imaging inspection, IEC 61851 certification & 24/7 O&M handover",
    ],
  },
];

const SERVICE_STATS = [
  { value: "15+", label: "Years Engineering\nPrecision", icon: Award },
  { value: "500+", label: "Fast Chargers\nInstalled", icon: PlugZap },
  { value: "200+", label: "Commercial &\nFleet Projects", icon: Truck },
  { value: "99.8%", label: "Network Uptime\nReliability", icon: ShieldCheck },
];

export default function GTXServicesPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = EV_SERVICES.filter(
    (s) =>
      s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.tag.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.subtitle.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
              <SectionLabel>EV Charging &amp; Energy Solutions</SectionLabel>

              <h1
                className="text-3xl sm:text-4xl lg:text-[46px] font-black tracking-tight leading-[1.12] uppercase mb-5"
                style={{ color: theme.charcoal }}
              >
                German Engineering For{" "}
                <span style={{ color: theme.primary }}>Electric Mobility &amp; Grids</span>
              </h1>

              <p
                className="text-base sm:text-lg font-medium leading-relaxed mb-7 max-w-2xl"
                style={{ color: theme.textMuted }}
              >
                From 360kW motorway DC fast charging hubs and provincial electric bus depots to containerized LFP battery storage (BESS) and DISCO grid interconnections, GTX delivers complete turnkey EV infrastructure across Pakistan.
              </p>

              <div className="flex flex-wrap gap-3.5">
                <a
                  href="#services-catalog"
                  className="gtx-link-arrow inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm sm:text-[15px] font-bold text-white shadow-md transition-all duration-300 hover:bg-[#15803D] cursor-pointer"
                  style={{ backgroundColor: theme.primary }}
                >
                  <span>Explore All 6 Capabilities</span>
                  <ArrowRight size={17} />
                </a>

                <Link
                  href="/group-companies/GTX/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm sm:text-[15px] font-bold border-2 transition-all duration-300 hover:bg-slate-50 cursor-pointer"
                  style={{ borderColor: theme.border, color: theme.charcoal }}
                >
                  <span>Request Engineering Audit</span>
                </Link>
              </div>
            </div>

            {/* Right Hero Image Card — Distinct Renewable & BESS Field Engineering */}
            <div className="lg:col-span-5 w-full flex justify-center">
              <div
                className="gtx-img-wrapper relative w-full max-w-[520px] h-[340px] sm:h-[410px] rounded-3xl overflow-hidden shadow-xl border bg-slate-50"
                style={{ borderColor: theme.border }}
              >
                <Image
                  src="/services/renewable-2.jpg"
                  alt="GTX Power Engineers Inspecting BESS and Solar EV Systems"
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
                      Turnkey EV Infrastructure EPC
                    </p>
                    <p className="text-sm sm:text-[15px] font-bold" style={{ color: theme.charcoal }}>
                      360kW DC Chargers · Dual CCS2/GB/T · LFP BESS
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
            {SERVICE_STATS.map((stat, idx) => {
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

      {/* Services Grid Section */}
      <section
        id="services-catalog"
        className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b bg-white"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="text-center max-w-3xl mx-auto mb-9 sm:mb-11">
            <SectionLabel center>Our Core Capabilities</SectionLabel>
            <SectionHeading center className="mb-3">
              Specialized Electric Mobility Offerings
            </SectionHeading>
            <p className="text-base sm:text-[17px] font-medium" style={{ color: theme.textMuted }}>
              Engineered with German precision, liquid cooled power electronics, and OCPP 2.0.1 cloud telemetry.
            </p>

            {/* Live Search */}
            <div className="mt-6 flex justify-center">
              <div className="relative w-full max-w-md">
                <Search size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search capabilities (e.g. DC Fast, E Bus, BESS, Solar)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-xl border text-sm sm:text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#16A34A] transition-all bg-white shadow-xs"
                  style={{ borderColor: theme.border }}
                />
              </div>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div
              className="text-center py-12 px-6 rounded-3xl border bg-slate-50 max-w-xl mx-auto"
              style={{ borderColor: theme.border }}
            >
              <p className="text-base font-bold mb-2" style={{ color: theme.charcoal }}>
                No matching capabilities found for &ldquo;{searchQuery}&rdquo;
              </p>
              <button
                onClick={() => setSearchQuery("")}
                className="text-sm font-bold text-[#16A34A] hover:underline cursor-pointer"
              >
                Reset Search Filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
              {filtered.map((svc) => {
                const Icon = svc.icon;
                return (
                  <div
                    key={svc.id}
                    id={svc.id}
                    className="gtx-card-hover rounded-3xl border overflow-hidden flex flex-col justify-between bg-white shadow-xs"
                    style={{ borderColor: theme.border }}
                  >
                    <div>
                      {/* Card Image */}
                      <div className="gtx-img-wrapper relative w-full h-54 bg-slate-100">
                        <Image
                          src={svc.image}
                          alt={svc.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className={`object-cover ${svc.imagePos || "object-center"}`}
                        />
                        <div className="absolute top-4 left-4">
                          <span
                            className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-white/95 border shadow-sm text-[#1E293B]"
                            style={{ borderColor: theme.border }}
                          >
                            {svc.tag}
                          </span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-6">
                        <div className="flex items-center gap-3 mb-3">
                          <div
                            className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                            style={{ backgroundColor: `${theme.primary}14` }}
                          >
                            <Icon size={21} style={{ color: theme.primary }} />
                          </div>
                          <h3 className="text-lg sm:text-xl font-black leading-snug" style={{ color: theme.charcoal }}>
                            {svc.title}
                          </h3>
                        </div>

                        <p className="text-xs sm:text-[13px] font-extrabold uppercase tracking-wider mb-3 text-[#15803D]">
                          {svc.subtitle}
                        </p>

                        <p className="text-sm sm:text-[15px] font-medium leading-relaxed mb-5" style={{ color: theme.textMuted }}>
                          {svc.desc}
                        </p>

                        {/* Deliverables */}
                        <div
                          className="space-y-2.5 pt-4 border-t"
                          style={{ borderColor: "rgba(214, 226, 240, 0.85)" }}
                        >
                          <p className="text-xs sm:text-[13px] font-extrabold uppercase tracking-wider" style={{ color: theme.charcoal }}>
                            Key Engineering Highlights:
                          </p>
                          {svc.deliverables.map((d) => (
                            <div key={d} className="flex items-start gap-2.5">
                              <CheckCircle2 size={16} className="flex-shrink-0 mt-0.5 text-[#16A34A]" />
                              <span className="text-sm font-medium text-slate-700 leading-snug">{d}</span>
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
                        <span>Inquire About Solution</span>
                        <ArrowRight size={15} />
                      </Link>
                    </div>
                  </div>
                );
              })}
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
                COMMERCIAL EV STATION DEPLOYMENT
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold mb-2 text-white">
                Looking To Install Fast Chargers At Your Facility?
              </h2>
              <p className="text-sm sm:text-base font-medium max-w-xl text-slate-300">
                Speak with our chief power systems engineer for hardware specs, NEPRA EVCS tariff ROI modeling, and complete DISCO sizing proposals.
              </p>
            </div>

            <div className="flex flex-wrap gap-3.5 flex-shrink-0 w-full lg:w-auto">
              <Link
                href="/group-companies/GTX/contact"
                className="gtx-link-arrow flex-1 lg:flex-none justify-center px-6 py-3.5 rounded-xl text-sm sm:text-[15px] font-bold text-white flex items-center gap-2 transition-all duration-300 shadow-md hover:bg-[#15803D] cursor-pointer"
                style={{ backgroundColor: theme.primary }}
              >
                <span>Request EV Hardware Quote</span>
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
