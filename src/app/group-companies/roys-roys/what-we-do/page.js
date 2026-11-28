"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Stethoscope, Wrench, ShieldCheck, FileCheck } from "lucide-react";
import { RoysNavbar, RoysFooter } from "../_shared";
import { OFFERINGS_LIST } from "../offerings-data";

const WORKFLOW_STEPS = [
  {
    num: "01",
    icon: Stethoscope,
    title: "Consult & Assess",
    desc: "Understanding your needs, technical site analysis & feasibility study.",
  },
  {
    num: "02",
    icon: FileCheck,
    title: "Design & Plan",
    desc: "Architectural planning, engineering design & regulatory compliance.",
  },
  {
    num: "03",
    icon: Wrench,
    title: "Build & Integrate",
    desc: "Precision construction, equipment integration & quality assurance.",
  },
  {
    num: "04",
    icon: ShieldCheck,
    title: "Commission & Support",
    desc: "Testing, commissioning & ongoing maintenance for seamless operations.",
  },
];

export default function WhatWeDoPage() {
  return (
    <main className="min-h-screen bg-white text-[#0f2b48] font-sans antialiased selection:bg-[#2563eb] selection:text-white overflow-hidden">
      <RoysNavbar active="Resources" />

      {/* ─── Hero Section ─────────────────────────────────────────────────── */}
      <section className="relative bg-[#07152b] text-white pt-10 pb-12 lg:pt-12 lg:pb-14 px-6 overflow-hidden">
        <div className="relative z-10 mx-auto max-w-screen-xl text-center">
          <div
            data-aos="fade-down"
            data-aos-duration="600"
            className="inline-block px-4 py-1.5 rounded-full border border-[#B49438] bg-[#B49438]/15 text-[#d4af37] text-xs sm:text-[13px] font-bold uppercase tracking-wider mb-3.5"
          >
            RESOURCES &amp; METHODOLOGY
          </div>
          <h1
            data-aos="fade-up"
            data-aos-delay="100"
            data-aos-duration="700"
            className="text-3xl sm:text-4xl lg:text-[46px] font-black leading-[1.16] tracking-tight text-white mb-3.5 max-w-3xl mx-auto"
          >
            How Roys &amp; Roys Delivers Excellence Globally
          </h1>
          <p
            data-aos="fade-up"
            data-aos-delay="200"
            data-aos-duration="700"
            className="text-[15.5px] sm:text-lg text-slate-200 leading-relaxed max-w-2xl mx-auto font-normal"
          >
            Explore our rigorous delivery framework, strategic procurement verticals, technical capabilities, and international contracting solutions.
          </p>
        </div>
      </section>

      {/* ─── 4 Steps Process ───────────────────────────────────────────────── */}
      <section className="py-10 sm:py-12 px-6 bg-white">
        <div className="mx-auto max-w-screen-xl text-center">
          <h2
            data-aos="fade-up"
            className="text-2xl sm:text-3xl font-black uppercase tracking-wider text-[#0f2b48] mb-7"
          >
            OUR 4-STAGE DELIVERY FRAMEWORK
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 text-left">
            {WORKFLOW_STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  data-aos="fade-up"
                  data-aos-delay={idx * 80}
                  className="p-6 rounded-xl border border-slate-200 bg-[#f8fafc] shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-3xl sm:text-4xl font-black text-slate-300 font-mono">{step.num}</span>
                      <div className="w-12 h-12 rounded-full bg-[#2563eb] text-white flex items-center justify-center shadow-md">
                        <Icon size={22} />
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-[#0f2b48] mb-2">{step.title}</h3>
                    <p className="text-[14.5px] sm:text-[15px] text-slate-600 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Offerings Cards ───────────────────────────────────────────────── */}
      <section className="py-10 sm:py-12 px-6 bg-[#f8fafc] border-t border-slate-200">
        <div className="mx-auto max-w-screen-xl">
          <div data-aos="fade-up" className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-wider text-[#0f2b48] mb-2.5">
              Strategic Procurement &amp; Trade Resources
            </h2>
            <p className="text-[15px] sm:text-base text-slate-600 max-w-xl mx-auto">
              Connecting international manufacturers with defense, governmental, and private institutions.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {OFFERINGS_LIST.map((off, idx) => (
              <div
                key={off.slug}
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 70 + Math.floor(idx / 3) * 40}
                className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs hover:shadow-lg hover:border-[#2563eb] transition-all duration-200 flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-48 w-full bg-slate-900 overflow-hidden">
                    <Image
                      src={off.image}
                      alt={off.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="inline-block px-3 py-1 rounded-full bg-[#07152b]/90 text-[#d4af37] text-xs font-bold uppercase tracking-wider border border-white/15">
                        #{off.number} · {off.badge}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg sm:text-[19px] font-black text-[#0f2b48] group-hover:text-[#2563eb] transition-colors mb-2 leading-snug">
                      {off.title}
                    </h3>
                    <p className="text-[14.5px] sm:text-[15px] text-slate-600 leading-relaxed line-clamp-3">
                      {off.tagline}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-5 pt-0">
                  <Link
                    href={"/group-companies/roys-roys/what-we-do/" + off.slug}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2563eb] hover:text-[#0f2b48] transition-colors"
                  >
                    <span>View Resource Overview</span>
                    <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <RoysFooter />
    </main>
  );
}
