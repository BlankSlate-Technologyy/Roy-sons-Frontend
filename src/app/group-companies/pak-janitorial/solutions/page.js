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
import { HEALTHCARE_SOLUTIONS } from "../pak-medical-data";

const CATEGORIES = [
  "All",
  "Operating Theatre Solutions",
  "Clean Room Systems",
  "Medical Gas Systems",
  "HVAC & Air Handling",
  "Hospital Engineering Systems",
  "Sterile Processing Solutions",
  "Critical Care Infrastructure",
];

export default function PakMedicalSolutionsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const q = searchQuery.trim().toLowerCase();
  const filteredSolutions = HEALTHCARE_SOLUTIONS.filter((item) => {
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.desc.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-white text-[#1E2A3A] font-sans antialiased overflow-x-hidden">
      <PakMedicalNavbar />

      {/* 1. SOLUTIONS HERO BANNER */}
      <section className="relative py-10 sm:py-12 px-4 sm:px-6 lg:px-8 border-b border-[#D2E4F5] bg-[#F4F8FD]">
        <div className="mx-auto max-w-screen-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <SectionLabel>Engineered Healthcare Equipment &amp; Packages</SectionLabel>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.12] uppercase text-[#0A2540] mb-4">
                COMPLETE HEALTHCARE <span className="text-[#1A4FA0]">ENGINEERING SOLUTIONS</span>
              </h1>
              <p className="text-[16px] sm:text-[17.5px] font-medium leading-relaxed" style={{ color: theme.textMuted }}>
                Engineered for critical hospital environments, ISO clean rooms, and surgical theatres. Every system is built to international standards with verified clinical uptime.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="relative w-full h-64 sm:h-72 rounded-3xl overflow-hidden border border-[#D2E4F5] shadow-lg bg-white">
                <Image
                  src="/images/roys/services/healthcare-technologies.jpg"
                  alt="Integrated Diagnostic MRI and CT Clinical Command Suite"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 500px"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540]/85 via-transparent to-transparent flex items-end p-5">
                  <span className="text-[13.5px] font-extrabold text-white uppercase tracking-wider">
                    ISO 14644 · HTM 02 to 01 · IEC 60601 Certified Packages
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CATEGORY PILLS & SEARCH FILTER */}
      <section className="py-5 px-4 sm:px-6 lg:px-8 border-b border-[#D2E4F5] bg-white">
        <div className="mx-auto max-w-screen-xl">
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                const count =
                  cat === "All"
                    ? HEALTHCARE_SOLUTIONS.length
                    : HEALTHCARE_SOLUTIONS.filter((s) => s.category === cat).length;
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
                placeholder="Search solutions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-[#D2E4F5] text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#1A4FA0] bg-[#F4F8FD]/50 text-[#0A2540] transition-colors"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. SOLUTIONS PRODUCT CARDS (7 Unique Verified Visuals) */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 border-b border-[#D2E4F5] bg-[#F4F8FD]">
        <div className="mx-auto max-w-screen-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSolutions.map((item) => (
              <div
                key={item.id}
                className="pakmed-card-hover rounded-3xl border border-[#D2E4F5] bg-white overflow-hidden flex flex-col group shadow-xs"
              >
                <div className="relative w-full h-56 overflow-hidden bg-slate-100">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                    <span className="bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-[12.5px] font-extrabold uppercase tracking-wider text-[#0D7C85] border border-[#D2E4F5] shadow-xs">
                      {item.category}
                    </span>
                    {item.isFeatured && (
                      <span className="bg-[#1A4FA0] text-white px-2.5 py-1 rounded-full text-[12px] font-extrabold uppercase tracking-wider shadow-xs">
                        Featured
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-grow justify-between">
                  <div>
                    <h3 className="text-[19px] font-black uppercase tracking-tight text-[#0A2540] mb-2.5 group-hover:text-[#1A4FA0] transition-colors leading-snug">
                      {item.name}
                    </h3>
                    <p className="text-[14.5px] sm:text-[15px] font-medium leading-relaxed mb-4" style={{ color: theme.textMuted }}>
                      {item.desc}
                    </p>

                    <div className="border-t border-[#D2E4F5] pt-4 space-y-2 mb-5">
                      {item.specs.map((s) => (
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
                    <span>Request Technical Datasheet</span>
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {filteredSolutions.length === 0 && (
            <div className="text-center py-12 bg-white rounded-3xl border border-[#D2E4F5]">
              <p className="text-[16px] font-bold text-[#0A2540]">
                No medical engineering solutions match your search.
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

      {/* 4. CONSULTATION CALL TO ACTION */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-screen-xl">
          <div className="rounded-3xl p-7 sm:p-10 bg-[#0A2540] text-white shadow-xl border border-[#38BDF8]/30 flex flex-col lg:flex-row items-center justify-between gap-7">
            <div className="max-w-2xl">
              <SectionHeading dark className="mb-2">
                CUSTOM HEALTHCARE INFRASTRUCTURE PACKAGES
              </SectionHeading>
              <p className="text-[#DCEAF8] text-[15.5px] font-medium">
                Need customized dimensions, CAD drafting, or technical equipment integration for your hospital project?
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
