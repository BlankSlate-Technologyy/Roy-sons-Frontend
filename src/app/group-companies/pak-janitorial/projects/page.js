"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, ArrowRight, Search, Check } from "lucide-react";
import {
  theme,
  PakMedicalNavbar,
  PakMedicalFooter,
  SectionLabel,
  SectionHeading,
} from "../components/PakMedicalShared";

const CATEGORIES = [
  "All",
  "Modular Operation Theatres",
  "ISO Clean Rooms",
  "Medical Gas Pipeline (MGPS)",
  "Hospital HVAC & Isolation",
  "Critical Care ICUs",
];

const SIGNATURE_PROJECTS = [
  {
    id: "cancer-hospital-mot",
    name: "Tertiary Oncology Teaching Hospital Modular OTs",
    category: "Modular Operation Theatres",
    location: "Johar Town, Lahore, Punjab",
    status: "Operational · 6 Modular Surgical Suites",
    desc: "Complete turnkey design and installation of 6 world class modular operation theatres featuring antimicrobial HPL wall systems, laminar airflow ceiling plenums, and digital surgeon control consoles.",
    specs: [
      "Scope: 6 Modular Operation Theatres",
      "Air Quality: ISO Class 5 Cleanliness",
      "Features: Articulated Dual Arm Surgical Pendants",
    ],
    image: "/images/pakmedical/service_infrastructure.jpg",
  },
  {
    id: "vaccine-gmp-cleanrooms",
    name: "National Institute of Health Vaccine GMP Clean Rooms",
    category: "ISO Clean Rooms",
    location: "Chak Shahzad, Islamabad Capital Territory",
    status: "Validated · ISO Class 5 / GMP Grade A B",
    desc: "Construction and qualification of specialized vaccine production cleanroom suites with sterile filling rooms, dynamic pass boxes, and automated cascading pressure differential airlocks.",
    specs: [
      "Area: 12,000 Sq Ft GMP Cleanroom Space",
      "Standard: WHO GMP & PIC/S Validated",
      "Airlocks: Interlocking High Velocity Decon Showers",
    ],
    image: "/biomax_quality_lab.jpg",
  },
  {
    id: "cardiology-mgps",
    name: "Provincial Institute of Cardiology Central MGPS",
    category: "Medical Gas Pipeline (MGPS)",
    location: "Jail Road, Lahore, Punjab",
    status: "Active 24/7 to 450 Bed Medical Gas Network",
    desc: "Turnkey replacement and expansion of the hospital wide medical gas pipeline network serving emergency, coronary care units, and 8 cardiac surgical theatres with zero clinical downtime.",
    specs: [
      "Network: 450 Medical Bed Gas Outlets",
      "Plant: Duplex 5,000L Cryogenic Oxygen VIE",
      "Code: Full HTM 02 to 01 Certification",
    ],
    image: "/images/roys/hospital_diagnostic_suite.jpg",
  },
  {
    id: "military-hospital-icu",
    name: "Combined Military Hospital Trauma & Critical Care ICU",
    category: "Critical Care ICUs",
    location: "Rawalpindi & Lahore Cantonment",
    status: "Commissioned · 60 Bed Multi Disciplinary ICU",
    desc: "Engineering high dependency critical care environments complete with heavy duty ceiling suspended medical supply pendants, medical architectural trunking, and positive isolation cubicles.",
    specs: [
      "Capacity: 60 High Dependency ICU Beds",
      "Electrical: Isolated Power Systems (IPS) with LIM",
      "Integration: Touchless Hermetic Clean Doors",
    ],
    image: "/biomax_hero_slide_2.jpg",
  },
  {
    id: "indus-hvac-isolation",
    name: "Metropolitan Healthcare Complex HVAC & Airborne Isolation Wards",
    category: "Hospital HVAC & Isolation",
    location: "Korangi & Karachi Coastal Healthcare District",
    status: "Operational · 28 Negative Pressure Suites",
    desc: "Precision engineering of negative pressure biocontainment infection isolation wards with dedicated 100% exhaust HEPA filtration and automated airflow balancing.",
    specs: [
      "Suites: 28 Negative Pressure Airborne Rooms",
      "Filtration: Safe Change Bag In/Bag Out H14 HEPA",
      "Air Changes: 14+ Air Changes per Hour (ACH)",
    ],
    image: "/images/pakmedical/project_indus_hvac.jpg",
  },
  {
    id: "teaching-hospital-epc",
    name: "500 Bed Tertiary Teaching Hospital Turnkey Medical MEP",
    category: "Modular Operation Theatres",
    location: "Multan, South Punjab",
    status: "Completed · Turnkey EPC Medical Facility",
    desc: "End to end medical MEP engineering covering central medical gas generation plants, 12 modular surgical theaters, central CSSD, and clean water loop distribution.",
    specs: [
      "Capacity: 500 Inpatient Hospital Beds",
      "Surgical: 12 Modular Operation Theatres",
      "Turnkey: Concept, Civil MEP, Commissioning",
    ],
    image: "/images/roys/services/laboratory-solutions.jpg",
  },
];

export default function PakMedicalProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const q = searchQuery.trim().toLowerCase();
  const filteredProjects = SIGNATURE_PROJECTS.filter((p) => {
    const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
    const matchesSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.location.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-white text-[#1E2A3A] font-sans antialiased overflow-x-hidden">
      <PakMedicalNavbar />

      {/* 1. PROJECTS HERO BANNER */}
      <section className="relative py-10 sm:py-12 px-4 sm:px-6 lg:px-8 border-b border-[#D2E4F5] bg-[#F4F8FD]">
        <div className="mx-auto max-w-screen-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <SectionLabel>Verified Clinical Case Studies</SectionLabel>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.12] uppercase text-[#0A2540] mb-4">
                ENGINEERING HEALTHCARE. <span className="text-[#1A4FA0]">DELIVERING IMPACT.</span>
              </h1>
              <p className="text-[16px] sm:text-[17.5px] font-medium leading-relaxed" style={{ color: theme.textMuted }}>
                Explore our landmark hospital infrastructure, modular surgical suites, ISO clean rooms, and medical gas pipeline projects delivered across Pakistan.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="relative w-full h-64 sm:h-72 rounded-3xl overflow-hidden border border-[#D2E4F5] shadow-lg bg-white">
                <Image
                  src="/pakmedical-about.png"
                  alt="Modern Hospital Complex Exterior Delivered by Pakistan Medical Supplies"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 500px"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540]/85 via-transparent to-transparent flex items-end p-5">
                  <span className="text-[13.5px] font-extrabold text-white uppercase tracking-wider">
                    300+ Medical Projects · 150+ Hospital Facilities Delivered
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FILTERS & SEARCH */}
      <section className="py-5 px-4 sm:px-6 lg:px-8 border-b border-[#D2E4F5] bg-white">
        <div className="mx-auto max-w-screen-xl">
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                const count =
                  cat === "All"
                    ? SIGNATURE_PROJECTS.length
                    : SIGNATURE_PROJECTS.filter((p) => p.category === cat).length;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-2 rounded-xl text-[13.5px] font-extrabold transition-all cursor-pointer flex items-center gap-2 ${
                      active
                        ? "bg-[#1A4FA0] text-white shadow-sm"
                        : "bg-[#F4F8FD] text-[#0A2540] border border-[#D2E4F5] hover:border-[#1A4FA0]"
                    }`}
                  >
                    <span>{cat}</span>
                    <span
                      className={`text-[12px] px-2 py-0.5 rounded-full ${
                        active ? "bg-white/20 text-white" : "bg-white text-[#0A2540]"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search projects or cities..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-[#D2E4F5] text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#1A4FA0] bg-[#F4F8FD]/50 text-[#0A2540] transition-colors"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. PROJECT CARDS (6 Unique Verified Visuals) */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 border-b border-[#D2E4F5] bg-[#F4F8FD]">
        <div className="mx-auto max-w-screen-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((p) => (
              <div
                key={p.id}
                className="pakmed-card-hover rounded-3xl border border-[#D2E4F5] bg-white overflow-hidden flex flex-col group shadow-xs"
              >
                <div className="relative w-full h-56 overflow-hidden bg-slate-100">
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                    <span className="bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-[12px] font-extrabold uppercase tracking-wider text-[#0D7C85] border border-[#D2E4F5] shadow-xs">
                      {p.category}
                    </span>
                    <span className="text-[12px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-emerald-600 text-white shadow-xs">
                      Verified
                    </span>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-grow justify-between">
                  <div>
                    <h3 className="text-[19px] font-black uppercase tracking-tight text-[#0A2540] mb-2 group-hover:text-[#1A4FA0] transition-colors leading-snug">
                      {p.name}
                    </h3>

                    <div className="flex items-center gap-1.5 text-[14px] text-[#0D7C85] font-bold mb-3">
                      <MapPin size={15} className="text-[#1A4FA0] shrink-0" />
                      <span>{p.location}</span>
                    </div>

                    <p className="text-[14.5px] sm:text-[15px] font-medium leading-relaxed mb-4" style={{ color: theme.textMuted }}>
                      {p.desc}
                    </p>

                    <div className="border-t border-[#D2E4F5] pt-4 space-y-2 mb-5">
                      {p.specs.map((s) => (
                        <div key={s} className="flex items-start gap-2 text-[14px] text-[#1E2A3A] font-medium leading-snug">
                          <Check size={16} className="text-[#0D7C85] flex-shrink-0 mt-0.5" />
                          <span>{s}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Link
                    href="/group-companies/pak-janitorial/contact"
                    className="inline-flex items-center gap-2 text-[14px] font-extrabold uppercase tracking-wider text-[#1A4FA0] hover:text-[#0E3570] group-hover:translate-x-1 transition-all"
                  >
                    <span>Request Case Study &amp; Specs</span>
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-12 bg-white rounded-3xl border border-[#D2E4F5]">
              <p className="text-[16px] font-bold text-[#0A2540]">
                No projects match your search criteria.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="mt-4 px-5 py-2.5 rounded-xl text-[14px] font-extrabold text-white bg-[#1A4FA0] hover:bg-[#0E3570] cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 4. CONSULTATION CALL TO ACTION */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-screen-xl">
          <div className="rounded-3xl p-7 sm:p-10 bg-[#0A2540] text-white shadow-xl border border-[#38BDF8]/30 flex flex-col lg:flex-row items-center justify-between gap-7">
            <div className="max-w-2xl">
              <SectionHeading dark className="mb-2">
                PLANNING A HOSPITAL INFRASTRUCTURE PROJECT?
              </SectionHeading>
              <p className="text-[#DCEAF8] text-[15.5px] font-medium">
                Our engineering teams prepare full PC-1, BOQs, CAD drawings, and technical specifications for healthcare facility tenders nationwide.
              </p>
            </div>
            <Link
              href="/group-companies/pak-janitorial/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-[15px] font-extrabold text-[#0A2540] bg-white hover:bg-[#F4F8FD] transition-all cursor-pointer shrink-0"
            >
              <span>Consult Bio Engineer</span>
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <PakMedicalFooter />
    </main>
  );
}
