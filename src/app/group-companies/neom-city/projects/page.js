"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Building2,
  MapPin,
  CheckCircle2,
  Search,
  Eye,
  X,
  ArrowRight,
} from "lucide-react";
import {
  theme,
  NeomCityNavbar,
  NeomCityFooter,
  SectionLabel,
  DevelopmentDetailModal,
  MasterplanInquiryModal,
} from "../components/NeomCityShared";
import {
  MASTER_DEVELOPMENTS,
  DEVELOPMENT_CATEGORIES,
} from "../neom-city-data";

export default function NeomCityProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeModalDev, setActiveModalDev] = useState(null);
  const [activeInquiryDev, setActiveInquiryDev] = useState(null);

  const getCategoryCount = (cat) => {
    if (cat === "All") return MASTER_DEVELOPMENTS.length;
    return MASTER_DEVELOPMENTS.filter((d) => d.category === cat).length;
  };

  const filtered = MASTER_DEVELOPMENTS.filter((p) => {
    const matchesCategory =
      selectedCategory === "All" || p.category === selectedCategory;
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !query ||
      p.name.toLowerCase().includes(query) ||
      p.zoning.toLowerCase().includes(query) ||
      p.location.toLowerCase().includes(query) ||
      p.totalArea.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query) ||
      p.status.toLowerCase().includes(query) ||
      (p.features || []).some((f) => f.toLowerCase().includes(query));
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-white text-[#334155] font-sans antialiased overflow-x-hidden">
      <NeomCityNavbar />

      {/* Split Hero Section */}
      <section
        className="relative py-10 sm:py-12 px-4 sm:px-6 lg:px-8 border-b bg-gradient-to-b from-slate-50 to-white"
        style={{ borderColor: theme.border }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <SectionLabel>Urban Master Concessions &amp; Deployments</SectionLabel>

              <h1
                className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight uppercase mb-4"
                style={{ color: theme.navyDark }}
              >
                Landmark Smart Developments &amp;{" "}
                <span style={{ color: theme.teal }}>Urban Megaprojects</span>
              </h1>

              <p className="text-[15.5px] sm:text-lg font-medium leading-relaxed mb-6 text-slate-600">
                Explore our portfolio of 12 smart city concessions, Grade A financial bays, Special Economic Zones (SEZs), clean energy microgrids, and zero carbon residential districts.
              </p>

              {/* Prominent Live Search */}
              <div className="relative max-w-xl">
                <Search
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  placeholder="Search developments by name, sector, zoning, status, or location..."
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
                  src="/images/walton/service_04_infrastructure.jpg"
                  alt="Neom City Metropolitan Arterial Corridor and Smart Infrastructure"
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
                      $14.5B+ Portfolio Value
                    </p>
                    <p
                      className="text-[15px] font-bold"
                      style={{ color: theme.navyDark }}
                    >
                      12 Active &amp; Delivered Smart City Concessions
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Category Filter Pills with Live Counts */}
      <section
        className="py-4 px-4 sm:px-6 lg:px-8 border-b bg-white sticky top-[64px] z-30 shadow-2xs"
        style={{ borderColor: theme.border }}
      >
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {DEVELOPMENT_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              const count = getCategoryCount(cat);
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
            Showing {filtered.length} of {MASTER_DEVELOPMENTS.length} developments
          </span>
        </div>
      </section>

      {/* Projects Grid */}
      <section
        className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 border-b bg-[#F8FAFC]"
        style={{ borderColor: theme.border }}
      >
        <div className="max-w-7xl mx-auto">
          {filtered.length === 0 ? (
            <div
              className="text-center py-14 px-6 bg-white rounded-2xl border"
              style={{ borderColor: theme.border }}
            >
              <Building2 className="mx-auto text-slate-300 mb-3" size={44} />
              <h3 className="text-xl font-black text-[#05172A] mb-2">
                No developments matched your search
              </h3>
              <p className="text-[15px] text-slate-600 mb-5">
                Try clearing your filters or searching with different urban sector keywords.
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
              {filtered.map((proj) => (
                <div
                  key={proj.id}
                  className="neom-card-hover rounded-2xl border overflow-hidden flex flex-col justify-between bg-white shadow-xs group"
                  style={{ borderColor: theme.border }}
                >
                  <div>
                    <div className="relative w-full h-56 bg-slate-100 overflow-hidden">
                      <Image
                        src={proj.image}
                        alt={proj.name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540]/90 via-[#0A2540]/20 to-transparent" />
                      <div className="absolute top-3.5 left-3.5">
                        <span
                          className="text-[12px] font-black uppercase tracking-wider px-3 py-1 rounded-full bg-white/95 border shadow-sm text-[#0A2540]"
                          style={{ borderColor: theme.border }}
                        >
                          {proj.category}
                        </span>
                      </div>
                      <div className="absolute bottom-3 left-4 right-4 text-white">
                        <p className="text-[13px] font-extrabold text-[#2DD4BF]">
                          {proj.totalArea} · {proj.investmentValue}
                        </p>
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="mb-2.5">
                        <span className="inline-block text-[12px] font-extrabold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                          {proj.status}
                        </span>
                      </div>

                      <h2 className="text-lg font-black leading-snug mb-2 text-[#0A2540]">
                        {proj.name}
                      </h2>

                      <div className="flex items-start gap-1.5 text-[14px] font-semibold text-slate-600 mb-3">
                        <MapPin
                          size={15}
                          className="flex-shrink-0 mt-0.5 text-[#008080]"
                        />
                        <span>{proj.location}</span>
                      </div>

                      <p className="text-[14.5px] font-medium leading-relaxed mb-4 line-clamp-2 text-slate-600">
                        {proj.zoning}
                      </p>

                      <div
                        className="space-y-2 pt-4 border-t"
                        style={{ borderColor: theme.border }}
                      >
                        <p className="text-[13px] font-black uppercase tracking-wider text-[#0A2540]">
                          Technical Highlights:
                        </p>
                        {(proj.features || []).slice(0, 3).map((s, idx) => (
                          <div key={idx} className="flex items-start gap-2">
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

                  <div className="px-6 pb-6 flex flex-col sm:flex-row gap-2.5">
                    <button
                      type="button"
                      onClick={() => setActiveModalDev(proj)}
                      className="flex-1 py-2.5 px-3.5 rounded-xl border text-[13.5px] font-extrabold uppercase tracking-wider flex items-center justify-center gap-1.5 hover:bg-slate-50 transition-colors cursor-pointer text-[#0A2540]"
                      style={{ borderColor: theme.border }}
                    >
                      <Eye size={15} />
                      <span>View Specs</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveInquiryDev(proj)}
                      className="flex-1 py-2.5 px-3.5 rounded-xl text-[13.5px] font-extrabold uppercase tracking-wider text-white flex items-center justify-center gap-1.5 bg-[#0A2540] hover:bg-[#008080] transition-colors cursor-pointer shadow-xs"
                    >
                      <span>Inquire RFP</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Executive Deep Navy CTA Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-[#0A2540] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <SectionLabel center dark>
            Municipal &amp; Private Partnership
          </SectionLabel>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black uppercase tracking-tight mb-3 text-white">
            Partner With Neom City On Your Next Master Plan
          </h2>
          <p className="text-slate-200 text-[15.5px] sm:text-base leading-relaxed mb-6">
            From spatial zoning and master concessions to BOT infrastructure and turnkey smart city deployment, connect with our urban planning council today.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/group-companies/neom-city/contact"
              className="px-7 py-3.5 rounded-xl text-[14px] font-black uppercase tracking-wider bg-[#008080] text-white hover:bg-white hover:text-[#0A2540] transition-all shadow-lg"
            >
              Consult With Our Master Planners
            </Link>
          </div>
        </div>
      </section>

      {/* Fixed Modals with Explicit isOpen Props */}
      <DevelopmentDetailModal
        development={activeModalDev}
        isOpen={Boolean(activeModalDev)}
        initialTab="overview"
        onClose={() => setActiveModalDev(null)}
      />
      <MasterplanInquiryModal
        isOpen={Boolean(activeInquiryDev)}
        development={activeInquiryDev}
        onClose={() => setActiveInquiryDev(null)}
      />

      <NeomCityFooter />
    </main>
  );
}
