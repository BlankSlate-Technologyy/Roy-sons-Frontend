"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarCheck, Clock, Search, Stethoscope } from "lucide-react";
import { CLINIC_BASE_PATH } from "../data/clinic-config";
import { VETERINARY_SERVICES, SERVICE_CATEGORIES } from "../data/services-data";
import {
  MonteVetNavbar,
  MonteVetFooter,
  SectionLabel,
  ServiceIcon,
} from "./MonteVetShared";

export default function ServicesClient() {
  const [selectedCategory, setSelectedCategory] = useState("All Services");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("category");
    const q = params.get("q");
    if (cat && SERVICE_CATEGORIES.includes(cat)) {
      setSelectedCategory(cat);
    }
    if (q) setSearchQuery(q);
  }, []);

  const query = searchQuery.trim().toLowerCase();
  const filtered = VETERINARY_SERVICES.filter((svc) => {
    const matchCategory =
      selectedCategory === "All Services" || svc.category === selectedCategory;
    const matchQuery =
      !query ||
      svc.title.toLowerCase().includes(query) ||
      svc.summary.toLowerCase().includes(query) ||
      svc.species.toLowerCase().includes(query) ||
      svc.category.toLowerCase().includes(query) ||
      svc.badge.toLowerCase().includes(query);
    return matchCategory && matchQuery;
  });

  return (
    <main className="min-h-screen bg-white text-[#0F172A] overflow-x-hidden">
      <MonteVetNavbar />

      {/* ─── Hero Header ─── */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 border-b border-slate-200 bg-gradient-to-b from-emerald-50/60 to-white">
        <div className="max-w-7xl mx-auto text-center max-w-3xl">
          <SectionLabel center>Complete Veterinary Treatment Directory</SectionLabel>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900 mb-4">
            All 25 <span className="text-[#0B5D51]">Veterinary &amp; Animal Healthcare</span> Services
          </h1>
          <p className="text-base sm:text-lg text-slate-600 font-medium leading-relaxed mb-7">
            Explore our complete range of companion pet medicine, surgical care, advanced diagnostics, livestock farm visits, mobile home vet visits, and international travel documentation.
          </p>

          <div className="relative max-w-xl mx-auto">
            <Search size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search treatments by name, symptom, or animal (e.g. Dental, Cardiology, Cow, Microchip)..."
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-slate-300 bg-white text-sm sm:text-base font-medium shadow-xs focus:outline-none focus:ring-2 focus:ring-[#0B5D51]"
            />
          </div>
        </div>
      </section>

      {/* ─── Sticky Category Filter Bar ─── */}
      <section className="py-4 px-4 sm:px-6 lg:px-8 border-b border-slate-200 bg-white sticky top-[72px] z-30 shadow-xs">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 mv-scrollbar-none w-full md:w-auto">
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
          <span className="text-sm font-bold text-slate-600 whitespace-nowrap">
            {filtered.length} of {VETERINARY_SERVICES.length} services
          </span>
        </div>
      </section>

      {/* ─── Services Grid ─── */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 bg-slate-50/50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto">
          {filtered.length === 0 ? (
            <div className="bg-white rounded-3xl border border-slate-200 py-16 px-6 text-center">
              <Stethoscope size={46} className="mx-auto text-slate-300 mb-3" />
              <h2 className="text-xl font-bold text-slate-800 mb-2">
                No treatments found matching &ldquo;{searchQuery}&rdquo;
              </h2>
              <p className="text-base text-slate-600 mb-6">
                Reset your search or pick another category to see all 25 veterinary services.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All Services");
                }}
                className="px-6 py-3 rounded-xl bg-[#0B5D51] text-white text-sm font-extrabold cursor-pointer"
              >
                Show All 25 Services
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((svc) => (
                <article
                  key={svc.slug}
                  className="mv-card-hover rounded-3xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between shadow-xs group"
                >
                  <div>
                    <div className="relative w-full h-52 bg-slate-900 overflow-hidden">
                      <Image
                        src={svc.image}
                        alt={svc.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                      <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                        <span className="px-2.5 py-1 rounded-full bg-white/95 text-[#0F172A] text-xs font-black">
                          #{String(svc.number).padStart(2, "0")}
                        </span>
                        <span className="px-3 py-1 rounded-full bg-[#0B5D51] text-white text-xs font-bold">
                          {svc.badge}
                        </span>
                      </div>
                      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2 text-xs font-bold text-emerald-200">
                        <span className="truncate">{svc.species}</span>
                        <span className="text-white flex-shrink-0">{svc.feeEstimate}</span>
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-2.5">
                        <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#0B5D51] flex items-center justify-center flex-shrink-0">
                          <ServiceIcon name={svc.icon} size={20} />
                        </div>
                        <div>
                          <span className="text-xs font-bold uppercase tracking-wider text-[#0B5D51] block">
                            {svc.category}
                          </span>
                          <h2 className="text-lg font-black text-slate-900 leading-snug group-hover:text-[#0B5D51] transition-colors">
                            {svc.title}
                          </h2>
                        </div>
                      </div>

                      <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed mb-4">
                        {svc.summary}
                      </p>

                      <div className="flex items-center gap-2 text-xs font-bold text-slate-500 pt-3 border-t border-slate-100">
                        <Clock size={14} className="text-[#0B5D51]" />
                        <span>Typical Duration: {svc.duration}</span>
                      </div>
                    </div>
                  </div>

                  <div className="px-6 pb-6 flex items-center gap-2.5">
                    <Link
                      href={`${CLINIC_BASE_PATH}/services/${svc.slug}`}
                      className="flex-1 py-2.5 px-4 rounded-xl border border-slate-200 hover:border-[#0B5D51] text-slate-800 hover:text-[#0B5D51] text-sm font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <span>View Treatment</span>
                      <ArrowRight size={15} />
                    </Link>
                    <Link
                      href={`${CLINIC_BASE_PATH}/book-appointment?service=${encodeURIComponent(svc.title)}`}
                      className="flex-1 py-2.5 px-4 rounded-xl bg-[#0B5D51] hover:bg-[#073B34] text-white text-sm font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <CalendarCheck size={15} />
                      <span>Book</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <MonteVetFooter />
    </main>
  );
}
