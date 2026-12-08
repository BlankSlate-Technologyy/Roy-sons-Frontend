"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Zap,
  Sun,
  Battery,
  Wrench,
  ShieldCheck,
  Award,
  CheckCircle2,
  ArrowRight,
  Phone,
  Users2,
  MapPin,
} from "lucide-react";
import {
  theme,
  MaxPowerNavbar,
  MaxPowerFooter,
  MaxPowerTeamSection,
  SectionLabel,
  SectionHeading,
  AnimatedCounter,
} from "../components/MaxPowerShared";

const ABOUT_STATS = [
  { value: "30+", label: "Years Heavy\nPower EPC Experience", icon: Award },
  { value: "500+", label: "Completed Megawatt\nPower Projects", icon: Zap },
  { value: "2000+", suffix: " MW", label: "Installed Capacity\nAcross Pakistan", icon: Sun },
  { value: "300+", label: "Certified Power &\nGrid Engineers", icon: Users2 },
  { value: "99.8%", label: "Grid Network Uptime\n& Reliability SLA", icon: ShieldCheck },
];

const CORE_VALUES = [
  {
    icon: ShieldCheck,
    title: "Engineering Precision & Safety",
    desc: "Adhering strictly to IEEE, IEC 61850, and NEPRA grid standards for high voltage isolation, transformer thermal ratings, and fail safe switchgear protection.",
  },
  {
    icon: Sun,
    title: "Renewable Energy Transition",
    desc: "Pioneering multi megawatt solar photovoltaic parks, Gharo Jhimpir wind evacuation, and hybrid microgrids that cut national fossil fuel imports.",
  },
  {
    icon: Battery,
    title: "Grid Stabilization & BESS",
    desc: "Deploying utility scale liquid cooled Battery Energy Storage Systems (BESS) and fast response frequency regulation for Pakistan's modernizing grid.",
  },
  {
    icon: Wrench,
    title: "Turnkey EPC & Mine Power",
    desc: "Delivering end to end accountability, from geotechnical surveys and 132kV mine electrification lines to heavy switchgear commissioning and 24/7 O&M.",
  },
];

const PAKISTAN_FOOTPRINT = [
  {
    province: "Sindh & Thar Energy Corridor",
    scope:
      "Thar Coalfield Block I & II 132kV mine electrification (60 MW Islamkot grid link), Gharo Jhimpir 220kV wind corridor GIS substations, and Port Qasim industrial solar microgrids.",
  },
  {
    province: "Balochistan Mineral Belt",
    scope:
      "Off grid hybrid Solar PV + Liquid Cooled BESS + Captive Thermal generation engineered for remote Chagai copper gold (Reko Diq & Saindak) and Muslim Bagh mining operations.",
  },
  {
    province: "Punjab Grid & Salt Range",
    scope:
      "Bahawalpur Quaid e Azam Solar Park EPC expansion, Sheikhupura 500kV grid BESS pilot, M-3 Faisalabad SEZ 132kV transmission lines, and Khewra/Chiniot mining & steel feeders.",
  },
  {
    province: "Islamabad, KP & Northern Grid",
    scope:
      "NTDC 220kV/500kV substation modernization, hydro power evacuation protection systems, industrial switchgear supply, and institutional energy governance.",
  },
];

export default function MaxPowerAboutPage() {
  return (
    <main className="min-h-screen bg-white text-[#0B2545] font-sans antialiased overflow-x-hidden">
      <MaxPowerNavbar />

      {/* Hero Section */}
      <section
        className="relative py-10 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8 border-b bg-gradient-to-b from-[#F8FAFC] to-white"
        style={{ borderColor: theme.border }}
      >
        <div className="w-full max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7">
              <SectionLabel>About Max Power Corporation</SectionLabel>

              <h1
                className="text-3xl sm:text-4xl lg:text-[46px] font-black tracking-tight leading-[1.14] uppercase mb-4"
                style={{ color: theme.navy }}
              >
                Powering Industries &amp;{" "}
                <span style={{ color: theme.teal }}>Energizing Pakistan&apos;s Future</span>
              </h1>

              <p
                className="text-base sm:text-lg font-normal leading-relaxed mb-6 max-w-2xl"
                style={{ color: theme.textMuted }}
              >
                Max Power Corporation (Pvt) Ltd, a flagship Roy &amp; Sons Group enterprise, delivers utility scale solar and wind generation, 132kV 500kV NTDC transmission substations, industrial Battery Energy Storage Systems (BESS), and mission critical electrification across Pakistan&apos;s industrial and mining belts.
              </p>

              <div className="flex flex-wrap gap-3.5">
                <Link
                  href="/group-companies/max-power/solutions"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-bold text-white shadow-sm transition-all duration-300 hover:opacity-95 cursor-pointer"
                  style={{ backgroundColor: theme.navy }}
                >
                  <span>Explore Power Solutions</span>
                  <ArrowRight size={16} />
                </Link>

                <Link
                  href="/group-companies/max-power/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-bold border transition-all duration-300 hover:bg-slate-50 cursor-pointer bg-white"
                  style={{ borderColor: theme.border, color: theme.navy }}
                >
                  <span>Consult Power Engineer</span>
                </Link>
              </div>
            </div>

            {/* Right Hero Visual Card (Unique Photo) */}
            <div className="lg:col-span-5 w-full flex justify-center">
              <div
                className="mp-img-wrapper relative w-full max-w-[540px] h-[330px] sm:h-[380px] rounded-3xl overflow-hidden shadow-lg border group bg-slate-50"
                style={{ borderColor: theme.border }}
              >
                <Image
                  src="/images/walton/about_main_team.jpg"
                  alt="Max Power Corporation Senior Electrical and Infrastructure Engineering Team"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061527]/85 via-transparent to-transparent flex items-end p-5">
                  <div
                    className="bg-white/95 backdrop-blur-md rounded-2xl p-4 border shadow-md w-full"
                    style={{ borderColor: theme.border }}
                  >
                    <p
                      className="text-xs font-black uppercase tracking-wider mb-1"
                      style={{ color: theme.teal }}
                    >
                      PEC C A No Limit Turnkey EPC
                    </p>
                    <p className="text-sm sm:text-[15px] font-bold" style={{ color: theme.navy }}>
                      2,000+ MW Installed · 500kV Substations · Mine Grids
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Animated Number Counters */}
      <section className="py-8 sm:py-10 px-4 sm:px-6 lg:px-8 border-b bg-white" style={{ borderColor: theme.border }}>
        <div className="w-full max-w-[1400px] mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
            {ABOUT_STATS.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="max-power-counter-box rounded-2xl p-5 text-center flex flex-col items-center justify-center bg-white shadow-2xs"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-2.5"
                    style={{ backgroundColor: `${theme.teal}14` }}
                  >
                    <Icon size={21} style={{ color: theme.teal }} />
                  </div>
                  <div className="mb-1" style={{ color: theme.navy }}>
                    <AnimatedCounter targetValue={stat.value} duration={1400 + idx * 100} />
                    {stat.suffix && (
                      <span className="font-black text-xl sm:text-2xl" style={{ color: theme.teal }}>
                        {stat.suffix}
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-[13px] font-bold uppercase tracking-wide whitespace-pre-line" style={{ color: theme.textMuted }}>
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-11 sm:py-14 px-4 sm:px-6 lg:px-8 border-b bg-[#F8FAFC]" style={{ borderColor: theme.border }}>
        <div className="w-full max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center">
            {/* Left Graphic (Unique Photo) */}
            <div
              className="mp-img-wrapper relative w-full h-[340px] sm:h-[390px] rounded-3xl overflow-hidden border shadow-md group bg-slate-900"
              style={{ borderColor: theme.border }}
            >
              <Image
                src="/logos/Electrical & Power Systems.jpg.jpeg"
                alt="Max Power High Voltage Engineers Inspecting 220kV Power Transformer"
                fill
                className="object-cover object-right group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061527]/88 via-transparent to-transparent flex items-end p-6">
                <div className="text-white">
                  <span className="text-xs sm:text-[13px] font-black uppercase tracking-widest text-[#F59E0B] block mb-1">
                    National Power Grid &amp; Mine EPC
                  </span>
                  <h4 className="text-base sm:text-lg font-bold">
                    500+ Completed High Voltage Substations, Solar Parks &amp; Industrial Feeders
                  </h4>
                </div>
              </div>
            </div>

            {/* Right Text */}
            <div className="space-y-6">
              <div>
                <SectionLabel>Our Core Purpose</SectionLabel>
                <SectionHeading className="mb-3">Mission Statement</SectionHeading>
                <p className="text-base sm:text-[17px] font-normal leading-relaxed" style={{ color: theme.textMuted }}>
                  To deliver resilient, high efficiency power generation, utility solar and wind farms, 132kV 500kV transmission networks, mine electrification infrastructure, and containerized BESS storage that power Pakistan&apos;s industrial growth and advance national energy self reliance.
                </p>
              </div>

              <div className="pt-5 border-t" style={{ borderColor: theme.border }}>
                <SectionLabel>Strategic Horizon</SectionLabel>
                <SectionHeading className="mb-3">Our Vision</SectionHeading>
                <p className="text-base sm:text-[17px] font-normal leading-relaxed" style={{ color: theme.textMuted }}>
                  To be South Asia&apos;s most trusted energy infrastructure powerhouse, accelerating Pakistan&apos;s transition from costly imported fuels toward an indigenous, digitized, BESS stabilized, and carbon resilient national grid.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Executive Leadership & Engineering Council (About Page — with Technical Disciplines Strip) */}
      <MaxPowerTeamSection
        title="Executive Leadership & Power Engineering Council"
        subtitle="Guided by Roy & Sons Group's founding board and PEC certified high voltage directors overseeing Pakistan's solar parks, 500kV grid substations, and Thar/Chagai mineral belt power deployments."
        bgClass="bg-white"
        showDisciplines={true}
      />

      {/* Nationwide Power & Mining Corridor Footprint */}
      <section className="py-11 sm:py-14 px-4 sm:px-6 lg:px-8 border-b bg-[#F8FAFC]" style={{ borderColor: theme.border }}>
        <div className="w-full max-w-[1400px] mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
            <SectionLabel center>Nationwide Operational Footprint</SectionLabel>
            <SectionHeading center className="mb-3">Energizing Pakistan&apos;s Industrial &amp; Mineral Belts</SectionHeading>
            <p className="text-base sm:text-[17px] font-normal" style={{ color: theme.textMuted }}>
              Delivering reliable high voltage transmission, renewable integration, and captive hybrid microgrids across all four provinces.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {PAKISTAN_FOOTPRINT.map((item) => (
              <div
                key={item.province}
                className="mp-card p-6 rounded-2xl bg-white shadow-2xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2.5 mb-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{ backgroundColor: `${theme.teal}14` }}
                    >
                      <MapPin size={19} style={{ color: theme.teal }} />
                    </div>
                    <h3 className="text-base sm:text-lg font-extrabold leading-snug" style={{ color: theme.navy }}>
                      {item.province}
                    </h3>
                  </div>
                  <p className="text-sm sm:text-[15px] font-normal leading-relaxed" style={{ color: theme.textMuted }}>
                    {item.scope}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values Grid */}
      <section className="py-11 sm:py-14 px-4 sm:px-6 lg:px-8 border-b bg-white" style={{ borderColor: theme.border }}>
        <div className="w-full max-w-[1400px] mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
            <SectionLabel center>Guiding Principles</SectionLabel>
            <SectionHeading center className="mb-3">Our Core Values</SectionHeading>
            <p className="text-base sm:text-[17px] font-normal" style={{ color: theme.textMuted }}>
              The foundational engineering discipline and safety ethos that govern our power plant construction and grid commissions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {CORE_VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="max-power-card-hover p-6 rounded-2xl flex flex-col justify-between bg-white shadow-2xs"
                >
                  <div>
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                      style={{ backgroundColor: `${theme.teal}14` }}
                    >
                      <Icon size={24} style={{ color: theme.teal }} />
                    </div>
                    <h3 className="text-lg font-extrabold mb-2.5" style={{ color: theme.navy }}>
                      {val.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] font-normal leading-relaxed" style={{ color: theme.textMuted }}>
                      {val.desc}
                    </p>
                  </div>

                  <div className="mt-5 pt-3.5 border-t flex items-center gap-2" style={{ borderColor: theme.border }}>
                    <CheckCircle2 size={16} style={{ color: theme.green }} />
                    <span className="text-xs font-bold uppercase tracking-wider" style={{ color: theme.navy }}>
                      IEEE / IEC / NEPRA Compliant
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 bg-[#F8FAFC]">
        <div className="w-full max-w-[1400px] mx-auto">
          <div
            className="rounded-3xl p-6 sm:p-10 flex flex-col lg:flex-row gap-6 lg:gap-8 items-center justify-between shadow-md border bg-white"
            style={{ borderColor: theme.border }}
          >
            <div>
              <span
                className="text-xs sm:text-[13px] font-black uppercase tracking-widest block mb-2"
                style={{ color: theme.teal }}
              >
                PLANNING A POWER PLANT, SUBSTATION, OR MINE ELECTRIFICATION PROJECT?
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold mb-2" style={{ color: theme.navy }}>
                Schedule An Energy Engineering Consultation
              </h2>
              <p className="text-sm sm:text-base font-normal max-w-2xl" style={{ color: theme.textMuted }}>
                Connect with our principal electrical and transmission engineers to review single line diagrams, NTDC interconnection feasibility, and turnkey EPC pricing.
              </p>
            </div>

            <div className="flex flex-wrap gap-3.5 flex-shrink-0 w-full lg:w-auto">
              <Link
                href="/group-companies/max-power/contact"
                className="flex-1 lg:flex-none justify-center px-6 py-3.5 rounded-xl text-sm sm:text-base font-bold text-white flex items-center gap-2 transition-all duration-300 shadow-sm hover:opacity-95 cursor-pointer"
                style={{ backgroundColor: theme.navy }}
              >
                <span>Request Project Proposal</span>
                <ArrowRight size={16} />
              </Link>
              <a
                href="tel:00924238924737"
                className="flex-1 lg:flex-none justify-center px-6 py-3.5 rounded-xl text-sm sm:text-base font-bold border-2 flex items-center gap-2 transition-all duration-300 hover:bg-slate-50 cursor-pointer"
                style={{ borderColor: theme.navy, color: theme.navy }}
              >
                <Phone size={16} />
                <span>0092-42-38924737</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <MaxPowerFooter />
    </main>
  );
}
