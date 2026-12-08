"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { RoysNavbar, RoysFooter } from "../_shared";

const PRODUCT_CATEGORIES = [
  {
    id: "imaging",
    title: "Diagnostic Imaging Systems",
    desc: "Superconducting 1.5T MRI, 128 Slice CT Scanners, Ceiling Digital X Ray, and 4D Color Doppler Ultrasounds.",
    items: ["1.5T Superconducting MRI", "128 Slice Precision CT", "Floor/Ceiling Digital Radiography (X Ray)", "4D Color Doppler Ultrasound"],
    image: "/biomax_ind_hero_ai.jpg",
  },
  {
    id: "ot",
    title: "Operating Theatre & Surgical Consoles",
    desc: "Electro hydraulic surgical tables, shadowless aerodynamic LED lighting, 4K endoscopy towers, and anesthesia workstations.",
    items: ["Electro Hydraulic Surgical Operating Table", "Shadowless Laminar LED Lamps", "Integrated Anesthesia Workstation", "4K Ultra HD Endoscopy Tower"],
    image: "/gateway/service_quality.jpg",
  },
  {
    id: "icu",
    title: "ICU, Critical Care & Life Support",
    desc: "Smart ICU ventilators, 15 inch multi parameter vital signs monitors, infusion pump stations, and defibrillators.",
    items: ["Intelligent Invasive/Non Invasive Ventilators", "Multi Parameter Touch ECG Monitors", "Stacked Syringe Infusion Pumps", "Biphasic Defibrillator with AED Pacing"],
    image: "/gateway/service_compliance.jpg",
  },
  {
    id: "lab",
    title: "Laboratory & Clinical Diagnostics",
    desc: "Automated high throughput biochemistry analyzers, 5 part hematology counters, and research microscopes.",
    items: ["Automated Clinical Chemistry Analyzer", "5 Part Laser Hematology Counter", "Infinity Optical Laboratory Microscopes", "High Speed Refrigerated Centrifuges"],
    image: "/gateway/industry_biotech.jpg",
  },
  {
    id: "furniture",
    title: "Hospital & Patient Room Furniture",
    desc: "Motorized 5 function ICU beds, emergency crash carts, medical stainless steel cabinets, and overbed tables.",
    items: ["5 Function Electric Motorized ICU Beds", "Emergency Resuscitation Crash Carts", "Antibacterial Stainless Steel Cabinets", "Hydraulic Mobile Overbed Tables"],
    image: "/gateway/gateway_slider_2.jpg",
  },
];

export default function ProductsPage() {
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
            MEDICAL &amp; CLINICAL CATALOGUE
          </div>
          <h1
            data-aos="fade-up"
            data-aos-delay="100"
            data-aos-duration="700"
            className="text-3xl sm:text-4xl lg:text-[46px] font-black leading-[1.16] tracking-tight text-white mb-3.5 max-w-3xl mx-auto"
          >
            Healthcare Products &amp; Medical Devices
          </h1>
          <p
            data-aos="fade-up"
            data-aos-delay="200"
            data-aos-duration="700"
            className="text-[15.5px] sm:text-lg text-slate-200 leading-relaxed max-w-2xl mx-auto font-normal"
          >
            Certified medical devices, diagnostic radiology systems, operating theatre equipment, and specialized laboratory technologies.
          </p>
        </div>
      </section>

      {/* ─── Products Categories ───────────────────────────────────────────── */}
      <section className="py-10 sm:py-12 px-6 bg-[#f8fafc]">
        <div className="mx-auto max-w-screen-xl space-y-6">
          {PRODUCT_CATEGORIES.map((cat, idx) => (
            <div
              key={cat.id}
              data-aos="fade-up"
              data-aos-delay={idx * 70}
              className="p-6 sm:p-7 rounded-3xl border border-slate-200 bg-white shadow-xs hover:shadow-md transition-shadow grid lg:grid-cols-12 gap-7 items-center"
            >
              <div className="lg:col-span-4">
                <div className="relative h-56 sm:h-60 w-full rounded-2xl overflow-hidden shadow border border-slate-200">
                  <Image
                    src={cat.image}
                    alt={cat.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                </div>
              </div>

              <div className="lg:col-span-8 space-y-3">
                <h3 className="text-xl sm:text-2xl font-black text-[#0f2b48]">{cat.title}</h3>
                <p className="text-[15px] sm:text-base text-slate-600 leading-relaxed">{cat.desc}</p>
                <div className="grid sm:grid-cols-2 gap-2.5 pt-1">
                  {cat.items.map((item) => (
                    <div key={item} className="flex items-center gap-2.5 text-[14.5px] text-slate-700 font-medium">
                      <Check size={15} className="text-[#2563eb] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-2">
                  <Link
                    href="/group-companies/roys-roys/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0f2b48] hover:bg-[#2563eb] text-white font-bold text-sm uppercase tracking-wider transition-colors duration-200 shadow-sm"
                  >
                    <span>Request Product Quote</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <RoysFooter />
    </main>
  );
}
