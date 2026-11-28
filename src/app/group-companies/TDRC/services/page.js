"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Leaf,
  FileSearch,
  Sprout,
  Scale,
  Users2,
  GraduationCap,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Search,
  Award,
  RotateCcw,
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

const RESEARCH_SERVICES = [
  {
    id: "applied-research",
    title: "Applied Scientific & Ecological Research",
    subtitle: "Arid Land Ecology, Soil Chemistry & Flora Studies",
    serviceParam: "Applied Ecological & Botanical Research",
    desc: "Conducting empirical field research on arid ecosystem resilience, sand dune stabilization, soil salinity reclamation, and indigenous drought-resistant botanicals.",
    image: "/images/tdrc/svc_page_soil.jpg",
    tag: "Applied Science",
    icon: FileSearch,
    deliverables: [
      "Soil physical-chemical profiling and micro-nutrient fertility analysis",
      "Desert sand-dune movement tracking and biological crust stabilization trials",
      "Indigenous arid medicinal plant screening and seed banking repositories",
      "Peer-reviewed scientific reports and international journal publications",
    ],
  },
  {
    id: "environmental-studies",
    title: "Environmental Impact Assessments (EIA & IEE)",
    subtitle: "Statutory Environmental Permitting & Compliance",
    serviceParam: "Environmental Impact Assessment (EIA & IEE)",
    desc: "Delivering complete Environmental Impact Assessments (EIA), Initial Environmental Examinations (IEE), and Environmental Management Plans (EMP) for mega infrastructure and energy projects.",
    image: "/images/tdrc/svc_page_eia.jpg",
    tag: "EIA & Compliance",
    icon: Leaf,
    deliverables: [
      "Baseline ambient air quality, surface/groundwater, and acoustic noise monitoring",
      "Flora, fauna, and endangered habitat ecological risk mitigation mapping",
      "Regulatory public hearing facilitation and EPA statutory clearance approvals",
      "Quarterly post-construction environmental compliance auditing reports",
    ],
  },
  {
    id: "sustainable-development",
    title: "Climate Adaptation & Desert Greening",
    subtitle: "Agro-Forestry Shelterbelts & Water Conservation",
    serviceParam: "Climate Adaptation & Desert Greening",
    desc: "Designing large-scale climate adaptation programs that integrate drought-hardy tree shelterbelts, solar-powered high-efficiency drip irrigation, and groundwater aquifer replenishment.",
    image: "/images/tdrc/project_agroforestry.jpg",
    tag: "Climate & Forestry",
    icon: Sprout,
    deliverables: [
      "Afforestation shelterbelt master planning protecting agricultural fields from desert encroachment",
      "Solar-powered pressurized micro-drip and subsurface irrigation system design",
      "Deep aquifer hydrological modeling and managed artificial aquifer recharge pits",
      "Carbon sequestration metrics and verified voluntary carbon credit accounting",
    ],
  },
  {
    id: "policy-research",
    title: "Evidence-Based Policy Research & Governance",
    subtitle: "Strategic Policy Briefs & Institutional Roadmaps",
    serviceParam: "Evidence-Based Policy Research",
    desc: "Providing government ministries, international donors, and development agencies with actionable policy analysis, economic cost-benefit evaluations, and governance frameworks.",
    image: "/images/tdrc/svc_page_policy.jpg",
    tag: "Policy & Strategy",
    icon: Scale,
    deliverables: [
      "Sectoral policy review, legislative gap analysis, and regulatory drafting",
      "Socio-economic cost-benefit modeling and econometric impact forecasting",
      "Institutional governance restructuring and regulatory reform roadmaps",
      "Executive policy briefs and stakeholder consensus workshop moderation",
    ],
  },
  {
    id: "social-programs",
    title: "Social Development & Rural Livelihoods",
    subtitle: "Community Empowerment, Food Security & Skills",
    serviceParam: "Evidence-Based Policy Research",
    desc: "Executing participatory community development programs focusing on climate-resilient agriculture, rural women entrepreneurship, clean water access, and food security.",
    image: "/images/tdrc/svc_page_rural.jpg",
    tag: "Social Development",
    icon: Users2,
    deliverables: [
      "Participatory rural appraisals (PRA) and household socio-economic baselines",
      "Smallholder farmer climate-smart agricultural training and seed distribution",
      "Community-managed solar water purification plants and hygiene campaigns",
      "Vocational skill training programs for youth and rural women cooperatives",
    ],
  },
  {
    id: "capacity-building",
    title: "GIS, Satellite Remote Sensing & Training",
    subtitle: "Spatial Mapping, Drone Surveys & Professional Academies",
    serviceParam: "GIS Mapping & Drone Surveys",
    desc: "Utilizing advanced GIS mapping, satellite multi-spectral remote sensing, and drone aerial surveys alongside technical capacity-building workshops for public and private organizations.",
    image: "/images/tdrc/research_gis.jpg",
    tag: "GIS & Capacity Building",
    icon: GraduationCap,
    deliverables: [
      "High-resolution multispectral satellite imagery analysis for land use and crop health",
      "RTK-equipped drone topographical mapping and 3D digital elevation models (DEM)",
      "Professional GIS and environmental compliance certification masterclasses",
      "Institutional research data infrastructure and digital portal development",
    ],
  },
];

const SERVICE_STATS = [
  { value: "20+", label: "Years Experience", icon: Award },
  { value: "600+", label: "Projects Completed", icon: FileSearch },
  { value: "150+", label: "Research Scientists", icon: Users2 },
  { value: "98%", label: "Approval Success", icon: ShieldCheck },
];

export default function TDRCServicesPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = RESEARCH_SERVICES.filter(
    (s) =>
      s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.tag.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.subtitle.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
                Scientific Research &amp; Advisory Capabilities
              </SectionLabel>

              <h1
                className="text-[32px] sm:text-[40px] lg:text-[48px] font-black tracking-tight leading-[1.12] uppercase mb-4"
                style={{ color: theme.ink }}
              >
                Applied Research For{" "}
                <span style={{ color: theme.primaryDark }}>
                  Sustainable Development
                </span>
              </h1>

              <p
                className="text-[16.5px] sm:text-[18px] font-medium leading-relaxed mb-7"
                style={{ color: theme.textMuted }}
              >
                From statutory Environmental Impact Assessments (EIA) and
                satellite GIS remote sensing to desert agro-forestry
                afforestation and evidence-based policy formulation, TDRC
                delivers multidisciplinary solutions.
              </p>

              <div className="flex flex-wrap gap-3.5">
                <a
                  href="#services-catalog"
                  className="tdrc-btn inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-[15px] font-bold text-white shadow-md transition-all duration-300 hover:opacity-95 cursor-pointer"
                  style={{ backgroundColor: theme.primaryDark }}
                >
                  <span>Explore All 6 Divisions</span>
                  <ArrowRight size={17} />
                </a>

                <Link
                  href="/group-companies/TDRC/contact"
                  className="tdrc-btn inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-[15px] font-bold border-2 transition-all duration-300 hover:bg-[#F5F9F6] cursor-pointer"
                  style={{ borderColor: theme.border, color: theme.ink }}
                >
                  <span>Request Scientific Consultation</span>
                </Link>
              </div>
            </div>

            {/* Right Hero Image Card */}
            <div className="lg:col-span-5 w-full flex justify-center">
              <div
                className="relative w-full max-w-[540px] h-[350px] sm:h-[410px] rounded-3xl overflow-hidden shadow-xl border group bg-[#E9F2EC]"
                style={{ borderColor: theme.border }}
              >
                <Image
                  src="/images/tdrc/services_hero_main.jpg"
                  alt="TDRC Analytical Laboratory & Research Capabilities"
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
                      Specialized Research Divisions
                    </p>
                    <p
                      className="text-[15px] sm:text-[16px] font-bold"
                      style={{ color: theme.ink }}
                    >
                      EIA Assessments &middot; GIS Mapping &middot; Climate
                      Studies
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
            {SERVICE_STATS.map((stat, idx) => {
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
                      duration={1300 + idx * 100}
                    />
                  </div>
                  <p
                    className="text-[14px] font-bold uppercase tracking-wide whitespace-pre-line"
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

      {/* 3. Services Grid Section */}
      <section
        id="services-catalog"
        className="py-10 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8 border-b bg-white"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="text-center max-w-3xl mx-auto mb-8 lg:mb-10">
            <SectionLabel center>Our Core Divisions</SectionLabel>
            <SectionHeading center className="mb-3">
              Specialized Research &amp; Advisory Offerings
            </SectionHeading>
            <p
              className="text-[16px] sm:text-[17px] font-medium"
              style={{ color: theme.textMuted }}
            >
              Conducted in accordance with international ISO, EPA, and
              peer-reviewed scientific methodologies.
            </p>

            {/* Live Search */}
            <div className="mt-6 flex justify-center">
              <div className="relative w-full max-w-lg">
                <Search
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  placeholder="Search research divisions (EIA, GIS, Climate, Policy, Soil)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl border text-[15.5px] font-medium focus:outline-none focus:ring-2 focus:ring-[#2E9E54] transition-all bg-white shadow-xs"
                  style={{ borderColor: theme.border }}
                />
              </div>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div
              className="max-w-xl mx-auto text-center p-10 rounded-3xl border bg-[#F5F9F6]"
              style={{ borderColor: theme.border }}
            >
              <p
                className="text-[18px] font-bold mb-2"
                style={{ color: theme.ink }}
              >
                No matching research divisions found
              </p>
              <p
                className="text-[15px] font-medium mb-5"
                style={{ color: theme.textMuted }}
              >
                Try searching with broader terms like EIA, Climate, GIS, or
                Policy.
              </p>
              <button
                onClick={() => setSearchQuery("")}
                className="tdrc-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-[14.5px] font-bold text-white cursor-pointer"
                style={{ backgroundColor: theme.primaryDark }}
              >
                <RotateCcw size={15} />
                <span>Reset Search</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((svc) => {
                const Icon = svc.icon;
                return (
                  <div
                    key={svc.id}
                    id={svc.id}
                    className="tdrc-card-hover group rounded-2xl border overflow-hidden flex flex-col justify-between bg-white shadow-xs scroll-mt-24"
                    style={{ borderColor: theme.border }}
                  >
                    <div>
                      {/* Card Image */}
                      <div className="relative w-full h-56 bg-[#E9F2EC] overflow-hidden">
                        <Image
                          src={svc.image}
                          alt={svc.title}
                          fill
                          className="object-cover tdrc-img-zoom"
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                        <div className="absolute top-3.5 left-3.5">
                          <span
                            className="text-[12.5px] font-extrabold uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-white/95 border shadow-sm text-[#0E1F17]"
                            style={{ borderColor: theme.border }}
                          >
                            {svc.tag}
                          </span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-6">
                        <div className="flex items-start gap-3 mb-2.5">
                          <div
                            className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                            style={{ backgroundColor: `${theme.primary}15` }}
                          >
                            <Icon
                              size={21}
                              style={{ color: theme.primaryDark }}
                            />
                          </div>
                          <h3
                            className="text-[19px] sm:text-[20px] font-black leading-snug"
                            style={{ color: theme.ink }}
                          >
                            {svc.title}
                          </h3>
                        </div>

                        <p className="text-[13.5px] font-bold uppercase tracking-wide mb-3 text-[#1F7A3E]">
                          {svc.subtitle}
                        </p>

                        <p
                          className="text-[15px] font-medium leading-relaxed mb-5"
                          style={{ color: theme.textMuted }}
                        >
                          {svc.desc}
                        </p>

                        {/* Deliverables */}
                        <div
                          className="space-y-2.5 pt-4 border-t"
                          style={{ borderColor: theme.borderLight }}
                        >
                          <p
                            className="text-[13.5px] font-extrabold uppercase tracking-wider"
                            style={{ color: theme.ink }}
                          >
                            Key Research Highlights:
                          </p>
                          {svc.deliverables.map((d) => (
                            <div key={d} className="flex items-start gap-2.5">
                              <CheckCircle2
                                size={16}
                                className="shrink-0 mt-0.5 text-[#1F7A3E]"
                              />
                              <span className="text-[14px] font-medium text-[#2A3B31] leading-snug">
                                {d}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-0">
                      <Link
                        href={`/group-companies/TDRC/contact?service=${encodeURIComponent(
                          svc.serviceParam
                        )}&topic=${encodeURIComponent(svc.title)}`}
                        className="tdrc-btn w-full py-3 rounded-xl border text-[14.5px] font-bold uppercase tracking-wide flex items-center justify-center gap-2 hover:bg-[#1F7A3E] hover:text-white hover:border-[#1F7A3E] transition-all cursor-pointer"
                        style={{ borderColor: theme.border, color: theme.ink }}
                      >
                        <span>Inquire About This Service</span>
                        <ArrowRight size={15} />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 4. Executive CTA Banner */}
      <TDRCCTABanner
        eyebrow="NEED INSTITUTIONAL ENVIRONMENTAL COMPLIANCE OR EIA?"
        title="Commission An Environmental Impact Study"
        description="Connect with our certified environmental practitioners to structure baseline surveys, public hearing documentation, and EPA clearances."
        primaryLabel="Request EIA Study Terms"
        primaryHref="/group-companies/TDRC/contact?service=Environmental%20Impact%20Assessment%20(EIA%20%26%20IEE)"
        bgClass="bg-[#F5F9F6]"
      />

      <TDRCFooter />
    </main>
  );
}
