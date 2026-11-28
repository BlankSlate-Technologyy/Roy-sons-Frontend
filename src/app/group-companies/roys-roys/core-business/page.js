"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { RoysNavbar, RoysFooter } from "../_shared";
import { CORE_BUSINESS_AREAS } from "../core-business-data";

export default function CoreBusinessIndexPage() {
  return (
    <main className="min-h-screen bg-white text-[#0f2b48] font-sans antialiased selection:bg-[#2563eb] selection:text-white overflow-hidden">
      <RoysNavbar active="Services" />

      {/* ─── Hero Section ─────────────────────────────────────────────────── */}
      <section className="relative bg-[#07152b] text-white pt-10 pb-12 lg:pt-12 lg:pb-14 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none select-none">
          <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-[#2563eb]/12 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-screen-xl text-center">
          <div
            data-aos="fade-down"
            data-aos-duration="600"
            className="inline-block px-4 py-1.5 rounded-full border border-[#B49438] bg-[#B49438]/15 text-[#d4af37] text-xs sm:text-[13px] font-bold uppercase tracking-wider mb-3.5"
          >
            ROYS &amp; ROYS INTERNATIONAL DIVISIONS
          </div>

          <h1
            data-aos="fade-up"
            data-aos-delay="100"
            data-aos-duration="700"
            className="text-3xl sm:text-4xl lg:text-[46px] font-black leading-[1.16] tracking-tight text-white mb-4 max-w-3xl mx-auto"
          >
            Core Business Areas &amp; Engineering Divisions
          </h1>

          <p
            data-aos="fade-up"
            data-aos-delay="200"
            data-aos-duration="700"
            className="text-[15.5px] sm:text-lg text-slate-200 leading-relaxed max-w-2xl mx-auto mb-6 font-normal"
          >
            Explore our specialized divisions delivering turnkey hospital infrastructure, biomedical precision, facility engineering, and sovereign institutional contracting.
          </p>

          <div
            data-aos="fade-up"
            data-aos-delay="300"
            className="flex flex-wrap items-center justify-center gap-3"
          >
            <Link
              href="/group-companies/roys-roys/contact"
              className="roys-quote-btn px-6 py-3 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-bold text-sm uppercase tracking-wider transition-all duration-200 shadow-md flex items-center gap-2"
            >
              <span>Schedule Engineering Consultation</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Core Business 7 Cards Grid ──────────────────────────────────── */}
      <section className="py-10 sm:py-12 px-6 bg-[#f8fafc]">
        <div className="mx-auto max-w-screen-xl">
          <div data-aos="fade-up" className="text-center max-w-2xl mx-auto mb-8">
            <span className="inline-block px-3.5 py-1 rounded bg-blue-50 text-[#2563eb] text-xs sm:text-[13px] font-bold uppercase tracking-wider mb-2.5">
              SEVEN STRATEGIC PILLARS
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black uppercase tracking-wider text-[#0f2b48] mb-2.5">
              Specialized Business Divisions
            </h2>
            <p className="text-[15px] sm:text-base text-slate-600">
              Click on any division to explore its dedicated technical specifications, capabilities, and case studies.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_BUSINESS_AREAS.map((area, idx) => {
              const Icon = area.icon;
              return (
                <Link
                  key={area.slug}
                  href={`/group-companies/roys-roys/core-business/${area.slug}`}
                  data-aos="fade-up"
                  data-aos-delay={(idx % 3) * 80}
                  className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs hover:border-[#2563eb] hover:shadow-xl transition-all duration-300 flex flex-col justify-between group no-underline"
                >
                  <div>
                    <div className="relative h-52 w-full bg-slate-900 overflow-hidden">
                      <Image
                        src={area.heroImage}
                        alt={area.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#07152b] via-[#07152b]/35 to-transparent" />
                      <div className="absolute top-3.5 left-3.5">
                        <span className="text-xs font-extrabold uppercase tracking-wider bg-[#0f2b48]/90 text-[#38bdf8] border border-white/20 px-3 py-1 rounded-full">
                          Division #{area.number}
                        </span>
                      </div>
                      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
                        <div className="w-10 h-10 rounded-lg bg-[#2563eb] text-white flex items-center justify-center shadow-xs">
                          <Icon size={20} />
                        </div>
                      </div>
                    </div>

                    <div className="p-6">
                      <h3 className="text-xl font-black text-[#0f2b48] group-hover:text-[#2563eb] transition-colors mb-2 leading-tight">
                        {area.title}
                      </h3>
                      <p className="text-[14.5px] sm:text-[15px] text-slate-600 leading-relaxed mb-4 line-clamp-3">
                        {area.tagline}
                      </p>

                      <div className="grid grid-cols-2 gap-3 pt-3.5 border-t border-slate-100">
                        {area.stats.slice(0, 2).map((st) => (
                          <div key={st.label}>
                            <span className="text-base font-black text-[#0f2b48] block">
                              {st.value}
                            </span>
                            <span className="text-xs text-slate-500 font-semibold uppercase tracking-wide block truncate">
                              {st.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-6 pb-5 pt-0 flex items-center justify-between text-sm font-bold text-[#2563eb] group-hover:text-[#1d4ed8]">
                    <span>Explore Full Division Profile</span>
                    <ArrowRight size={15} className="group-hover:translate-x-1.5 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <RoysFooter />
    </main>
  );
}
