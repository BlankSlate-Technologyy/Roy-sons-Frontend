"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Leaf,
  FileSearch,
  Sprout,
  Scale,
  Users2,
  ShieldCheck,
  Award,
  CheckCircle2,
  ArrowRight,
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
import { TDRCTeamSection } from "../components/TDRCTeamSection";

const ABOUT_STATS = [
  { value: "20+", label: "Years of Applied\nResearch Excellence", icon: Award },
  {
    value: "600+",
    label: "Completed Research\n& Policy Studies",
    icon: FileSearch,
  },
  {
    value: "150+",
    label: "Scientists, PhDs &\nField Researchers",
    icon: Users2,
  },
  {
    value: "45+",
    label: "National & Global\nInstitutional Partners",
    icon: ShieldCheck,
  },
  {
    value: "98%",
    label: "Research Implementation\nSuccess Rate",
    icon: Sprout,
  },
];

const CORE_VALUES = [
  {
    icon: ShieldCheck,
    title: "Scientific Integrity & Rigor",
    desc: "Every research finding, hydrological baseline, and environmental study is conducted using internationally peer-reviewed methodologies, laboratory controls, and GIS analytics.",
  },
  {
    icon: Leaf,
    title: "Ecological Stewardship",
    desc: "Committed to safeguarding arid ecosystems, restoring biodiversity corridors, and combatting desertification through sustainable agro-forestry and watershed protection.",
  },
  {
    icon: Scale,
    title: "Evidence-Based Policymaking",
    desc: "Delivering empirical data and actionable policy briefs to federal ministries, provincial authorities, and multilateral development banks to drive informed national decisions.",
  },
  {
    icon: Users2,
    title: "Community-Centric Empowerment",
    desc: "Bridging the gap between scientific innovation and rural communities through participatory field programs, agricultural extension, and women livelihood development.",
  },
];

export default function TDRCAboutPage() {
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
                About Thal Development &amp; Research Centre
              </SectionLabel>

              <h1
                className="text-[32px] sm:text-[40px] lg:text-[48px] font-black tracking-tight leading-[1.12] uppercase mb-4"
                style={{ color: theme.ink }}
              >
                Advancing Scientific Research &amp;{" "}
                <span style={{ color: theme.primaryDark }}>
                  Sustainable Development
                </span>
              </h1>

              <p
                className="text-[16.5px] sm:text-[18px] font-medium leading-relaxed mb-7"
                style={{ color: theme.textMuted }}
              >
                Thal Development &amp; Research Centre (TDRC) is a premier
                multidisciplinary research and development institution dedicated
                to applied environmental sciences, climate change adaptation,
                hydrological aquifer monitoring, socio-economic policy research,
                and rural community empowerment across Pakistan.
              </p>

              <div className="flex flex-wrap gap-3.5">
                <Link
                  href="/group-companies/TDRC/services"
                  className="tdrc-btn inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-[15px] font-bold text-white shadow-md transition-all duration-300 hover:opacity-95 cursor-pointer"
                  style={{ backgroundColor: theme.primaryDark }}
                >
                  <span>Explore Research Services</span>
                  <ArrowRight size={17} />
                </Link>

                <Link
                  href="/group-companies/TDRC/contact"
                  className="tdrc-btn inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-[15px] font-bold border-2 transition-all duration-300 hover:bg-[#F5F9F6] cursor-pointer"
                  style={{ borderColor: theme.border, color: theme.ink }}
                >
                  <span>Contact Secretariat</span>
                </Link>
              </div>
            </div>

            {/* Right Hero Visual Card */}
            <div className="lg:col-span-5 w-full flex justify-center">
              <div
                className="relative w-full max-w-[540px] h-[350px] sm:h-[410px] rounded-3xl overflow-hidden shadow-xl border group bg-[#E9F2EC]"
                style={{ borderColor: theme.border }}
              >
                <Image
                  src="/images/tdrc/about_hero_institute.jpg"
                  alt="TDRC Environmental Research Centre Campus"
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
                    <p
                      className="text-[13px] font-black uppercase tracking-wider mb-1"
                      style={{ color: theme.primaryDark }}
                    >
                      Multidisciplinary Research
                    </p>
                    <p
                      className="text-[15px] sm:text-[16px] font-bold"
                      style={{ color: theme.ink }}
                    >
                      Applied Science &middot; Climate Studies &middot; EIA
                      Authority
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Animated Number Counters */}
      <section
        className="py-8 sm:py-10 px-4 sm:px-6 lg:px-8 border-b bg-[#F5F9F6]"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
            {ABOUT_STATS.map((stat, idx) => {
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

      {/* 3. Mission & Vision Section */}
      <section
        className="py-10 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8 border-b bg-white"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center">
            {/* Left Graphic */}
            <div
              className="relative w-full h-[350px] sm:h-[400px] rounded-3xl overflow-hidden border shadow-lg group bg-[#E9F2EC]"
              style={{ borderColor: theme.border }}
            >
              <Image
                src="/images/tdrc/about_mission_vision.jpg"
                alt="TDRC Climate Research & Afforestation"
                fill
                className="object-cover tdrc-img-zoom"
                sizes="(max-width: 1024px) 100vw, 600px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E1F17]/85 via-transparent to-transparent flex items-end p-6">
                <div className="text-white">
                  <span className="text-[13px] font-extrabold uppercase tracking-widest text-[#7BE0A0] block mb-1">
                    National Applied Research
                  </span>
                  <h4 className="text-[18px] sm:text-[20px] font-bold">
                    600+ Completed Environmental &amp; Policy Projects
                  </h4>
                </div>
              </div>
            </div>

            {/* Right Text */}
            <div className="space-y-6">
              <div>
                <SectionLabel>Our Core Purpose</SectionLabel>
                <SectionHeading className="mb-3">
                  Mission Statement
                </SectionHeading>
                <p
                  className="text-[16px] sm:text-[17px] font-medium leading-relaxed"
                  style={{ color: theme.textMuted }}
                >
                  To generate high-impact scientific knowledge, empirical
                  environmental assessments, and evidence-based policy solutions
                  that protect natural ecosystems, build climate resilience, and
                  advance socio-economic prosperity in arid and developing
                  regions.
                </p>
              </div>

              <div
                className="pt-6 border-t"
                style={{ borderColor: theme.border }}
              >
                <SectionLabel>Strategic Horizon</SectionLabel>
                <SectionHeading className="mb-3">Our Vision</SectionHeading>
                <p
                  className="text-[16px] sm:text-[17px] font-medium leading-relaxed"
                  style={{ color: theme.textMuted }}
                >
                  To be recognized globally as South Asia&apos;s center of
                  excellence in arid land ecology, water resource
                  sustainability, and evidence-based development policies that
                  harmonize humanity with nature.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Scientific Directorate & Team Section */}
      <TDRCTeamSection variant="about" bgClass="bg-[#F5F9F6]" />

      {/* 5. Core Values Grid */}
      <section
        className="py-10 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8 border-b bg-white"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="text-center max-w-3xl mx-auto mb-8">
            <SectionLabel center>Guiding Principles</SectionLabel>
            <SectionHeading center className="mb-3">
              Our Core Values
            </SectionHeading>
            <p
              className="text-[16px] sm:text-[17px] font-medium leading-relaxed"
              style={{ color: theme.textMuted }}
            >
              The foundational ethical and scientific standards that govern our
              research laboratories, field survey teams, and policy advisors.
            </p>
          </div>

          {/* Core Values Wide Visual Banner */}
          <div
            className="relative w-full h-[240px] sm:h-[320px] rounded-3xl overflow-hidden border shadow-lg mb-8 group bg-[#0E1F17]"
            style={{ borderColor: theme.border }}
          >
            <Image
              src="/images/tdrc/about_values_banner.jpg"
              alt="TDRC Environmental Research Ethics & Values"
              fill
              className="object-cover tdrc-img-zoom"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0E1F17]/85 via-[#0E1F17]/25 to-transparent flex items-end p-6 sm:p-8">
              <div className="text-white">
                <span className="text-[13px] font-extrabold uppercase tracking-widest text-[#7BE0A0] block mb-1">
                  Institutional Governance
                </span>
                <h3 className="text-[19px] sm:text-[23px] font-black leading-snug">
                  Integrating Scientific Rigor, Ecological Conservation &amp;
                  Community Development
                </h3>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {CORE_VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="tdrc-card-hover p-6 sm:p-7 rounded-2xl border flex flex-col justify-between bg-[#F5F9F6]/60 shadow-xs"
                  style={{ borderColor: theme.border }}
                >
                  <div>
                    <div
                      className="w-13 h-13 rounded-2xl flex items-center justify-center mb-4"
                      style={{ backgroundColor: `${theme.primary}18` }}
                    >
                      <Icon size={25} style={{ color: theme.primaryDark }} />
                    </div>
                    <h3
                      className="text-[19px] font-black mb-2.5 leading-snug"
                      style={{ color: theme.ink }}
                    >
                      {val.title}
                    </h3>
                    <p
                      className="text-[15px] font-medium leading-relaxed"
                      style={{ color: theme.textMuted }}
                    >
                      {val.desc}
                    </p>
                  </div>

                  <div
                    className="mt-5 pt-4 border-t flex items-center gap-2"
                    style={{ borderColor: theme.border }}
                  >
                    <CheckCircle2
                      size={16}
                      style={{ color: theme.primaryDark }}
                    />
                    <span
                      className="text-[13px] font-bold uppercase tracking-wider"
                      style={{ color: theme.primaryDark }}
                    >
                      ISO / EPA Standards
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Executive CTA Banner */}
      <TDRCCTABanner
        eyebrow="COMMISSION AN ENVIRONMENTAL STUDY OR POLICY CONSULTATION"
        title="Collaborate With TDRC Senior Scientists"
        description="Contact our research secretariat to request Environmental Impact Assessments (EIA), GIS mapping surveys, and baseline socioeconomic feasibility studies."
        primaryLabel="Request Research Proposal"
        bgClass="bg-[#F5F9F6]"
      />

      <TDRCFooter />
    </main>
  );
}
