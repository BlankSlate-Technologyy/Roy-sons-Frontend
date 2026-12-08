"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { RoysNavbar, RoysFooter } from "../_shared";

const TURNKEY_SOLUTIONS = [
  {
    id: "modular-ot",
    title: "Modular Operating Theatres (OT)",
    desc: "Complete pre fabricated modular OT suites equipped with laminar airflow, LED surgical illuminators, anesthesia pendants, and antibacterial wall panels.",
    points: ["Class 100 Laminar Airflow", "Antimicrobial Stainless & Glass Wall Panels", "Integrated Medical Gas & Telemedicine Booms"],
    image: "/images/pakmedical/project_vaccine_cleanroom.jpg",
  },
  {
    id: "icu-critical",
    title: "Integrated ICU & Critical Care Suites",
    desc: "Multi bed intensive care infrastructure with central patient monitoring stations, HEPA filtration isolation cubicles, and emergency power backup.",
    points: ["Centralized Telemetry Monitoring", "Negative Pressure Isolation Units", "Smart Motorized ICU Beds & Life Support"],
    image: "/nationalfood/svc_healthcare_nutrition.jpg",
  },
  {
    id: "mep-utility",
    title: "Central Medical Gas (MGPS) & Cleanroom HVAC",
    desc: "HTM 02 to 01 & NFPA 99 compliant central gas plant rooms, vacuum systems, manifold networks, and AHU cleanroom climate control.",
    points: ["Automated Dual Digital Manifolds", "Continuous Pressure Alarm Telemetry", "Energy Efficient Cleanroom AHU & Chillers"],
    image: "/images/pharma/hvac-mechanical.jpg",
  },
  {
    id: "radiology-imaging",
    title: "Turnkey Diagnostic Imaging Suites",
    desc: "1.5T MRI, 128 slice CT, ceiling fluoroscopy, and lead lined radiation shielded architectural room execution with PACS server integration.",
    points: ["Full Lead Radiation Shielding", "OEM Direct Calibration & SAT Handover", "DICOM / PACS Clinical Network Link"],
    image: "/biomax_rnd_hero_ai.jpg",
  },
];

export default function SolutionsPage() {
  return (
    <main className="min-h-screen bg-white text-[#0f2b48] font-sans antialiased selection:bg-[#2563eb] selection:text-white overflow-hidden">
      <RoysNavbar active="Solutions" />

      {/* ─── Hero Section ─────────────────────────────────────────────────── */}
      <section className="relative bg-[#07152b] text-white pt-10 pb-12 lg:pt-12 lg:pb-14 px-6 overflow-hidden">
        <div className="relative z-10 mx-auto max-w-screen-xl text-center">
          <div
            data-aos="fade-down"
            data-aos-duration="600"
            className="inline-block px-4 py-1.5 rounded-full border border-[#B49438] bg-[#B49438]/15 text-[#d4af37] text-xs sm:text-[13px] font-bold uppercase tracking-wider mb-3.5"
          >
            TURNKEY HEALTHCARE SOLUTIONS
          </div>
          <h1
            data-aos="fade-up"
            data-aos-delay="100"
            data-aos-duration="700"
            className="text-3xl sm:text-4xl lg:text-[46px] font-black leading-[1.16] tracking-tight text-white mb-3.5 max-w-3xl mx-auto"
          >
            Configurable &amp; Scalable Institutional Solutions
          </h1>
          <p
            data-aos="fade-up"
            data-aos-delay="200"
            data-aos-duration="700"
            className="text-[15.5px] sm:text-lg text-slate-200 leading-relaxed max-w-2xl mx-auto font-normal"
          >
            Turnkey execution engineered for clinical safety, architectural flexibility, and fast track institutional deployment.
          </p>
        </div>
      </section>

      {/* ─── Solutions List ────────────────────────────────────────────────── */}
      <section className="py-10 sm:py-12 px-6 bg-white">
        <div className="mx-auto max-w-screen-xl space-y-8">
          {TURNKEY_SOLUTIONS.map((sol, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={sol.id}
                data-aos={isEven ? "fade-right" : "fade-left"}
                data-aos-duration="700"
                className="grid lg:grid-cols-12 gap-7 lg:gap-9 items-center p-6 sm:p-8 rounded-3xl border border-slate-200 bg-[#f8fafc] shadow-xs hover:shadow-md transition-shadow"
              >
                <div className={"lg:col-span-6 space-y-3.5 " + (isEven ? "lg:order-1" : "lg:order-2")}>
                  <span className="text-xs sm:text-[13px] font-extrabold uppercase tracking-wider text-[#2563eb] block">
                    TURNKEY SUITE INFRASTRUCTURE
                  </span>
                  <h3 className="text-2xl sm:text-[26px] font-black text-[#0f2b48] leading-snug">
                    {sol.title}
                  </h3>
                  <p className="text-[15px] sm:text-base text-slate-600 leading-relaxed">
                    {sol.desc}
                  </p>
                  <div className="space-y-2.5 pt-1">
                    {sol.points.map((pt) => (
                      <div key={pt} className="flex items-center gap-3 text-[14.5px] sm:text-[15.5px] text-slate-700 font-medium">
                        <div className="w-5 h-5 rounded-full bg-blue-100 text-[#2563eb] flex items-center justify-center shrink-0">
                          <Check size={12} strokeWidth={3} />
                        </div>
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                  <div className="pt-2">
                    <Link
                      href="/group-companies/roys-roys/contact"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0f2b48] hover:bg-[#2563eb] text-white font-bold text-sm uppercase tracking-wider transition-colors duration-200 shadow-sm"
                    >
                      <span>Request Solution Proposal</span>
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>

                <div className={"lg:col-span-6 " + (isEven ? "lg:order-2" : "lg:order-1")}>
                  <div className="relative h-64 sm:h-80 w-full rounded-2xl overflow-hidden shadow-lg border border-slate-200">
                    <Image
                      src={sol.image}
                      alt={sol.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <RoysFooter />
    </main>
  );
}
