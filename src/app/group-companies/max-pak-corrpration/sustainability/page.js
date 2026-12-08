"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Package,
  Zap,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Award,
  Recycle,
  Layers,
} from "lucide-react";
import {
  theme,
  MaxPakNavbar,
  MaxPakFooter,
  MaxPakCTABanner,
  SectionLabel,
  SectionHeading,
  AnimatedCounter,
} from "../components/MaxPakShared";

const SUSTAINABILITY_STATS = [
  { value: "10000+", label: "Certified Eco Efficient\nIndustrial Products", icon: Package },
  { value: "100%", label: "Recyclable High Yield\nStructural Steel Alloys", icon: Layers },
  { value: "30+", label: "Years of Responsible\nIndustrial Trading", icon: Award },
  { value: "99%", label: "On Time Sustainable\nSupply Chain Reliability", icon: ShieldCheck },
];

const SUSTAINABILITY_PILLARS = [
  {
    icon: Zap,
    title: "Energy Efficient IE4 Industrial Machinery",
    desc: "We actively prioritize the supply of Super Premium Efficiency IE4 electrical motors, variable speed frequency drives (VFDs), and low emission heavy machinery that lower plant energy consumption by up to 35%.",
    features: [
      "Supplying high efficiency electric motors and variable speed screw compressors",
      "Reducing factory carbon footprints and recurring industrial electricity overheads",
      "Compliance with international eco design directives and ISO 50001 energy standards",
    ],
  },
  {
    icon: ShieldCheck,
    title: "ISO 14001 Responsible Supply Chain",
    desc: "Rigorous environmental screening of all global manufacturing partners, ensuring all raw materials are extracted ethically with minimal ecological disturbance.",
    features: [
      "Mandatory environmental compliance audits for primary steel and chemical mills",
      "Zero procurement from suppliers with hazardous chemical runoff or deforestation",
      "Full supply chain transparency and mill test traceability from ingot to site",
    ],
  },
  {
    icon: Recycle,
    title: "Circular Industrial Materials & Recycling",
    desc: "Promoting circular economy principles through 100% recyclable structural steel, reconditioned heavy machinery buy back programs, and metal scrap recovery.",
    features: [
      "Supplying electric arc furnace (EAF) steel manufactured with 85%+ recycled scrap",
      "Refurbishment and life extension programs for heavy industrial earthmoving plants",
      "Facilitating closed loop industrial metal and polymer recycling for client factories",
    ],
  },
  {
    icon: Package,
    title: "Sustainable Industrial Packaging Logistics",
    desc: "Eliminating single use plastics and non biodegradable packing materials in bulk freight transit, replacing them with returnable steel crates and reusable timber dunnage.",
    features: [
      "FSC certified timber pallets and returnable steel transport containers",
      "Bio based protective anti corrosion barrier papers and recyclable plastic wrapping",
      "Optimized freight routing reducing total diesel fuel emissions per delivered ton",
    ],
  },
];

export default function MaxPakSustainabilityPage() {
  return (
    <main className="min-h-screen bg-white text-[#334155] font-sans antialiased overflow-x-hidden">
      <MaxPakNavbar />

      {/* Hero Section */}
      <section
        className="relative py-10 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8 border-b bg-gradient-to-b from-[#F8FAFC] to-white"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              <SectionLabel>
                Sustainable Industrial Procurement &amp; ESG
              </SectionLabel>

              <h1
                className="text-[32px] sm:text-[42px] lg:text-[48px] font-black tracking-tight leading-[1.12] uppercase mb-5"
                style={{ color: theme.navyDark }}
              >
                Green Industrial Sourcing For A{" "}
                <span style={{ color: theme.green }}>Sustainable Future</span>
              </h1>

              <p
                className="text-[16px] sm:text-[18px] font-medium leading-relaxed mb-7"
                style={{ color: theme.textMuted }}
              >
                At Max Pak Corporation, industrial excellence and environmental stewardship go hand in hand. Through energy efficient IE4 machinery, ISO 14001 supply chain vetting, circular steel recycling, and sustainable packaging logistics, we help clients build cleaner, greener industrial enterprises.
              </p>

              <div className="flex flex-wrap gap-3.5">
                <Link
                  href="/group-companies/max-pak-corrpration/contact?topic=Green+Industrial+Procurement+Scoping"
                  className="mp-btn inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-[15px] font-extrabold uppercase tracking-wide text-white shadow-md transition-all duration-300 hover:opacity-95 cursor-pointer"
                  style={{ backgroundColor: theme.navy }}
                >
                  <span>Request Green Sourcing Scoping</span>
                  <ArrowRight size={17} />
                </Link>

                <Link
                  href="/group-companies/max-pak-corrpration/projects"
                  className="mp-btn inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-[15px] font-extrabold uppercase tracking-wide border-2 transition-all duration-300 hover:bg-slate-50 cursor-pointer"
                  style={{ borderColor: theme.navy, color: theme.navy }}
                >
                  <span>Explore Executed Projects</span>
                </Link>
              </div>
            </div>

            {/* Right Visual Card */}
            <div className="lg:col-span-5 w-full flex justify-center">
              <div
                className="relative w-full max-w-[520px] h-[340px] sm:h-[400px] rounded-3xl overflow-hidden shadow-xl border group bg-slate-50"
                style={{ borderColor: theme.border }}
              >
                <Image
                  src="/maxpak/sustainability_green_industry.jpg"
                  alt="Clean Renewable Energy & Green Industrial Procurement"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover mp-img-zoom"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/85 via-transparent to-transparent flex items-end p-5">
                  <div
                    className="bg-white/95 backdrop-blur-md rounded-2xl p-4 border shadow-lg w-full"
                    style={{ borderColor: theme.border }}
                  >
                    <p className="text-[13px] font-extrabold uppercase tracking-wider mb-1 text-[#16A34A]">
                      ISO 14001 &amp; Eco Design Aligned
                    </p>
                    <p
                      className="text-[15.5px] font-extrabold"
                      style={{ color: theme.navyDark }}
                    >
                      IE4 Energy Efficiency &middot; Recycled Steel &middot; Sustainable Freight
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Section */}
      <section
        className="py-8 sm:py-10 px-4 sm:px-6 lg:px-8 border-b bg-white"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {SUSTAINABILITY_STATS.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="mp-counter-box rounded-2xl border p-5 text-center flex flex-col items-center justify-center bg-[#F8FAFC] shadow-2xs"
                  style={{ borderColor: theme.border }}
                >
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center mb-2.5"
                    style={{ backgroundColor: `${theme.navy}12` }}
                  >
                    <Icon size={22} style={{ color: theme.navy }} />
                  </div>
                  <div className="mb-1.5" style={{ color: theme.navyDark }}>
                    <AnimatedCounter
                      targetValue={stat.value}
                      duration={1350 + i * 100}
                    />
                  </div>
                  <p
                    className="text-[13.5px] font-bold uppercase tracking-wide whitespace-pre-line leading-snug"
                    style={{ color: theme.textMuted }}
                  >
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sustainability Pillars Grid */}
      <section
        className="py-10 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8 border-b bg-[#F8FAFC]"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="text-center max-w-3xl mx-auto mb-8 lg:mb-10">
            <SectionLabel center>Responsible Procurement Framework</SectionLabel>
            <SectionHeading center className="mb-3">
              Our 4 Pillars of Sustainable Industrial Trading
            </SectionHeading>
            <p
              className="text-[16px] sm:text-[17px] font-medium leading-relaxed"
              style={{ color: theme.textMuted }}
            >
              Energy efficient machinery, environmentally audited steel mills, circular metal recycling, and eco friendly freight packaging.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SUSTAINABILITY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="mp-card-hover p-6 sm:p-7 rounded-2xl border flex flex-col justify-between bg-white shadow-xs"
                  style={{ borderColor: theme.border }}
                >
                  <div>
                    <div
                      className="w-13 h-13 rounded-2xl flex items-center justify-center mb-5"
                      style={{ backgroundColor: `${theme.navy}12` }}
                    >
                      <Icon size={25} style={{ color: theme.navy }} />
                    </div>

                    <h3
                      className="text-[20px] sm:text-[21px] font-black mb-2.5 leading-snug"
                      style={{ color: theme.navyDark }}
                    >
                      {pillar.title}
                    </h3>

                    <p
                      className="text-[15.5px] font-medium leading-relaxed mb-5"
                      style={{ color: theme.textMuted }}
                    >
                      {pillar.desc}
                    </p>

                    <div
                      className="space-y-2.5 pt-4 border-t"
                      style={{ borderColor: theme.border }}
                    >
                      {pillar.features.map((f) => (
                        <div key={f} className="flex items-start gap-2">
                          <CheckCircle2
                            size={16}
                            className="shrink-0 mt-0.5 text-[#16A34A]"
                          />
                          <span className="text-[14.5px] font-medium text-slate-700 leading-snug">
                            {f}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <MaxPakCTABanner
        eyebrow="ADVANCE YOUR INDUSTRIAL FACILITY TOWARDS ISO 14001 & 50001"
        title="Partner In Green Industrial Procurement"
        description="Receive full lifecycle energy audits, low emission machinery alternatives, and certified recycled steel options."
        primaryLabel="Request Green Scoping"
        primaryHref="/group-companies/max-pak-corrpration/contact?topic=Green+Industrial+Procurement+Scoping"
      />

      <MaxPakFooter />
    </main>
  );
}
