"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Compass,
  Building2,
  Factory,
  Zap,
  Leaf,
  Award,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Phone,
  Users2,
} from "lucide-react";
import {
  theme,
  NeomCityNavbar,
  NeomCityFooter,
  NeomCityLeadershipSection,
  SectionLabel,
  SectionHeading,
  AnimatedCounter,
} from "../components/NeomCityShared";

const ABOUT_STATS = [
  { value: "25+", label: "Years Urban Development\nExperience", icon: Award },
  { value: "150+", label: "Smart Infrastructure\nProjects Delivered", icon: Building2 },
  { value: "50+", label: "Commercial Financial\nDistricts", icon: Factory },
  { value: "300+", label: "Civil Engineers &\nUrban Planners", icon: Users2 },
  { value: "20+", label: "Metropolitan Cities\nDeveloped", icon: Compass },
];

const CORE_VALUES = [
  {
    icon: Compass,
    title: "Data-Driven Urban Intelligence",
    desc: "Every master plan is engineered using high-resolution GIS spatial telemetry, BIM digital twins, and AI traffic simulation models for optimal density and livability.",
  },
  {
    icon: Leaf,
    title: "LEED Platinum Sustainability",
    desc: "Pioneering sponge city flood resilience, net-zero carbon district cooling, solar glass architecture, and 100% renewable clean energy microgrids.",
  },
  {
    icon: Zap,
    title: "Autonomous Smart Mobility",
    desc: "Designing grade-separated transit corridors, automated EV rapid transit feeders, synchronized smart signals, and pedestrian-first micro-mobility pathways.",
  },
  {
    icon: ShieldCheck,
    title: "Rigorous Lifecycle Governance",
    desc: "Providing end-to-end stewardship from regulatory zoning and FIDIC contract execution to automated municipal IoT utility operations and asset maintenance.",
  },
];

export default function NeomCityAboutPage() {
  return (
    <main className="min-h-screen bg-white text-[#334155] font-sans antialiased overflow-x-hidden">
      <NeomCityNavbar />

      {/* Hero Section */}
      <section
        className="relative py-10 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8 border-b bg-white"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <SectionLabel>About Neom City Corporation</SectionLabel>

              <h1
                className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight uppercase mb-4"
                style={{ color: theme.navyDark }}
              >
                Building Intelligent Cities.{" "}
                <span style={{ color: theme.teal }}>
                  Shaping Future Urban Living.
                </span>
              </h1>

              <p className="text-[15.5px] sm:text-lg font-medium leading-relaxed mb-6 text-slate-600">
                Neom City Corporation is a premier smart city development and urban infrastructure enterprise under ROYSONS Group. We master-plan, finance, construct, and govern transformative metropolitan districts, commercial financial centers, industrial Special Economic Zones (SEZs), and digital city ecosystems.
              </p>

              <div className="flex flex-wrap gap-3.5">
                <Link
                  href="/group-companies/neom-city/solutions"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-[14.5px] font-bold text-white shadow-md transition-all duration-300 hover:opacity-95 cursor-pointer"
                  style={{ backgroundColor: theme.navy }}
                >
                  <span>Explore Urban Solutions</span>
                  <ArrowRight size={16} />
                </Link>

                <Link
                  href="/group-companies/neom-city/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-[14.5px] font-bold border transition-all duration-300 hover:bg-slate-50 cursor-pointer"
                  style={{ borderColor: theme.border, color: theme.navyDark }}
                >
                  <span>Request Master Plan RFP</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 w-full flex justify-center">
              <div
                className="relative w-full h-[330px] sm:h-[380px] rounded-3xl overflow-hidden shadow-xl border group bg-slate-50"
                style={{ borderColor: theme.border }}
              >
                <Image
                  src="/ROYSONS Slide Image 10.jpeg"
                  alt="Neom City Corporation 3D Urban Masterplan Model and Skyline"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05172A]/85 via-transparent to-transparent flex items-end p-5">
                  <div
                    className="bg-white/95 backdrop-blur-md rounded-2xl p-4 border shadow-lg w-full"
                    style={{ borderColor: theme.border }}
                  >
                    <p
                      className="text-[12.5px] font-black uppercase tracking-wider mb-1"
                      style={{ color: theme.teal }}
                    >
                      Smart City Digital Twin &amp; GIS
                    </p>
                    <p
                      className="text-[15px] font-bold"
                      style={{ color: theme.navyDark }}
                    >
                      150+ Infrastructure Mega Projects Delivered
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Executive Deep Navy Metrics Strip */}
      <section className="py-8 sm:py-10 px-4 sm:px-6 lg:px-8 bg-[#0A2540] text-white border-b border-white/10">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
            {ABOUT_STATS.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="neom-counter-box rounded-2xl border border-white/15 p-5 text-center flex flex-col items-center justify-center bg-[#102F52]"
                >
                  <div className="w-11 h-11 rounded-full flex items-center justify-center mb-2.5 bg-white/10">
                    <Icon size={21} className="text-[#2DD4BF]" />
                  </div>
                  <div className="mb-1.5 text-white">
                    <AnimatedCounter
                      targetValue={stat.value}
                      duration={1400 + idx * 100}
                    />
                  </div>
                  <p className="text-[13px] font-bold uppercase tracking-wide text-slate-200 whitespace-pre-line leading-snug">
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section
        className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 border-b bg-white"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div
              className="relative w-full h-[350px] sm:h-[390px] rounded-3xl overflow-hidden border shadow-lg group bg-slate-50"
              style={{ borderColor: theme.border }}
            >
              <Image
                src="/images/walton/about_conference_plans.jpg"
                alt="Neom City Senior Urban Planners Reviewing 3D Masterplan Model"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#05172A]/90 via-transparent to-transparent flex items-end p-6">
                <div className="text-white">
                  <span className="text-[12.5px] font-black uppercase tracking-widest text-[#2DD4BF] block mb-1">
                    Smart Urban Leadership
                  </span>
                  <h3 className="text-lg font-extrabold">
                    25+ Years of Future-Ready City Engineering
                  </h3>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <SectionLabel>Our Core Purpose</SectionLabel>
                <SectionHeading className="mb-3">Mission Statement</SectionHeading>
                <p className="text-[15.5px] font-medium leading-relaxed text-slate-600">
                  To design, construct, and govern high-performance, carbon-neutral smart cities and urban infrastructure assets that elevate human potential, unlock commercial prosperity, and provide resilient living for generations.
                </p>
              </div>

              <div className="pt-5 border-t" style={{ borderColor: theme.border }}>
                <SectionLabel>Global Horizon</SectionLabel>
                <SectionHeading className="mb-3">Our Vision</SectionHeading>
                <p className="text-[15.5px] font-medium leading-relaxed text-slate-600">
                  To stand as the regional benchmark in intelligent urban development, transforming metropolises across South Asia and the Middle East through AI-driven GIS digital twins, clean energy microgrids, and humane urban architecture.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Grid */}
      <section
        className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 border-b bg-[#F8FAFC]"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-8">
            <SectionLabel center>Guiding Principles</SectionLabel>
            <SectionHeading center className="mb-3">
              Our Core Values
            </SectionHeading>
            <p className="text-[15.5px] font-medium text-slate-600">
              The architectural rigor, engineering discipline, and environmental stewardship guiding every smart city master plan we deliver.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {CORE_VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="neom-card-hover p-6 rounded-2xl border flex flex-col justify-between bg-white shadow-xs"
                  style={{ borderColor: theme.border }}
                >
                  <div>
                    <div
                      className="w-13 h-13 rounded-2xl flex items-center justify-center mb-4"
                      style={{ backgroundColor: `${theme.navy}10` }}
                    >
                      <Icon size={25} style={{ color: theme.navy }} />
                    </div>
                    <h3
                      className="text-lg font-extrabold mb-2.5 leading-snug"
                      style={{ color: theme.navyDark }}
                    >
                      {val.title}
                    </h3>
                    <p className="text-[14.5px] font-medium leading-relaxed text-slate-600">
                      {val.desc}
                    </p>
                  </div>

                  <div
                    className="mt-5 pt-3.5 border-t flex items-center gap-2"
                    style={{ borderColor: theme.border }}
                  >
                    <CheckCircle2 size={16} style={{ color: theme.teal }} />
                    <span
                      className="text-[13px] font-extrabold uppercase tracking-wider"
                      style={{ color: theme.navy }}
                    >
                      Global Benchmark
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Leadership & Master Planning Directorate */}
      <NeomCityLeadershipSection />

      {/* CTA Section */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-3xl p-7 sm:p-10 flex flex-col lg:flex-row gap-6 items-center justify-between shadow-lg bg-[#0A2540] text-white">
            <div>
              <span className="text-[12.5px] font-black uppercase tracking-widest block mb-2 text-[#2DD4BF]">
                PLANNING A SMART CITY OR MEGA INFRASTRUCTURE CONCESSION?
              </span>
              <h2 className="text-2xl sm:text-3xl font-black mb-2 text-white">
                Schedule An Urban Planning Scoping Session
              </h2>
              <p className="text-[15px] font-medium max-w-xl text-slate-200 leading-relaxed">
                Connect with our principal urban architects, GIS spatial analysts, and PPP infrastructure transaction advisors.
              </p>
            </div>

            <div className="flex flex-wrap gap-3.5 flex-shrink-0 w-full lg:w-auto">
              <Link
                href="/group-companies/neom-city/contact"
                className="flex-1 lg:flex-none justify-center px-6 py-3.5 rounded-xl text-[14.5px] font-bold text-white bg-[#008080] hover:bg-[#0D9488] flex items-center gap-2 transition-all duration-300 shadow-md cursor-pointer"
              >
                <span>Request Planning Scoping</span>
                <ArrowRight size={16} />
              </Link>
              <a
                href="tel:00924238924737"
                className="flex-1 lg:flex-none justify-center px-6 py-3.5 rounded-xl text-[14.5px] font-bold border border-white/35 text-white hover:bg-white/10 flex items-center gap-2 transition-all duration-300 cursor-pointer"
              >
                <Phone size={16} />
                <span>0092-42-38924737</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <NeomCityFooter />
    </main>
  );
}
