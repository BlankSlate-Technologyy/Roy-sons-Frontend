"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Award,
  Building2,
  CheckCircle2,
  ChevronDown,
  Compass,
  Cpu,
  MapPin,
  Search,
  ShieldCheck,
  Trees,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  X,
  Filter,
  Eye,
  Layers,
} from "lucide-react";
import {
  theme,
  NeomCityNavbar,
  NeomCityFooter,
  NeomCityLeadershipSection,
  SectionLabel,
  SectionHeading,
  AnimatedCounter,
  DevelopmentDetailModal,
  MasterplanInquiryModal,
} from "./components/NeomCityShared";
import {
  HERO_SLIDES,
  STATS,
  DEVELOPMENT_CATEGORIES,
  MASTER_DEVELOPMENTS,
  URBAN_SERVICES,
  SECTOR_SOLUTIONS,
  PROCESS_STEPS,
  FAQS,
} from "./neom-city-data";

export default function NeomCityHomePage() {
  const [openFaq, setOpenFaq] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isSliderHovered, setIsSliderHovered] = useState(false);

  // Listing filter states
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Modals state
  const [selectedDevForModal, setSelectedDevForModal] = useState(null);
  const [modalInitialTab, setModalInitialTab] = useState("overview");
  const [isDevModalOpen, setIsDevModalOpen] = useState(false);
  const [isInquiryModalOpen, setIsInquiryModalOpen] = useState(false);

  // Auto-play hero slider
  useEffect(() => {
    if (isSliderHovered) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5200);
    return () => clearInterval(interval);
  }, [isSliderHovered]);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const getCategoryCount = (cat) => {
    if (cat === "All") return MASTER_DEVELOPMENTS.length;
    return MASTER_DEVELOPMENTS.filter((d) => d.category === cat).length;
  };

  // Filtered developments (searches name, location, zoning, category, status, features, certifications)
  const filteredDevelopments = MASTER_DEVELOPMENTS.filter((dev) => {
    const matchesCat =
      selectedCategory === "All" || dev.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      dev.name.toLowerCase().includes(q) ||
      dev.location.toLowerCase().includes(q) ||
      dev.zoning.toLowerCase().includes(q) ||
      dev.category.toLowerCase().includes(q) ||
      dev.status.toLowerCase().includes(q) ||
      (dev.certifications && dev.certifications.toLowerCase().includes(q)) ||
      (dev.features || []).some((f) => f.toLowerCase().includes(q));
    return matchesCat && matchesSearch;
  });

  const handleOpenDevModal = (dev, tab = "overview") => {
    setSelectedDevForModal(dev);
    setModalInitialTab(tab);
    setIsDevModalOpen(true);
  };

  const activeSlideData = HERO_SLIDES[currentSlide];

  return (
    <main className="min-h-screen bg-white text-[#334155] font-sans antialiased overflow-x-hidden selection:bg-[#008080] selection:text-white">
      <NeomCityNavbar onOpenInquiryModal={() => setIsInquiryModalOpen(true)} />

      {/* ─── 1. INTERACTIVE HERO SLIDER ─── */}
      <section
        className="relative w-full bg-[#05172A] overflow-hidden select-none"
        onMouseEnter={() => setIsSliderHovered(true)}
        onMouseLeave={() => setIsSliderHovered(false)}
      >
        <div className="relative w-full h-[490px] sm:h-[530px] lg:h-[570px]">
          {HERO_SLIDES.map((slide, index) => (
            <div
              key={slide.title}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                index === currentSlide
                  ? "opacity-100 z-10"
                  : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority={index === 0}
                sizes="100vw"
                className="object-cover object-center transform scale-105 transition-transform duration-10000 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#05172A]/95 via-[#05172A]/82 to-[#05172A]/35" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#05172A] via-transparent to-black/25" />
            </div>
          ))}

          {/* Content Container */}
          <div className="relative z-20 h-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2.5 mb-3.5">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12.5px] font-extrabold uppercase tracking-wider bg-[#008080] text-white shadow-md">
                  <Compass size={14} />
                  <span>{activeSlideData.tag}</span>
                </span>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[12.5px] font-extrabold uppercase tracking-wider bg-white/15 backdrop-blur-md text-[#2DD4BF] border border-white/25">
                  <span className="w-2 h-2 rounded-full bg-[#10B981] animate-ping" />
                  <span>{activeSlideData.statsBadge}</span>
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-white leading-[1.12] mb-4">
                {activeSlideData.title}
              </h1>

              <p className="text-[15.5px] sm:text-base lg:text-lg text-slate-200 font-medium leading-relaxed mb-6 max-w-2xl">
                {activeSlideData.desc}
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href="#master-developments"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-[14px] font-black uppercase tracking-wider text-white shadow-lg transition-all duration-300 hover:scale-[1.02] cursor-pointer bg-[#008080] hover:bg-[#0D9488]"
                >
                  <Building2 size={17} />
                  <span>Explore Developments</span>
                </a>

                <button
                  type="button"
                  onClick={() => setIsInquiryModalOpen(true)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-[14px] font-black uppercase tracking-wider text-white border border-white/35 backdrop-blur-md transition-all duration-300 hover:bg-white/15 hover:border-white cursor-pointer"
                >
                  <span>Request Urban Planning RFP</span>
                  <ArrowRight size={16} />
                </button>
              </div>

              <div className="mt-6 pt-5 border-t border-white/15 flex flex-wrap items-center gap-5 text-[13.5px] text-slate-200 font-semibold">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck size={16} className="text-[#2DD4BF]" />
                  <span>LEED Platinum for Cities</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <Award size={16} className="text-[#2DD4BF]" />
                  <span>Envision Gold Standard</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <Trees size={16} className="text-[#2DD4BF]" />
                  <span>35,000+ Hectares Zoned</span>
                </span>
              </div>
            </div>
          </div>

          {/* Slider Controls */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous Slide"
            className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/45 hover:bg-[#008080] text-white backdrop-blur-md border border-white/25 flex items-center justify-center transition-all duration-200 hover:scale-105 cursor-pointer"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next Slide"
            className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/45 hover:bg-[#008080] text-white backdrop-blur-md border border-white/25 flex items-center justify-center transition-all duration-200 hover:scale-105 cursor-pointer"
          >
            <ChevronRight size={22} />
          </button>

          {/* Pagination Indicators */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2.5 bg-black/55 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
            {HERO_SLIDES.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === currentSlide
                    ? "w-8 bg-[#2DD4BF]"
                    : "w-2 bg-white/45 hover:bg-white/80"
                }`}
              />
            ))}
            <span className="text-[12.5px] font-mono font-bold text-white ml-2">
              0{currentSlide + 1} / 0{HERO_SLIDES.length}
            </span>
          </div>
        </div>
      </section>

      {/* ─── 2. EXECUTIVE DEEP NAVY METRICS COUNTER STRIP ─── */}
      <section className="py-8 sm:py-10 px-4 sm:px-6 lg:px-8 bg-[#0A2540] text-white border-b border-white/10">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5 text-center">
            {STATS.map((stat, i) => (
              <div
                key={stat.label}
                className="neom-counter-box p-4 sm:p-5 rounded-2xl border border-white/15 bg-[#102F52]"
              >
                <div className="text-[#2DD4BF] mb-1.5">
                  <AnimatedCounter
                    targetValue={stat.value}
                    duration={1400 + i * 100}
                  />
                </div>
                <p className="text-[13px] font-bold uppercase tracking-wide text-slate-200 whitespace-pre-line leading-snug">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 3. MASTER DEVELOPMENT LISTINGS & LIVE SEARCH EXPLORER ─── */}
      <section
        id="master-developments"
        className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 bg-[#F8FAFC] border-b"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-7 sm:mb-8">
            <SectionLabel center>Urban Master Concessions &amp; Districts</SectionLabel>
            <SectionHeading center>
              Smart City Master Developments
            </SectionHeading>
            <p className="text-[15px] sm:text-base text-slate-600 font-medium mt-3 leading-relaxed">
              Explore master-planned urban districts, financial business bays, zero-carbon residential enclaves, Special Economic Zones, and clean energy microgrids engineered under LEED Platinum benchmarks.
            </p>
          </div>

          {/* Search & Category Filter Bar */}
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
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search master developments by name, sector, zoning, location, or certification..."
                className="w-full pl-11 pr-11 py-3 rounded-xl border text-[15px] font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#008080]/30 focus:border-[#008080]"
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

            {/* Category Pills with Live Counts */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              <span className="text-[13px] uppercase font-extrabold tracking-wider text-slate-500 flex items-center gap-1.5 pl-1 pr-2 flex-shrink-0">
                <Filter size={14} className="text-[#008080]" />
                <span>Sector:</span>
              </span>
              {DEVELOPMENT_CATEGORIES.map((cat) => {
                const isSelected = selectedCategory === cat;
                const count = getCategoryCount(cat);
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-2 rounded-full text-[13px] font-bold whitespace-nowrap transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                      isSelected
                        ? "bg-[#0A2540] text-white shadow-sm"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-[#05172A]"
                    }`}
                  >
                    <span>{cat}</span>
                    <span
                      className={`px-1.5 py-0.5 rounded-full text-[12px] font-extrabold ${
                        isSelected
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
          </div>

          {/* Results Counter */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-[14px] text-slate-600 font-semibold mb-5 px-1">
            <span>
              Showing <strong className="text-[#05172A]">{filteredDevelopments.length}</strong> of{" "}
              <strong className="text-[#05172A]">{MASTER_DEVELOPMENTS.length}</strong> master developments
            </span>
            {(selectedCategory !== "All" || searchQuery !== "") && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="text-[#008080] font-bold hover:underline cursor-pointer"
              >
                Reset search &amp; filters
              </button>
            )}
          </div>

          {/* Developments Grid or Empty State */}
          {filteredDevelopments.length === 0 ? (
            <div
              className="text-center py-14 px-6 bg-white rounded-2xl border"
              style={{ borderColor: theme.border }}
            >
              <Building2 className="mx-auto text-slate-300 mb-3" size={44} />
              <h3 className="text-xl font-black text-[#05172A] mb-2">
                No master developments matched your search
              </h3>
              <p className="text-[15px] text-slate-600 mb-5">
                Try searching with another sector, city corridor, or reset your active filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="px-6 py-3 rounded-xl text-[14px] font-extrabold uppercase tracking-wider bg-[#0A2540] text-white hover:bg-[#008080] transition-colors cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDevelopments.map((dev) => (
                <div
                  key={dev.id}
                  className="neom-card-hover bg-white rounded-2xl border shadow-xs flex flex-col justify-between overflow-hidden group"
                  style={{ borderColor: theme.border }}
                >
                  <div>
                    <div className="relative w-full h-52 overflow-hidden bg-slate-100">
                      <Image
                        src={dev.image}
                        alt={dev.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#05172A]/90 via-[#05172A]/20 to-transparent" />
                      <div className="absolute top-3 left-3 bg-[#008080] text-white text-[12px] font-extrabold uppercase px-3 py-1 rounded-full shadow-xs">
                        {dev.category}
                      </div>
                      <div className="absolute bottom-3 left-4 right-4">
                        <span className="text-[13px] font-extrabold uppercase tracking-wide text-[#2DD4BF] block">
                          {dev.totalArea} · {dev.investmentValue}
                        </span>
                      </div>
                    </div>

                    <div className="p-5 space-y-3">
                      <h3 className="text-[17px] font-black uppercase text-[#05172A] group-hover:text-[#008080] transition-colors leading-snug line-clamp-2">
                        {dev.name}
                      </h3>
                      <p className="text-[13.5px] font-semibold text-slate-600 flex items-center gap-1.5">
                        <MapPin size={15} className="text-[#008080] flex-shrink-0" />
                        <span>{dev.location}</span>
                      </p>

                      <div
                        className="p-3 rounded-xl bg-slate-50 border text-[13.5px] space-y-1.5"
                        style={{ borderColor: theme.border }}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-slate-500 font-bold uppercase text-[12px] shrink-0">
                            Status:
                          </span>
                          <span className="font-bold text-emerald-800 text-right leading-snug">
                            {dev.status}
                          </span>
                        </div>
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-slate-500 font-bold uppercase text-[12px] shrink-0">
                            Capacity:
                          </span>
                          <span className="font-bold text-slate-800 text-right leading-snug">
                            {dev.capacity}
                          </span>
                        </div>
                      </div>

                      <ul className="space-y-1.5 pt-1 text-[14px] text-slate-700">
                        {dev.features?.slice(0, 2).map((feat, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle2
                              size={15}
                              className="text-[#008080] flex-shrink-0 mt-0.5"
                            />
                            <span className="line-clamp-1">{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div
                    className="p-4 border-t bg-slate-50 flex items-center gap-2.5"
                    style={{ borderColor: theme.border }}
                  >
                    <button
                      type="button"
                      onClick={() => handleOpenDevModal(dev, "overview")}
                      className="flex-1 py-2.5 rounded-xl text-[13.5px] font-bold uppercase border border-slate-300 hover:border-[#008080] text-[#05172A] bg-white transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Eye size={15} />
                      <span>Masterplan</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleOpenDevModal(dev, "inquire")}
                      className="flex-1 py-2.5 rounded-xl text-[13.5px] font-black uppercase text-white bg-[#008080] hover:bg-[#006666] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <span>Inquire</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ─── 4. URBAN SERVICES & ENGINEERING DISCIPLINES ─── */}
      <section
        className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 bg-white border-b"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-8">
            <SectionLabel center>Turnkey Master Development</SectionLabel>
            <SectionHeading center>
              Urban Planning &amp; Smart Infrastructure Services
            </SectionHeading>
            <p className="text-[15px] sm:text-base text-slate-600 font-medium mt-3 leading-relaxed">
              Full-lifecycle urban delivery from GIS spatial zoning and subterranean trunk utilities to centralized district cooling and municipal digital twin operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {URBAN_SERVICES.map((srv) => (
              <div
                key={srv.id}
                className="neom-card-hover rounded-2xl border overflow-hidden bg-white shadow-xs flex flex-col justify-between group"
                style={{ borderColor: theme.border }}
              >
                <div>
                  <div className="relative w-full h-52 overflow-hidden bg-slate-100">
                    <Image
                      src={srv.image}
                      alt={srv.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#05172A]/90 via-[#05172A]/25 to-transparent" />
                    <div className="absolute top-3 left-3">
                      <span className="px-3 py-1 rounded-full text-[12px] font-extrabold uppercase bg-white/95 text-[#0A2540] shadow-xs">
                        {srv.tag}
                      </span>
                    </div>
                    <div className="absolute bottom-3 left-4 right-4">
                      <span className="text-[15px] font-black uppercase tracking-wide text-white leading-snug block">
                        {srv.title}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 space-y-3">
                    <p className="text-[14.5px] text-slate-600 leading-relaxed font-medium">
                      {srv.desc}
                    </p>
                    <ul
                      className="space-y-2 pt-3 border-t"
                      style={{ borderColor: theme.border }}
                    >
                      {srv.features?.map((feat, i) => (
                        <li
                          key={i}
                          className="text-[14px] text-slate-700 flex items-start gap-2"
                        >
                          <CheckCircle2
                            size={15}
                            className="text-[#008080] flex-shrink-0 mt-0.5"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-5 pb-5">
                  <Link
                    href={`/group-companies/neom-city/services#${srv.id}`}
                    className="inline-flex items-center gap-1.5 text-[14px] font-extrabold uppercase tracking-wider text-[#008080] hover:text-[#0A2540] transition-colors"
                  >
                    <span>Explore Discipline Specs</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 5. SUBTERRANEAN UTILITY DUCTS & DIGITAL TWIN SHOWCASE ─── */}
      <section
        className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 bg-[#F4F8F7] border-b"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <div
                className="relative w-full h-[350px] sm:h-[420px] rounded-3xl overflow-hidden shadow-xl border"
                style={{ borderColor: theme.border }}
              >
                <Image
                  src="/maxpower/svc_switchgear_scada.jpg"
                  alt="Neom City Subterranean Smart Utility Grid and SCADA Telemetry"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05172A]/85 via-transparent to-transparent" />
                <div
                  className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md rounded-2xl p-4 border shadow-lg"
                  style={{ borderColor: theme.border }}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[12.5px] font-black uppercase text-[#008080]">
                      Subterranean Smart Grid &amp; SCADA Telemetry
                    </span>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  </div>
                  <p className="text-[14.5px] font-bold text-[#05172A]">
                    100% Walkable Underground Utility Ducts &amp; Zero Surface Trenching
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <SectionLabel>Intelligent Urban Engineering</SectionLabel>
              <SectionHeading>
                Subterranean Utility Tunnels &amp; Digital Twins
              </SectionHeading>
              <p className="text-[15.5px] text-slate-600 leading-relaxed font-medium">
                Traditional cities suffer perpetual road excavations for utility repairs. Neom City Corporation engineers walkable, multi-compartment subterranean reinforced-concrete utility conduits integrated with real-time digital twins.
              </p>

              <div className="space-y-3 pt-1">
                <div
                  className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border shadow-2xs"
                  style={{ borderColor: theme.border }}
                >
                  <Layers size={22} className="text-[#008080] flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-[15px] font-black uppercase text-[#05172A]">
                      Walkable Underground Utility Tunnels
                    </h4>
                    <p className="text-[14px] text-slate-600 mt-1 leading-relaxed">
                      Dedicated service bays for potable water, district cooling mains, 132kV power, and multi-tenant fiber conduits with automated sensor monitoring.
                    </p>
                  </div>
                </div>

                <div
                  className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border shadow-2xs"
                  style={{ borderColor: theme.border }}
                >
                  <Cpu size={22} className="text-[#10B981] flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-[15px] font-black uppercase text-[#05172A]">
                      Unified Municipal Digital Twin Operations
                    </h4>
                    <p className="text-[14px] text-slate-600 mt-1 leading-relaxed">
                      Real-time 3D telemetry of traffic flows, power microgrid load balancing, water pressure diagnostics, and air quality across every urban sector.
                    </p>
                  </div>
                </div>

                <div
                  className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border shadow-2xs"
                  style={{ borderColor: theme.border }}
                >
                  <Trees size={22} className="text-[#0A2540] flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-[15px] font-black uppercase text-[#05172A]">
                      Sponge City Stormwater Hydrology
                    </h4>
                    <p className="text-[14px] text-slate-600 mt-1 leading-relaxed">
                      Permeable pavements and landscaped bio-retention swales capture rainwater, preventing urban flooding while recharging natural aquifers.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setIsInquiryModalOpen(true)}
                  className="px-6 py-3.5 rounded-xl text-[14px] font-black uppercase tracking-wider text-white bg-[#0A2540] hover:bg-[#008080] transition-colors shadow-md cursor-pointer"
                >
                  Commission Municipal Infrastructure Study
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 6. SECTOR SOLUTIONS SHOWCASE ─── */}
      <section
        className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 bg-white border-b"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-8">
            <SectionLabel center>Strategic Concession Sectors</SectionLabel>
            <SectionHeading center>
              Next-Generation Urban Master Solutions
            </SectionHeading>
            <p className="text-[15px] sm:text-base text-slate-600 font-medium mt-3 leading-relaxed">
              Engineering specialized urban districts tailored to macroeconomic investment, export-oriented industrial growth, and sustainable living standards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SECTOR_SOLUTIONS.map((sec) => (
              <Link
                key={sec.id}
                href={`/group-companies/neom-city/solutions#${sec.id}`}
                className="group relative rounded-2xl overflow-hidden border bg-white shadow-xs hover:shadow-xl hover:border-[#008080] transition-all duration-300 block"
                style={{ borderColor: theme.border }}
              >
                <div className="relative w-full h-64">
                  <Image
                    src={sec.image}
                    alt={sec.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05172A]/95 via-[#05172A]/60 to-transparent" />
                  <div className="absolute top-3.5 right-3.5 bg-[#05172A]/75 backdrop-blur-md px-3 py-1 rounded-full text-[12px] font-bold text-white border border-white/25">
                    {sec.tag}
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-[13px] font-extrabold text-[#2DD4BF] block mb-1">
                      {sec.metric}
                    </span>
                    <h3 className="text-lg font-black uppercase leading-snug">
                      {sec.title}
                    </h3>
                    <p className="text-[14px] text-slate-200 line-clamp-2 mt-1.5 font-medium leading-snug">
                      {sec.desc}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 7. LEADERSHIP & URBAN PLANNING DIRECTORATE ─── */}
      <NeomCityLeadershipSection showProfileLink />

      {/* ─── 8. URBAN LIFECYCLE PROCESS ─── */}
      <section
        className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 bg-[#F8FAFC] border-b"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-8">
            <SectionLabel center>Master Concession Roadmap</SectionLabel>
            <SectionHeading center>
              Our 6-Stage Urban Lifecycle Model
            </SectionHeading>
            <p className="text-[15px] sm:text-base text-slate-600 font-medium mt-3 leading-relaxed">
              From topographic feasibility assessment to digital twin municipal governance, our phased methodology ensures disciplined execution and resilient capital yields.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.num}
                className="bg-white p-6 rounded-2xl border shadow-xs hover:border-[#008080] hover:shadow-md transition-all duration-300"
                style={{ borderColor: theme.border }}
              >
                <span className="text-3xl font-black text-[#008080] block mb-2 font-mono">
                  {step.num}
                </span>
                <h3 className="text-[16px] font-black uppercase text-[#05172A] mb-2 leading-snug">
                  {step.title}
                </h3>
                <p className="text-[14.5px] text-slate-600 leading-relaxed font-medium">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 9. FREQUENTLY ASKED QUESTIONS ACCORDION ─── */}
      <section
        className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 bg-white border-b"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-4xl">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <SectionLabel center>Clarity &amp; Institutional Governance</SectionLabel>
            <SectionHeading center>Frequently Asked Questions</SectionHeading>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => (
              <div
                key={faq.q}
                className="rounded-2xl border overflow-hidden transition-all bg-white"
                style={{ borderColor: theme.border }}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50 transition-colors"
                >
                  <span className="text-[15.5px] font-extrabold text-[#05172A]">
                    {faq.q}
                  </span>
                  <ChevronDown
                    size={20}
                    className={`text-[#008080] transition-transform duration-200 flex-shrink-0 ${
                      openFaq === idx ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openFaq === idx && (
                  <div
                    className="px-4 sm:px-5 pb-5 pt-3 text-[15px] text-slate-700 leading-relaxed border-t bg-slate-50/60"
                    style={{ borderColor: theme.border }}
                  >
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 10. CORPORATE CALL TO ACTION BANNER ─── */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-[#05172A] via-[#0A2540] to-[#006666] text-white">
        <div className="mx-auto max-w-5xl text-center space-y-5">
          <span className="px-4 py-1.5 rounded-full text-[12.5px] font-black uppercase tracking-widest bg-white/15 backdrop-blur-md border border-white/25 inline-block text-[#2DD4BF]">
            Build The Future Of Urban Living
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black uppercase tracking-tight text-white">
            Partner With Pakistan&apos;s Leading Smart Metropolis Developer
          </h2>
          <p className="text-[15.5px] sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed">
            Whether you represent a municipal authority commissioning a 10,000-hectare smart city masterplan or an institutional investor seeking commercial land concessions, Neom City Corporation delivers turnkey urban excellence.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => setIsInquiryModalOpen(true)}
              className="px-7 py-3.5 rounded-xl text-[14px] font-black uppercase tracking-wider text-[#05172A] bg-white hover:bg-slate-100 transition-all shadow-lg cursor-pointer"
            >
              Request Masterplan RFP Consultation
            </button>
            <Link
              href="/group-companies/neom-city/contact"
              className="px-7 py-3.5 rounded-xl text-[14px] font-black uppercase tracking-wider text-white border border-white/35 hover:bg-white/15 transition-all cursor-pointer"
            >
              Contact Sovereign Concessions Desk
            </Link>
          </div>
        </div>
      </section>

      {/* Modals */}
      <DevelopmentDetailModal
        development={selectedDevForModal}
        isOpen={isDevModalOpen}
        initialTab={modalInitialTab}
        onClose={() => {
          setIsDevModalOpen(false);
          setSelectedDevForModal(null);
        }}
      />

      <MasterplanInquiryModal
        isOpen={isInquiryModalOpen}
        onClose={() => setIsInquiryModalOpen(false)}
      />

      <NeomCityFooter />
    </main>
  );
}
