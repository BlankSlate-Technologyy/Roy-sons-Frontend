"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  ArrowRight,
  Phone,
  Search,
  X,
  Building2,
} from "lucide-react";
import {
  theme,
  NeomCityNavbar,
  NeomCityFooter,
  SectionLabel,
} from "../components/NeomCityShared";
import { SECTOR_SOLUTIONS, SOLUTION_CATEGORIES } from "../neom-city-data";

export default function NeomCitySolutionsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = SECTOR_SOLUTIONS.filter((p) => {
    const matchesCategory =
      selectedCategory === "All" || p.tag === selectedCategory;
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !query ||
      p.title.toLowerCase().includes(query) ||
      p.desc.toLowerCase().includes(query) ||
      p.tag.toLowerCase().includes(query) ||
      p.metric.toLowerCase().includes(query) ||
      (p.specs || []).some((s) => s.toLowerCase().includes(query));
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-white text-[#334155] font-sans antialiased overflow-x-hidden">
      <NeomCityNavbar />

      {/* Split Hero Section */}
      <section
        className="relative py-10 sm:py-12 px-4 sm:px-6 lg:px-8 border-b bg-white"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <SectionLabel>Urban Sectors &amp; Turnkey Packages</SectionLabel>

              <h1
                className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight uppercase mb-4"
                style={{ color: theme.navyDark }}
              >
                Smart City Solutions &amp;{" "}
                <span style={{ color: theme.teal }}>Sector Packages</span>
              </h1>

              <p className="text-[15.5px] sm:text-lg font-medium leading-relaxed mb-6 text-slate-600">
                Delivering turnkey master planning, commercial financial hubs, Special Economic Zones (SEZs), sustainable eco-communities, autonomous transit networks, and clean microgrid platforms.
              </p>

              {/* Prominent Live Search */}
              <div className="relative max-w-xl">
                <Search
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  placeholder="Search solutions (e.g. Megacities, Financial, SEZ, Eco, Mobility, Microgrid)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-11 py-3.5 rounded-xl border text-[15px] font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#008080]/30 focus:border-[#008080] bg-white shadow-xs"
                  style={{ borderColor: theme.border }}
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
                  >
                    <X size={17} />
                  </button>
                )}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div
                className="relative w-full h-[300px] sm:h-[340px] rounded-3xl overflow-hidden shadow-xl border group bg-slate-50"
                style={{ borderColor: theme.border }}
              >
                <Image
                  src="/images/walton/hero_transportation.jpg"
                  alt="Neom City Metropolitan Smart Mobility and District Sectors"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05172A]/85 via-transparent to-transparent flex items-end p-5">
                  <div
                    className="bg-white/95 backdrop-blur-md rounded-2xl p-4 border shadow-lg w-full"
                    style={{ borderColor: theme.border }}
                  >
                    <p
                      className="text-[12.5px] font-black uppercase tracking-wider mb-1"
                      style={{ color: theme.teal }}
                    >
                      6 Turnkey Urban Sectors
                    </p>
                    <p
                      className="text-[15px] font-bold"
                      style={{ color: theme.navyDark }}
                    >
                      LEED Platinum Master Concessions &amp; Smart Grids
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter Pills with Live Counts */}
      <section
        className="py-4 px-4 sm:px-6 lg:px-8 border-b bg-white sticky top-[64px] z-30 shadow-2xs"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {SOLUTION_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              const count =
                cat === "All"
                  ? SECTOR_SOLUTIONS.length
                  : SECTOR_SOLUTIONS.filter((s) => s.tag === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-[13px] font-extrabold uppercase tracking-wide whitespace-nowrap transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                    active
                      ? "bg-[#0A2540] text-white shadow-sm"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[12px] font-black ${
                      active
                        ? "bg-white/20 text-[#2DD4BF]"
                        : "bg-white text-slate-600"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
          <span className="text-[13.5px] font-bold text-slate-600 whitespace-nowrap">
            Showing {filtered.length} of {SECTOR_SOLUTIONS.length} packages
          </span>
        </div>
      </section>

      {/* Solutions Grid */}
      <section
        className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 border-b bg-[#F8FAFC]"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-7xl">
          {filtered.length === 0 ? (
            <div
              className="text-center py-14 px-6 bg-white rounded-2xl border"
              style={{ borderColor: theme.border }}
            >
              <Building2 className="mx-auto text-slate-300 mb-3" size={44} />
              <h3 className="text-xl font-black text-[#05172A] mb-2">
                No sector packages matched your search
              </h3>
              <p className="text-[15px] text-slate-600 mb-5">
                Try clearing your keywords or switching back to all sector packages.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="px-6 py-3 rounded-xl text-[14px] font-extrabold uppercase bg-[#0A2540] text-white hover:bg-[#008080] cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((sol) => (
                <div
                  key={sol.id}
                  id={sol.id}
                  className="scroll-mt-32 neom-card-hover rounded-2xl border overflow-hidden flex flex-col justify-between bg-white shadow-xs"
                  style={{ borderColor: theme.border }}
                >
                  <div>
                    <div className="relative w-full h-52 bg-slate-100 overflow-hidden group">
                      <Image
                        src={sol.image}
                        alt={sol.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#05172A]/85 via-transparent to-transparent" />
                      <div className="absolute top-3.5 left-3.5">
                        <span
                          className="text-[12px] font-black uppercase tracking-wider px-3 py-1 rounded-full bg-white/95 border shadow-sm text-[#0A2540]"
                          style={{ borderColor: theme.border }}
                        >
                          {sol.tag}
                        </span>
                      </div>
                      <div className="absolute bottom-3 left-4 right-4">
                        <span className="text-[13px] font-extrabold text-[#2DD4BF]">
                          {sol.metric}
                        </span>
                      </div>
                    </div>

                    <div className="p-6">
                      <h2
                        className="text-xl font-black mb-2.5 leading-snug"
                        style={{ color: theme.navyDark }}
                      >
                        {sol.title}
                      </h2>

                      <p className="text-[14.5px] font-medium leading-relaxed mb-5 text-slate-600">
                        {sol.desc}
                      </p>

                      <div
                        className="space-y-2.5 pt-4 border-t"
                        style={{ borderColor: theme.border }}
                      >
                        <p
                          className="text-[13px] font-extrabold uppercase tracking-wider"
                          style={{ color: theme.navyDark }}
                        >
                          Technical Specifications &amp; Scope:
                        </p>
                        {sol.specs.map((s) => (
                          <div key={s} className="flex items-start gap-2">
                            <CheckCircle2
                              size={15}
                              className="flex-shrink-0 mt-0.5 text-[#008080]"
                            />
                            <span className="text-[14px] font-medium text-slate-700 leading-snug">
                              {s}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-6 pb-6">
                    <Link
                      href="/group-companies/neom-city/contact"
                      className="w-full py-3 rounded-xl border text-[13.5px] font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#0A2540] hover:text-white transition-colors cursor-pointer"
                      style={{
                        borderColor: theme.border,
                        color: theme.navyDark,
                      }}
                    >
                      <span>Request Solution Scope &amp; TOR</span>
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
      <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-3xl p-7 sm:p-10 flex flex-col lg:flex-row gap-6 items-center justify-between shadow-lg bg-[#0A2540] text-white">
            <div>
              <span className="text-[12.5px] font-black uppercase tracking-widest block mb-2 text-[#2DD4BF]">
                MUNICIPAL AUTHORITIES &amp; REAL ESTATE DEVELOPERS
              </span>
              <h2 className="text-2xl sm:text-3xl font-black mb-2 text-white">
                Initiate Your Urban Development Feasibility
              </h2>
              <p className="text-[15px] font-medium max-w-xl text-slate-200 leading-relaxed">
                We provide demographic modeling, traffic flow simulations, geotechnical surveys, and PPP concession structures for government agencies and institutional investors.
              </p>
            </div>

            <div className="flex flex-wrap gap-3.5 flex-shrink-0 w-full lg:w-auto">
              <Link
                href="/group-companies/neom-city/contact"
                className="flex-1 lg:flex-none justify-center px-6 py-3.5 rounded-xl text-[14.5px] font-bold text-white bg-[#008080] hover:bg-[#0D9488] flex items-center gap-2 transition-all shadow-md cursor-pointer"
              >
                <span>Request Planning Scoping</span>
                <ArrowRight size={16} />
              </Link>
              <a
                href="tel:00924238924737"
                className="flex-1 lg:flex-none justify-center px-6 py-3.5 rounded-xl text-[14.5px] font-bold border border-white/35 text-white hover:bg-white/10 flex items-center gap-2 transition-all cursor-pointer"
              >
                <Phone size={16} />
                <span>0092-42-38924737</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <NeomCityFooter />
    </main>
  );
}
