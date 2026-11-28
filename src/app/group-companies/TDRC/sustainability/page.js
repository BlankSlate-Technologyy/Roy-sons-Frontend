"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Sprout,
  Droplets,
  Wind,
  CheckCircle2,
  ArrowRight,
  Users2,
  TreePine,
} from "lucide-react";
import {
  theme,
  TDRCNavbar,
  TDRCFooter,
  TDRCCTABanner,
  SectionLabel,
  SectionHeading,
  AnimatedCounter,
} from "../components/TDRCShared";

const SUSTAINABILITY_STATS = [
  {
    value: "50,000+",
    label: "Arid Acres Restored\n& Afforested",
    icon: TreePine,
  },
  {
    value: "1.2M+",
    label: "Indigenous Drought-Hardy\nTrees Planted",
    icon: Sprout,
  },
  {
    value: "65%",
    label: "Agricultural Water Saved\nVia Solar Micro-Drip",
    icon: Droplets,
  },
  {
    value: "100,000+",
    label: "Farmers Receiving Climate\nEarly Warnings",
    icon: Users2,
  },
];

const SUSTAINABILITY_PILLARS = [
  {
    icon: TreePine,
    title: "Combatting Desertification & Soil Degradation (UN SDG 15)",
    desc: "By establishing dense biological windbreak shelterbelts of indigenous acacia, olive, and moringa trees, we arrest sand dune migration, reclaim saline soils, and restore vital desert ecological habitats.",
    image: "/images/tdrc/sust_desert_greening.jpg",
    features: [
      "Mitigating topsoil erosion and sandstorm encroachment onto farmlands",
      "Enhancing biological soil carbon sequestration through organic leaf litter",
      "Seed preservation of endangered indigenous desert flora and botanical species",
    ],
  },
  {
    icon: Droplets,
    title: "Groundwater Aquifer Replenishment & Water Security (UN SDG 6)",
    desc: "Deploying high-density telemetric piezometers and constructing managed aquifer recharge (MAR) filtration pits that capture seasonal monsoon floods to replenish deep freshwater aquifers.",
    image: "/images/tdrc/sust_aquifer_water.jpg",
    features: [
      "Continuous telemetric monitoring of Indus-Jhelum Doab water table depths",
      "Eliminating destructive flood irrigation in favor of solar micro-drip networks",
      "Preventing agricultural aquifer over-extraction and deep salinity intrusion",
    ],
  },
  {
    icon: Wind,
    title: "Climate Adaptation & Drought Early Warnings (UN SDG 13)",
    desc: "Combining high-resolution satellite remote sensing with predictive artificial intelligence models to deliver actionable climate vulnerability assessments and early drought alerts to agrarian communities.",
    image: "/images/tdrc/sustainability_climate.jpg",
    features: [
      "Seasonal rainfall and temperature anomaly forecasting for farming clusters",
      "Screening climate-resilient crop cultivars tolerant to extreme heat and drought",
      "100% clean solar-powered agricultural pumping reducing fossil diesel emissions",
    ],
  },
  {
    icon: Users2,
    title: "Inclusive Rural Livelihoods & Gender Equality (UN SDG 1 & 5)",
    desc: "Ensuring that scientific innovations deliver tangible economic prosperity to marginalized rural communities through women-led agro-enterprises, fair trade packaging, and vocational capacity building.",
    image: "/images/tdrc/sust_rural_livelihoods.jpg",
    features: [
      "Establishing community-managed organic moringa and date-palm processing hubs",
      "Equipping over 3,500 rural women with technical post-harvest processing skills",
      "Creating localized value chains that keep economic value within farming villages",
    ],
  },
];

export default function TDRCSustainabilityPage() {
  return (
    <main className="min-h-screen bg-white text-[#0E1F17] font-sans antialiased overflow-x-hidden">
      <TDRCNavbar />

      {/* 1. Hero Section */}
      <section
        className="relative py-10 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8 border-b bg-white"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7">
              <SectionLabel>
                UN Sustainable Development Goals (SDGs)
              </SectionLabel>

              <h1
                className="text-[32px] sm:text-[40px] lg:text-[48px] font-black tracking-tight leading-[1.12] uppercase mb-4"
                style={{ color: theme.ink }}
              >
                Ecological Restoration &amp;{" "}
                <span style={{ color: theme.primaryDark }}>
                  Climate Resilience
                </span>
              </h1>

              <p
                className="text-[16.5px] sm:text-[18px] font-medium leading-relaxed mb-7"
                style={{ color: theme.textMuted }}
              >
                At Thal Development &amp; Research Centre (TDRC), sustainability
                is woven into our scientific mandate. We translate ecological
                research into concrete actions—planting millions of trees,
                securing groundwater reserves, and fortifying rural communities
                against climate change.
              </p>

              <div className="flex flex-wrap gap-3.5">
                <Link
                  href="/group-companies/TDRC/contact?service=Climate%20Adaptation%20%26%20Desert%20Greening&topic=ESG%20Partnership%20Inquiry"
                  className="tdrc-btn inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-[15px] font-bold text-white shadow-md transition-all duration-300 hover:opacity-95 cursor-pointer"
                  style={{ backgroundColor: theme.primaryDark }}
                >
                  <span>Inquire About ESG Partnerships</span>
                  <ArrowRight size={17} />
                </Link>

                <Link
                  href="/group-companies/TDRC/programs"
                  className="tdrc-btn inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-[15px] font-bold border-2 transition-all duration-300 hover:bg-[#F5F9F6] cursor-pointer"
                  style={{ borderColor: theme.border, color: theme.ink }}
                >
                  <span>Explore Field Programs</span>
                </Link>
              </div>
            </div>

            {/* Right Visual Card */}
            <div className="lg:col-span-5 w-full flex justify-center">
              <div
                className="relative w-full max-w-[540px] h-[350px] sm:h-[410px] rounded-3xl overflow-hidden shadow-xl border group bg-[#E9F2EC]"
                style={{ borderColor: theme.border }}
              >
                <Image
                  src="/images/tdrc/sust_hero_restoration.jpg"
                  alt="TDRC Environmental Restoration Aerial"
                  fill
                  className="object-cover tdrc-img-zoom"
                  priority
                  sizes="(max-width: 1024px) 100vw, 540px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E1F17]/85 via-transparent to-transparent flex items-end p-5">
                  <div
                    className="bg-white/95 backdrop-blur-md rounded-2xl p-4 border shadow-lg w-full"
                    style={{ borderColor: theme.border }}
                  >
                    <p className="text-[13px] font-black uppercase tracking-wider mb-1 text-[#1F7A3E]">
                      Arid Ecology Restoration
                    </p>
                    <p
                      className="text-[15px] sm:text-[16px] font-bold"
                      style={{ color: theme.ink }}
                    >
                      50,000+ Acres Afforested &middot; Managed Aquifers
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Metrics Section */}
      <section
        className="py-8 sm:py-10 px-4 sm:px-6 lg:px-8 border-b bg-[#F5F9F6]"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
            {SUSTAINABILITY_STATS.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="tdrc-counter-box rounded-2xl border p-5 text-center flex flex-col items-center justify-center bg-white shadow-xs"
                  style={{ borderColor: theme.border }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-3"
                    style={{ backgroundColor: `${theme.primary}15` }}
                  >
                    <Icon size={23} style={{ color: theme.primaryDark }} />
                  </div>
                  <div className="mb-1.5" style={{ color: theme.ink }}>
                    <AnimatedCounter
                      targetValue={stat.value}
                      duration={1300 + i * 100}
                    />
                  </div>
                  <p
                    className="text-[13.5px] sm:text-[14px] font-bold uppercase tracking-wide whitespace-pre-line leading-snug"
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

      {/* 3. Sustainability Pillars Grid */}
      <section
        className="py-10 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8 border-b bg-white"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="text-center max-w-3xl mx-auto mb-8 lg:mb-10">
            <SectionLabel center>Strategic Framework</SectionLabel>
            <SectionHeading center className="mb-3">
              Our 4 Pillars of Sustainable Development
            </SectionHeading>
            <p
              className="text-[16px] sm:text-[17px] font-medium"
              style={{ color: theme.textMuted }}
            >
              Aligned with United Nations Sustainable Development Goals (SDGs 1,
              5, 6, 13, and 15).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SUSTAINABILITY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="tdrc-card-hover group rounded-2xl border overflow-hidden flex flex-col justify-between bg-white shadow-xs"
                  style={{ borderColor: theme.border }}
                >
                  <div>
                    {/* Pillar Card Image */}
                    <div className="relative w-full h-56 bg-[#E9F2EC] overflow-hidden">
                      <Image
                        src={pillar.image}
                        alt={pillar.title}
                        fill
                        className="object-cover tdrc-img-zoom"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                      <div className="absolute top-4 left-4">
                        <div
                          className="w-12 h-12 rounded-2xl bg-white/95 backdrop-blur-md flex items-center justify-center shadow-md border"
                          style={{ borderColor: theme.border }}
                        >
                          <Icon
                            size={23}
                            style={{ color: theme.primaryDark }}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="p-6 sm:p-7">
                      <h3
                        className="text-[20px] sm:text-[22px] font-black mb-3 leading-snug"
                        style={{ color: theme.ink }}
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
                        style={{ borderColor: theme.borderLight }}
                      >
                        {pillar.features.map((f) => (
                          <div key={f} className="flex items-start gap-2.5">
                            <CheckCircle2
                              size={17}
                              className="shrink-0 mt-0.5 text-[#1F7A3E]"
                            />
                            <span className="text-[14.5px] font-medium text-[#2A3B31] leading-snug">
                              {f}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Executive CTA Banner */}
      <TDRCCTABanner
        eyebrow="CLIMATE ACTION & DONOR CO-FINANCING"
        title="Co-Design Climate Resilience Programs"
        description="Partner with TDRC to implement verified carbon offset forestry, watershed management, and community sustainable development projects."
        primaryLabel="Request ESG Collaboration"
        primaryHref="/group-companies/TDRC/contact?service=Climate%20Adaptation%20%26%20Desert%20Greening&topic=ESG%20Co-Financing%20Collaboration"
        bgClass="bg-[#F5F9F6]"
      />

      <TDRCFooter />
    </main>
  );
}
