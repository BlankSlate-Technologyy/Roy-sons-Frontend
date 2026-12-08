"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Zap,
  Sun,
  Cpu,
  Battery,
  Radio,
  Wrench,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Phone,
  Search,
  Award,
} from "lucide-react";
import {
  theme,
  MaxPowerNavbar,
  MaxPowerFooter,
  SectionLabel,
  SectionHeading,
  AnimatedCounter,
} from "../components/MaxPowerShared";

const POWER_SERVICES = [
  {
    id: "renewable-energy",
    title: "Utility Scale Solar & Wind Power Generation",
    subtitle: "10MW to 200MW Turnkey Renewable Energy EPC",
    desc: "Executing complete turnkey EPC of utility scale solar photovoltaic farms, Gharo Jhimpir wind power parks, and hybrid renewable plants with AI single axis trackers.",
    image: "/logos/Renewable Energy.jpg.jpeg",
    imgPos: "object-right",
    tag: "Renewable Power EPC",
    icon: Sun,
    deliverables: [
      "Geotechnical topographic surveying, solar irradiance modeling, and P50/P90 yield studies",
      "Procurement of Tier 1 bifacial solar PV modules and single axis smart tracking systems",
      "Utility scale central inverter stations and step up medium voltage power transformers",
      "Complete NTDC/DISCO synchronization, commercial COD commissioning, and NEPRA compliance",
    ],
  },
  {
    id: "power-generation",
    title: "Thar Coal, Thermal & Captive Gas Plants",
    subtitle: "Mine Mouth Thermal, Combined Cycle & Captive Co Gen",
    desc: "Engineering high efficiency indigenous coal power integration, combined cycle gas turbine (CCGT) blocks, and industrial captive co generation steam systems.",
    image: "/maxpak/epc_plant.jpg",
    imgPos: "object-center",
    tag: "Power Generation",
    icon: Zap,
    deliverables: [
      "Indigenous Thar lignite coal handling integration and high merit thermal plant balance of plant",
      "Heavy reciprocating gas engine blocks & Heat Recovery Steam Generators (≥85% efficiency)",
      "Reinforced turbine civil foundations, cooling towers, and water demineralization units",
      "Synchronous alternator grid synchronization, load rejection testing, and emissions scrubbers",
    ],
  },
  {
    id: "transmission-distribution",
    title: "High Voltage Substations & Mine Feeders (132kV 500kV)",
    subtitle: "AIS & GIS Grid Stations, Pylon Corridors & Mine Electrification",
    desc: "Turnkey EPC construction of 132kV, 220kV, and 500kV AIS/GIS substations and high tension overhead lines serving NTDC grids and Thar/Salt Range mines.",
    image: "/services/electrical-1.jpg",
    imgPos: "object-center",
    tag: "High Voltage Grid EPC",
    icon: Radio,
    deliverables: [
      "Dedicated 132kV mine electrification corridors replacing diesel at Thar & Salt Range pits",
      "Auto transformer installation up to 250 MVA with on load tap changers (OLTC)",
      "SF6 Gas Insulated Switchgear (GIS) and lattice steel pylon erection & ACSR stringing",
      "IEC 61850 numerical differential relay protection, surge arresters, and earth grid validation",
    ],
  },
  {
    id: "energy-storage",
    title: "Utility & Mining Battery Energy Storage (BESS)",
    subtitle: "1MWh · 50MWh Liquid Cooled LFP Storage & Microgrids",
    desc: "Deploying containerized BESS microgrids delivering sub 20ms frequency response, solar duck curve smoothing, and 24/7 power security for remote Chagai mines.",
    image: "/services/renewable-2.jpg",
    imgPos: "object-center",
    tag: "BESS & Microgrids",
    icon: Battery,
    deliverables: [
      "Tier 1 Lithium Iron Phosphate (LFP) liquid cooled containerized battery racks (6,000+ cycles)",
      "Four quadrant bi directional Power Conversion Systems (PCS) with black start capability",
      "NEPRA 10%+ renewable firm capacity integration and automated fire/gas suppression",
      "Off grid solar + BESS microgrid controllers for Chagai (Reko Diq & Saindak) mining sites",
    ],
  },
  {
    id: "electrical-engineering",
    title: "Electrical Switchgear & SCADA Automation",
    subtitle: "11kV/33kV Panels, Relay Coordination & Grid Dispatch",
    desc: "Manufacturing and commissioning type tested 11kV/33kV vacuum circuit breaker switchgear, intelligent MCCs, and optical fiber SCADA telemetry systems.",
    image: "/services/electrical-2.jpg",
    imgPos: "object-center",
    tag: "Switchgear & SCADA",
    icon: Cpu,
    deliverables: [
      "IEC 62271 to 200 type tested medium voltage switchgear panels rated up to 33kV / 31.5kA",
      "Intelligent Motor Control Centers (IMCC) with heavy VFD drives for crushers and pumps",
      "Redundant optical fiber SCADA architecture with IEC 61850 telemetry and RTU cabinets",
      "Comprehensive ETAP short circuit, harmonic filtering, and arc flash coordination studies",
    ],
  },
  {
    id: "operations-maintenance",
    title: "24/7 Plant Operations & Maintenance (O&M)",
    subtitle: "Generation Management, Thermography & Oil Filtration",
    desc: "Providing long term plant operations, predictive thermal imaging, transformer oil purification, and contractual availability SLAs for IPPs and industrial utilities.",
    image: "/maxpak/industrial_valves_piping.jpg",
    imgPos: "object-center",
    tag: "Plant O&M Services",
    icon: Wrench,
    deliverables: [
      "24/7 dedicated certified electrical engineers and substation control room operators",
      "Predictive vibration analysis, partial discharge monitoring, and drone thermographic scans",
      "On site transformer vacuum oil purification, dielectric BDV testing, and DGA diagnostics",
      "Contractual guaranteed grid availability (99.8%) and heat rate efficiency SLAs",
    ],
  },
];

const SERVICE_STATS = [
  { value: "30+", label: "Years Experience", icon: Award },
  { value: "500+", label: "Power Projects", icon: Zap },
  { value: "2000+", suffix: " MW", label: "Installed Capacity", icon: Sun },
  { value: "99.8%", label: "System Uptime", icon: ShieldCheck },
];

export default function MaxPowerServicesPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = POWER_SERVICES.filter(
    (s) =>
      s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.tag.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
              <SectionLabel>Full Scope Turnkey Power Engineering</SectionLabel>

              <h1
                className="text-3xl sm:text-4xl lg:text-[46px] font-black tracking-tight leading-[1.14] uppercase mb-4"
                style={{ color: theme.navy }}
              >
                Our Power Divisions.{" "}
                <span style={{ color: theme.teal }}>Engineering The Grid.</span>
              </h1>

              <p
                className="text-base sm:text-lg font-normal leading-relaxed mb-6 max-w-2xl"
                style={{ color: theme.textMuted }}
              >
                From utility solar parks and Thar coal thermal integration to 500kV grid substations, Chagai mining BESS microgrids, and 24/7 plant operations, Max Power Corporation delivers complete PEC C A electrical EPC excellence.
              </p>

              <div className="flex flex-wrap gap-3.5">
                <Link
                  href="/group-companies/max-power/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-bold text-white shadow-sm transition-all duration-300 hover:opacity-95 cursor-pointer"
                  style={{ backgroundColor: theme.navy }}
                >
                  <span>Request Engineering Proposal</span>
                  <ArrowRight size={16} />
                </Link>

                <Link
                  href="/group-companies/max-power/projects"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-bold border transition-all duration-300 hover:bg-slate-50 cursor-pointer bg-white"
                  style={{ borderColor: theme.border, color: theme.navy }}
                >
                  <span>View Landmark Projects</span>
                </Link>
              </div>
            </div>

            {/* Right Hero Image Card (Unique Photo) */}
            <div className="lg:col-span-5 w-full flex justify-center">
              <div
                className="mp-img-wrapper relative w-full max-w-[540px] h-[330px] sm:h-[380px] rounded-3xl overflow-hidden shadow-lg border group bg-slate-50"
                style={{ borderColor: theme.border }}
              >
                <Image
                  src="/images/walton/service_02_project_mgmt.jpg"
                  alt="Max Power EPC Engineering and Project Planning Team"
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
                      style={{ color: theme.teal }}
                    >
                      Turnkey Energy &amp; Mine Power EPC
                    </p>
                    <p className="text-sm sm:text-[15px] font-bold" style={{ color: theme.navy }}>
                      Utility Solar · 500kV Substations · BESS · Mine Feeders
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
            {SERVICE_STATS.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="max-power-counter-box rounded-2xl p-5 text-center flex flex-col items-center justify-center bg-white shadow-2xs"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-2.5"
                    style={{ backgroundColor: `${theme.teal}14` }}
                  >
                    <Icon size={21} style={{ color: theme.teal }} />
                  </div>
                  <div className="mb-1" style={{ color: theme.navy }}>
                    <AnimatedCounter targetValue={stat.value} duration={1400 + idx * 100} />
                    {stat.suffix && (
                      <span className="font-black text-xl sm:text-2xl" style={{ color: theme.teal }}>
                        {stat.suffix}
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm font-bold uppercase tracking-wide" style={{ color: theme.textMuted }}>
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Grid Section */}
      <section id="services-catalog" className="py-11 sm:py-14 px-4 sm:px-6 lg:px-8 border-b bg-[#F8FAFC]" style={{ borderColor: theme.border }}>
        <div className="w-full max-w-[1400px] mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
            <SectionLabel center>Our Core Divisions</SectionLabel>
            <SectionHeading center className="mb-3">Specialized Power Infrastructure Capabilities</SectionHeading>
            <p className="text-base sm:text-[17px] font-normal" style={{ color: theme.textMuted }}>
              Engineered in strict compliance with IEEE, IEC 61850, NTDC Grid Code, and NEPRA high voltage safety standards.
            </p>

            {/* Live Search */}
            <div className="mt-6 flex justify-center">
              <div className="relative w-full max-w-md">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search services (Solar, Thar Coal, Substation, BESS, O&M)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-xl border text-sm sm:text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#0D7A82] transition-all bg-white shadow-xs"
                  style={{ borderColor: theme.border }}
                />
              </div>
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((svc) => {
              const Icon = svc.icon;
              return (
                <div
                  key={svc.id}
                  id={svc.id}
                  className="max-power-card-hover rounded-2xl overflow-hidden flex flex-col justify-between bg-white shadow-2xs"
                >
                  <div>
                    {/* Card Image */}
                    <div className="mp-img-wrapper relative w-full h-56 bg-slate-100">
                      <Image
                        src={svc.image}
                        alt={svc.title}
                        fill
                        className={`object-cover ${svc.imgPos || "object-center"}`}
                      />
                      <div className="absolute top-3.5 left-3.5">
                        <span
                          className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-white/95 border shadow-xs"
                          style={{ borderColor: theme.border, color: theme.navy }}
                        >
                          {svc.tag}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5 sm:p-6">
                      <div className="flex items-center gap-3 mb-2.5">
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                          style={{ backgroundColor: `${theme.teal}14` }}
                        >
                          <Icon size={20} style={{ color: theme.teal }} />
                        </div>
                        <h3 className="text-lg sm:text-xl font-black leading-snug" style={{ color: theme.navy }}>
                          {svc.title}
                        </h3>
                      </div>

                      <p
                        className="text-xs sm:text-[13px] font-bold uppercase tracking-wider mb-3"
                        style={{ color: theme.gold }}
                      >
                        {svc.subtitle}
                      </p>

                      <p className="text-sm sm:text-[15px] font-normal leading-relaxed mb-5" style={{ color: theme.textMuted }}>
                        {svc.desc}
                      </p>

                      {/* Deliverables */}
                      <div className="space-y-2 pt-3.5 border-t" style={{ borderColor: theme.border }}>
                        <p className="text-xs sm:text-[13px] font-extrabold uppercase tracking-wider" style={{ color: theme.navy }}>
                          Key Engineering Deliverables:
                        </p>
                        {svc.deliverables.map((d) => (
                          <div key={d} className="flex items-start gap-2">
                            <CheckCircle2 size={16} className="flex-shrink-0 mt-0.5" style={{ color: theme.green }} />
                            <span className="text-sm font-medium text-slate-700 leading-snug">{d}</span>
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
                      <span>Inquire About This Division</span>
                      <ArrowRight size={15} />
                    </Link>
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
                TURNKEY INDUSTRIAL &amp; MINING POWER EPC
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold mb-2" style={{ color: theme.navy }}>
                Looking To Electrify Your Industrial Plant Or Mining Corridor?
              </h2>
              <p className="text-sm sm:text-base font-normal max-w-2xl" style={{ color: theme.textMuted }}>
                Speak with our chief electrical engineer to conduct site load flow analysis, 132kV substation sizing, hybrid solar+BESS modeling, and single line diagram (SLD) development.
              </p>
            </div>

            <div className="flex flex-wrap gap-3.5 flex-shrink-0 w-full lg:w-auto">
              <Link
                href="/group-companies/max-power/contact"
                className="flex-1 lg:flex-none justify-center px-6 py-3.5 rounded-xl text-sm sm:text-base font-bold text-white flex items-center gap-2 transition-all duration-300 shadow-sm hover:opacity-95 cursor-pointer"
                style={{ backgroundColor: theme.navy }}
              >
                <span>Request EPC Proposal</span>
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
