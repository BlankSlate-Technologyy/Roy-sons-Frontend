"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  CheckCircle2,
  ArrowRight,
  Search,
  RotateCcw,
} from "lucide-react";
import {
  theme,
  TDRCNavbar,
  TDRCFooter,
  TDRCCTABanner,
  SectionLabel,
  SectionHeading,
} from "../components/TDRCShared";

const CATEGORIES = [
  "All",
  "Desert Greening & Afforestation",
  "Water Resource Hydrology",
  "Climate Change Adaptation",
  "Biodiversity Corridors",
  "Rural Livelihoods",
];

const SIGNATURE_PROGRAMS = [
  {
    name: "Thal Desert Agro Forestry & Sand Dune Stabilization",
    category: "Desert Greening & Afforestation",
    serviceParam: "Climate Adaptation & Desert Greening",
    location: "Bhakkar, Layyah & Khushab Arid Corridors",
    status: "Active Field Program · 50,000+ Acres Greenery",
    desc: "Large scale ecological restoration planting drought hardy acacia, moringa, and olive shelterbelts to arrest desert encroachment and build living windbreaks around agricultural farmlands.",
    specs: [
      "Species: Acacia, Moringa, Ziziphus, Olive",
      "Area: 50,000+ Restored Arid Acres",
      "Impact: 60% Reduction in Sand Migration",
    ],
    image: "/images/tdrc/prog_page_agroforestry.jpg",
    tag: "Agro Forestry & Afforestation",
  },
  {
    name: "Indus Basin Deep Aquifer Hydrological Monitoring Grid",
    category: "Water Resource Hydrology",
    serviceParam: "Hydrological Aquifer Telemetry & MAR",
    location: "Thal Doab & Indus Jhelum Interfluvial Basin",
    status: "Real Time Telemetric Hydrological Mapping",
    desc: "Deployment of 120+ telemetric groundwater monitoring piezometers mapping aquifer drawdown, salinity stratification, and managed artificial aquifer recharge feasibility.",
    specs: [
      "Sensors: 120+ Telemetric Piezometers",
      "Data: Daily Water Table & Salinity Flux",
      "Beneficiaries: 500,000+ Water Consumers",
    ],
    image: "/images/tdrc/prog_page_groundwater.jpg",
    tag: "Hydrology & Groundwater",
  },
  {
    name: "National Climate Resilience & Drought Early Warning",
    category: "Climate Change Adaptation",
    serviceParam: "GIS Mapping & Drone Surveys",
    location: "Punjab, Sindh & Balochistan Arid Zones",
    status: "AI Climate Modeling & SMS Alerts",
    desc: "Integrating multi spectral satellite remote sensing with predictive AI climate models to provide seasonal drought risk warnings and crop irrigation advisories to smallholder farmers.",
    specs: [
      "Coverage: 100,000+ Registered Farmers",
      "Frequency: Bi Weekly Agro Advisories",
      "Accuracy: 94% Precipitation Forecasting",
    ],
    image: "/images/tdrc/prog_page_drought.jpg",
    tag: "Climate Modeling",
  },
  {
    name: "Arid Zone High Efficiency Solar Micro Drip Irrigation",
    category: "Water Resource Hydrology",
    serviceParam: "Hydrological Aquifer Telemetry & MAR",
    location: "Chak 45/TDA, Bhakkar Research Sub Station",
    status: "65% Water Efficiency Demonstration Farm",
    desc: "Pilot demonstration facility demonstrating solar powered pressurized drip and bubbler irrigation for high value arid orchards including citrus, dates, and pomegranates in desert soils.",
    specs: [
      "Water Savings: 65% vs. Flood Irrigation",
      "Energy: 100% Off Grid Solar Pumping",
      "Yield: 35% Higher Crop Output",
    ],
    image: "/images/tdrc/prog_page_solar_drip.jpg",
    tag: "High Efficiency Irrigation",
  },
  {
    name: "Thal Ecological Wildlife & Biodiversity Corridor",
    category: "Biodiversity Corridors",
    serviceParam: "Applied Ecological & Botanical Research",
    location: "Greater Thal Desert Protected Sanctuaries",
    status: "Conservation & Species Restoration",
    desc: "Ecological research establishing protected wildlife migratory corridors, monitoring native flora regeneration, and safeguarding endangered desert fauna such as the Houbara bustard and chinkara gazelle.",
    specs: [
      "Habitat: 25,000 Hectares Protected Corridor",
      "Surveys: Annual Wildlife Census & Tagging",
      "Partners: WWF & Provincial Wildlife Dept",
    ],
    image: "/images/tdrc/prog_page_biodiversity.jpg",
    tag: "Wildlife Conservation",
  },
  {
    name: "Rural Women Moringa & Date Agro Enterprise Incubator",
    category: "Rural Livelihoods",
    serviceParam: "Evidence Based Policy Research",
    location: "Layyah & Muzaffargarh Rural Clusters",
    status: "Empowered 3,500+ Rural Women",
    desc: "Community driven economic program providing solar dehydrators, quality packaging equipment, and direct market linkage training for organic moringa leaf powder and premium dried date products.",
    specs: [
      "Beneficiaries: 3,500+ Rural Households",
      "Income: +45% Average Household Revenue",
      "Certification: Organic Field Certification",
    ],
    image: "/images/tdrc/prog_page_women_agro.jpg",
    tag: "Community Livelihoods",
  },
];

export default function TDRCProgramsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = SIGNATURE_PROGRAMS.filter((p) => {
    const matchesCategory =
      selectedCategory === "All" || p.category === selectedCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.location.toLowerCase().includes(searchQuery.toLowerCase());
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              <SectionLabel>Flagship Research Initiatives</SectionLabel>

              <h1
                className="text-[32px] sm:text-[40px] lg:text-[48px] font-black tracking-tight leading-[1.12] uppercase mb-4"
                style={{ color: theme.ink }}
              >
                Field Programs &amp;{" "}
                <span style={{ color: theme.primaryDark }}>
                  Ecological Deployments
                </span>
              </h1>

              <p
                className="text-[16.5px] sm:text-[18px] font-medium leading-relaxed mb-6"
                style={{ color: theme.textMuted }}
              >
                Discover our active field research programs combatting
                desertification, monitoring Indus basin aquifers, developing
                climate drought warnings, and uplifting rural agrarian
                livelihoods.
              </p>

              {/* Live Search */}
              <div className="relative w-full max-w-lg">
                <Search
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  placeholder="Search programs by name, location, or field..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl border text-[15.5px] font-medium focus:outline-none focus:ring-2 focus:ring-[#2E9E54] transition-all bg-white shadow-xs"
                  style={{ borderColor: theme.border }}
                />
              </div>
            </div>

            <div className="lg:col-span-5">
              <div
                className="relative w-full h-[300px] sm:h-[360px] rounded-3xl overflow-hidden shadow-xl border group bg-[#E9F2EC]"
                style={{ borderColor: theme.border }}
              >
                <Image
                  src="/images/tdrc/hero_slider_3.jpg"
                  alt="TDRC Field Agrarian Research Plots"
                  fill
                  className="object-cover tdrc-img-zoom"
                  priority
                  sizes="(max-width: 1024px) 100vw, 520px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E1F17]/85 via-transparent to-transparent flex items-end p-5">
                  <div className="text-white">
                    <span className="text-[13px] font-extrabold uppercase tracking-widest text-[#7BE0A0] block mb-1">
                      Active Across Punjab, Sindh &amp; Balochistan
                    </span>
                    <p className="text-[17px] font-bold">
                      6 Flagship Ecological &amp; Community Deployments
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Category Filter Pills */}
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

      {/* 3. Programs Grid */}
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
                No matching field programs found
              </p>
              <p
                className="text-[15px] font-medium mb-5"
                style={{ color: theme.textMuted }}
              >
                Reset the category filter or clear your search query to browse
                all 6 flagship initiatives.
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
              {filtered.map((prog) => (
                <div
                  key={prog.name}
                  className="tdrc-card-hover group rounded-2xl border overflow-hidden flex flex-col justify-between bg-white shadow-xs"
                  style={{ borderColor: theme.border }}
                >
                  <div>
                    {/* Card Image */}
                    <div className="relative w-full h-56 bg-[#E9F2EC] overflow-hidden">
                      <Image
                        src={prog.image}
                        alt={prog.name}
                        fill
                        className="object-cover tdrc-img-zoom"
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      <div className="absolute top-3.5 left-3.5">
                        <span
                          className="text-[12.5px] font-extrabold uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-white/95 border shadow-sm text-[#0E1F17]"
                          style={{ borderColor: theme.border }}
                        >
                          {prog.tag}
                        </span>
                      </div>
                    </div>

                    {/* Body Content */}
                    <div className="p-6">
                      <h3
                        className="text-[20px] sm:text-[21px] font-black mb-2 leading-snug"
                        style={{ color: theme.ink }}
                      >
                        {prog.name}
                      </h3>

                      <div
                        className="flex items-start gap-2 text-[14px] font-semibold mb-3"
                        style={{ color: theme.textLight }}
                      >
                        <MapPin
                          size={16}
                          className="shrink-0 mt-0.5 text-[#1F7A3E]"
                        />
                        <span>{prog.location}</span>
                      </div>

                      <div className="mb-3.5">
                        <span className="inline-block text-[13px] font-extrabold uppercase px-3 py-1 rounded-lg bg-[#2E9E54]/12 text-[#1F7A3E]">
                          {prog.status}
                        </span>
                      </div>

                      <p
                        className="text-[15px] font-medium leading-relaxed mb-5"
                        style={{ color: theme.textMuted }}
                      >
                        {prog.desc}
                      </p>

                      {/* Specs List */}
                      <div
                        className="space-y-2 pt-4 border-t"
                        style={{ borderColor: theme.borderLight }}
                      >
                        <p
                          className="text-[13.5px] font-extrabold uppercase tracking-wider"
                          style={{ color: theme.ink }}
                        >
                          Program Metrics &amp; Impact:
                        </p>
                        {prog.specs.map((s) => (
                          <div key={s} className="flex items-start gap-2">
                            <CheckCircle2
                              size={16}
                              className="shrink-0 mt-0.5 text-[#1F7A3E]"
                            />
                            <span className="text-[14px] font-medium text-[#2A3B31]">
                              {s}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-0">
                    <Link
                      href={`/group-companies/TDRC/contact?service=${encodeURIComponent(
                        prog.serviceParam
                      )}&topic=${encodeURIComponent(
                        `Program Case Study Request: ${prog.name}`
                      )}`}
                      className="tdrc-btn w-full py-3 rounded-xl border text-[14.5px] font-bold uppercase tracking-wide flex items-center justify-center gap-2 hover:bg-[#1F7A3E] hover:text-white hover:border-[#1F7A3E] transition-all cursor-pointer"
                      style={{ borderColor: theme.border, color: theme.ink }}
                    >
                      <span>Request Program Case Study</span>
                      <ArrowRight size={15} />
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
        eyebrow="DEVELOPMENT PARTNERSHIP & DONOR COLLABORATION"
        title="Scale Impactful Field Programs Across Pakistan"
        description="Partner with TDRC to implement USAID, World Bank, UNDP, and government funded ecological and community development initiatives."
        primaryLabel="Partner With TDRC"
        bgClass="bg-[#F5F9F6]"
      />

      <TDRCFooter />
    </main>
  );
}
