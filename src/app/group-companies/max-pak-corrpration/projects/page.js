"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  CheckCircle2,
  ArrowRight,
  Search,
  X,
  ClipboardList,
} from "lucide-react";
import {
  theme,
  MaxPakNavbar,
  MaxPakFooter,
  MaxPakCTABanner,
  SectionLabel,
} from "../components/MaxPakShared";

const CATEGORIES = [
  "All",
  "Power & Energy",
  "Marine & Ports",
  "Highway & Infrastructure",
  "Oil & Gas Petrochemical",
  "Automotive & Manufacturing",
  "Chemical & Processing",
];

const SIGNATURE_PROJECTS = [
  {
    name: "1,200 MW Combined Cycle Power Plant Equipment Package",
    category: "Power & Energy",
    location: "Delivery: Haveli Bahadur Shah & Balloki Megawatt Power Complex",
    status: "Completed · Turnkey Switchgear & High Pressure Pumps Supplied",
    desc: "Complete procurement and site delivery of 132kV gas insulated switchgear, high pressure multistage boiler feed pumps, and 12,000 metric tons of structural steel framing.",
    specs: [
      "Equipment: 132kV GIS Switchgear & 50 MVA Power Transformers",
      "Structural: 12,000 Metric Tons ASTM Structural Steel Framing",
      "Reliability: Zero Lost Time Incidents During 18 Month Deployment",
    ],
    image: "/maxpak/proj_power_plant.jpg",
    tag: "Power Plant Supply",
  },
  {
    name: "CPEC Gwadar Deepwater Port Cranes & Structural Steel",
    category: "Marine & Ports",
    location: "Delivery: Port Terminal & Free Zone Infrastructure, Gwadar",
    status: "Completed · Heavy Marine Gantry Steel & Linepipe Delivered",
    desc: "Supplying marine grade epoxy coated structural columns, heavy container crane track rails, and API-5L Grade B carbon steel fuel linepipes for port expansion.",
    specs: [
      "Structural: 8,500 Tons Heavy Maritime Grade Steel Profiles",
      "Coating: Marine Splash Zone Anti Corrosion Barrier Epoxies",
      "Inspection: 100% Ultrasonic & Radiographic NDT Weld Verification",
    ],
    image: "/maxpak/proj_gwadar_port.jpg",
    tag: "Port Infrastructure",
  },
  {
    name: "National Motorway M-5 Infrastructure Rebar & Cement",
    category: "Highway & Infrastructure",
    location: "Delivery: Sukkur Multan Motorway Trans Regional Highway Corridor",
    status: "Completed · 50,000 Metric Tons ASTM Grade 60 Rebar Supplied",
    desc: "Continuous scheduled delivery of 50,000 tons ASTM A615 Grade 60 deformed rebar, bridge expansion joints, and high early strength Portland cement.",
    specs: [
      "Volume: 50,000 Metric Tons Deformed Steel Rebar (Grade 60)",
      "Logistics: Daily Scheduled Multi Axle Fleet Drops Over 392 km",
      "Quality: Verified by National Highway Authority (NHA) Materials Lab",
    ],
    image: "/maxpak/proj_motorway_bridge.jpg",
    tag: "Highway Rebar",
  },
  {
    name: "Hydrocracker Oil Refinery High Pressure Valves & Pipes",
    category: "Oil & Gas Petrochemical",
    location: "Delivery: Coastal Oil Refining & Processing Complex, Karachi",
    status: "Completed · API-5L X65 Heavy Wall Linepipe Package",
    desc: "Procurement of API-5L Grade X65 seamless high temperature linepipes, Class 2500 forged steel motor operated valves, and stainless steel heat exchanger tubes.",
    specs: [
      "Piping: 45 Kilometers API-5L Seamless Heavy Wall Linepipe",
      "Valves: ANSI Class 1500 & 2500 Motor Actuated Gate & Globe Valves",
      "Certifications: 3.1 Mill Test Certificates & DataFlow Inspection",
    ],
    image: "/maxpak/proj_hydrocracker_refinery.jpg",
    tag: "Refinery Piping",
  },
  {
    name: "Automated Automotive Assembly Machinery & Robot Cells",
    category: "Automotive & Manufacturing",
    location: "Delivery: Port Qasim Automotive Industrial Zone, Karachi",
    status: "Completed · 5 Axis Stamping & Robotic Welding Fitout",
    desc: "Turnkey delivery, rigging, and installation supervision of 5 axis hydraulic stamping press lines, 24 robotic spot welding cells, and overhead chain conveyor systems.",
    specs: [
      "Machinery: 2,000 Ton Hydraulic Stamping Press & 24 Robotic Cells",
      "Automation: Integrated Siemens PLC & SCADA Process Synchronization",
      "Commissioning: 100% On Time Production Ramp Up Verification",
    ],
    image: "/maxpak/proj_automotive_robots.jpg",
    tag: "Automotive Plant",
  },
  {
    name: "Mega Chemical Plant Air Compressors & Stainless Vessels",
    category: "Chemical & Processing",
    location: "Delivery: Sundar Industrial Estate Chemical Complex, Lahore",
    status: "Active Execution · Complete Utility Plant Supply",
    desc: "Supply of 350 kW VFD oil free rotary screw compressor systems, refrigerated air dryers, stainless steel 316L chemical reaction tanks, and flame proof motors.",
    specs: [
      "Air Plant: 4 x 350 kW High Efficiency Oil Free Screw Compressors",
      "Vessels: 12 x 50,000 Liter Stainless Steel 316L Chemical Reactors",
      "Safety: ATEX / IECEx Certified Explosion Proof Electrical Switchgear",
    ],
    image: "/maxpak/proj_chemical_plant.jpg",
    tag: "Chemical Plant Supply",
  },
];

export default function MaxPakProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SIGNATURE_PROJECTS.filter((p) => {
      const matchesCategory =
        selectedCategory === "All" || p.category === selectedCategory;
      if (!q) return matchesCategory;
      const matchesSearch =
        p.name.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tag.toLowerCase().includes(q) ||
        p.specs.some((s) => s.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <main className="min-h-screen bg-white text-[#334155] font-sans antialiased overflow-x-hidden">
      <MaxPakNavbar />

      {/* Hero Section */}
      <section
        className="relative py-10 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8 border-b bg-gradient-to-b from-[#F8FAFC] to-white"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="text-center max-w-3xl mx-auto">
            <SectionLabel center>Landmark Industrial Deployments</SectionLabel>

            <h1
              className="text-[32px] sm:text-[42px] lg:text-[48px] font-black tracking-tight leading-[1.12] uppercase mb-4"
              style={{ color: theme.navyDark }}
            >
              Signature Procurement Projects &amp;{" "}
              <span style={{ color: theme.green }}>Case Studies</span>
            </h1>

            <p
              className="text-[16px] sm:text-[18px] font-medium leading-relaxed mb-7"
              style={{ color: theme.textMuted }}
            >
              Explore our landmark industrial achievements across 1,200 MW combined cycle power plants, CPEC deepwater ports, national motorway structural rebar, and automated automotive manufacturing assembly lines.
            </p>

            {/* Enhanced Live Search */}
            <div className="flex flex-col items-center gap-2">
              <div className="relative w-full max-w-xl">
                <Search
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  placeholder="Search case studies by name, sector, specification, or city..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-20 py-3.5 rounded-xl border text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#1B365D] transition-all bg-white shadow-xs"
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
                Showing {filtered.length} of {SIGNATURE_PROJECTS.length} landmark deployments
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter Pills */}
      <section
        className="py-4 px-4 sm:px-6 lg:px-8 border-b bg-[#F8FAFC]"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="flex items-center gap-2.5 overflow-x-auto pb-1 scrollbar-none">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`mp-filter-pill px-4 py-2 rounded-xl text-[13.5px] font-extrabold uppercase tracking-wide whitespace-nowrap transition-all duration-200 cursor-pointer ${
                    active
                      ? "bg-[#1B365D] text-white shadow-sm"
                      : "bg-white border text-slate-700 hover:border-[#1B365D]"
                  }`}
                  style={{ borderColor: active ? theme.navy : theme.border }}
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
        className="py-10 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8 border-b bg-white"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          {filtered.length === 0 ? (
            <div className="text-center py-14 px-6 bg-[#F8FAFC] rounded-3xl border border-slate-200 max-w-xl mx-auto">
              <ClipboardList size={44} className="mx-auto text-slate-400 mb-3" />
              <h3 className="text-[20px] font-black text-slate-900 mb-2">
                No Matching Case Studies Found
              </h3>
              <p className="text-[15.5px] text-slate-600 mb-5">
                No project matched &ldquo;{searchQuery}&rdquo; in {selectedCategory}. Reset filters to browse all landmark deployments.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="mp-btn px-6 py-2.5 rounded-xl text-[14.5px] font-extrabold uppercase tracking-wide text-white bg-[#1B365D] cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((proj) => (
                <div
                  key={proj.name}
                  className="mp-card-hover rounded-2xl border overflow-hidden flex flex-col justify-between bg-white shadow-xs group"
                  style={{ borderColor: theme.border }}
                >
                  <div>
                    <div className="relative w-full h-56 bg-slate-100 overflow-hidden">
                      <Image
                        src={proj.image}
                        alt={proj.name}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover mp-img-zoom"
                      />
                      <div className="absolute top-3 left-3">
                        <span
                          className="text-[13px] font-extrabold uppercase tracking-wide px-3 py-1 rounded-full bg-white/95 border shadow-sm text-[#1B365D]"
                          style={{ borderColor: theme.border }}
                        >
                          {proj.tag}
                        </span>
                      </div>
                    </div>

                    <div className="p-6">
                      <h3
                        className="text-[19.5px] sm:text-[20.5px] font-black leading-snug mb-2.5"
                        style={{ color: theme.navyDark }}
                      >
                        {proj.name}
                      </h3>

                      <div className="flex items-start gap-2 text-[14px] font-semibold text-slate-600 mb-3">
                        <MapPin
                          size={16}
                          className="shrink-0 mt-0.5 text-[#1B365D]"
                        />
                        <span>{proj.location}</span>
                      </div>

                      <div className="mb-4">
                        <span className="inline-block text-[13px] font-extrabold uppercase px-3 py-1 rounded-lg bg-[#1B365D]/10 text-[#1B365D] leading-snug">
                          {proj.status}
                        </span>
                      </div>

                      <p
                        className="text-[15px] font-medium leading-relaxed mb-5"
                        style={{ color: theme.textMuted }}
                      >
                        {proj.desc}
                      </p>

                      <div
                        className="space-y-2.5 pt-4 border-t"
                        style={{ borderColor: theme.border }}
                      >
                        <p
                          className="text-[13.5px] font-extrabold uppercase tracking-wide"
                          style={{ color: theme.navyDark }}
                        >
                          Supply Deliverables &amp; Volume Metrics:
                        </p>
                        {proj.specs.map((s) => (
                          <div key={s} className="flex items-start gap-2">
                            <CheckCircle2
                              size={16}
                              className="shrink-0 mt-0.5 text-[#16A34A]"
                            />
                            <span className="text-[14.5px] font-medium text-slate-700 leading-snug">
                              {s}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-0">
                    <Link
                      href={`/group-companies/max-pak-corrpration/contact?topic=${encodeURIComponent(
                        `Case Study & MTC Logs: ${proj.name}`
                      )}`}
                      className="mp-btn w-full py-3 rounded-xl border text-[14px] font-extrabold uppercase tracking-wide flex items-center justify-center gap-2 hover:bg-[#1B365D] hover:text-white hover:border-[#1B365D] transition-colors cursor-pointer"
                      style={{ borderColor: theme.border, color: theme.navyDark }}
                    >
                      <span>Request Case Study &amp; MTC Logs</span>
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <MaxPakCTABanner
        eyebrow="NEED HEAVY INDUSTRIAL SOURCING FOR A MEGA DEVELOPMENT?"
        title="Partner With Pakistan's Foremost Industrial Trading Firm"
        description="From verified manufacturer mill test certificates and third party inspection to bonded freight clearance and guaranteed JIT deliveries."
        primaryLabel="Request Project Proposal"
      />

      <MaxPakFooter />
    </main>
  );
}
