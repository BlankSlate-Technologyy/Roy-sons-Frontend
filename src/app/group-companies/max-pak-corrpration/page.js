"use client";

import React, { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Settings,
  HardHat,
  Truck,
  Wrench,
  Factory,
  Zap,
  Eye,
  X,
  FileText,
  Search,
} from "lucide-react";
import {
  theme,
  MaxPakNavbar,
  MaxPakFooter,
  MaxPakCTABanner,
  SectionLabel,
  SectionHeading,
  AnimatedCounter,
} from "./components/MaxPakShared";
import { MaxPakTeamSection } from "./components/MaxPakTeamSection";
import {
  HERO_SLIDES,
  INDUSTRIAL_CATEGORIES,
  FULL_CATALOG_LISTINGS,
  PROCESS_STEPS,
  PROJECT_CASE_STUDIES,
  FAQS,
} from "./maxpak-data";

const HOME_DIVISIONS = [
  {
    title: "Heavy Industrial Machinery & CNC Centers",
    desc: "5-axis CNC milling centers, 12kW fiber laser cutters, 800-ton hydraulic deep drawing presses, and floor-type horizontal boring mills.",
    image: "/maxpak/div_machinery_hall.jpg",
    tag: "Precision Machinery",
    icon: Settings,
    category: "Heavy Machinery & CNC Tools",
  },
  {
    title: "ASTM Structural Steel & Deformed Rebar",
    desc: "ASTM A615 Grade 60 rebar, wide-flange HEA/HEB H-beams, API 5L linepipes, and ASTM A516 boiler plates with EN 10204 3.1 MTCs.",
    image: "/maxpak/epc_plant_procurement.jpg",
    tag: "Structural Steel",
    icon: HardHat,
    category: "Structural Steel & Construction Rebar",
  },
  {
    title: "Heavy Earthmoving & 500-Ton Cranes",
    desc: "50-ton crawler excavators, 6.0 m³ wheel loaders, 500-ton all-terrain mobile cranes, and 32-ton heavy industrial forklifts.",
    image: "/maxpak/div_fleet_yard.jpg",
    tag: "Heavy Fleet",
    icon: Truck,
    category: "Heavy Earthmoving & Lifting Fleet",
  },
  {
    title: "Industrial High-Pressure Valves & Piping",
    desc: "API 6D trunnion ball valves, smart pneumatic control valves, ASME Class 1500 forged flanges, and chemical slurry pumps.",
    image: "/maxpak/div_valves_assembly.jpg",
    tag: "Valves & Piping",
    icon: Wrench,
    category: "Industrial Valves & Pipeline Fittings",
  },
  {
    title: "Electrical Switchgear & Power Systems",
    desc: "11kV vacuum switchgear, 25 MVA grid transformers, low-voltage intelligent MCC panels, and 2,000 kVA containerized generator sets.",
    image: "/maxpak/electrical_switchgear_substation.jpg",
    tag: "Power Systems",
    icon: Zap,
    category: "Electrical Switchgear & Power Systems",
  },
  {
    title: "Turnkey EPC Plants & Commercial Supplies",
    desc: "20 T/H steam boilers, ASME Section VIII pressure vessels, heavy warehouse pallet racking, and enterprise PPE safety suites.",
    image: "/maxpak/div_epc_complex.jpg",
    tag: "Turnkey Plants",
    icon: Factory,
    category: "Turnkey EPC Plants & Commercial Supplies",
  },
];

export default function MaxPakHomePage() {
  const router = useRouter();
  const [heroIndex, setHeroIndex] = useState(0);
  const [isSliderHovered, setIsSliderHovered] = useState(false);
  const [selectedCat, setSelectedCat] = useState("All");
  const [quickSearch, setQuickSearch] = useState("");
  const [activeModalItem, setActiveModalItem] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);

  // Auto-play slider
  useEffect(() => {
    if (isSliderHovered) return;
    const interval = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4800);
    return () => clearInterval(interval);
  }, [isSliderHovered]);

  const currentSlide = HERO_SLIDES[heroIndex];

  // Show 1 flagship product per division when "All" is active (balanced across all 6 categories)
  const featuredListings = useMemo(() => {
    const q = quickSearch.trim().toLowerCase();
    if (q) {
      return FULL_CATALOG_LISTINGS.filter(
        (item) =>
          (selectedCat === "All" || item.category === selectedCat) &&
          (item.title.toLowerCase().includes(q) ||
            item.sku.toLowerCase().includes(q) ||
            item.category.toLowerCase().includes(q) ||
            item.description.toLowerCase().includes(q))
      ).slice(0, 6);
    }

    if (selectedCat === "All") {
      const seenCategories = new Set();
      return FULL_CATALOG_LISTINGS.filter((item) => {
        if (seenCategories.has(item.category)) return false;
        seenCategories.add(item.category);
        return true;
      }).slice(0, 6);
    }

    return FULL_CATALOG_LISTINGS.filter(
      (item) => item.category === selectedCat
    ).slice(0, 6);
  }, [selectedCat, quickSearch]);

  const handleCatalogJump = (e) => {
    e.preventDefault();
    const q = quickSearch.trim();
    router.push(
      q
        ? `/group-companies/max-pak-corrpration/solutions?q=${encodeURIComponent(q)}`
        : "/group-companies/max-pak-corrpration/solutions"
    );
  };

  return (
    <main className="min-h-screen bg-white text-[#334155] font-sans antialiased overflow-x-hidden selection:bg-[#1B365D] selection:text-white">
      <MaxPakNavbar />

      {/* ─── 1. HERO SECTION WITH 5-SLIDE INTERACTIVE SLIDER ─── */}
      <section
        className="relative py-10 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8 border-b bg-gradient-to-b from-[#F8FAFC] to-white"
        style={{ borderColor: theme.border }}
        onMouseEnter={() => setIsSliderHovered(true)}
        onMouseLeave={() => setIsSliderHovered(false)}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Narrative */}
            <div className="lg:col-span-6 space-y-5">
              <div
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-[13px] font-extrabold uppercase tracking-[0.14em] bg-white shadow-2xs text-[#1B365D]"
                style={{ borderColor: theme.border }}
              >
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>Premier Industrial Trading &amp; Commercial Supplies</span>
              </div>

              <h1
                className="text-[32px] sm:text-[42px] lg:text-[48px] font-black tracking-tight leading-[1.12] uppercase"
                style={{ color: theme.navyDark }}
              >
                Max Pak Corporation.{" "}
                <span className="block mt-1.5 text-[#16A34A]">
                  Industrial Trading &amp; Commercial Supplies.
                </span>
              </h1>

              <p
                className="text-[16px] sm:text-[18px] font-medium leading-relaxed max-w-xl"
                style={{ color: theme.textMuted }}
              >
                Supplying heavy industrial machinery, ASTM construction steel, earthmoving fleets, high-pressure pipeline valves, and 11kV/132kV electrical substation switchgear across Pakistan.
              </p>

              <div className="flex flex-wrap gap-3.5 pt-1">
                <Link
                  href="/group-companies/max-pak-corrpration/solutions"
                  className="mp-btn px-7 py-3.5 rounded-xl text-[15px] font-extrabold uppercase tracking-wide text-white shadow-md transition-all duration-300 hover:opacity-95 cursor-pointer flex items-center gap-2"
                  style={{ backgroundColor: theme.navy }}
                >
                  <span>Explore Product Catalog</span>
                  <ArrowRight size={17} />
                </Link>

                <Link
                  href="/group-companies/max-pak-corrpration/contact"
                  className="mp-btn px-7 py-3.5 rounded-xl text-[15px] font-extrabold uppercase tracking-wide border-2 transition-all duration-300 hover:bg-slate-50 cursor-pointer flex items-center gap-2"
                  style={{ borderColor: theme.navy, color: theme.navy }}
                >
                  <FileText size={17} />
                  <span>Request RFQ Term Sheet</span>
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="pt-4 border-t border-slate-200 grid grid-cols-3 gap-4">
                <div>
                  <span className="text-[22px] sm:text-[26px] font-black block text-[#1B365D] leading-tight">
                    30+ Yrs
                  </span>
                  <span className="text-[13px] font-bold text-slate-600 uppercase tracking-wide">
                    Experience
                  </span>
                </div>
                <div>
                  <span className="text-[22px] sm:text-[26px] font-black block text-[#16A34A] leading-tight">
                    10,000+
                  </span>
                  <span className="text-[13px] font-bold text-slate-600 uppercase tracking-wide">
                    Products
                  </span>
                </div>
                <div>
                  <span className="text-[22px] sm:text-[26px] font-black block text-[#1B365D] leading-tight">
                    99.2%
                  </span>
                  <span className="text-[13px] font-bold text-slate-600 uppercase tracking-wide">
                    OTIF Delivery
                  </span>
                </div>
              </div>
            </div>

            {/* Right Interactive Image Slider */}
            <div className="lg:col-span-6 w-full">
              <div
                className="relative w-full h-[380px] sm:h-[450px] rounded-3xl overflow-hidden shadow-2xl border bg-slate-900 group"
                style={{ borderColor: theme.border }}
              >
                {HERO_SLIDES.map((slide, index) => (
                  <div
                    key={slide.id}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                      index === heroIndex
                        ? "opacity-100 z-10"
                        : "opacity-0 z-0 pointer-events-none"
                    }`}
                  >
                    <Image
                      src={slide.image}
                      alt={slide.title}
                      fill
                      priority={index === 0}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-black/20" />
                  </div>
                ))}

                {/* Top Badge Overlay */}
                <div className="absolute top-4 left-4 z-20 flex flex-wrap items-center gap-2">
                  <span className="text-[13px] font-extrabold uppercase tracking-wide px-3.5 py-1 rounded-full bg-white/95 text-slate-900 shadow-sm border border-white/50">
                    {currentSlide.badge}
                  </span>
                  <span className="text-[13px] font-bold uppercase tracking-wide px-3 py-1 rounded-full bg-emerald-600 text-white shadow-sm">
                    {currentSlide.statValue}
                  </span>
                </div>

                {/* Slide Caption Overlay */}
                <div className="absolute bottom-4 left-4 right-4 z-20">
                  <div className="p-4 sm:p-5 rounded-2xl bg-white/95 backdrop-blur-md border shadow-lg border-white/40">
                    <p className="text-[12.5px] font-extrabold uppercase tracking-wider text-[#16A34A] mb-1">
                      {currentSlide.subtitle}
                    </p>
                    <h3 className="text-[17px] sm:text-[19px] font-black leading-snug uppercase text-[#0F172A] line-clamp-1 mb-1.5">
                      {currentSlide.title}
                    </h3>
                    <p className="text-[14px] sm:text-[14.5px] font-medium text-slate-600 line-clamp-2 leading-relaxed">
                      {currentSlide.description}
                    </p>
                  </div>
                </div>

                {/* Left / Right Controls */}
                <button
                  onClick={() =>
                    setHeroIndex(
                      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
                    )
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/80 transition-all opacity-0 group-hover:opacity-100 cursor-pointer"
                  aria-label="Previous Slide"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={() =>
                    setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length)
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/80 transition-all opacity-0 group-hover:opacity-100 cursor-pointer"
                  aria-label="Next Slide"
                >
                  <ChevronRight size={20} />
                </button>

                {/* Pagination Dots */}
                <div className="absolute top-4 right-4 z-30 flex items-center gap-1.5 bg-black/45 px-3 py-1.5 rounded-full">
                  {HERO_SLIDES.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setHeroIndex(i)}
                      className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                        i === heroIndex
                          ? "w-6 bg-emerald-400"
                          : "w-2.5 bg-white/60 hover:bg-white"
                      }`}
                      aria-label={`Slide ${i + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. ENTERPRISE PERFORMANCE METRICS ─── */}
      <section
        className="py-8 sm:py-10 px-4 sm:px-6 lg:px-8 border-b bg-white"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
            {[
              { val: "30+", label: "Years of Industrial Trading", color: theme.navy },
              { val: "10000+", label: "Industrial Products Delivered", color: theme.green },
              { val: "2500+", label: "Completed EPC Projects", color: theme.navy },
              { val: "800+", label: "Corporate Industrial Clients", color: theme.navy },
              { val: "99.2%", label: "On-Time In-Full Delivery", color: theme.green, span: true },
            ].map((stat, idx) => (
              <div
                key={stat.label}
                className={`mp-counter-box p-5 rounded-2xl border text-center bg-[#F8FAFC] ${
                  stat.span ? "col-span-2 md:col-span-1" : ""
                }`}
                style={{ borderColor: theme.border }}
              >
                <span className="block mb-1" style={{ color: stat.color }}>
                  <AnimatedCounter
                    targetValue={stat.val}
                    duration={1350 + idx * 100}
                  />
                </span>
                <p className="text-[13.5px] font-bold uppercase tracking-wide text-slate-600 leading-snug">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 3. CORE INDUSTRIAL SUPPLY CAPABILITIES ─── */}
      <section
        className="py-10 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8 border-b bg-[#F8FAFC]"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="text-center max-w-3xl mx-auto mb-8 lg:mb-10">
            <SectionLabel center>Supply Divisions</SectionLabel>
            <SectionHeading center>
              Comprehensive Industrial Trading Divisions
            </SectionHeading>
            <p
              className="text-[16px] sm:text-[17px] font-medium mt-3 leading-relaxed"
              style={{ color: theme.textMuted }}
            >
              Supplying certified machinery, construction metals, heavy equipment fleets, valves, switchgear, and turnkey EPC packages backed by Mill Test Certificates and OEM warranties.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {HOME_DIVISIONS.map((div) => {
              const Icon = div.icon;
              return (
                <div
                  key={div.title}
                  className="mp-card-hover rounded-2xl border bg-white overflow-hidden shadow-xs flex flex-col justify-between group"
                  style={{ borderColor: theme.border }}
                >
                  <div>
                    <div className="relative w-full h-56 overflow-hidden bg-slate-100">
                      <Image
                        src={div.image}
                        alt={div.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover mp-img-zoom"
                      />
                      <div className="absolute top-3 left-3">
                        <span className="text-[13px] font-extrabold uppercase tracking-wide px-3 py-1 rounded-full bg-white/95 text-[#1B365D] shadow-sm">
                          {div.tag}
                        </span>
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="w-11 h-11 rounded-xl bg-emerald-50 text-[#16A34A] flex items-center justify-center mb-3.5">
                        <Icon size={22} />
                      </div>
                      <h3
                        className="text-[19px] sm:text-[20px] font-black uppercase leading-snug mb-2"
                        style={{ color: theme.navyDark }}
                      >
                        {div.title}
                      </h3>
                      <p className="text-[15px] font-medium leading-relaxed text-slate-600">
                        {div.desc}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-0">
                    <Link
                      href={`/group-companies/max-pak-corrpration/solutions?category=${encodeURIComponent(
                        div.category
                      )}`}
                      className="inline-flex items-center gap-2 text-[14.5px] font-extrabold uppercase tracking-wide text-[#1B365D] hover:text-[#16A34A] transition-colors"
                    >
                      <span>Explore Division Products</span>
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── 4. INTERACTIVE PRODUCT CATALOG SHOWCASE WITH QUICK SEARCH ─── */}
      <section
        className="py-10 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8 border-b bg-white"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7">
            <div>
              <SectionLabel>Commercial Catalog</SectionLabel>
              <SectionHeading>Featured Industrial Product Suites</SectionHeading>
              <p
                className="text-[15.5px] sm:text-[16.5px] font-medium mt-2 max-w-2xl"
                style={{ color: theme.textMuted }}
              >
                Explore verified industrial equipment with direct factory warranties, EN 10204 3.1 Mill Test Certificates, and nationwide site commissioning.
              </p>
            </div>

            {/* Inline Quick Catalog Search */}
            <form
              onSubmit={handleCatalogJump}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full lg:w-auto"
            >
              <div className="relative flex-1 sm:w-72">
                <Search
                  size={18}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  placeholder="Quick search SKU, CNC, rebar..."
                  value={quickSearch}
                  onChange={(e) => setQuickSearch(e.target.value)}
                  className="w-full pl-10 pr-9 py-2.5 rounded-xl border text-[15px] font-medium bg-white focus:outline-none focus:ring-2 focus:ring-[#1B365D]"
                  style={{ borderColor: theme.border }}
                />
                {quickSearch && (
                  <button
                    type="button"
                    onClick={() => setQuickSearch("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
                    aria-label="Clear quick search"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
              <Link
                href="/group-companies/max-pak-corrpration/solutions"
                className="mp-btn inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-[14.5px] font-extrabold uppercase tracking-wide text-white shadow-sm hover:opacity-95 shrink-0"
                style={{ backgroundColor: theme.navy }}
              >
                <span>All 24 Products</span>
                <ArrowRight size={16} />
              </Link>
            </form>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex items-center gap-2.5 overflow-x-auto pb-3 mb-7 scrollbar-none">
            {INDUSTRIAL_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={`mp-filter-pill px-4 py-2 rounded-xl text-[13.5px] font-extrabold uppercase tracking-wide whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  selectedCat === cat
                    ? "bg-[#1B365D] text-white shadow-sm"
                    : "bg-white text-slate-700 hover:bg-slate-50 border"
                }`}
                style={{ borderColor: selectedCat === cat ? theme.navy : theme.border }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Listings Grid */}
          {featuredListings.length === 0 ? (
            <div className="text-center py-12 px-6 bg-[#F8FAFC] rounded-2xl border border-slate-200">
              <p className="text-[17px] font-bold text-slate-800 mb-2">
                No products matched &ldquo;{quickSearch}&rdquo; in this category.
              </p>
              <button
                onClick={() => {
                  setQuickSearch("");
                  setSelectedCat("All");
                }}
                className="mp-btn mt-2 px-5 py-2.5 rounded-xl text-[14px] font-extrabold uppercase tracking-wide text-white bg-[#1B365D] cursor-pointer"
              >
                Reset Catalog Filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredListings.map((item) => (
                <div
                  key={item.id}
                  className="mp-card-hover bg-white rounded-2xl border overflow-hidden flex flex-col justify-between group shadow-xs"
                  style={{ borderColor: theme.border }}
                >
                  <div>
                    <div className="relative h-52 w-full overflow-hidden bg-slate-100">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover mp-img-zoom"
                      />
                      <div className="absolute top-3 left-3 bg-[#0F172A]/85 text-white text-[12.5px] font-extrabold uppercase tracking-wide px-2.5 py-1 rounded-lg">
                        {item.sku}
                      </div>
                      <div className="absolute top-3 right-3 bg-emerald-600 text-white text-[12.5px] font-bold px-2.5 py-1 rounded-full">
                        {item.compliance.split(",")[0]}
                      </div>
                    </div>

                    <div className="p-5 sm:p-6">
                      <span className="text-[13px] font-extrabold uppercase tracking-wide text-[#16A34A] block mb-1.5">
                        {item.category}
                      </span>
                      <h4
                        className="text-[18px] sm:text-[19px] font-black uppercase tracking-tight leading-snug mb-2 line-clamp-2"
                        style={{ color: theme.navyDark }}
                      >
                        {item.title}
                      </h4>
                      <p className="text-[14.5px] font-medium text-slate-600 line-clamp-2 mb-4 leading-relaxed">
                        {item.description}
                      </p>

                      <div className="space-y-2 py-3 border-t border-slate-100">
                        {(item.features || []).slice(0, 2).map((f, i) => (
                          <div key={i} className="flex items-start gap-2">
                            <CheckCircle2
                              size={15}
                              className="text-[#16A34A] shrink-0 mt-0.5"
                            />
                            <span className="text-[14px] font-medium text-slate-700 line-clamp-1">
                              {f}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-0 flex gap-2.5">
                    <button
                      onClick={() => setActiveModalItem(item)}
                      className="mp-btn flex-1 py-2.5 px-3.5 rounded-xl text-[14px] font-extrabold uppercase tracking-wide border text-slate-800 hover:bg-slate-50 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                      style={{ borderColor: theme.border }}
                    >
                      <Eye size={15} />
                      <span>Quick Spec</span>
                    </button>
                    <Link
                      href={`/group-companies/max-pak-corrpration/contact?sku=${encodeURIComponent(
                        item.sku
                      )}&item=${encodeURIComponent(item.title)}`}
                      className="mp-btn py-2.5 px-4 rounded-xl text-[14px] font-extrabold uppercase tracking-wide text-white bg-[#1B365D] hover:opacity-95 transition-opacity cursor-pointer flex items-center justify-center"
                    >
                      <span>Quote</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ─── 5. TURNKEY 6-STEP SOURCING PIPELINE ─── */}
      <section
        className="py-10 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8 border-b bg-[#F8FAFC]"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="text-center max-w-3xl mx-auto mb-8 lg:mb-10">
            <SectionLabel center>Execution Rigor</SectionLabel>
            <SectionHeading center>
              6-Step Turnkey Sourcing Pipeline
            </SectionHeading>
            <p
              className="text-[16px] sm:text-[17px] font-medium mt-3 leading-relaxed"
              style={{ color: theme.textMuted }}
            >
              From initial engineering sizing to bonded heavy haulage and on-site mechanical commissioning, Max Pak ensures zero-defect supply delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.num}
                className="mp-card-hover p-6 sm:p-7 rounded-2xl border bg-white shadow-xs group"
                style={{ borderColor: theme.border }}
              >
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-[#16A34A] font-black text-[17px] flex items-center justify-center mb-4 group-hover:bg-[#16A34A] group-hover:text-white transition-colors">
                  {step.num}
                </div>
                <h3
                  className="text-[18px] sm:text-[19px] font-black uppercase tracking-tight leading-snug mb-2"
                  style={{ color: theme.navyDark }}
                >
                  {step.title}
                </h3>
                <p className="text-[15px] font-medium leading-relaxed text-slate-600">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 6. SIGNATURE PROJECT CASE STUDIES ─── */}
      <section
        className="py-10 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8 border-b bg-white"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="text-center max-w-3xl mx-auto mb-8 lg:mb-10">
            <SectionLabel center>Proven Track Record</SectionLabel>
            <SectionHeading center>
              Signature Industrial Deployments
            </SectionHeading>
            <p
              className="text-[16px] sm:text-[17px] font-medium mt-3 leading-relaxed"
              style={{ color: theme.textMuted }}
            >
              Delivering mega-tonnage equipment and critical infrastructure supplies for national highway corridors, 500kV electrical grids, and petrochemical plants.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {PROJECT_CASE_STUDIES.map((project) => (
              <div
                key={project.id}
                className="mp-card-hover rounded-2xl border bg-white overflow-hidden shadow-xs flex flex-col justify-between group"
                style={{ borderColor: theme.border }}
              >
                <div>
                  <div className="relative h-56 w-full overflow-hidden bg-slate-100">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover mp-img-zoom"
                    />
                    <div className="absolute top-3 left-3 bg-white/95 text-[#1B365D] text-[13px] font-extrabold uppercase px-3 py-1 rounded-full shadow-sm">
                      {project.tag}
                    </div>
                  </div>

                  <div className="p-6">
                    <span className="text-[13px] font-extrabold uppercase tracking-wider text-[#16A34A] block mb-1.5">
                      {project.client}
                    </span>
                    <h3
                      className="text-[19px] sm:text-[20px] font-black uppercase leading-snug mb-2.5"
                      style={{ color: theme.navyDark }}
                    >
                      {project.title}
                    </h3>
                    <p className="text-[15px] font-medium leading-relaxed text-slate-600 mb-4">
                      {project.desc}
                    </p>

                    <div className="space-y-2 pt-3 border-t border-slate-100">
                      {project.metrics.map((m, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-2 text-[14px] font-bold text-slate-700"
                        >
                          <CheckCircle2
                            size={15}
                            className="text-[#16A34A] shrink-0"
                          />
                          <span>{m}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-0">
                  <Link
                    href="/group-companies/max-pak-corrpration/projects"
                    className="mp-btn w-full py-2.5 rounded-xl border text-[14px] font-extrabold uppercase tracking-wide text-center block text-[#1B365D] hover:bg-[#1B365D] hover:text-white transition-colors"
                    style={{ borderColor: theme.border }}
                  >
                    View Project Case Study
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 7. EXECUTIVE LEADERSHIP & PROCUREMENT TEAM ─── */}
      <MaxPakTeamSection variant="home" bgClass="bg-[#F8FAFC]" />

      {/* ─── 8. FREQUENTLY ASKED QUESTIONS ─── */}
      <section
        className="py-10 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8 border-b bg-white"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="text-center max-w-3xl mx-auto mb-8 lg:mb-10">
            <SectionLabel center>Commercial &amp; Technical Clarity</SectionLabel>
            <SectionHeading center>Frequently Asked Questions</SectionHeading>
            <p
              className="text-[16px] font-medium mt-2.5"
              style={{ color: theme.textMuted }}
            >
              Key parameters regarding procurement contracts, MTC quality testing, inventory reserves, and emergency delivery.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {FAQS.map((faq, i) => (
              <div
                key={i}
                className="border rounded-2xl bg-[#F8FAFC] overflow-hidden transition-all shadow-2xs"
                style={{ borderColor: theme.border }}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-extrabold text-[16px] sm:text-[17px] cursor-pointer bg-white"
                  style={{ color: theme.navyDark }}
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    size={20}
                    className={`transition-transform duration-200 text-slate-500 shrink-0 ${
                      openFaq === i ? "rotate-180 text-emerald-600" : ""
                    }`}
                  />
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5 pt-3 text-[15px] sm:text-[15.5px] font-medium leading-relaxed text-slate-600 border-t border-slate-100 bg-white">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 9. DARK-NAVY EXECUTIVE CTA BANNER ─── */}
      <MaxPakCTABanner />

      {/* ─── QUICK SPECIFICATION MODAL ─── */}
      {activeModalItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs"
          onClick={() => setActiveModalItem(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full h-64 bg-slate-900">
              <Image
                src={activeModalItem.image}
                alt={activeModalItem.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/20" />
              <button
                onClick={() => setActiveModalItem(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/85 transition-colors cursor-pointer"
                aria-label="Close specifications modal"
              >
                <X size={20} />
              </button>

              <div className="absolute bottom-5 left-6 right-6 text-white">
                <span className="text-[13px] font-extrabold uppercase tracking-wide px-3 py-1 rounded-md bg-emerald-600 text-white inline-block mb-2">
                  {activeModalItem.sku} &bull;{" "}
                  {activeModalItem.compliance.split(",")[0]}
                </span>
                <h3 className="text-[20px] sm:text-[24px] font-black leading-tight">
                  {activeModalItem.title}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-7 space-y-5">
              <div>
                <span className="text-[13.5px] font-extrabold uppercase tracking-wider text-[#16A34A] block mb-1">
                  Category: {activeModalItem.category}
                </span>
                <p className="text-[15.5px] font-medium text-slate-600 leading-relaxed">
                  {activeModalItem.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200">
                {Object.entries(activeModalItem.specs).map(([k, v]) => (
                  <div key={k}>
                    <span className="text-slate-500 block text-[12.5px] font-bold uppercase tracking-wide">
                      {k}
                    </span>
                    <span className="text-[14.5px] font-bold text-slate-900">
                      {v}
                    </span>
                  </div>
                ))}
              </div>

              <div>
                <h4
                  className="text-[14px] font-black uppercase tracking-wider mb-2.5"
                  style={{ color: theme.navyDark }}
                >
                  Key Engineering Deliverables
                </h4>
                <div className="space-y-2">
                  {activeModalItem.features.map((f, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <CheckCircle2
                        size={16}
                        className="text-[#16A34A] shrink-0 mt-0.5"
                      />
                      <span className="text-[14.5px] font-medium text-slate-700">
                        {f}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row gap-3">
                <Link
                  href={`/group-companies/max-pak-corrpration/contact?sku=${encodeURIComponent(
                    activeModalItem.sku
                  )}&item=${encodeURIComponent(activeModalItem.title)}`}
                  className="mp-btn flex-1 py-3.5 rounded-xl text-[14.5px] font-extrabold uppercase tracking-wide text-white flex items-center justify-center gap-2 transition-all shadow-md hover:opacity-95 cursor-pointer"
                  style={{ backgroundColor: theme.navy }}
                >
                  <span>Request Landed-Cost Quotation</span>
                  <ArrowRight size={16} />
                </Link>
                <button
                  onClick={() => setActiveModalItem(null)}
                  className="mp-btn px-6 py-3.5 rounded-xl text-[14.5px] font-extrabold uppercase tracking-wide border text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                  style={{ borderColor: theme.border }}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <MaxPakFooter />
    </main>
  );
}
