"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Settings,
  Package,
  ClipboardList,
  Wrench,
  Truck,
  HardHat,
  CheckCircle2,
  ArrowRight,
  Search,
  Award,
  ShieldCheck,
  ClipboardCheck,
  X,
} from "lucide-react";
import {
  theme,
  MaxPakNavbar,
  MaxPakFooter,
  MaxPakCTABanner,
  SectionLabel,
  SectionHeading,
  AnimatedCounter,
} from "../components/MaxPakShared";

const PROCUREMENT_SERVICES = [
  {
    id: "industrial-equipment",
    title: "Heavy Industrial Equipment & Machinery",
    subtitle: "CNC Machines, Turbines, Boilers & Automated Lines",
    desc: "Supplying precision industrial manufacturing machinery, high pressure steam boilers, diesel/gas turbines, and automated processing lines from world class global OEMs.",
    image: "/maxpak/svc_industrial_machinery.jpg",
    tag: "Machinery Trading",
    divisionParam: "Heavy Industrial Equipment & Machinery",
    icon: Settings,
    deliverables: [
      "5 Axis CNC milling centers, heavy lathes, and metal fabrication machinery",
      "Industrial fire tube & water tube steam boilers certified to ASME Section I",
      "Gas and diesel power generation turbine sets from 500 kVA to 50 MVA",
      "Complete automated packaging, bottling, and conveyor distribution systems",
    ],
  },
  {
    id: "construction-materials",
    title: "Construction Materials & Structural Steel",
    subtitle: "ASTM A615 Rebar, H Beams, Girders, Cement & Pipes",
    desc: "Bulk sourcing of certified deformed steel reinforcement rebar, structural universal columns, ERW/seamless carbon steel linepipes, and high early strength cement.",
    image: "/maxpak/svc_construction_steel.jpg",
    tag: "Structural Materials",
    divisionParam: "Construction Materials & Structural Steel",
    icon: HardHat,
    deliverables: [
      "ASTM A615 / A706 Grade 60 deformed rebar with mill test certifications",
      "Wide flange H beams, structural channels, angles, and heavy steel plates",
      "API-5L and ASTM A106 Grade B carbon steel pipes, valves, and forged fittings",
      "Bulk Portland cement, micro silica, ready mix concrete, and aggregate supplies",
    ],
  },
  {
    id: "engineering-procurement",
    title: "Turnkey EPC Engineering Procurement",
    subtitle: "Global Vendor Sourcing, LC Financing & Quality Audits",
    desc: "End to end procurement management for mega civil and megawatt energy projects, managing global tenders, vendor pre qualification, and quality inspections.",
    image: "/maxpak/epc_plant.jpg",
    tag: "EPC Procurement",
    divisionParam: "Turnkey EPC Engineering Procurement",
    icon: ClipboardList,
    deliverables: [
      "Comprehensive vendor pre qualification and international factory audits",
      "Third party Bureau Veritas / SGS quality testing and pre shipment inspections",
      "Import letter of credit (LC), customs tariff optimization, and bonded clearance",
      "Consolidated material delivery schedules aligned with EPC project milestones",
    ],
  },
  {
    id: "heavy-machinery",
    title: "Heavy Earthmoving Machinery & Lifting Plants",
    subtitle: "Excavators, Wheel Loaders, Tower Cranes & Forklifts",
    desc: "Supplying new and certified refurbished heavy earthmoving equipment, 50 to 500 ton hydraulic mobile cranes, tower cranes, and material handling plant fleets.",
    image: "/maxpak/svc_heavy_fleet.jpg",
    tag: "Heavy Fleet",
    divisionParam: "Heavy Earthmoving Machinery & Lifting Plants",
    icon: Truck,
    deliverables: [
      "20 to 85 ton crawler hydraulic excavators with rock breakers and rippers",
      "Rough terrain and all terrain telescopic cranes up to 500 ton lifting capacity",
      "High capacity articulated wheel loaders, motor graders, and vibratory rollers",
      "Heavy diesel and electric industrial forklifts, reach stackers, and telehandlers",
    ],
  },
  {
    id: "supply-chain",
    title: "Warehousing, Logistics & Supply Chain",
    subtitle: "Bonded Storage, Heavy Freight Transit & Just In Time Delivery",
    desc: "Operating modern central warehousing facilities in Lahore and Karachi with dedicated heavy transport trailer fleets for direct on site project deliveries.",
    image: "/maxpak/commercial_warehouse_logistics.jpg",
    tag: "Supply Chain",
    divisionParam: "Warehousing, Logistics & Supply Chain",
    icon: Package,
    deliverables: [
      "Strategic regional warehouses providing vendor managed inventory (VMI)",
      "Dedicated multi axle lowbed trailers transporting out of gauge heavy loads",
      "Real time GPS tracking of industrial shipments from port to project site",
      "Just in Time (JIT) replenishment preventing site material congestion",
    ],
  },
  {
    id: "technical-support",
    title: "Technical Support, Commissioning & Spares",
    subtitle: "Installation Guidance, Predictive Maintenance & OEM Parts",
    desc: "Providing factory trained mechanical and electrical engineers for equipment installation, commissioning, calibration, and long term genuine spare parts buffer.",
    image: "/maxpak/svc_technical_commissioning.jpg",
    tag: "Technical Support",
    divisionParam: "Technical Support & Spare Parts",
    icon: Wrench,
    deliverables: [
      "On site mechanical and electrical machinery erection and commissioning",
      "Predictive vibration, thermographic, and oil analysis maintenance services",
      "Guaranteed emergency genuine OEM spare parts inventory within 24 hours",
      "Comprehensive operator technical training and safety operation manuals",
    ],
  },
];

const SERVICE_STATS = [
  { value: "30+", label: "Years Experience", icon: Award },
  { value: "10000+", label: "Products Supplied", icon: Package },
  { value: "2500+", label: "Completed Projects", icon: ClipboardCheck },
  { value: "99%", label: "On Time Delivery", icon: ShieldCheck },
];

export default function MaxPakServicesPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return PROCUREMENT_SERVICES;
    return PROCUREMENT_SERVICES.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.subtitle.toLowerCase().includes(q) ||
        s.desc.toLowerCase().includes(q) ||
        s.tag.toLowerCase().includes(q) ||
        s.deliverables.some((d) => d.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  return (
    <main className="min-h-screen bg-white text-[#334155] font-sans antialiased overflow-x-hidden">
      <MaxPakNavbar />

      {/* Hero Section */}
      <section
        className="relative py-10 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8 border-b bg-gradient-to-b from-[#F8FAFC] to-white"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              <SectionLabel>
                Industrial Procurement &amp; Trading Divisions
              </SectionLabel>

              <h1
                className="text-[32px] sm:text-[42px] lg:text-[48px] font-black tracking-tight leading-[1.12] uppercase mb-5"
                style={{ color: theme.navyDark }}
              >
                Industrial Trading &amp;{" "}
                <span style={{ color: theme.green }}>
                  Procurement Capabilities
                </span>
              </h1>

              <p
                className="text-[16px] sm:text-[18px] font-medium leading-relaxed mb-7"
                style={{ color: theme.textMuted }}
              >
                From heavy industrial machinery and structural steel rebar to turnkey EPC engineering procurement, heavy earthmoving equipment fleets, and bonded warehousing, Max Pak Corporation delivers certified industrial supplies nationwide.
              </p>

              <div className="flex flex-wrap gap-3.5">
                <a
                  href="#services-catalog"
                  className="mp-btn inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-[15px] font-extrabold uppercase tracking-wide text-white shadow-md transition-all duration-300 hover:opacity-95 cursor-pointer"
                  style={{ backgroundColor: theme.navy }}
                >
                  <span>Explore All 6 Divisions</span>
                  <ArrowRight size={17} />
                </a>

                <Link
                  href="/group-companies/max-pak-corrpration/contact"
                  className="mp-btn inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-[15px] font-extrabold uppercase tracking-wide border-2 transition-all duration-300 hover:bg-slate-50 cursor-pointer"
                  style={{ borderColor: theme.navy, color: theme.navy }}
                >
                  <span>Request Industrial RFQ</span>
                </Link>
              </div>
            </div>

            {/* Right Hero Image Card */}
            <div className="lg:col-span-5 w-full flex justify-center">
              <div
                className="relative w-full max-w-[520px] h-[340px] sm:h-[400px] rounded-3xl overflow-hidden shadow-xl border group bg-slate-50"
                style={{ borderColor: theme.border }}
              >
                <Image
                  src="/maxpak/svc_hero_procurement.jpg"
                  alt="Max Pak Corporation Global Procurement & Maritime Supply"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover mp-img-zoom"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/85 via-transparent to-transparent flex items-end p-5">
                  <div
                    className="bg-white/95 backdrop-blur-md rounded-2xl p-4 border shadow-lg w-full"
                    style={{ borderColor: theme.border }}
                  >
                    <p
                      className="text-[13px] font-extrabold uppercase tracking-wider mb-1"
                      style={{ color: theme.green }}
                    >
                      Certified Procurement Divisions
                    </p>
                    <p
                      className="text-[15.5px] font-extrabold"
                      style={{ color: theme.navyDark }}
                    >
                      Machinery &middot; Structural Steel &middot; Heavy Earthmoving Fleet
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
        className="py-8 sm:py-10 px-4 sm:px-6 lg:px-8 border-b bg-white"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {SERVICE_STATS.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="mp-counter-box rounded-2xl border p-5 text-center flex flex-col items-center justify-center bg-[#F8FAFC] shadow-2xs"
                  style={{ borderColor: theme.border }}
                >
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center mb-2.5"
                    style={{ backgroundColor: `${theme.navy}12` }}
                  >
                    <Icon size={22} style={{ color: theme.navy }} />
                  </div>
                  <div className="mb-1.5" style={{ color: theme.navyDark }}>
                    <AnimatedCounter
                      targetValue={stat.value}
                      duration={1350 + idx * 100}
                    />
                  </div>
                  <p
                    className="text-[13.5px] font-bold uppercase tracking-wide"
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
        className="py-10 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8 border-b bg-[#F8FAFC]"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="text-center max-w-3xl mx-auto mb-8 lg:mb-10">
            <SectionLabel center>Our Core Divisions</SectionLabel>
            <SectionHeading center className="mb-3">
              Specialized Industrial Procurement Divisions
            </SectionHeading>
            <p
              className="text-[16px] sm:text-[17px] font-medium leading-relaxed"
              style={{ color: theme.textMuted }}
            >
              Operating in full compliance with ISO 9001:2015 quality management, ASTM standards, and international engineering procurement practices.
            </p>

            {/* Enhanced Live Search */}
            <div className="mt-6 flex flex-col items-center gap-2">
              <div className="relative w-full max-w-lg">
                <Search
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  placeholder="Search divisions (e.g. Machinery, Steel, EPC, Cranes, Warehousing)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-16 py-3.5 rounded-xl border text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#1B365D] transition-all bg-white shadow-xs"
                  style={{ borderColor: theme.border }}
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center gap-1 text-[13.5px] font-bold text-slate-500 hover:text-slate-800 px-2 py-1 cursor-pointer"
                  >
                    <X size={15} />
                    <span>Clear</span>
                  </button>
                )}
              </div>
              <p className="text-[14px] font-semibold text-slate-500">
                Showing {filtered.length} of {PROCUREMENT_SERVICES.length} industrial divisions
              </p>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-14 px-6 bg-white rounded-3xl border border-slate-200 max-w-xl mx-auto">
              <Package size={44} className="mx-auto text-slate-400 mb-3" />
              <h3 className="text-[20px] font-black text-slate-900 mb-2">
                No Procurement Division Found
              </h3>
              <p className="text-[15px] text-slate-600 mb-5">
                No division matched &ldquo;{searchQuery}&rdquo;. Try another keyword like CNC, Rebar, EPC, Cranes, or Spares.
              </p>
              <button
                onClick={() => setSearchQuery("")}
                className="mp-btn px-6 py-2.5 rounded-xl text-[14.5px] font-extrabold uppercase tracking-wide text-white bg-[#1B365D] cursor-pointer"
              >
                Reset Search
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((svc) => {
                const Icon = svc.icon;
                return (
                  <div
                    key={svc.id}
                    id={svc.id}
                    className="mp-card-hover scroll-mt-24 rounded-2xl border overflow-hidden flex flex-col justify-between bg-white shadow-xs group"
                    style={{ borderColor: theme.border }}
                  >
                    <div>
                      <div className="relative w-full h-56 bg-slate-100 overflow-hidden">
                        <Image
                          src={svc.image}
                          alt={svc.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover mp-img-zoom"
                        />
                        <div className="absolute top-3 left-3">
                          <span
                            className="text-[13px] font-extrabold uppercase tracking-wide px-3 py-1 rounded-full bg-white/95 border shadow-sm text-[#1B365D]"
                            style={{ borderColor: theme.border }}
                          >
                            {svc.tag}
                          </span>
                        </div>
                      </div>

                      <div className="p-6">
                        <div className="flex items-start gap-3 mb-2.5">
                          <div
                            className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                            style={{ backgroundColor: `${theme.navy}12` }}
                          >
                            <Icon size={21} style={{ color: theme.navy }} />
                          </div>
                          <h3
                            className="text-[19px] sm:text-[20px] font-black leading-snug"
                            style={{ color: theme.navyDark }}
                          >
                            {svc.title}
                          </h3>
                        </div>

                        <p className="text-[13.5px] font-extrabold uppercase tracking-wide mb-2.5 text-[#16A34A]">
                          {svc.subtitle}
                        </p>

                        <p
                          className="text-[15px] font-medium leading-relaxed mb-5"
                          style={{ color: theme.textMuted }}
                        >
                          {svc.desc}
                        </p>

                        <div
                          className="space-y-2.5 pt-4 border-t"
                          style={{ borderColor: theme.border }}
                        >
                          <p
                            className="text-[13.5px] font-extrabold uppercase tracking-wide"
                            style={{ color: theme.navyDark }}
                          >
                            Division Specifications &amp; Standards:
                          </p>
                          {svc.deliverables.map((d) => (
                            <div key={d} className="flex items-start gap-2">
                              <CheckCircle2
                                size={16}
                                className="shrink-0 mt-0.5 text-[#16A34A]"
                              />
                              <span className="text-[14.5px] font-medium text-slate-700 leading-snug">
                                {d}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-0">
                      <Link
                        href={`/group-companies/max-pak-corrpration/contact?division=${encodeURIComponent(
                          svc.divisionParam
                        )}&topic=${encodeURIComponent(svc.title)}`}
                        className="mp-btn w-full py-3 rounded-xl border text-[14.5px] font-extrabold uppercase tracking-wide flex items-center justify-center gap-2 hover:bg-[#1B365D] hover:text-white hover:border-[#1B365D] transition-colors cursor-pointer"
                        style={{ borderColor: theme.border, color: theme.navyDark }}
                      >
                        <span>Inquire About This Division</span>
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

      <MaxPakCTABanner
        eyebrow="CERTIFIED INDUSTRIAL TRADING & COMMERCIAL SUPPLIES"
        title="Procure Certified Industrial Materials With Confidence"
        description="Speak with our senior procurement engineers to initiate bill of quantities (BOQ) review, mill test certifications, and scheduled batch shipments."
      />

      <MaxPakFooter />
    </main>
  );
}
