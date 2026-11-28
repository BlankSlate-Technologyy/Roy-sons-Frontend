"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { RoysNavbar, RoysFooter } from "../_shared";
import { INDUSTRIES_LIST } from "../industries-data";

export default function IndustriesPage() {
  return (
    <main className="min-h-screen bg-white text-[#0f2b48] font-sans antialiased selection:bg-[#2563eb] selection:text-white overflow-hidden">
      <RoysNavbar active="Industries" />

      {/* ─── Hero Section ─────────────────────────────────────────────────── */}
      <section className="relative bg-[#07152b] text-white pt-10 pb-12 lg:pt-12 lg:pb-14 px-6 overflow-hidden">
        <div className="relative z-10 mx-auto max-w-screen-xl text-center">
          <div
            data-aos="fade-down"
            data-aos-duration="600"
            className="inline-block px-4 py-1.5 rounded-full border border-[#B49438] bg-[#B49438]/15 text-[#d4af37] text-xs sm:text-[13px] font-bold uppercase tracking-wider mb-3.5"
          >
            CROSS-SECTOR SPECIALIZATION
          </div>
          <h1
            data-aos="fade-up"
            data-aos-delay="100"
            data-aos-duration="700"
            className="text-3xl sm:text-4xl lg:text-[46px] font-black leading-[1.16] tracking-tight text-white mb-3.5 max-w-3xl mx-auto"
          >
            Industries &amp; Institutional Sectors We Serve
          </h1>
          <p
            data-aos="fade-up"
            data-aos-delay="200"
            data-aos-duration="700"
            className="text-[15.5px] sm:text-lg text-slate-200 leading-relaxed max-w-2xl mx-auto font-normal"
          >
            Tailored engineering, medical technologies, and infrastructure delivery across public healthcare, armed forces, academia, and global research institutions.
          </p>
        </div>
      </section>

      {/* ─── Industries Grid ───────────────────────────────────────────────── */}
      <section className="py-10 sm:py-12 px-6 bg-[#f8fafc]">
        <div className="mx-auto max-w-screen-xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {INDUSTRIES_LIST.map((ind, idx) => (
              <Link
                key={ind.slug}
                href={"/group-companies/roys-roys/industries/" + ind.slug}
                data-aos="zoom-in"
                data-aos-delay={(idx % 4) * 60 + Math.floor(idx / 4) * 50}
                className="p-6 rounded-2xl border border-slate-200 bg-white hover:border-[#009688] hover:shadow-lg transition-all duration-300 flex flex-col justify-between group no-underline"
              >
                <div>
                  <div className="w-15 h-15 rounded-xl bg-[#f0fdfa] border border-[#0a7a8c]/25 flex items-center justify-center mb-4 group-hover:bg-gradient-to-r group-hover:from-[#0077b6] group-hover:via-[#009688] group-hover:to-[#02b875] group-hover:border-transparent group-hover:shadow-[0_4px_16px_rgba(0,150,136,0.35)] transition-all duration-300 shadow-xs">
                    <ind.icon size={32} strokeWidth={1.8} className="text-[#0a7a8c] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-lg font-black text-[#0f2b48] group-hover:text-[#009688] transition-colors mb-2">
                    {ind.title}
                  </h3>
                  <p className="text-[14.5px] sm:text-[15px] text-slate-600 leading-relaxed mb-4 line-clamp-3">
                    {ind.desc || ind.tagline}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0a7a8c] group-hover:text-[#009688] group-hover:translate-x-0.5 transition-all">
                  <span>Explore Sector</span>
                  <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <RoysFooter />
    </main>
  );
}
