"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, PhoneCall, ShieldCheck, Building, Truck } from "lucide-react";

export default function HealthcareTrustCTA() {
  const handleScrollToForm = () => {
    const formElement = document.getElementById("cta-consultation");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      data-dark-section="true"
      style={{ backgroundColor: "#042E3A", color: "#ffffff" }}
      className="roysons-preserve-dark relative overflow-hidden rounded-3xl !bg-[#042E3A] text-white p-7 sm:p-10 lg:p-12 my-7 sm:my-8 shadow-2xl border border-teal-800/40"
    >
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-[#0a7a8c]/35 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 bg-[#01b576]/25 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-bold tracking-wider uppercase bg-[#0a7a8c]/25 border border-[#01b576]/40 mb-4 backdrop-blur-sm">
          <ShieldCheck className="w-4 h-4 text-[#01b576]" />
          <span style={{ color: "#34d399" }}>Procurement &amp; Technical Advisory</span>
        </div>

        <h2
          style={{ color: "#ffffff" }}
          className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight !text-white leading-tight"
        >
          Looking for the Right Healthcare Technology?
        </h2>

        <p
          style={{ color: "#e2e8f0" }}
          className="mt-3.5 text-[15.5px] sm:text-[17px] !text-slate-200 max-w-2xl mx-auto leading-relaxed font-normal"
        >
          Roys &amp; Roys assists healthcare institutions, diagnostic centers, and hospital leadership with equipment selection, technical specification compliance, facility planning, and dependable turnkey delivery.
        </p>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <button
            onClick={handleScrollToForm}
            className="roys-quote-btn w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#0a7a8c] hover:bg-[#005f6e] !text-white text-[15px] font-bold transition-all duration-200 shadow-lg shadow-[#0a7a8c]/25 hover:shadow-xl hover:-translate-y-0.5 cursor-pointer"
          >
            <span>Request a Consultation</span>
            <ArrowRight className="w-4 h-4 text-white" />
          </button>

          <Link
            href="/group-companies/roys-roys/contact"
            className="roys-quote-btn w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 !text-white text-[15px] font-bold border border-white/30 transition-all duration-200 backdrop-blur-sm cursor-pointer"
          >
            <PhoneCall className="w-4 h-4 text-[#34d399]" />
            <span>Contact Roys &amp; Roys</span>
          </Link>
        </div>

        <div className="mt-8 pt-7 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          <div className="flex items-start gap-3">
            <Building className="w-5 h-5 text-[#34d399] shrink-0 mt-0.5" />
            <div>
              <h4 style={{ color: "#ffffff" }} className="text-[15px] font-bold !text-white">Facility Turnkey Supply</h4>
              <p style={{ color: "#cbd5e1" }} className="text-sm !text-slate-200 mt-1 leading-relaxed">
                Complete department fit-outs for radiology, ICUs, OT suites, and laboratories.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#34d399] shrink-0 mt-0.5" />
            <div>
              <h4 style={{ color: "#ffffff" }} className="text-[15px] font-bold !text-white">Clinical Compliance</h4>
              <p style={{ color: "#cbd5e1" }} className="text-sm !text-slate-200 mt-1 leading-relaxed">
                Hospital-grade equipment verified according to rigorous procurement frameworks.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Truck className="w-5 h-5 text-[#34d399] shrink-0 mt-0.5" />
            <div>
              <h4 style={{ color: "#ffffff" }} className="text-[15px] font-bold !text-white">Logistics &amp; Installation</h4>
              <p style={{ color: "#cbd5e1" }} className="text-sm !text-slate-200 mt-1 leading-relaxed">
                Secure global freight handling, on-site commissioning, and engineering support.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
