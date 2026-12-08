"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileText,
  FlaskConical,
  Globe2,
  Microscope,
  Pill,
  QrCode,
  Search,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Stethoscope,
  Syringe,
  ThermometerSnowflake,
  Users,
} from "lucide-react";
import {
  MW_BASE_PATH,
  MONTE_VET_PATH,
  MW_CONFIG,
  HERO_SLIDES,
  HOME_METRICS,
  REGULATORY_DISCLAIMERS,
} from "../data/site-config";
import { ANIMAL_CATEGORIES } from "../data/animals-data";
import { VACCINES_CATALOGUE } from "../data/vaccines-data";
import { PRIMARY_PHARMA_CATEGORIES, ANIMAL_NUTRITION_LINEUP } from "../data/pharma-data";
import {
  PAKISTAN_PRIORITY_DISEASES,
  PROSPECTIVE_PARTNERS,
  COLD_CHAIN_STAGES,
} from "../data/diseases-partners-data";
import { KNOWLEDGE_ARTICLES } from "../data/knowledge-batches-data";
import { useMWLanguage } from "./MontewestThemeShell";
import {
  MontewestNavbar,
  MontewestFooter,
  SectionBadge,
  SectionTitle,
  RegulatoryNoticeBox,
  DatasheetModal,
} from "./MontewestShared";

export default function HomeClient() {
  const router = useRouter();
  const { isUrdu, t } = useMWLanguage();
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  // Interactive Homepage Unified Catalogue Filter
  const [catTab, setCatTab] = useState("all"); // all | vaccines | pharma | nutrition
  const [speciesFilter, setSpeciesFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [activeDatasheet, setActiveDatasheet] = useState(null);

  // Quick QR/Batch Check Form
  const [quickBatch, setQuickBatch] = useState("");

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6200);
    return () => clearInterval(id);
  }, [paused]);

  // Unified featured product list for quick filtering by animal, disease & medicine category
  const featuredCatalogue = [
    ...VACCINES_CATALOGUE.filter((v) =>
      ["vac-cb-01", "vac-cb-02", "vac-cb-03", "vac-sg-01", "vac-pl-01", "vac-dg-10"].includes(v.id)
    ).map((v) => ({
      id: v.id,
      type: "vaccines",
      typeLabel: "Vaccine",
      title: v.name,
      category: `Proposed Vaccine · Priority: ${v.priority}`,
      summary: v.pakistanRelevance,
      actives: v.pathogenType,
      species: v.species,
      speciesSlugs: v.speciesSlugs,
      coldChain: v.coldChain,
      presentation: v.presentation,
      pakistanRelevance: v.pakistanRelevance,
      withdrawalNotice: REGULATORY_DISCLAIMERS.vaccines,
      href: `${MW_BASE_PATH}/vaccines`,
    })),
    ...PRIMARY_PHARMA_CATEGORIES.slice(0, 6).map((p) => ({
      id: p.id,
      type: "pharma",
      typeLabel: p.rxRequired ? "Rx Pharmaceutical" : "Veterinary Care",
      title: p.name,
      category: "Veterinary Pharmaceuticals",
      summary: p.summary,
      actives: p.actives,
      species: p.species,
      speciesSlugs: p.speciesSlugs,
      coldChain: "Controlled ambient (<25°C) — verify label",
      presentation: p.dosageForms.join(" · "),
      pakistanRelevance: `Targets: ${p.diseaseTargets.join(", ")}`,
      withdrawalNotice: p.withdrawalNotice,
      href: `${MW_BASE_PATH}/pharmaceuticals`,
    })),
    ...ANIMAL_NUTRITION_LINEUP.slice(0, 4).map((n) => ({
      id: n.id,
      type: "nutrition",
      typeLabel: "Animal Nutrition",
      title: n.title,
      category: `Animal Nutrition · ${n.badge}`,
      summary: n.pakistanNeed,
      actives: n.actives,
      species: n.targetSpecies,
      speciesSlugs: ["dairy-cattle", "buffaloes", "poultry", "goats", "sheep"],
      coldChain: "Store cool & dry below 25°C",
      presentation: n.formats.join(" · "),
      pakistanRelevance: n.pakistanNeed,
      withdrawalNotice: "Zero milk/meat withdrawal for standard oral nutritional supplements.",
      href: `${MW_BASE_PATH}/animal-nutrition`,
    })),
  ];

  const q = searchTerm.trim().toLowerCase();
  const filteredFeatured = featuredCatalogue.filter((item) => {
    const matchTab = catTab === "all" || item.type === catTab;
    const matchSpecies =
      speciesFilter === "all" ||
      item.speciesSlugs.includes(speciesFilter) ||
      item.species.some((s) => s.toLowerCase().includes(speciesFilter));
    const matchQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q) ||
      item.actives.toLowerCase().includes(q) ||
      item.species.some((s) => s.toLowerCase().includes(q));
    return matchTab && matchSpecies && matchQuery;
  });

  const handleQuickVerify = (e) => {
    e.preventDefault();
    const cleaned = quickBatch.trim();
    router.push(
      cleaned
        ? `${MW_BASE_PATH}/product-verification?code=${encodeURIComponent(cleaned)}`
        : `${MW_BASE_PATH}/product-verification`
    );
  };

  return (
    <main className="min-h-screen bg-white text-[#103B65] overflow-x-hidden">
      <MontewestNavbar />

      {/* ─── 1. Hero Pharmaceutical Carousel ─── */}
      <section
        className="relative w-full h-[540px] sm:h-[580px] lg:h-[620px] bg-[#0B2A4A] overflow-hidden select-none"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {HERO_SLIDES.map((slide, idx) => {
          const active = idx === slideIdx;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                active ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority={idx === 0}
                sizes="100vw"
                className={`object-cover object-center transition-transform duration-[7500ms] ease-out ${
                  active ? "scale-105" : "scale-100"
                }`}
              />
              {/* Precision Medical Navy Readability Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#092440]/95 via-[#103B65]/80 to-[#103B65]/25" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#092440]/85 via-transparent to-black/25" />

              <div className="relative z-20 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center pb-14 sm:pb-16">
                <div className="max-w-2xl text-white space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/14 backdrop-blur-md border border-white/25 text-xs font-bold uppercase tracking-wider text-white">
                      <ShieldCheck size={14} className="text-[#70B544]" />
                      <span>{isUrdu ? slide.badgeUr : slide.badge}</span>
                    </span>
                    <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-[#008D80]/90 text-xs font-bold text-white">
                      {slide.tag}
                    </span>
                  </div>

                  <h1
                    className={`mw-heading text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight leading-[1.14] text-white ${
                      isUrdu ? "mw-urdu" : ""
                    }`}
                    dir={isUrdu ? "rtl" : "ltr"}
                  >
                    {isUrdu ? slide.titleUr : slide.title}
                  </h1>

                  <p
                    className={`text-sm sm:text-base lg:text-lg text-[#EAF4F8]/92 leading-relaxed max-w-xl ${
                      isUrdu ? "mw-urdu" : ""
                    }`}
                    dir={isUrdu ? "rtl" : "ltr"}
                  >
                    {isUrdu ? slide.subtitleUr : slide.subtitle}
                  </p>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <Link
                      href={slide.primaryCta.href}
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#008D80] hover:bg-[#007368] text-white text-sm font-extrabold shadow-lg transition-all"
                    >
                      <span>{isUrdu ? slide.primaryCta.labelUr : slide.primaryCta.label}</span>
                      <ArrowRight size={16} />
                    </Link>
                    <Link
                      href={slide.secondaryCta.href}
                      className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/12 hover:bg-white/22 backdrop-blur-md border border-white/25 text-white text-sm font-bold transition-all"
                    >
                      <span>{isUrdu ? slide.secondaryCta.labelUr : slide.secondaryCta.label}</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Carousel Navigation Arrows & Indicators */}
        <div className="absolute bottom-6 left-0 right-0 z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Go to slide ${idx + 1}`}
                onClick={() => setSlideIdx(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === slideIdx ? "w-9 bg-[#70B544]" : "w-2.5 bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous Slide"
              onClick={() => setSlideIdx((p) => (p - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
              className="w-10 h-10 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/20 text-white flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              aria-label="Next Slide"
              onClick={() => setSlideIdx((p) => (p + 1) % HERO_SLIDES.length)}
              className="w-10 h-10 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/20 text-white flex items-center justify-center cursor-pointer"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* ─── 2. Scientific Authority Metrics Strip ─── */}
      <section className="bg-[#EAF4F8] border-b border-[#D5E5EE] py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {HOME_METRICS.map((m) => (
            <div
              key={m.label}
              className="rounded-2xl bg-white border border-[#D5E5EE] p-4 sm:p-5 shadow-xs flex flex-col justify-between"
            >
              <span className="mw-heading text-2xl sm:text-3xl font-black text-[#008D80]">
                {m.value}
              </span>
              <div className="mt-2">
                <p className="text-sm font-extrabold text-[#103B65] leading-snug">
                  {isUrdu ? m.labelUr : m.label}
                </p>
                <p className="text-xs text-[#526A80] mt-0.5">{m.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── 3. Corporate Profile & Brand Positioning ─── */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <SectionBadge icon={Building2}>MONTEWEST DAIRY PHARMA · Pakistan</SectionBadge>
            <SectionTitle>
              {isUrdu ? (
                <span className="mw-urdu block" dir="rtl">
                  مغربی دواسازی کا معیار اور پاکستان کی مقامی سائنسی مہارت
                </span>
              ) : (
                <>
                  Western Pharmaceutical Rigor Meets{" "}
                  <span className="text-[#008D80]">Pakistan’s Local Field Science</span>
                </>
              )}
            </SectionTitle>
            <p className="text-base text-[#334E68] leading-relaxed">{MW_CONFIG.profile}</p>
            <p className="text-sm sm:text-base text-[#526A80] leading-relaxed">{MW_CONFIG.vision}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {[
                "International GMP Quality & CoA Standards",
                "Local Strain & Pathogen Surveillance Matching",
                "Animal Welfare & Improved Dairy Productivity",
                "Reducing Economic Losses for Pakistani Farmers",
              ].map((point) => (
                <div
                  key={point}
                  className="flex items-start gap-2.5 rounded-xl bg-[#EAF4F8]/75 border border-[#D5E5EE] p-3 text-sm font-semibold text-[#103B65]"
                >
                  <CheckCircle2 size={17} className="text-[#70B544] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href={`${MW_BASE_PATH}/about`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#103B65] hover:bg-[#092440] text-white text-sm font-bold transition-colors"
              >
                <span>Company Profile &amp; Vision</span>
                <ArrowRight size={16} />
              </Link>
              <Link
                href={MONTE_VET_PATH}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#EAF4F8] hover:bg-[#d7ebf3] text-[#103B65] text-sm font-bold border border-[#103B65]/15 transition-colors"
              >
                <Stethoscope size={16} className="text-[#008D80]" />
                <span>Sister Venture: MONTE VET SERVICES</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border border-[#D5E5EE]">
              <div className="relative aspect-[16/11]">
                <Image
                  src="/montewest/animal-dairy-cattle.jpg"
                  alt="Modern Dairy Veterinary Care in Pakistan — MONTEWEST DAIRY PHARMA"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="bg-[#103B65] text-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#70B544]">
                    Brand Positioning
                  </p>
                  <p className="mw-heading text-base sm:text-lg font-extrabold mt-0.5">
                    {MW_CONFIG.altTagline}
                  </p>
                </div>
                <Link
                  href={`${MW_BASE_PATH}/research-innovation`}
                  className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#008D80] hover:bg-[#007368] text-white text-xs font-bold transition-colors"
                >
                  <span>Research Division</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 4. Browse by Animal — All 12 Target Animal Categories ─── */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 mw-molecular-bg border-y border-[#D5E5EE]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-2.5">
              <SectionBadge icon={Sparkles}>12 Target Animal Categories</SectionBadge>
              <SectionTitle>{t.browseByAnimal}</SectionTitle>
              <p className="text-sm sm:text-base text-[#334E68] max-w-2xl">
                Select any livestock, poultry, equine, companion, aquaculture, or wildlife category to
                view species-matched vaccines, pharmaceuticals, nutrition, and regional disease risks.
              </p>
            </div>
            <Link
              href={`${MW_BASE_PATH}/animals`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#103B65] hover:bg-[#092440] text-white text-sm font-bold shrink-0 transition-colors"
            >
              <span>All 12 Species Profiles</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {ANIMAL_CATEGORIES.map((animal) => (
              <Link
                key={animal.slug}
                href={`${MW_BASE_PATH}/animals/${animal.slug}`}
                className="mw-card group rounded-2xl bg-white border border-[#D5E5EE] overflow-hidden flex flex-col"
              >
                <div className="relative h-44 bg-[#103B65] overflow-hidden">
                  <Image
                    src={animal.image}
                    alt={`${animal.name} — ${animal.subtitle}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 33vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#092440]/80 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#103B65]/85 backdrop-blur-sm text-white text-[11px] font-bold">
                    #{String(animal.number).padStart(2, "0")}
                  </span>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="mw-heading text-base font-extrabold text-[#103B65] group-hover:text-[#008D80] transition-colors">
                      {isUrdu ? `${animal.name} · ${animal.nameUr}` : animal.name}
                    </h3>
                    <p className="text-xs text-[#526A80] mt-1 line-clamp-2">{animal.subtitle}</p>
                  </div>
                  <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#008D80]">
                    <span>{animal.priorityDiseases.length} Priority Diseases</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 5. Interactive Featured Product Catalogue (Filter by Animal, Disease & Category) ─── */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
            <SectionBadge icon={Pill}>Filterable Portfolio &amp; Technical Datasheets</SectionBadge>
            <SectionTitle center>{t.featuredCatalogue}</SectionTitle>
            <p className="text-sm sm:text-base text-[#526A80]">
              Filter by category, animal species, or disease/active molecule. Open any technical
              datasheet to preview, print, or download offline product documentation.
            </p>
          </div>

          {/* Filter Bar */}
          <div className="rounded-2xl bg-[#EAF4F8] border border-[#D5E5EE] p-4 sm:p-5 mb-8 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
              <div className="md:col-span-5 relative">
                <Search
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#526A80]"
                />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search FMD, Mastitis, Meloxicam, PPR, Heat Stress..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#C7DCE8] text-sm text-[#103B65] placeholder:text-[#6B8299] focus:outline-none focus:ring-2 focus:ring-[#008D80]"
                />
              </div>

              <div className="md:col-span-4">
                <select
                  aria-label="Filter by Animal Species"
                  value={speciesFilter}
                  onChange={(e) => setSpeciesFilter(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#C7DCE8] text-sm font-semibold text-[#103B65] focus:outline-none focus:ring-2 focus:ring-[#008D80]"
                >
                  <option value="all">All 12 Animal Categories</option>
                  {ANIMAL_CATEGORIES.map((a) => (
                    <option key={a.slug} value={a.slug}>
                      {a.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-3 flex flex-wrap gap-1.5">
                {[
                  { id: "all", label: "All" },
                  { id: "vaccines", label: "Vaccines" },
                  { id: "pharma", label: "Pharma" },
                  { id: "nutrition", label: "Nutrition" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setCatTab(tab.id)}
                    className={`flex-1 px-2.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                      catTab === tab.id
                        ? "bg-[#103B65] text-white"
                        : "bg-white text-[#103B65] hover:bg-[#d8ebf3] border border-[#C7DCE8]"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Filtered Product Cards */}
          {filteredFeatured.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#C7DCE8] p-10 text-center space-y-3">
              <p className="text-base font-bold text-[#103B65]">
                No matching featured items for your current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCatTab("all");
                  setSpeciesFilter("all");
                  setSearchTerm("");
                }}
                className="px-4 py-2 rounded-xl bg-[#008D80] text-white text-xs font-bold cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredFeatured.slice(0, 9).map((item) => (
                <div
                  key={item.id}
                  className="mw-card rounded-2xl bg-white border border-[#D5E5EE] p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase tracking-wider ${
                          item.type === "vaccines"
                            ? "bg-[#103B65] text-white"
                            : item.type === "pharma"
                            ? "bg-[#008D80]/12 text-[#008D80]"
                            : "bg-[#70B544]/15 text-[#3F731D]"
                        }`}
                      >
                        {item.type === "vaccines" ? <Syringe size={12} /> : <Pill size={12} />}
                        <span>{item.typeLabel}</span>
                      </span>
                      <span className="text-[11px] font-semibold text-[#526A80]">
                        {item.species.slice(0, 2).join(", ")}
                        {item.species.length > 2 ? ` +${item.species.length - 2}` : ""}
                      </span>
                    </div>

                    <h3 className="mw-heading text-base font-extrabold text-[#103B65] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs font-semibold text-[#008D80] mt-1">{item.actives}</p>
                    <p className="text-sm text-[#526A80] mt-2.5 line-clamp-3 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveDatasheet(item)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#EAF4F8] hover:bg-[#d7ebf3] text-[#103B65] text-xs font-bold transition-colors cursor-pointer"
                    >
                      <FileText size={14} className="text-[#008D80]" />
                      <span>{t.downloadDatasheet}</span>
                    </button>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1 text-xs font-extrabold text-[#008D80] hover:text-[#103B65]"
                    >
                      <span>View Division</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href={`${MW_BASE_PATH}/vaccines`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#103B65] hover:bg-[#092440] text-white text-sm font-bold"
            >
              <Syringe size={16} />
              <span>Full Vaccine Catalogue (78+)</span>
            </Link>
            <Link
              href={`${MW_BASE_PATH}/pharmaceuticals`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#008D80] hover:bg-[#006D63] text-white text-sm font-bold"
            >
              <Pill size={16} />
              <span>All 30 Pharmaceutical Divisions</span>
            </Link>
            <Link
              href={`${MW_BASE_PATH}/animal-nutrition`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#EAF4F8] hover:bg-[#d7ebf3] text-[#103B65] text-sm font-bold border border-[#103B65]/15"
            >
              <span>Animal Nutrition Hub</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── 6. Flagship Differentiator: Pakistan-Specific Disease Protection Division ─── */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 mw-navy-grid text-white">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <SectionBadge dark icon={Microscope}>
                Core Competitive Differentiator
              </SectionBadge>
              <SectionTitle dark>{t.diseaseDifferentiator}</SectionTitle>
              <p className="text-sm sm:text-base text-[#EAF4F8]/90 leading-relaxed">
                MONTEWEST DAIRY PHARMA evaluates imported Western vaccines against Pakistani
                disease surveillance data rather than assuming Western formulations automatically
                cover every locally circulating viral or bacterial variant.
              </p>
            </div>

            {/* Highlighted FAO 2026 FMD SAT1 Vigilance Callout */}
            <div className="lg:col-span-5 rounded-2xl bg-white/10 backdrop-blur-md border border-[#70B544]/50 p-5 space-y-2.5">
              <div className="flex items-center gap-2 text-[#70B544] text-xs font-extrabold uppercase tracking-wider">
                <AlertTriangle size={15} />
                <span>2026 Epidemiological Vigilance Spotlight</span>
              </div>
              <h3 className="mw-heading text-lg font-extrabold text-white">
                FMD Serotypes O, A, Asia-1 &amp; Emerging SAT1 Risk
              </h3>
              <p className="text-xs sm:text-sm text-[#EAF4F8]/88 leading-relaxed">
                Pakistan historically relies on trivalent FMD vaccines (O, A, Asia-1), while FAO’s
                2026 risk assessment flags potential SAT1 introduction—underscoring why continuous
                surveillance and r1 vaccine matching are non-negotiable.
              </p>
              <Link
                href={`${MW_BASE_PATH}/pakistan-disease-solutions`}
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#70B544] hover:text-white pt-1"
              >
                <span>Open Pakistan Outbreak &amp; Disease Center</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          {/* 6 Priority Disease Cards Preview */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PAKISTAN_PRIORITY_DISEASES.slice(0, 6).map((d) => (
              <div
                key={d.id}
                className="rounded-2xl bg-white/8 hover:bg-white/12 border border-white/15 p-5 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded-md bg-[#008D80] text-white text-[11px] font-bold">
                      {d.riskLevel}
                    </span>
                    <span className="text-[11px] text-[#EAF4F8]/70 font-semibold">
                      {d.species.slice(0, 2).join(" · ")}
                    </span>
                  </div>
                  <h3 className="mw-heading text-base font-extrabold text-white">{d.name}</h3>
                  <p className="text-xs font-semibold text-[#70B544] mt-1">{d.recommendedFocus}</p>
                  <p className="text-xs text-[#EAF4F8]/80 mt-2 line-clamp-3 leading-relaxed">
                    {d.surveillanceInsight}
                  </p>
                </div>
                <Link
                  href={`${MW_BASE_PATH}/pakistan-disease-solutions#${d.id}`}
                  className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#EAF4F8] hover:text-[#70B544]"
                >
                  <span>Surveillance Protocol</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href={`${MW_BASE_PATH}/pakistan-disease-solutions`}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#70B544] hover:bg-[#5E9E35] text-white text-sm font-extrabold shadow-lg transition-colors"
            >
              <span>Explore All 12 Pakistan Priority Diseases</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── 7. Cold-Chain 2°C–8°C Integrity & Instant Batch/QR Authenticity Bar ─── */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#EAF4F8] border-b border-[#D5E5EE]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Cold-Chain Steps */}
          <div className="lg:col-span-7 rounded-3xl bg-white border border-[#D5E5EE] p-6 sm:p-8 shadow-sm space-y-5">
            <SectionBadge icon={ThermometerSnowflake}>DRAP &amp; Cold-Chain Assurance</SectionBadge>
            <h2 className="mw-heading text-2xl sm:text-3xl font-extrabold text-[#103B65]">
              {t.coldChainTitle}
            </h2>
            <p className="text-sm text-[#526A80] leading-relaxed">
              Imported veterinary biologicals lose efficacy when exposed to heat or freezing. Every
              MONTEWEST vaccine movement follows a 5-stage digitally monitored 2°C–8°C chain from
              Western GMP release to farm handover.
            </p>
            <div className="space-y-3">
              {COLD_CHAIN_STAGES.map((st) => (
                <div
                  key={st.stage}
                  className="flex items-start gap-3.5 rounded-xl bg-[#EAF4F8]/70 border border-[#D5E5EE] p-3.5"
                >
                  <span className="w-8 h-8 rounded-lg bg-[#103B65] text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                    {st.stage}
                  </span>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="mw-heading text-sm font-bold text-[#103B65]">{st.title}</h4>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#008D80]/12 text-[#008D80] text-[11px] font-bold">
                        <Snowflake size={11} />
                        {st.temp}
                      </span>
                    </div>
                    <p className="text-xs text-[#526A80] mt-1">{st.detail}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link
              href={`${MW_BASE_PATH}/quality-assurance`}
              className="inline-flex items-center gap-2 text-sm font-extrabold text-[#008D80] hover:text-[#103B65]"
            >
              <span>Inspect Full Quality Assurance &amp; Pharmacovigilance System</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          {/* Instant Batch & QR Verification Widget */}
          <div className="lg:col-span-5 rounded-3xl bg-[#103B65] text-white p-6 sm:p-8 shadow-xl flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/12 text-xs font-bold text-[#70B544]">
                <QrCode size={14} />
                <span>Anti-Counterfeit Protection</span>
              </span>
              <h3 className="mw-heading text-2xl font-extrabold text-white">
                {t.quickVerifyTitle}
              </h3>
              <p className="text-sm text-[#EAF4F8]/85 leading-relaxed">
                Verify vaccine and medicine batch numbers, expiry dates, and cold-chain release
                status in seconds before administering stock to your herd or clinic patients.
              </p>

              <form onSubmit={handleQuickVerify} className="space-y-3 pt-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#EAF4F8]/80">
                  Enter Batch Number or QR Serial
                </label>
                <input
                  type="text"
                  value={quickBatch}
                  onChange={(e) => setQuickBatch(e.target.value)}
                  placeholder="e.g. MW-FMD-2604A or MWDP-QR-8841-FMD2604A"
                  className="w-full px-4 py-3 rounded-xl bg-white text-[#103B65] text-sm font-semibold placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#70B544]"
                />
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#70B544] hover:bg-[#5E9E35] text-white text-sm font-extrabold transition-colors cursor-pointer"
                >
                  <QrCode size={17} />
                  <span>Verify Authenticity &amp; Expiry</span>
                </button>
              </form>

              <div className="pt-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#EAF4F8]/65 mb-2">
                  Test Sample Batch Codes:
                </p>
                <div className="flex flex-wrap gap-2">
                  {["MW-FMD-2604A", "MW-LSD-2608B", "MW-HS-2602C", "MW-PPR-2401E"].map((code) => (
                    <Link
                      key={code}
                      href={`${MW_BASE_PATH}/product-verification?code=${code}`}
                      className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-mono font-bold text-[#EAF4F8]"
                    >
                      {code}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white/8 border border-white/15 p-4 text-xs text-[#EAF4F8]/85 flex items-center justify-between gap-3">
              <span>Suspected adverse reaction or unverified vial?</span>
              <Link
                href={`${MW_BASE_PATH}/quality-assurance#pharmacovigilance`}
                className="shrink-0 font-extrabold text-[#70B544] hover:underline"
              >
                Report Now →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 8. Prospective International Pharmaceutical Partners (12 Western Manufacturers) ─── */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2.5">
              <SectionBadge icon={Globe2}>Global Manufacturing Benchmark</SectionBadge>
              <SectionTitle>{t.partnersTitle}</SectionTitle>
              <p className="text-sm sm:text-base text-[#526A80] max-w-2xl">
                Leading Western animal health innovators evaluated for authorized distribution,
                DRAP-compliant import, and long-term commercial partnerships in Pakistan.
              </p>
            </div>
            <Link
              href={`${MW_BASE_PATH}/international-partners`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#EAF4F8] hover:bg-[#d7ebf3] text-[#103B65] text-sm font-bold shrink-0"
            >
              <span>Partner Evaluation Profiles</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3.5">
            {PROSPECTIVE_PARTNERS.map((partner) => (
              <div
                key={partner.name}
                className="rounded-2xl bg-[#EAF4F8]/55 border border-[#D5E5EE] p-4 flex flex-col justify-between hover:border-[#008D80] transition-colors"
              >
                <div>
                  <span className="inline-block px-2 py-0.5 rounded-md bg-white border border-[#D5E5EE] text-[10px] font-extrabold text-[#008D80] uppercase">
                    {partner.country}
                  </span>
                  <h3 className="mw-heading text-sm font-extrabold text-[#103B65] mt-2">
                    {partner.name}
                  </h3>
                </div>
                <p className="text-[11px] font-semibold text-[#526A80] mt-2">
                  Prospective Partner
                </p>
              </div>
            ))}
          </div>

          <RegulatoryNoticeBox
            title="Partnership Evaluation Transparency Notice"
            text={REGULATORY_DISCLAIMERS.partners}
          />
        </div>
      </section>

      {/* ─── 9. Veterinary Knowledge Center & B2B / DVM Portals CTA ─── */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#EAF4F8]/65 border-t border-[#D5E5EE]">
        <div className="max-w-7xl mx-auto space-y-12">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div className="space-y-2">
                <SectionBadge icon={BookOpen}>Farmer &amp; DVM Technical Education</SectionBadge>
                <SectionTitle>
                  {isUrdu ? (
                    <span className="mw-urdu block" dir="rtl">ویٹرنری علمی مرکز</span>
                  ) : (
                    "Veterinary Knowledge Center"
                  )}
                </SectionTitle>
              </div>
              <Link
                href={`${MW_BASE_PATH}/knowledge-center`}
                className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#008D80] hover:text-[#103B65]"
              >
                <span>Browse All Scientific Briefs</span>
                <ArrowRight size={15} />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {KNOWLEDGE_ARTICLES.slice(0, 3).map((art) => (
                <Link
                  key={art.slug}
                  href={`${MW_BASE_PATH}/knowledge-center/${art.slug}`}
                  className="mw-card group rounded-2xl bg-white border border-[#D5E5EE] overflow-hidden flex flex-col"
                >
                  <div className="relative h-44 bg-[#103B65]">
                    <Image
                      src={art.image}
                      alt={art.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#103B65]/90 text-white text-[11px] font-bold">
                      {art.category}
                    </span>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-[11px] font-bold text-[#008D80]">
                        {art.species} · {art.readTime}
                      </p>
                      <h3 className="mw-heading text-base font-extrabold text-[#103B65] group-hover:text-[#008D80] mt-1.5 leading-snug">
                        {isUrdu ? art.titleUr : art.title}
                      </h3>
                      <p className="text-xs text-[#526A80] mt-2 line-clamp-3 leading-relaxed">
                        {art.summary}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-[#008D80]">
                      <span>Read Technical Brief</span>
                      <ArrowRight size={13} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Dual B2B Distributor & Licensed DVM Portal Banner */}
          <div className="rounded-3xl bg-gradient-to-r from-[#103B65] via-[#0E4D71] to-[#008D80] text-white p-8 sm:p-10 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-bold text-[#70B544]">
                <Users size={14} />
                <span>Nationwide Veterinary Ecosystem</span>
              </span>
              <h2 className="mw-heading text-2xl sm:text-3xl font-extrabold text-white">
                {isUrdu ? (
                  <span className="mw-urdu block" dir="rtl">
                    پاکستان بھر میں مونٹی ویسٹ ڈیری فارما کے ساتھ شراکت داری کریں
                  </span>
                ) : (
                  "Partner With MONTEWEST DAIRY PHARMA Across Pakistan"
                )}
              </h2>
              <p className="text-sm sm:text-base text-[#EAF4F8]/90 max-w-2xl">
                Register as an RVMP-licensed veterinary doctor for clinical datasheets, apply for
                regional cold-chain distributorship, or request wholesale commercial dairy &amp;
                poultry quotations.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
              <Link
                href={`${MW_BASE_PATH}/distributors?tab=distributor`}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white text-[#103B65] hover:bg-[#EAF4F8] text-sm font-extrabold shadow-md transition-colors"
              >
                <span>Become a Distributor / B2B</span>
                <ArrowRight size={16} />
              </Link>
              <Link
                href={`${MW_BASE_PATH}/distributors?tab=vet-doctor`}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white text-sm font-bold transition-colors"
              >
                <Stethoscope size={16} />
                <span>Veterinary Doctor Portal</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <MontewestFooter />
      <DatasheetModal item={activeDatasheet} onClose={() => setActiveDatasheet(null)} />
    </main>
  );
}
