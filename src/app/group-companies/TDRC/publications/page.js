"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Download, Calendar, Search, RotateCcw } from "lucide-react";
import {
  theme,
  TDRCNavbar,
  TDRCFooter,
  TDRCCTABanner,
  SectionLabel,
} from "../components/TDRCShared";

const CATEGORIES = [
  "All",
  "Peer-Reviewed Papers",
  "Environmental Impact Reports",
  "Policy Briefs",
  "Hydrological Monographs",
  "Arid Agro-Forestry Manuals",
];

const PUBLICATIONS = [
  {
    title:
      "Arid Zone Sand Dune Stabilization Through Indigenous Botanical Shelterbelts",
    category: "Peer-Reviewed Papers",
    author: "Dr. Tariq Mahmood & TDRC Botanical Research Wing",
    year: "2025",
    journal: "Journal of Arid Land Ecology & Desertification Studies",
    desc: "A 4-year empirical field study evaluating root tensile strength, sand migration mitigation, and micro-climate moderation of acacia, moringa, and ziziphus shelterbelts in the Thal Desert.",
    tag: "Peer-Reviewed Paper",
    image: "/images/tdrc/pub_paper.jpg",
  },
  {
    title:
      "Indus Basin Groundwater Depletion Dynamics & Managed Aquifer Recharge Models",
    category: "Hydrological Monographs",
    author: "Engr. Syed Asad Rizvi & Hydrogeology Division",
    year: "2024",
    journal: "TDRC Technical Hydrology Monograph No. 42",
    desc: "Comprehensive 120-piezometer telemetric assessment of groundwater drawdown, salinity stratification, and artificial check-dam recharge feasibility across the Indus-Jhelum Doab.",
    tag: "Hydrology Monograph",
    image: "/images/tdrc/pub_hydrology.jpg",
  },
  {
    title:
      "National Policy Brief: Climate Change Adaptation in Arid Pastoral Zones",
    category: "Policy Briefs",
    author: "Dr. Kamran Haider & TDRC Policy Directorate",
    year: "2025",
    journal:
      "Submitted to Federal Ministry of Climate Change & Environmental Coordination",
    desc: "Evidence-based strategic policy recommendations covering drought early warnings, livestock insurance, community water rights, and subsidized solar irrigation schemes.",
    tag: "Executive Policy Brief",
    image: "/images/tdrc/pub_climate_policy.jpg",
  },
  {
    title:
      "Standardized Environmental Impact Assessment (EIA) Guidelines for Solar Mega-Parks",
    category: "Environmental Impact Reports",
    author: "Environmental Compliance & Ecology Directorate",
    year: "2024",
    journal: "EPA Pakistan Certified EIA Practitioner Manual",
    desc: "Practical operational framework outlining baseline ecological surveying, biodiversity corridor preservation, dust suppression protocols, and decommissioning requirements for solar projects.",
    tag: "EIA Practitioner Manual",
    image: "/images/tdrc/hero_slider_4.jpg",
  },
  {
    title:
      "Community-Managed High-Efficiency Drip Irrigation in Arid Soils: A 5-Year Field Trial",
    category: "Arid Agro-Forestry Manuals",
    author: "Agricultural Sciences & Water Research Unit",
    year: "2025",
    journal: "International Agro-Sciences & Water Management Journal",
    desc: "Detailed comparative trial documenting 65% water savings, root zone moisture dynamics, and 35% crop yield gains across high-density date-palm and olive orchards.",
    tag: "Agro-Sciences Study",
    image: "/images/tdrc/pub_drip_manual.jpg",
  },
  {
    title:
      "Socioeconomic Baseline and Gender Inclusivity in Punjab Desert Value Chains",
    category: "Policy Briefs",
    author: "Social Development & Community Welfare Wing",
    year: "2024",
    journal: "TDRC Rural Development Working Paper Series",
    desc: "In-depth survey of 3,500 rural households examining women participation in organic moringa processing, micro-finance access, and village-level climate resilience.",
    tag: "Social Research Paper",
    image: "/images/tdrc/pub_gender_study.jpg",
  },
];

export default function TDRCPublicationsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = PUBLICATIONS.filter((pub) => {
    const matchesCategory =
      selectedCategory === "All" || pub.category === selectedCategory;
    const matchesSearch =
      pub.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pub.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pub.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pub.journal.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-white text-[#0E1F17] font-sans antialiased overflow-x-hidden">
      <TDRCNavbar />

      {/* 1. Hero Section */}
      <section
        className="relative py-10 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8 border-b bg-white"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="text-center max-w-3xl mx-auto">
            <SectionLabel center>
              Knowledge Repository &amp; Research Library
            </SectionLabel>

            <h1
              className="text-[32px] sm:text-[40px] lg:text-[48px] font-black tracking-tight leading-[1.12] uppercase mb-4"
              style={{ color: theme.ink }}
            >
              Scientific Papers,{" "}
              <span style={{ color: theme.primaryDark }}>
                Policy Briefs &amp; Reports
              </span>
            </h1>

            <p
              className="text-[16.5px] sm:text-[18px] font-medium leading-relaxed mb-6"
              style={{ color: theme.textMuted }}
            >
              Access our library of peer-reviewed journal papers, Environmental
              Impact Assessment manuals, hydrological groundwater monographs,
              and evidence-based policy briefs.
            </p>

            {/* Live Search */}
            <div className="flex justify-center">
              <div className="relative w-full max-w-lg">
                <Search
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  placeholder="Search papers by title, author, or keyword..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl border text-[15.5px] font-medium focus:outline-none focus:ring-2 focus:ring-[#2E9E54] transition-all bg-white shadow-xs"
                  style={{ borderColor: theme.border }}
                />
              </div>
            </div>

            {/* Publication Hero Visual Banner */}
            <div
              className="relative w-full max-w-4xl mx-auto h-[220px] sm:h-[290px] rounded-3xl overflow-hidden border shadow-lg mt-8 group bg-[#0E1F17]"
              style={{ borderColor: theme.border }}
            >
              <Image
                src="/images/tdrc/pub_hero.jpg"
                alt="TDRC Scientific Research Library & Knowledge Repository"
                fill
                className="object-cover tdrc-img-zoom"
                priority
                sizes="(max-width: 1024px) 100vw, 900px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E1F17]/85 via-[#0E1F17]/30 to-transparent flex items-end p-6 sm:p-8">
                <div className="text-white text-left">
                  <span className="text-[13px] font-extrabold uppercase tracking-widest text-[#7BE0A0] block mb-1">
                    Open-Access Academic Repository
                  </span>
                  <h3 className="text-[18px] sm:text-[22px] font-bold leading-snug">
                    Empirical Arid Research, Hydrological Aquifer Monographs
                    &amp; Statutory EIA Guidelines
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Category Pills */}
      <section
        className="py-5 px-4 sm:px-6 lg:px-8 border-b bg-[#F5F9F6]"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="flex flex-wrap items-center gap-2.5">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`tdrc-filter-pill px-4 py-2.5 rounded-xl text-[13.5px] sm:text-[14px] font-bold uppercase tracking-wide whitespace-nowrap transition-all duration-200 cursor-pointer ${
                    active
                      ? "bg-[#1F7A3E] text-white shadow-md"
                      : "bg-white border text-[#0E1F17] hover:border-[#2E9E54]"
                  }`}
                  style={{
                    borderColor: active ? theme.primaryDark : theme.border,
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Publications Grid */}
      <section
        className="py-10 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8 border-b bg-white"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          {filtered.length === 0 ? (
            <div
              className="max-w-xl mx-auto text-center p-10 rounded-3xl border bg-[#F5F9F6]"
              style={{ borderColor: theme.border }}
            >
              <p
                className="text-[18px] font-bold mb-2"
                style={{ color: theme.ink }}
              >
                No publications matched your filter
              </p>
              <p
                className="text-[15px] font-medium mb-5"
                style={{ color: theme.textMuted }}
              >
                Reset the category filter or search term to explore all TDRC
                research publications.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="tdrc-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-[14.5px] font-bold text-white cursor-pointer"
                style={{ backgroundColor: theme.primaryDark }}
              >
                <RotateCcw size={15} />
                <span>Reset Filters</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((pub) => (
                <div
                  key={pub.title}
                  className="tdrc-card-hover group rounded-2xl border overflow-hidden flex flex-col justify-between bg-white shadow-xs"
                  style={{ borderColor: theme.border }}
                >
                  <div>
                    {/* Card Image */}
                    <div className="relative w-full h-52 bg-[#E9F2EC] overflow-hidden">
                      <Image
                        src={pub.image}
                        alt={pub.title}
                        fill
                        className="object-cover tdrc-img-zoom"
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      <div className="absolute top-3.5 left-3.5">
                        <span
                          className="text-[12.5px] font-extrabold uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-white/95 border shadow-sm text-[#0E1F17]"
                          style={{ borderColor: theme.border }}
                        >
                          {pub.tag}
                        </span>
                      </div>
                    </div>

                    {/* Body Content */}
                    <div className="p-6">
                      <div
                        className="flex items-center gap-2 text-[13.5px] font-semibold mb-2"
                        style={{ color: theme.textLight }}
                      >
                        <Calendar size={15} className="text-[#1F7A3E]" />
                        <span>Published {pub.year}</span>
                      </div>

                      <h3
                        className="text-[19px] sm:text-[20px] font-black mb-2 leading-snug"
                        style={{ color: theme.ink }}
                      >
                        {pub.title}
                      </h3>

                      <p className="text-[13.5px] font-bold uppercase tracking-wide mb-2 text-[#1F7A3E]">
                        {pub.author}
                      </p>

                      <p
                        className="text-[14px] italic mb-3"
                        style={{ color: theme.textLight }}
                      >
                        {pub.journal}
                      </p>

                      <p
                        className="text-[15px] font-medium leading-relaxed"
                        style={{ color: theme.textMuted }}
                      >
                        {pub.desc}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-0">
                    <Link
                      href={`/group-companies/TDRC/contact?service=${encodeURIComponent(
                        "Evidence-Based Policy Research"
                      )}&topic=${encodeURIComponent(
                        `Full-Text PDF Request: ${pub.title}`
                      )}`}
                      className="tdrc-btn w-full py-3 rounded-xl border text-[14.5px] font-bold uppercase tracking-wide flex items-center justify-center gap-2 hover:bg-[#1F7A3E] hover:text-white hover:border-[#1F7A3E] transition-all cursor-pointer"
                      style={{ borderColor: theme.border, color: theme.ink }}
                    >
                      <Download size={16} />
                      <span>Request Full-Text PDF</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. Executive CTA Banner */}
      <TDRCCTABanner
        eyebrow="ACADEMIC & SCIENTIFIC RESEARCH EXCHANGE"
        title="Request Dataset Access Or Joint Publication"
        description="Universities and research fellows can request access to raw GIS shapefiles, piezometric groundwater telemetry, and botanical screening repositories."
        primaryLabel="Request Data Access"
        primaryHref="/group-companies/TDRC/contact?topic=Academic%20Dataset%20Access%20%26%20Joint%20Publication"
        bgClass="bg-[#F5F9F6]"
      />

      <TDRCFooter />
    </main>
  );
}
