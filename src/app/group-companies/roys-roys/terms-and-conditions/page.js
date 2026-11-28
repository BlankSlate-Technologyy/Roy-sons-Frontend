"use client";

import { RoysNavbar, RoysFooter } from "../_shared";

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-white text-[#0f2b48] font-sans antialiased selection:bg-[#2563eb] selection:text-white overflow-hidden">
      <RoysNavbar active="About Us" />

      {/* ─── Hero Section ─────────────────────────────────────────────────── */}
      <section className="relative bg-[#07152b] text-white pt-10 pb-12 lg:pt-12 lg:pb-14 px-6 overflow-hidden">
        <div className="relative z-10 mx-auto max-w-screen-xl text-center">
          <div
            data-aos="fade-down"
            data-aos-duration="600"
            className="inline-block px-4 py-1.5 rounded-full border border-[#B49438] bg-[#B49438]/15 text-[#d4af37] text-xs sm:text-[13px] font-bold uppercase tracking-wider mb-3.5"
          >
            LEGAL &amp; CONTRACTUAL GOVERNANCE
          </div>
          <h1
            data-aos="fade-up"
            data-aos-delay="100"
            data-aos-duration="700"
            className="text-3xl sm:text-4xl lg:text-[44px] font-black leading-[1.18] tracking-tight text-white mb-3.5 max-w-3xl mx-auto"
          >
            Terms of Service &amp; Institutional Contracting
          </h1>
          <p
            data-aos="fade-up"
            data-aos-delay="200"
            data-aos-duration="700"
            className="text-[15.5px] sm:text-lg text-slate-200 leading-relaxed max-w-2xl mx-auto font-normal"
          >
            Standard operating conditions, project commissioning protocols, and international supply warranties of ROYS &amp; ROYS International.
          </p>
        </div>
      </section>

      {/* ─── Content Section ───────────────────────────────────────────────── */}
      <section className="py-10 sm:py-12 px-6 bg-white">
        <div className="mx-auto max-w-4xl space-y-5 text-[15px] sm:text-base text-slate-700 leading-relaxed">
          <div data-aos="fade-up" data-aos-delay="100" className="p-6 sm:p-7 rounded-2xl bg-[#f8fafc] border border-slate-200">
            <h3 className="text-lg sm:text-xl font-bold text-[#0f2b48] mb-2">1. Contractual Scope &amp; Deliverables</h3>
            <p>
              All engineering projects, turnkey hospital suites, and medical device supplies are governed by formal bilateral contracts and site-specific Acceptance Tests (SAT/FAT).
            </p>
          </div>

          <div data-aos="fade-up" data-aos-delay="200" className="p-6 sm:p-7 rounded-2xl bg-[#f8fafc] border border-slate-200">
            <h3 className="text-lg sm:text-xl font-bold text-[#0f2b48] mb-2">2. Warranty &amp; SLA Guarantees</h3>
            <p>
              Equipment supplied by ROYS &amp; ROYS International includes standard OEM manufacturer warranties and certified biomedical technical support services.
            </p>
          </div>

          <div data-aos="fade-up" data-aos-delay="300" className="p-6 sm:p-7 rounded-2xl bg-[#f8fafc] border border-slate-200">
            <h3 className="text-lg sm:text-xl font-bold text-[#0f2b48] mb-2">3. Jurisdiction &amp; International Law</h3>
            <p>
              International trade transactions adhere to standard Incoterms® 2020 rules and applicable regional trade governance frameworks.
            </p>
          </div>
        </div>
      </section>

      <RoysFooter />
    </main>
  );
}
