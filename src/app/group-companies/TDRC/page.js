"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Award,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  FileSearch,
  GraduationCap,
  Handshake,
  Leaf,
  Scale,
  Sprout,
  Target,
  Users2,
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
} from "./components/TDRCShared";
import { TDRCTeamSection } from "./components/TDRCTeamSection";

const HERO_SLIDES = [
  {
    image: "/images/tdrc/hero_thal_agroforestry.jpg",
    tag: "Thal Desert Agro-Forestry",
    title: "Agro-Forestry Shelterbelts & Sand Dune Stabilization",
    desc: "Organized rows of drought-resistant acacia and moringa halting desertification across Punjab, Pakistan.",
  },
  {
    image: "/images/tdrc/hero_field_sampling.jpg",
    tag: "Field Ecological Research",
    title: "Empirical Soil, Botanical & Environmental Sampling",
    desc: "Multidisciplinary scientific teams conducting in-situ baseline surveys with GIS telemetry.",
  },
  {
    image: "/images/tdrc/hero_aquifer_telemetry.jpg",
    tag: "Indus Basin Hydrology",
    title: "Groundwater Aquifer Monitoring & Precision Irrigation",
    desc: "120+ telemetric piezometers tracking water table recharge and managed aquifer dynamics.",
  },
  {
    image: "/images/tdrc/hero_solar_drip.jpg",
    tag: "Climate Resilience",
    title: "Solar-Powered Micro-Irrigation & Farmer Empowerment",
    desc: "Sustainable development initiatives strengthening rural agrarian livelihoods against climate shocks.",
  },
];

const STATS = [
  { icon: Award, value: "20+", label: "Years of Applied\nResearch Excellence" },
  { icon: Briefcase, value: "600+", label: "Completed Research\n& Policy Studies" },
  { icon: Users2, value: "150+", label: "Research Scientists\n& Field Experts" },
  { icon: Handshake, value: "45+", label: "National & Global\nInstitutional Partners" },
  { icon: Target, value: "98%", label: "Project Success\n& Approval Rate" },
];

const SERVICES = [
  {
    icon: FileSearch,
    title: "Applied Scientific Research",
    desc: "Conducting empirical research on arid land ecology, soil chemistry, botanical screening, and ecosystem restoration.",
    href: "/group-companies/TDRC/services#applied-research",
    img: "/images/tdrc/about_core_values.jpg",
  },
  {
    icon: Leaf,
    title: "Environmental Studies (EIA & IEE)",
    desc: "Comprehensive Environmental Impact Assessments, baseline air/water monitoring, and EPA statutory clearances.",
    href: "/group-companies/TDRC/services#environmental-studies",
    img: "/images/tdrc/home_svc_eia.jpg",
  },
  {
    icon: Sprout,
    title: "Climate Adaptation & Greening",
    desc: "Arid zone agro-forestry shelterbelts, sand dune stabilization, and solar-powered micro-drip irrigation programs.",
    href: "/group-companies/TDRC/services#sustainable-development",
    img: "/images/tdrc/home_svc_greening.jpg",
  },
  {
    icon: Scale,
    title: "Evidence-Based Policy Research",
    desc: "Strategic policy analysis, governance frameworks, and econometric modeling for public ministries and donors.",
    href: "/group-companies/TDRC/services#policy-research",
    img: "/images/tdrc/home_svc_policy.jpg",
  },
  {
    icon: Users2,
    title: "Social Development & Livelihoods",
    desc: "Participatory community development, rural women agro-processing cooperatives, and food security initiatives.",
    href: "/group-companies/TDRC/services#social-programs",
    img: "/images/tdrc/home_svc_social.jpg",
  },
  {
    icon: GraduationCap,
    title: "GIS & Remote Sensing Surveys",
    desc: "Multispectral satellite spatial analysis, drone topographical modeling, and technical capacity-building masterclasses.",
    href: "/group-companies/TDRC/services#capacity-building",
    img: "/images/tdrc/home_svc_gis.jpg",
  },
];

const PROGRAMS_PREVIEW = [
  {
    name: "Thal Desert Agro-Forestry & Afforestation",
    tag: "Desert Greening",
    serviceParam: "Climate Adaptation & Desert Greening",
    desc: "50,000+ restored acres planted with drought-hardy acacia and moringa shelterbelts mitigating sand migration.",
    img: "/images/tdrc/home_prog_agroforestry.jpg",
  },
  {
    name: "Indus Basin Groundwater Aquifer Telemetry",
    tag: "Hydrology & Water",
    serviceParam: "Hydrological Aquifer Telemetry & MAR",
    desc: "120+ telemetric piezometers monitoring water table recharge, salinity flux, and managed aquifer recharge (MAR).",
    img: "/images/tdrc/home_prog_groundwater.jpg",
  },
  {
    name: "National Climate Resilience & Drought Warning",
    tag: "AI Climate Modeling",
    serviceParam: "GIS Mapping & Drone Surveys",
    desc: "Satellite remote sensing delivering seasonal drought advisories to over 100,000 registered agrarian smallholders.",
    img: "/images/tdrc/home_prog_climate.jpg",
  },
];

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Study Design & Scoping",
    desc: "Formulating research hypotheses, terms of reference (ToR), methodology, and ethical protocols.",
  },
  {
    num: "02",
    title: "Field Telemetry & Sampling",
    desc: "Deploying piezometers, GIS drone surveys, soil coring, and participatory rural stakeholder surveys.",
  },
  {
    num: "03",
    title: "Laboratory & Spatial Analysis",
    desc: "Executing analytical soil chemistry testing, satellite multi-spectral indexing, and econometric modeling.",
  },
  {
    num: "04",
    title: "Solution & Strategy Formulation",
    desc: "Synthesizing evidence into Environmental Management Plans (EMP), technical monographs, and policy briefs.",
  },
  {
    num: "05",
    title: "Implementation & Extension",
    desc: "Guiding field tree plantation, community solar water plant installation, and farmer masterclasses.",
  },
  {
    num: "06",
    title: "Continuous Telemetry & Impact",
    desc: "Long-term hydrological telemetry, carbon offset verification, and post-project ecological monitoring.",
  },
];

const FAQS = [
  {
    q: "What types of environmental studies does TDRC conduct?",
    a: "TDRC conducts full-scope Environmental Impact Assessments (EIA), Initial Environmental Examinations (IEE), Environmental Management Plans (EMP), baseline ecological surveys, and social impact assessments certified under provincial EPA guidelines.",
  },
  {
    q: "Can TDRC provide GIS mapping and drone aerial surveys?",
    a: "Yes. Our geospatial laboratory utilizes high-resolution multi-spectral satellite imagery, RTK-equipped aerial surveying drones, and GIS digital elevation models (DEM) for flood mapping, crop health indices, and urban planning.",
  },
  {
    q: "How does TDRC support government policymaking and international donors?",
    a: "We deliver empirical policy analysis, econometric impact modeling, and legislative review briefs for ministries, multilateral development banks (World Bank, ADB), and international donor agencies.",
  },
  {
    q: "How can academic researchers access TDRC data and publications?",
    a: "Researchers can browse our online publication repository or submit a formal data access request to our scientific secretariat for raw GIS shapefiles, botanical data, and hydrological telemetry.",
  },
];

export default function TDRCHomePage() {
  const [openFaq, setOpenFaq] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused]);

  const handlePrevSlide = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? HERO_SLIDES.length - 1 : prev - 1
    );
  };

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <main className="min-h-screen bg-white text-[#0E1F17] font-sans antialiased overflow-x-hidden">
      <TDRCNavbar />

      {/* 1. Hero Section with Interactive Research Visual Slider */}
      <section
        className="relative py-10 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8 border-b bg-white"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7">
              <SectionLabel>
                Scientific Research &amp; Development Solutions
              </SectionLabel>

              <h1
                className="text-[32px] sm:text-[40px] lg:text-[48px] font-black tracking-tight leading-[1.12] uppercase mb-4"
                style={{ color: theme.ink }}
              >
                Thal Development &amp; Research.{" "}
                <span style={{ color: theme.primaryDark }}>
                  Evidence-Based Science.
                </span>
              </h1>

              <p
                className="text-[16.5px] sm:text-[18px] font-medium leading-relaxed mb-7 max-w-2xl"
                style={{ color: theme.textMuted }}
              >
                Conducting applied research, environmental studies, and
                sustainable development initiatives. TDRC brings together
                leading scientists, PhDs, and field experts to protect natural
                ecosystems and empower rural communities.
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

            {/* Right Hero Image Slider */}
            <div className="lg:col-span-5 w-full flex justify-center">
              <div
                className="relative w-full max-w-[560px] h-[380px] sm:h-[430px] rounded-3xl overflow-hidden shadow-2xl border group bg-[#0E1F17]"
                style={{ borderColor: theme.border }}
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
              >
                {HERO_SLIDES.map((slide, idx) => (
                  <div
                    key={slide.tag}
                    className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                      idx === currentSlide
                        ? "opacity-100 z-10"
                        : "opacity-0 z-0 pointer-events-none"
                    }`}
                  >
                    <Image
                      src={slide.image}
                      alt={slide.title}
                      fill
                      className="object-cover"
                      priority={idx === 0}
                      sizes="(max-width: 1024px) 100vw, 560px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0E1F17]/90 via-[#0E1F17]/25 to-transparent" />
                  </div>
                ))}

                {/* Top Badge & Slide Counter */}
                <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
                  <span className="text-[12.5px] font-extrabold uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md border shadow-sm text-[#0E1F17]">
                    {HERO_SLIDES[currentSlide].tag}
                  </span>
                  <div className="px-3 py-1 rounded-full bg-black/55 backdrop-blur-md text-white text-[13px] font-bold">
                    {currentSlide + 1} / {HERO_SLIDES.length}
                  </div>
                </div>

                {/* Navigation Arrows */}
                <button
                  onClick={handlePrevSlide}
                  aria-label="Previous Slide"
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-slate-900 flex items-center justify-center shadow-md transition-all opacity-90 sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={handleNextSlide}
                  aria-label="Next Slide"
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-slate-900 flex items-center justify-center shadow-md transition-all opacity-90 sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer"
                >
                  <ChevronRight size={20} />
                </button>

                {/* Bottom Overlay Card */}
                <div className="absolute inset-x-0 bottom-0 z-20 p-4">
                  <div
                    className="bg-white/95 backdrop-blur-md rounded-2xl p-4 border shadow-lg"
                    style={{ borderColor: theme.border }}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h3 className="text-[15px] sm:text-[16px] font-extrabold uppercase tracking-tight text-[#0E1F17] line-clamp-1">
                        {HERO_SLIDES[currentSlide].title}
                      </h3>
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                    </div>
                    <p className="text-[13.5px] sm:text-[14px] font-medium text-[#3A4E42] line-clamp-2 mb-2.5 leading-snug">
                      {HERO_SLIDES[currentSlide].desc}
                    </p>

                    <div className="flex items-center gap-2 pt-1.5 border-t border-slate-200/80">
                      {HERO_SLIDES.map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setCurrentSlide(i)}
                          aria-label={`Go to slide ${i + 1}`}
                          className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                            i === currentSlide
                              ? "w-8 bg-[#1F7A3E]"
                              : "w-2.5 bg-slate-300 hover:bg-slate-400"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Stats Counter Strip */}
      <section
        className="py-8 sm:py-10 px-4 sm:px-6 lg:px-8 border-b bg-[#F5F9F6]"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
            {STATS.map((stat, i) => {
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

      {/* 3. About Overview Section */}
      <section
        className="py-10 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8 border-b bg-white"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Visual */}
            <div className="lg:col-span-6">
              <div
                className="relative w-full h-[340px] sm:h-[400px] rounded-3xl overflow-hidden border shadow-lg group bg-[#E9F2EC]"
                style={{ borderColor: theme.border }}
              >
                <Image
                  src="/images/tdrc/home_about_labs.jpg"
                  alt="TDRC Applied Environmental Research Laboratory"
                  fill
                  className="object-cover tdrc-img-zoom"
                  sizes="(max-width: 1024px) 100vw, 600px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E1F17]/85 via-transparent to-transparent flex items-end p-6">
                  <div className="text-white">
                    <p className="text-[13px] font-extrabold uppercase tracking-widest text-[#7BE0A0] mb-1">
                      Scientific Rigor
                    </p>
                    <h4 className="text-[18px] sm:text-[20px] font-bold">
                      Multidisciplinary Labs &amp; GIS Remote Sensing
                    </h4>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Text */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <SectionLabel>About Our Centre</SectionLabel>
              <SectionHeading className="mb-4">
                Bridging Scientific Innovation &amp; Sustainable Growth
              </SectionHeading>

              <p
                className="text-[16px] sm:text-[17px] font-medium leading-relaxed mb-6"
                style={{ color: theme.textMuted }}
              >
                Thal Development &amp; Research Centre (TDRC) generates
                high-impact scientific research, ecological restoration
                frameworks, and evidence-based policy solutions. Combining
                advanced laboratory analytics, GIS mapping, and participatory
                community action, we protect natural resources while uplifting
                regional livelihoods.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-6">
                <div
                  className="flex items-center gap-3 p-4 rounded-2xl border bg-[#F5F9F6]"
                  style={{ borderColor: theme.border }}
                >
                  <CheckCircle2
                    size={20}
                    className="text-[#1F7A3E] shrink-0"
                  />
                  <span
                    className="text-[14.5px] font-bold"
                    style={{ color: theme.ink }}
                  >
                    Certified Statutory EIA Authority
                  </span>
                </div>
                <div
                  className="flex items-center gap-3 p-4 rounded-2xl border bg-[#F5F9F6]"
                  style={{ borderColor: theme.border }}
                >
                  <CheckCircle2
                    size={20}
                    className="text-[#1F7A3E] shrink-0"
                  />
                  <span
                    className="text-[14.5px] font-bold"
                    style={{ color: theme.ink }}
                  >
                    45+ Global Institutional Partners
                  </span>
                </div>
              </div>

              <Link
                href="/group-companies/TDRC/about"
                className="inline-flex items-center gap-2 text-[15.5px] font-bold uppercase tracking-wide transition-all hover:gap-3 text-[#1F7A3E]"
              >
                <span>Read Full Corporate Profile</span>
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Core Divisions Section */}
      <section
        className="py-10 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8 border-b bg-[#F5F9F6]"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 lg:mb-10">
            <div>
              <SectionLabel>What We Deliver</SectionLabel>
              <SectionHeading>Our Core Divisions</SectionHeading>
            </div>

            <Link
              href="/group-companies/TDRC/services"
              className="inline-flex items-center gap-2 text-[15.5px] font-bold uppercase tracking-wide hover:gap-3 transition-all"
              style={{ color: theme.primaryDark }}
            >
              <span>View All 6 Divisions</span>
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((svc) => {
              const Icon = svc.icon;
              return (
                <div
                  key={svc.title}
                  className="tdrc-card-hover group rounded-2xl border overflow-hidden flex flex-col justify-between bg-white shadow-xs"
                  style={{ borderColor: theme.border }}
                >
                  <div>
                    <div className="relative w-full h-52 bg-[#E9F2EC] overflow-hidden">
                      <Image
                        src={svc.img}
                        alt={svc.title}
                        fill
                        className="object-cover tdrc-img-zoom"
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                    </div>

                    <div className="p-6">
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center mb-3.5"
                        style={{ backgroundColor: `${theme.primary}15` }}
                      >
                        <Icon size={22} style={{ color: theme.primaryDark }} />
                      </div>

                      <h3
                        className="text-[20px] font-black mb-2 leading-snug"
                        style={{ color: theme.ink }}
                      >
                        {svc.title}
                      </h3>

                      <p
                        className="text-[15px] sm:text-[15.5px] font-medium leading-relaxed"
                        style={{ color: theme.textMuted }}
                      >
                        {svc.desc}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-0">
                    <Link
                      href={svc.href}
                      className="tdrc-btn w-full py-3 rounded-xl border text-[14.5px] font-bold uppercase tracking-wide flex items-center justify-center gap-2 hover:bg-[#1F7A3E] hover:text-white hover:border-[#1F7A3E] transition-all cursor-pointer"
                      style={{ borderColor: theme.border, color: theme.ink }}
                    >
                      <span>Explore Division</span>
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Featured Programs Section */}
      <section
        className="py-10 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8 border-b bg-white"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 lg:mb-10">
            <div>
              <SectionLabel>Field Deployments</SectionLabel>
              <SectionHeading>Flagship Research Programs</SectionHeading>
            </div>

            <Link
              href="/group-companies/TDRC/programs"
              className="inline-flex items-center gap-2 text-[15.5px] font-bold uppercase tracking-wide hover:gap-3 transition-all"
              style={{ color: theme.primaryDark }}
            >
              <span>View All 6 Programs</span>
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROGRAMS_PREVIEW.map((p) => (
              <div
                key={p.name}
                className="tdrc-card-hover group rounded-2xl border overflow-hidden flex flex-col justify-between bg-white shadow-xs"
                style={{ borderColor: theme.border }}
              >
                <div>
                  <div className="relative w-full h-56 bg-[#E9F2EC] overflow-hidden">
                    <Image
                      src={p.img}
                      alt={p.name}
                      fill
                      className="object-cover tdrc-img-zoom"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="p-6">
                    <span className="text-[13px] font-extrabold uppercase px-3 py-1 rounded-full bg-[#2E9E54]/12 text-[#1F7A3E] inline-block mb-3">
                      {p.tag}
                    </span>
                    <h3
                      className="text-[20px] sm:text-[21px] font-black mb-2 leading-snug"
                      style={{ color: theme.ink }}
                    >
                      {p.name}
                    </h3>
                    <p
                      className="text-[15px] sm:text-[15.5px] font-medium leading-relaxed"
                      style={{ color: theme.textMuted }}
                    >
                      {p.desc}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-0">
                  <Link
                    href={`/group-companies/TDRC/contact?service=${encodeURIComponent(
                      p.serviceParam
                    )}&topic=${encodeURIComponent(`Program Inquiry: ${p.name}`)}`}
                    className="tdrc-btn w-full py-3 rounded-xl border text-[14.5px] font-bold uppercase tracking-wide flex items-center justify-center gap-2 hover:bg-[#1F7A3E] hover:text-white hover:border-[#1F7A3E] transition-all cursor-pointer"
                    style={{ borderColor: theme.border, color: theme.ink }}
                  >
                    <span>Request Study</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Scientific Leadership & Team Section */}
      <TDRCTeamSection variant="home" bgClass="bg-[#F5F9F6]" />

      {/* 7. Process Pathway Section */}
      <section
        className="py-10 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8 border-b bg-white"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="text-center max-w-3xl mx-auto mb-8 lg:mb-10">
            <SectionLabel center>Disciplined Protocol</SectionLabel>
            <SectionHeading center className="mb-3">
              6-Stage Scientific Research Lifecycle
            </SectionHeading>
            <p
              className="text-[16px] sm:text-[17px] font-medium leading-relaxed"
              style={{ color: theme.textMuted }}
            >
              From research scoping and GIS field sampling to laboratory testing
              and policy formulation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.num}
                className="tdrc-card-hover p-6 sm:p-7 rounded-2xl border bg-[#F5F9F6]/60 shadow-xs flex flex-col justify-between"
                style={{ borderColor: theme.border }}
              >
                <div>
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center font-black text-[16px] text-white mb-4 shadow-sm"
                    style={{ backgroundColor: theme.primaryDark }}
                  >
                    {step.num}
                  </div>
                  <h4
                    className="text-[19px] font-black mb-2"
                    style={{ color: theme.ink }}
                  >
                    {step.title}
                  </h4>
                  <p
                    className="text-[15px] sm:text-[15.5px] font-medium leading-relaxed"
                    style={{ color: theme.textMuted }}
                  >
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ Section */}
      <section
        className="py-10 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8 border-b bg-[#F5F9F6]"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="text-center max-w-3xl mx-auto mb-8">
            <SectionLabel center>Frequently Asked Questions</SectionLabel>
            <SectionHeading center className="mb-2">
              Everything You Need To Know
            </SectionHeading>
          </div>

          <div className="max-w-3xl mx-auto space-y-3.5">
            {FAQS.map((faq, idx) => (
              <div
                key={faq.q}
                className="rounded-2xl border overflow-hidden bg-white shadow-xs transition-all"
                style={{ borderColor: theme.border }}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-[16px] sm:text-[17.5px] cursor-pointer"
                  style={{ color: theme.ink }}
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    size={20}
                    className={`transition-transform duration-300 shrink-0 ${
                      openFaq === idx
                        ? "rotate-180 text-[#1F7A3E]"
                        : "text-slate-400"
                    }`}
                  />
                </button>
                {openFaq === idx && (
                  <div
                    className="px-5 pb-5 text-[15px] sm:text-[16px] font-medium leading-relaxed border-t pt-4"
                    style={{
                      borderColor: theme.borderLight,
                      color: theme.textMuted,
                    }}
                  >
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Executive CTA Banner */}
      <TDRCCTABanner bgClass="bg-white" />

      <TDRCFooter />
    </main>
  );
}
