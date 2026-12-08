"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Search, Check } from "lucide-react";
import {
  theme,
  PakMedicalNavbar,
  PakMedicalFooter,
  SectionLabel,
  SectionHeading,
} from "../components/PakMedicalShared";
import { MEDICAL_SERVICES } from "../pak-medical-data";

const CATEGORIES = [
  "All",
  "Hospital Engineering",
  "Clean Rooms",
  "Medical Gas Systems",
  "HVAC & Ventilation",
  "Hospital Infrastructure",
  "Healthcare Equipment",
];

export default function PakMedicalServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const q = searchQuery.trim().toLowerCase();
  const filteredServices = MEDICAL_SERVICES.filter((srv) => {
    const matchesCategory = selectedCategory === "All" || srv.category === selectedCategory;
    const matchesSearch =
      !q ||
      srv.title.toLowerCase().includes(q) ||
      srv.desc.toLowerCase().includes(q) ||
      srv.subtitle.toLowerCase().includes(q) ||
      srv.category.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-white text-[#1E2A3A] font-sans antialiased overflow-x-hidden">
      <PakMedicalNavbar />

      {/* 1. SERVICES HERO BANNER */}
      <section className="relative py-10 sm:py-12 px-4 sm:px-6 lg:px-8 border-b border-[#D2E4F5] bg-[#F4F8FD]">
        <div className="mx-auto max-w-screen-xl">
          <div className="max-w-3xl">
            <SectionLabel>Integrated Medical Engineering</SectionLabel>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.12] uppercase text-[#0A2540] mb-4">
              ENGINEERED FOR <span className="text-[#1A4FA0]">CRITICAL HEALTHCARE</span>
            </h1>
            <p className="text-[16px] sm:text-[17.5px] font-medium leading-relaxed" style={{ color: theme.textMuted }}>
              From hospital infrastructure to sterile environments and medical gas systems, we deliver integrated engineering solutions built around safety, reliability, and performance.
            </p>
          </div>
        </div>
      </section>

      {/* 2. SEARCH & FILTER CONTROLS */}
      <section className="py-5 px-4 sm:px-6 lg:px-8 border-b border-[#D2E4F5] bg-white">
        <div className="mx-auto max-w-screen-xl">
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                const count =
                  cat === "All"
                    ? MEDICAL_SERVICES.length
                    : MEDICAL_SERVICES.filter((s) => s.category === cat).length;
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

            <div className="relative w-full lg:w-80">
              <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search services (e.g. Clean Room, MGPS)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-[#D2E4F5] text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#1A4FA0] bg-[#F4F8FD]/50 text-[#0A2540] transition-colors"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. LARGE SERVICE CARDS */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 border-b border-[#D2E4F5] bg-[#F4F8FD]">
        <div className="mx-auto max-w-screen-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((srv) => (
              <div
                key={srv.id}
                id={srv.id}
                className="pakmed-card-hover rounded-3xl border border-[#D2E4F5] bg-white overflow-hidden flex flex-col group shadow-xs scroll-mt-24"
              >
                <div className="relative w-full h-56 overflow-hidden bg-slate-100">
                  <Image
                    src={srv.image}
                    alt={srv.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute top-3.5 left-3.5 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-[12.5px] font-extrabold uppercase tracking-wider text-[#0A2540] border border-[#D2E4F5] shadow-xs">
                    {srv.category}
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-grow justify-between">
                  <div>
                    <span className="text-[13px] font-extrabold text-[#0D7C85] uppercase tracking-wider block mb-1.5">
                      {srv.subtitle}
                    </span>
                    <h3 className="text-[19px] font-black uppercase tracking-tight text-[#0A2540] mb-2.5 group-hover:text-[#1A4FA0] transition-colors leading-snug">
                      {srv.title}
                    </h3>
                    <p className="text-[14.5px] sm:text-[15px] font-medium leading-relaxed mb-5" style={{ color: theme.textMuted }}>
                      {srv.desc}
                    </p>

                    <div className="border-t border-[#D2E4F5] pt-4 space-y-2 mb-5">
                      <p className="text-[13px] font-extrabold uppercase tracking-wider text-[#0A2540] mb-2">
                        Key Deliverables:
                      </p>
                      {srv.deliverables.map((d) => (
                        <div key={d} className="flex items-start gap-2 text-[14px] text-[#1E2A3A] font-medium leading-snug">
                          <Check size={16} className="text-[#0D7C85] flex-shrink-0 mt-0.5" />
                          <span>{d}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Link
                    href="/group-companies/pak-janitorial/contact"
                    className="inline-flex items-center gap-2 text-[14px] font-extrabold uppercase tracking-wider text-[#1A4FA0] hover:text-[#0E3570] group-hover:translate-x-1 transition-all"
                  >
                    <span>Request Engineering Proposal</span>
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {filteredServices.length === 0 && (
            <div className="text-center py-12 bg-white rounded-3xl border border-[#D2E4F5]">
              <p className="text-[16px] font-bold text-[#0A2540]">
                No medical engineering services match your search.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="mt-4 px-5 py-2.5 rounded-xl text-[14px] font-extrabold text-white bg-[#1A4FA0] hover:bg-[#0E3570] cursor-pointer"
              >
                Reset Search Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 4. CONSULTATION CTA */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-screen-xl">
          <div className="rounded-3xl p-7 sm:p-10 bg-[#0A2540] text-white shadow-xl border border-[#38BDF8]/30 flex flex-col lg:flex-row items-center justify-between gap-7">
            <div className="max-w-2xl">
              <SectionHeading dark className="mb-2">
                LET&apos;S BUILD BETTER HEALTHCARE ENVIRONMENTS
              </SectionHeading>
              <p className="text-[#DCEAF8] text-[15.5px] font-medium">
                Consult our principal hospital engineers to scope your clinical MEP, cleanroom, or medical gas pipeline requirements.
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
