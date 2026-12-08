"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Compass,
  HardHat,
  Building2,
  Factory,
  Trees,
  Cpu,
  CheckCircle2,
  ArrowRight,
  Phone,
  Search,
  Award,
  Users2,
  X,
} from "lucide-react";
import {
  theme,
  NeomCityNavbar,
  NeomCityFooter,
  SectionLabel,
  SectionHeading,
  AnimatedCounter,
} from "../components/NeomCityShared";
import { URBAN_SERVICES } from "../neom-city-data";

const SERVICE_ICONS = {
  "smart-city-planning": Compass,
  "urban-infrastructure": HardHat,
  "commercial-development": Building2,
  "eco-residential": Trees,
  "industrial-zones": Factory,
  "digital-city-solutions": Cpu,
};

const SERVICE_TAGS = [
  "All",
  "Master Planning",
  "Civil Infrastructure",
  "Commercial Districts",
  "Eco Residential",
  "SEZ & Industrial",
  "Urban Digital Twin",
];

const SERVICE_STATS = [
  { value: "25+", label: "Years Experience", icon: Award },
  { value: "150+", label: "Mega Developments", icon: Building2 },
  { value: "300+", label: "Urban Engineers", icon: Users2 },
  { value: "20+", label: "Cities Developed", icon: Compass },
];

export default function NeomCityServicesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState("All");

  const filtered = URBAN_SERVICES.filter((s) => {
    const matchesTag = selectedTag === "All" || s.tag === selectedTag;
    const query = searchQuery.trim().toLowerCase();
    if (!query) return matchesTag;
    const matchesSearch =
      s.title.toLowerCase().includes(query) ||
      s.subtitle.toLowerCase().includes(query) ||
      s.desc.toLowerCase().includes(query) ||
      s.tag.toLowerCase().includes(query) ||
      (s.features || []).some((f) => f.toLowerCase().includes(query));
    return matchesTag && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-white text-[#334155] font-sans antialiased overflow-x-hidden">
      <NeomCityNavbar />

      {/* Hero Section */}
      <section
        className="relative py-10 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8 border-b bg-white"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <SectionLabel>Urban Infrastructure &amp; Smart City Divisions</SectionLabel>

              <h1
                className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight uppercase mb-4"
                style={{ color: theme.navyDark }}
              >
                Smart City Engineering &amp;{" "}
                <span style={{ color: theme.teal }}>
                  Infrastructure Capabilities
                </span>
              </h1>

              <p className="text-[15.5px] sm:text-lg font-medium leading-relaxed mb-6 text-slate-600">
                From GIS master planning and subterranean civil corridors to Grade A commercial districts, zero carbon communities, industrial SEZs, and municipal digital twins, Neom City delivers turnkey urban excellence.
              </p>

              <div className="flex flex-wrap gap-3.5">
                <a
                  href="#services-catalog"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-[14.5px] font-bold text-white shadow-md transition-all duration-300 hover:opacity-95 cursor-pointer"
                  style={{ backgroundColor: theme.navy }}
                >
                  <span>Explore All 6 Divisions</span>
                  <ArrowRight size={16} />
                </a>

                <Link
                  href="/group-companies/neom-city/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-[14.5px] font-bold border transition-all duration-300 hover:bg-slate-50 cursor-pointer"
                  style={{ borderColor: theme.border, color: theme.navyDark }}
                >
                  <span>Consult Urban Engineers</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 w-full flex justify-center">
              <div
                className="relative w-full h-[330px] sm:h-[380px] rounded-3xl overflow-hidden shadow-xl border group bg-slate-50"
                style={{ borderColor: theme.border }}
              >
                <Image
                  src="/images/walton/project_01_interchange.jpg"
                  alt="Neom City Trunk Civil Infrastructure and Smart Interchanges"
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
                      Smart Infrastructure Divisions
                    </p>
                    <p
                      className="text-[15px] font-bold"
                      style={{ color: theme.navyDark }}
                    >
                      GIS Planning · Civil Works · SEZs · Digital Twins
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Strip */}
      <section className="py-8 sm:py-10 px-4 sm:px-6 lg:px-8 bg-[#0A2540] text-white border-b border-white/10">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
            {SERVICE_STATS.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="neom-counter-box rounded-2xl border border-white/15 p-5 text-center flex flex-col items-center justify-center bg-[#102F52]"
                >
                  <div className="w-11 h-11 rounded-full flex items-center justify-center mb-2.5 bg-white/10">
                    <Icon size={21} className="text-[#2DD4BF]" />
                  </div>
                  <div className="mb-1.5 text-white">
                    <AnimatedCounter
                      targetValue={stat.value}
                      duration={1400 + idx * 100}
                    />
                  </div>
                  <p className="text-[13px] font-bold uppercase tracking-wide text-slate-200">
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
        className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 border-b bg-[#F8FAFC]"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-7">
            <SectionLabel center>Our Core Divisions</SectionLabel>
            <SectionHeading center className="mb-3">
              Specialized Urban Development Divisions
            </SectionHeading>
            <p className="text-[15.5px] font-medium text-slate-600">
              Engineered to international FIDIC, LEED Platinum, and ISO smart city quality benchmarks.
            </p>
          </div>

          {/* Search & Tag Filter Bar */}
          <div
            className="bg-white p-4 sm:p-5 rounded-2xl border shadow-xs mb-6 space-y-4"
            style={{ borderColor: theme.border }}
          >
            <div className="relative">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                placeholder="Search divisions by capability, GIS, tunnels, cooling, SEZ, solar, or digital twins..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-11 py-3 rounded-xl border text-[15px] font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#008080]/30 focus:border-[#008080] bg-white"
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

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                {SERVICE_TAGS.map((tag) => {
                  const active = selectedTag === tag;
                  const count =
                    tag === "All"
                      ? URBAN_SERVICES.length
                      : URBAN_SERVICES.filter((u) => u.tag === tag).length;
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setSelectedTag(tag)}
                      className={`px-3.5 py-2 rounded-full text-[13px] font-bold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
                        active
                          ? "bg-[#0A2540] text-white shadow-xs"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      <span>{tag}</span>
                      <span
                        className={`px-1.5 py-0.5 rounded-full text-[12px] font-extrabold ${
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
              <span className="text-[13.5px] font-bold text-slate-600">
                Showing {filtered.length} of {URBAN_SERVICES.length} divisions
              </span>
            </div>
          </div>

          {/* Cards Grid or Empty State */}
          {filtered.length === 0 ? (
            <div
              className="text-center py-14 px-6 bg-white rounded-2xl border"
              style={{ borderColor: theme.border }}
            >
              <Compass className="mx-auto text-slate-300 mb-3" size={44} />
              <h3 className="text-xl font-black text-[#05172A] mb-2">
                No urban divisions matched your search
              </h3>
              <p className="text-[15px] text-slate-600 mb-5">
                Clear the search keyword or select another urban engineering division.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedTag("All");
                }}
                className="px-6 py-3 rounded-xl text-[14px] font-extrabold uppercase bg-[#0A2540] text-white hover:bg-[#008080] cursor-pointer"
              >
                Reset Search &amp; Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((svc) => {
                const Icon = SERVICE_ICONS[svc.id] || Compass;
                return (
                  <div
                    key={svc.id}
                    id={svc.id}
                    className="scroll-mt-24 neom-card-hover rounded-2xl border overflow-hidden flex flex-col justify-between bg-white shadow-xs"
                    style={{ borderColor: theme.border }}
                  >
                    <div>
                      <div className="relative w-full h-52 bg-slate-100 overflow-hidden group">
                        <Image
                          src={svc.image}
                          alt={svc.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                        <div className="absolute top-3.5 left-3.5">
                          <span
                            className="text-[12px] font-black uppercase tracking-wider px-3 py-1 rounded-full bg-white/95 border shadow-sm text-[#0A2540]"
                            style={{ borderColor: theme.border }}
                          >
                            {svc.tag}
                          </span>
                        </div>
                      </div>

                      <div className="p-6">
                        <div className="flex items-center gap-3 mb-2.5">
                          <div
                            className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                            style={{ backgroundColor: `${theme.navy}10` }}
                          >
                            <Icon size={20} style={{ color: theme.navy }} />
                          </div>
                          <h3
                            className="text-lg font-black leading-snug"
                            style={{ color: theme.navyDark }}
                          >
                            {svc.title}
                          </h3>
                        </div>

                        <p className="text-[13px] font-extrabold uppercase tracking-wide mb-3 text-[#008080]">
                          {svc.subtitle}
                        </p>

                        <p className="text-[14.5px] font-medium leading-relaxed mb-5 text-slate-600">
                          {svc.desc}
                        </p>

                        <div
                          className="space-y-2.5 pt-4 border-t"
                          style={{ borderColor: theme.border }}
                        >
                          <p
                            className="text-[13px] font-extrabold uppercase tracking-wider"
                            style={{ color: theme.navyDark }}
                          >
                            Division Deliverables &amp; Standards:
                          </p>
                          {svc.features.map((d) => (
                            <div key={d} className="flex items-start gap-2">
                              <CheckCircle2
                                size={15}
                                className="flex-shrink-0 mt-0.5 text-[#008080]"
                              />
                              <span className="text-[14px] font-medium text-slate-700 leading-snug">
                                {d}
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

      {/* CTA Section */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-3xl p-7 sm:p-10 flex flex-col lg:flex-row gap-6 items-center justify-between shadow-lg bg-[#0A2540] text-white">
            <div>
              <span className="text-[12.5px] font-black uppercase tracking-widest block mb-2 text-[#2DD4BF]">
                PUBLIC PRIVATE PARTNERSHIPS &amp; CONCESSIONS
              </span>
              <h2 className="text-2xl sm:text-3xl font-black mb-2 text-white">
                Transform Your Urban Development Project
              </h2>
              <p className="text-[15px] font-medium max-w-xl text-slate-200 leading-relaxed">
                Speak with our master urban planners and civil engineering directors to structure your feasibility, master planning, and capital construction program.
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
