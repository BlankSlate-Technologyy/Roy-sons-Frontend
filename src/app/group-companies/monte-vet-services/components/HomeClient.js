"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  MessageCircle,
  Phone,
  Quote,
  Search,
  ShieldAlert,
  Sparkles,
  Star,
  Stethoscope,
  Video,
  Ambulance,
} from "lucide-react";
import {
  CLINIC_BASE_PATH,
  CLINIC_CONFIG,
  HERO_SLIDES,
  CLINIC_STATS,
  CLIENT_TESTIMONIALS,
  HOME_FAQS,
  getWhatsAppLink,
} from "../data/clinic-config";
import { VETERINARY_SERVICES, SERVICE_CATEGORIES } from "../data/services-data";
import { BLOG_POSTS } from "../data/gallery-blog-data";
import {
  MonteVetNavbar,
  MonteVetFooter,
  SectionLabel,
  SectionHeading,
  AnimatedCounter,
  ServiceIcon,
  EmergencyTriageModal,
} from "./MonteVetShared";
import MonteVetTeamSection from "./MonteVetTeamSection";

export default function HomeClient() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Services");
  const [showAllServices, setShowAllServices] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [emergencyOpen, setEmergencyOpen] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const query = searchQuery.trim().toLowerCase();
  const isFiltering = Boolean(query) || selectedCategory !== "All Services";

  const filteredServices = VETERINARY_SERVICES.filter((svc) => {
    const matchCategory =
      selectedCategory === "All Services" || svc.category === selectedCategory;
    const matchQuery =
      !query ||
      svc.title.toLowerCase().includes(query) ||
      svc.summary.toLowerCase().includes(query) ||
      svc.species.toLowerCase().includes(query) ||
      svc.category.toLowerCase().includes(query);
    return matchCategory && matchQuery;
  });

  const displayedServices =
    isFiltering || showAllServices
      ? filteredServices
      : filteredServices.filter((s) => s.featured).slice(0, 8);

  return (
    <main className="min-h-screen bg-white text-[#0F172A] overflow-x-hidden">
      <MonteVetNavbar />

      {/* ─── Hero Slider Banner ─── */}
      <section
        className="relative w-full h-[500px] sm:h-[540px] lg:h-[580px] bg-[#073B34] overflow-hidden select-none"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {HERO_SLIDES.map((slide, idx) => {
          const active = idx === currentSlide;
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
                className={`object-cover object-center transition-transform duration-[7000ms] ease-out ${
                  active ? "scale-105" : "scale-100"
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#04231E]/92 via-[#073B34]/75 to-[#073B34]/20" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#04231E]/85 via-transparent to-black/25" />

              <div className="relative z-20 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
                <div className="max-w-2xl text-white">
                  <div className="flex flex-wrap items-center gap-2.5 mb-3.5">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-xs sm:text-[13px] font-extrabold uppercase tracking-wider text-white">
                      <Sparkles size={14} className="text-amber-300" />
                      <span>{slide.badge}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0B5D51] border border-emerald-400/40 text-xs font-bold uppercase tracking-wider text-emerald-100">
                      <CheckCircle2 size={13} className="text-amber-300" />
                      <span>{slide.tag}</span>
                    </span>
                  </div>

                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight mb-4 text-white">
                    {slide.title}
                  </h1>

                  <p className="text-base sm:text-lg text-emerald-50 font-medium leading-relaxed mb-7">
                    {slide.subtitle}
                  </p>

                  <div className="flex flex-wrap items-center gap-3.5">
                    <Link
                      href={slide.primaryLink}
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white text-sm sm:text-[15px] font-extrabold shadow-xl transition-colors"
                    >
                      <CalendarCheck size={18} />
                      <span>{slide.primaryCta}</span>
                    </Link>

                    <Link
                      href={slide.secondaryLink}
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/35 text-white text-sm sm:text-[15px] font-extrabold backdrop-blur-xs transition-colors"
                    >
                      <span>{slide.secondaryCta}</span>
                      <ArrowRight size={17} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Slider Controls */}
        <button
          type="button"
          onClick={() =>
            setCurrentSlide((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1))
          }
          aria-label="Previous Slide"
          className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/15 hover:bg-white/30 text-white border border-white/25 backdrop-blur-md transition-colors cursor-pointer"
        >
          <ChevronLeft size={22} />
        </button>

        <button
          type="button"
          onClick={() => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
          aria-label="Next Slide"
          className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/15 hover:bg-white/30 text-white border border-white/25 backdrop-blur-md transition-colors cursor-pointer"
        >
          <ChevronRight size={22} />
        </button>

        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5">
          {HERO_SLIDES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setCurrentSlide(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                i === currentSlide ? "w-8 bg-amber-400" : "w-2.5 bg-white/45 hover:bg-white/75"
              }`}
            />
          ))}
        </div>
      </section>

      {/* ─── Quick Action & Emergency Triage Bar ─── */}
      <section className="bg-emerald-50/70 border-b border-emerald-100 py-5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm flex flex-col lg:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3.5 w-full lg:w-auto">
              <div className="w-12 h-12 rounded-2xl bg-red-50 border border-red-100 text-red-600 flex items-center justify-center flex-shrink-0">
                <ShieldAlert size={24} />
              </div>
              <div>
                <p className="text-sm sm:text-base font-black text-slate-900">
                  Need Immediate Veterinary Assistance?
                </p>
                <p className="text-xs sm:text-sm font-medium text-slate-600">
                  24/7 Emergency ICU · Mobile Home Visits · Online Telemedicine · Dairy Farm Dispatch
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto">
              <button
                type="button"
                onClick={() => setEmergencyOpen(true)}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-extrabold transition-colors cursor-pointer"
              >
                <Phone size={16} />
                <span>24/7 Emergency Desk</span>
              </button>
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-extrabold transition-colors"
              >
                <MessageCircle size={16} />
                <span>WhatsApp Vet</span>
              </a>
              <Link
                href={`${CLINIC_BASE_PATH}/book-appointment`}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0B5D51] hover:bg-[#073B34] text-white text-sm font-extrabold transition-colors"
              >
                <CalendarCheck size={16} />
                <span>Book Slot</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Impact Counters ─── */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
            {CLINIC_STATS.map((stat, i) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-200 p-5 text-center flex flex-col items-center justify-center bg-slate-50/50 hover:bg-white hover:shadow-md transition-all"
              >
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-[#0B5D51] flex items-center justify-center mb-3">
                  <ServiceIcon name={stat.icon} size={23} />
                </div>
                <div className="text-[#0B5D51] mb-1">
                  <AnimatedCounter targetValue={stat.value} duration={1300 + i * 100} />
                </div>
                <p className="text-xs sm:text-[13px] font-bold text-slate-600 whitespace-pre-line">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Searchable Veterinary Services Showcase (All 25 Services) ─── */}
      <section
        id="services"
        className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-200 bg-slate-50/60"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-8">
            <SectionLabel center>Comprehensive Veterinary Medicine</SectionLabel>
            <SectionHeading center className="mb-3">
              25 Modern <span className="text-[#0B5D51]">Veterinary Services</span> Under One Roof
            </SectionHeading>
            <p className="text-base text-slate-600 font-medium leading-relaxed">
              From routine checkups, immunization, and dental scaling to digital X ray imaging, orthopedic surgery, artificial insemination, and farm herd visits.
            </p>
          </div>

          {/* Search + Category Pills */}
          <div className="bg-white rounded-3xl border border-slate-200 p-4 sm:p-5 mb-8 shadow-xs">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-4 pb-4 border-b border-slate-100">
              <div className="relative w-full md:max-w-lg">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search all 25 treatments (e.g. Vaccination, X Ray, Dental, Cattle, Travel)..."
                  className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-50/60 text-sm sm:text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#0B5D51]"
                />
              </div>

              <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
                <span className="text-sm font-bold text-slate-600">
                  Showing {displayedServices.length} of {filteredServices.length} treatments
                </span>
                <Link
                  href={`${CLINIC_BASE_PATH}/services`}
                  className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#0B5D51] hover:underline whitespace-nowrap"
                >
                  <span>Full Directory</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1 mv-scrollbar-none">
              {SERVICE_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-[13px] font-extrabold whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? "bg-[#0B5D51] text-white shadow-sm"
                        : "bg-slate-50 border border-slate-200 text-slate-700 hover:border-[#0B5D51] hover:bg-white"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {displayedServices.length === 0 ? (
            <div className="bg-white rounded-3xl border border-slate-200 py-14 px-6 text-center">
              <Stethoscope size={44} className="mx-auto text-slate-300 mb-3" />
              <h3 className="text-xl font-bold text-slate-800 mb-2">
                No veterinary services matched your search
              </h3>
              <p className="text-base text-slate-600 mb-5">
                Try searching with another term or clear filters to explore all 25 treatments.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All Services");
                }}
                className="px-6 py-3 rounded-xl bg-[#0B5D51] text-white text-sm font-bold cursor-pointer"
              >
                Reset Search &amp; Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {displayedServices.map((svc) => (
                <article
                  key={svc.slug}
                  className="mv-card-hover rounded-3xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between shadow-xs group"
                >
                  <div>
                    <div className="relative w-full h-44 bg-slate-900 overflow-hidden">
                      <Image
                        src={svc.image}
                        alt={svc.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 text-[#0F172A] text-xs font-extrabold shadow-xs">
                        #{String(svc.number).padStart(2, "0")}
                      </span>
                      <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#0B5D51] text-white text-xs font-bold shadow-xs">
                        {svc.badge}
                      </span>
                      <span className="absolute bottom-2.5 left-3 right-3 text-xs font-bold text-emerald-200 truncate">
                        {svc.species}
                      </span>
                    </div>

                    <div className="p-5">
                      <div className="flex items-center gap-2.5 mb-2.5">
                        <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#0B5D51] flex items-center justify-center flex-shrink-0">
                          <ServiceIcon name={svc.icon} size={18} />
                        </div>
                        <h3 className="text-base sm:text-[17px] font-black text-slate-900 leading-snug group-hover:text-[#0B5D51] transition-colors">
                          {svc.title}
                        </h3>
                      </div>

                      <p className="text-sm text-slate-600 leading-relaxed line-clamp-3 mb-3">
                        {svc.summary}
                      </p>

                      <div className="flex items-center justify-between text-xs font-bold text-slate-500 pt-2 border-t border-slate-100">
                        <span className="inline-flex items-center gap-1">
                          <Clock size={13} className="text-[#0B5D51]" />
                          {svc.duration}
                        </span>
                        <span className="text-[#0B5D51]">{svc.feeEstimate}</span>
                      </div>
                    </div>
                  </div>

                  <div className="px-5 pb-5 flex items-center gap-2">
                    <Link
                      href={`${CLINIC_BASE_PATH}/services/${svc.slug}`}
                      className="flex-1 py-2.5 px-3 rounded-xl border border-slate-200 hover:border-[#0B5D51] text-slate-800 hover:text-[#0B5D51] text-xs sm:text-sm font-extrabold text-center transition-colors"
                    >
                      Details
                    </Link>
                    <Link
                      href={`${CLINIC_BASE_PATH}/book-appointment?service=${encodeURIComponent(svc.title)}`}
                      className="flex-1 py-2.5 px-3 rounded-xl bg-[#0B5D51] hover:bg-[#073B34] text-white text-xs sm:text-sm font-extrabold text-center transition-colors"
                    >
                      Book Now
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}

          {!isFiltering && (
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={() => setShowAllServices((prev) => !prev)}
                className="px-6 py-3.5 rounded-xl bg-[#0B5D51] hover:bg-[#073B34] text-white text-sm font-extrabold shadow-sm transition-colors cursor-pointer"
              >
                {showAllServices
                  ? "Show Featured 8 Services"
                  : `Expand All ${VETERINARY_SERVICES.length} Services Here`}
              </button>
              <Link
                href={`${CLINIC_BASE_PATH}/services`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-slate-300 bg-white hover:border-[#0B5D51] text-slate-800 hover:text-[#0B5D51] text-sm font-extrabold transition-colors"
              >
                <span>Open Dedicated Services Page</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* ─── Flexible Care Channels: Clinic, Mobile Home Visit, Telemedicine, Farm Visits ─── */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#073B34] text-white border-b border-emerald-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <SectionLabel light>Care Wherever Your Animal Needs Us</SectionLabel>
              <SectionHeading light className="mb-4">
                Clinic Hospital, Home Visits &amp; Online Telemedicine
              </SectionHeading>
              <p className="text-base text-emerald-100 leading-relaxed mb-6">
                Whether you prefer our calm fear free hospital suites, a doorstep mobile vet visit for anxious pets, live video triage from anywhere in Pakistan, or scheduled dairy farm rounds, MONTE VET SERVICES adapts around your animal's comfort.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href={`${CLINIC_BASE_PATH}/book-appointment`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white text-sm font-extrabold shadow-lg transition-colors"
                >
                  <CalendarCheck size={17} />
                  <span>Book Your Visit Online</span>
                </Link>
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white text-sm font-extrabold transition-colors"
                >
                  <MessageCircle size={17} />
                  <span>WhatsApp Care Team</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[
                {
                  icon: ShieldAlert,
                  title: "24/7 Emergency & Trauma ICU",
                  desc: "Immediate walk in stabilization for poisoning, respiratory distress, heatstroke, accidents, and urgent surgeries.",
                  href: `${CLINIC_BASE_PATH}/services/emergency-critical-veterinary-care`,
                },
                {
                  icon: Ambulance,
                  title: "Mobile Vet & Home Visits",
                  desc: "Licensed DVM doctors visit your residence across Lahore and Islamabad for checkups, vaccines, and gentle senior care.",
                  href: `${CLINIC_BASE_PATH}/services/mobile-veterinary-services-home-visits`,
                },
                {
                  icon: Video,
                  title: "Online Video Telemedicine",
                  desc: "Nationwide WhatsApp and Zoom veterinary consultations for second opinions, diet charts, and lab report reviews.",
                  href: `${CLINIC_BASE_PATH}/services/online-veterinary-consultation-telemedicine`,
                },
                {
                  icon: Stethoscope,
                  title: "Livestock & Dairy Farm Rounds",
                  desc: "On site herd vaccination, artificial insemination, ultrasound pregnancy scanning, and biosecurity audits.",
                  href: `${CLINIC_BASE_PATH}/services/livestock-health-farm-veterinary-visits`,
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <Link
                    key={card.title}
                    href={card.href}
                    className="p-6 rounded-2xl bg-white/8 hover:bg-white/14 border border-white/15 transition-colors group"
                  >
                    <div className="w-11 h-11 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center mb-3.5">
                      <Icon size={22} />
                    </div>
                    <h3 className="text-lg font-black text-white mb-2 group-hover:text-amber-300 transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-sm text-emerald-100/90 leading-relaxed">{card.desc}</p>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Veterinary Doctors Team Section ─── */}
      <MonteVetTeamSection variant="home" bgClass="bg-white" />

      {/* ─── Client Testimonials ─── */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-200 bg-emerald-50/40">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <SectionLabel center>Trusted By Pet Parents &amp; Farm Owners</SectionLabel>
            <SectionHeading center className="mb-3">
              Stories of Recovery &amp; <span className="text-[#0B5D51]">Compassionate Care</span>
            </SectionHeading>
            <p className="text-base text-slate-600 font-medium">
              Real experiences from families and commercial livestock managers who trust MONTE VET SERVICES.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CLIENT_TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="rounded-3xl border border-slate-200 bg-white p-6 flex flex-col justify-between shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-0.5 text-amber-500">
                      {Array.from({ length: t.rating }).map((_, idx) => (
                        <Star key={idx} size={15} fill="currentColor" />
                      ))}
                    </div>
                    <Quote size={20} className="text-emerald-200" />
                  </div>

                  <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed mb-5">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <p className="text-sm font-black text-slate-900">{t.name}</p>
                  <p className="text-xs font-semibold text-slate-500 mb-2">{t.petInfo}</p>
                  <span className="inline-block px-2.5 py-1 rounded-lg bg-emerald-50 text-[#0B5D51] text-xs font-bold">
                    {t.serviceUsed}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Latest Blog & Pet Care Tips ─── */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
            <div>
              <SectionLabel>Veterinary Education &amp; Pet Care Tips</SectionLabel>
              <SectionHeading>
                Latest Articles From Our <span className="text-[#0B5D51]">Doctors</span>
              </SectionHeading>
            </div>
            <Link
              href={`${CLINIC_BASE_PATH}/blog`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 hover:border-[#0B5D51] text-slate-800 hover:text-[#0B5D51] text-sm font-extrabold transition-colors self-start md:self-auto"
            >
              <BookOpen size={16} />
              <span>Read All 6 Guides</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <article
                key={post.slug}
                className="mv-card-hover rounded-3xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between shadow-xs group"
              >
                <div>
                  <div className="relative w-full h-48 bg-slate-100 overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white/95 text-[#0B5D51] text-xs font-extrabold shadow-xs">
                      {post.category}
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-3 text-xs font-semibold text-slate-500 mb-2">
                      <span>{post.date}</span>
                      <span>·</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="text-lg font-black text-slate-900 leading-snug mb-2.5 group-hover:text-[#0B5D51] transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700">{post.author}</span>
                  <Link
                    href={`${CLINIC_BASE_PATH}/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-extrabold text-[#0B5D51] hover:underline"
                  >
                    <span>Read Guide</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQs Section ─── */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-200 bg-slate-50/60">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-9">
            <SectionLabel center>Helpful Information</SectionLabel>
            <SectionHeading center className="mb-3">
              Frequently Asked Questions
            </SectionHeading>
            <p className="text-base text-slate-600 font-medium">
              Quick answers about emergency triage, home visits, vaccinations, livestock care, and pet travel certificates.
            </p>
          </div>

          <div className="space-y-3.5">
            {HOME_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 text-base sm:text-lg font-bold text-slate-900 cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      size={20}
                      className={`text-[#0B5D51] flex-shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-3 border-t border-slate-100 text-sm sm:text-base text-slate-600 leading-relaxed bg-slate-50/40">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Bottom Appointment Banner ─── */}
      <section className="py-12 sm:py-14 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-[#0B5D51] to-[#073B34] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <SectionLabel center light>Schedule Today</SectionLabel>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3 text-white">
            Give Your Pet or Herd the Care They Deserve
          </h2>
          <p className="text-base sm:text-lg text-emerald-100 leading-relaxed mb-7 max-w-2xl mx-auto">
            {CLINIC_CONFIG.tagline} Book an in clinic checkup, mobile home visit, online video consultation, or farm visit in less than 60 seconds.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href={`${CLINIC_BASE_PATH}/book-appointment`}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white text-sm sm:text-base font-extrabold shadow-lg transition-colors"
            >
              <CalendarCheck size={18} />
              <span>Book Appointment Online</span>
            </Link>
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white text-[#073B34] hover:bg-emerald-50 text-sm sm:text-base font-extrabold shadow-lg transition-colors"
            >
              <MessageCircle size={18} className="text-[#16A34A]" />
              <span>WhatsApp {CLINIC_CONFIG.whatsappDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      <EmergencyTriageModal isOpen={emergencyOpen} onClose={() => setEmergencyOpen(false)} />
      <MonteVetFooter />
    </main>
  );
}
