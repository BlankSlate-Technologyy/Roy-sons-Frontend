"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  Expand,
  MapPin,
  X,
} from "lucide-react";
import { CLINIC_BASE_PATH } from "../data/clinic-config";
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from "../data/gallery-blog-data";
import {
  MonteVetNavbar,
  MonteVetFooter,
  SectionLabel,
} from "./MonteVetShared";

export default function GalleryClient() {
  const [selectedCategory, setSelectedCategory] = useState("All Photos");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filtered = GALLERY_ITEMS.filter(
    (item) => selectedCategory === "All Photos" || item.category === selectedCategory
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev + 1) % filtered.length);
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) => (prev === 0 ? filtered.length - 1 : prev - 1));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex, filtered.length]);

  const activePhoto = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <main className="min-h-screen bg-white text-[#0F172A] overflow-x-hidden">
      <MonteVetNavbar />

      {/* ─── Header ─── */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 border-b border-slate-200 bg-gradient-to-b from-emerald-50/60 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <SectionLabel center>Hospital Facilities &amp; Clinical Activities</SectionLabel>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900 mb-3">
            Inside <span className="text-[#0B5D51]">MONTE VET SERVICES</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 font-medium leading-relaxed mb-7">
            Take a visual tour of our hospital reception lounges, 24/7 ICU monitoring bays, sterile surgical theaters, diagnostic labs, cold chain pharmacy, and field livestock programs.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {GALLERY_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setLightboxIndex(null);
                  }}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-colors cursor-pointer ${
                    active
                      ? "bg-[#0B5D51] text-white shadow-sm"
                      : "bg-white border border-slate-200 text-slate-700 hover:border-[#0B5D51]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Photo Grid ─── */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 bg-slate-50/50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((item, idx) => (
            <article
              key={item.id}
              onClick={() => setLightboxIndex(idx)}
              className="mv-card-hover rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-xs cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="relative w-full h-56 bg-slate-900 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 text-[#0B5D51] text-xs font-extrabold">
                    {item.category}
                  </span>
                  <span className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/45 text-white flex items-center justify-center opacity-85 group-hover:opacity-100 transition-opacity">
                    <Expand size={15} />
                  </span>
                  <div className="absolute bottom-3 left-3 right-3 flex items-center gap-1.5 text-xs font-bold text-emerald-200">
                    <MapPin size={13} />
                    <span>{item.location}</span>
                  </div>
                </div>

                <div className="p-5">
                  <h2 className="text-base sm:text-lg font-black text-slate-900 mb-2 group-hover:text-[#0B5D51] transition-colors">
                    {item.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.caption}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="max-w-4xl mx-auto mt-12 rounded-3xl bg-[#073B34] text-white p-7 sm:p-9 text-center">
          <h2 className="text-2xl sm:text-3xl font-black mb-2 text-white">
            Want to Visit Our Hospital in Person?
          </h2>
          <p className="text-sm sm:text-base text-emerald-100 mb-6 max-w-xl mx-auto">
            Pet parents and farm managers are welcome to tour our reception, diagnostic labs, and surgical bays during regular OPD hours.
          </p>
          <Link
            href={`${CLINIC_BASE_PATH}/book-appointment`}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white text-sm font-extrabold transition-colors"
          >
            <CalendarCheck size={17} />
            <span>Schedule a Clinic Visit</span>
          </Link>
        </div>
      </section>

      {/* ─── Lightbox Modal ─── */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-[10000] bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
        >
          <div
            className="relative w-full max-w-4xl rounded-3xl bg-white overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full h-[300px] sm:h-[460px] bg-slate-900">
              <Image
                src={activePhoto.image}
                alt={activePhoto.title}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 p-2.5 rounded-full bg-black/60 hover:bg-black/80 text-white cursor-pointer"
              >
                <X size={20} />
              </button>
              {filtered.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) => (prev === 0 ? filtered.length - 1 : prev - 1))
                    }
                    aria-label="Previous photo"
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-black/80 text-white cursor-pointer"
                  >
                    <ChevronLeft size={22} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((prev) => (prev + 1) % filtered.length)}
                    aria-label="Next photo"
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-black/80 text-white cursor-pointer"
                  >
                    <ChevronRight size={22} />
                  </button>
                </>
              )}
            </div>

            <div className="p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-[#0B5D51] text-xs font-extrabold">
                  {activePhoto.category}
                </span>
                <span className="text-xs font-bold text-slate-500">
                  {activePhoto.location} · Photo {lightboxIndex + 1} of {filtered.length}
                </span>
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-1.5">{activePhoto.title}</h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {activePhoto.caption}
              </p>
            </div>
          </div>
        </div>
      )}

      <MonteVetFooter />
    </main>
  );
}
