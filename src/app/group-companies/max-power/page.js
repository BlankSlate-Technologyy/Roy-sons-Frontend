"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Award,
  Battery,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Leaf,
  MapPin,
  Phone,
  Radio,
  ShieldCheck,
  Sun,
  Users2,
  Wrench,
  Zap,
  ArrowRight,
  Mountain,
} from "lucide-react";
import {
  theme,
  MaxPowerNavbar,
  MaxPowerFooter,
  MaxPowerTeamSection,
  SectionLabel,
  SectionHeading,
  AnimatedCounter,
} from "./components/MaxPowerShared";

const HERO_SLIDES = [
  {
    tag: "Utility Solar & Wind Generation",
    badgeTitle: "Renewable Generation",
    badgeSubtitle: "Quaid e Azam Solar Park & Gharo Jhimpir Wind Corridors",
    img: "/maxpower/hero_renewable_energy.jpg",
    alt: "Utility Scale Solar Farm and Wind Turbines Renewable Energy Infrastructure",
  },
  {
    tag: "Thar Coal & Combined Cycle Thermal",
    badgeTitle: "Mine Mouth & Thermal Plants",
    badgeSubtitle: "Indigenous Thar Coal & Captive Industrial Power Stations",
    img: "/maxpower/hero_power_generation.jpg",
    alt: "Modern Power Generation Plant with Turbines and Cooling Towers",
  },
  {
    tag: "132kV 500kV NTDC Transmission",
    badgeTitle: "High Voltage Grid & Mine Feeders",
    badgeSubtitle: "132kV / 220kV / 500kV AIS & GIS Grid Substations",
    img: "/maxpower/hero_high_voltage_grid.jpg",
    alt: "High Voltage Electricity Transmission Towers and Grid Substation",
  },
  {
    tag: "BESS & Grid Stabilization",
    badgeTitle: "Utility & Mining BESS Storage",
    badgeSubtitle: "Containerized Liquid Cooled LFP Battery Units (1 to 50 MWh)",
    img: "/maxpower/hero_energy_storage.jpg",
    alt: "Utility Scale Battery Energy Storage System Beside Solar Farm",
  },
];

const STATS = [
  { icon: Award, value: "30+", label: "Years Heavy\nPower Experience" },
  { icon: Zap, value: "500+", label: "Completed Power\n& Grid Projects" },
  { icon: Sun, value: "2000+", suffix: " MW", label: "Installed Power\nCapacity" },
  { icon: Users2, value: "300+", label: "Certified Power &\nGrid Engineers" },
  { icon: ShieldCheck, value: "99.8%", label: "Grid Reliability\n& Uptime SLA" },
];

const PAKISTAN_ENERGY_MACRO = [
  {
    value: "49,651 MW",
    label: "Pakistan Total Installed National Power Capacity (2026 NEPRA / Economic Survey)",
  },
  {
    value: "175B+ Tonnes",
    label: "Thar Lignite Coal Basin Powering Mine Mouth Thermal & 60MW 132kV Mine Grid Shift",
  },
  {
    value: "7,319+ MW",
    label: "Grid Net Metered Solar Growth Driving NEPRA 10% BESS Firm Capacity Mandate",
  },
  {
    value: "$25 to 30M/yr",
    label: "Foreign Exchange Saved via Thar Block I & II Grid Electrification Over Diesel",
  },
];

const SERVICES = [
  {
    icon: Sun,
    title: "Renewable Energy Solutions",
    desc: "Designing and commissioning utility scale solar PV parks, Gharo Jhimpir wind farms, and clean hybrid microgrids across Pakistan.",
    href: "/group-companies/max-power/services#renewable-energy",
    img: "/maxpower/svc_renewable_energy.jpg",
    tag: "Renewable Energy",
  },
  {
    icon: Zap,
    title: "Thermal, Coal & Co Gen Plants",
    desc: "Engineering mine mouth Thar coal thermal integration, combined cycle gas turbines (CCGT), and high efficiency industrial co generation blocks.",
    href: "/group-companies/max-power/services#power-generation",
    img: "/maxpower/svc_power_generation.jpg",
    tag: "Power Plants",
  },
  {
    icon: Radio,
    title: "High Voltage Grid (132kV 500kV)",
    desc: "Turnkey EPC delivery of NTDC/DISCO AIS & GIS substations, lattice transmission corridors, and dedicated 132kV mining electrification feeders.",
    href: "/group-companies/max-power/services#transmission-distribution",
    img: "/maxpower/svc_high_voltage.jpg",
    tag: "Grid Infrastructure",
  },
  {
    icon: Battery,
    title: "Battery Energy Storage (BESS)",
    desc: "Containerized LFP storage systems enabling NEPRA aligned grid frequency stabilization, peak shaving, and off grid mining site resilience.",
    href: "/group-companies/max-power/services#energy-storage",
    img: "/maxpower/svc_battery_storage.jpg",
    tag: "Energy Storage",
  },
  {
    icon: Cpu,
    title: "Switchgear & SCADA Automation",
    desc: "Type tested 11kV/33kV vacuum switchgear panels, IEC 61850 numerical relay protection, and plant wide optical fiber SCADA automation.",
    href: "/group-companies/max-power/services#electrical-engineering",
    img: "/maxpower/svc_switchgear_scada.jpg",
    tag: "SCADA & Switchgear",
  },
  {
    icon: Wrench,
    title: "Operations & Maintenance (O&M)",
    desc: "24/7 certified power plant operations, predictive thermographic drone audits, transformer oil filtration, and guaranteed heat rate SLAs.",
    href: "/group-companies/max-power/services#operations-maintenance",
    img: "/maxpower/svc_operations_maintenance.jpg",
    tag: "Plant O&M",
  },
];

const PAKISTAN_POWER_MINE_CORRIDORS = [
  {
    title: "Thar Coalfield & 132kV Mine Electrification Belt",
    region: "Tharparkar & Islamkot, Sindh",
    desc: "Supporting Pakistan's 175 billion tonne lignite basin with mine mouth thermal evacuation and dedicated 60 MW 132kV Islamkot grid feeders, replacing ~33¢/kWh diesel generation with ~13¢/kWh grid power and saving $25M to $30M annually in fuel imports.",
    img: "/mine header.png",
    metric: "175B+ Tonnes · 60MW Grid Shift",
    status: "Coal Power · 132kV Mine Feeders",
  },
  {
    title: "Chagai Copper Gold Mining Hybrid Power Corridor",
    region: "Reko Diq & Saindak Belt, Balochistan",
    desc: "Engineering resilient off grid hybrid solar PV + liquid cooled BESS + heavy thermal microgrids tailored for Balochistan's 5.9 billion tonne Reko Diq copper gold and Saindak mineral processing complexes far from national transmission lines.",
    img: "/services/mining-1.jpg",
    metric: "5.9B Tonne Mineral Belt",
    status: "Hybrid Solar · BESS · Captive",
  },
  {
    title: "Gharo Jhimpir Wind & Bahawalpur Solar Corridors",
    region: "Thatta (Sindh) & Cholistan (Punjab)",
    desc: "Evacuating utility clean energy from Sindh's Gharo Jhimpir wind belt and Bahawalpur's Quaid e Azam Solar Park via 220kV GIS substations and NEPRA aligned 10%+ BESS grid firming systems.",
    img: "/services/renewable-1.jpg",
    metric: "10,101 MW National Renewables",
    status: "220kV GIS · Wind · Utility Solar",
  },
  {
    title: "Khewra Salt Range & Central Punjab Industrial Grid",
    region: "Jhelum, Chiniot & M-3 Faisalabad",
    desc: "Delivering high capacity 132kV 500kV NTDC transmission pylons and industrial switchgear powering Khewra's 1B+ tonne Himalayan rock salt mines, Chiniot iron steel complexes, and Punjab Special Economic Zones.",
    img: "/services/mining-2.jpg",
    metric: "132kV 500kV NTDC Backbone",
    status: "Mining Processing · SEZ Grid",
  },
];

const SOLUTIONS_PREVIEW = [
  {
    name: "MaxSolar Utility 100MW Farm EPC",
    tag: "Utility Solar EPC",
    desc: "Tier 1 bifacial panels, AI single axis trackers, central inverters, and dedicated 132kV grid connection with co located BESS readiness.",
    img: "/maxpower/sol_maxsolar_100mw.jpg",
    specs: ["100 MWac Grid Injection", "Bifacial PV & Single Axis Trackers", "132kV High Voltage Interconnection"],
  },
  {
    name: "MaxGrid 220kV / 132kV AIS & GIS Substation",
    tag: "High Voltage Substations",
    desc: "Step up power transformers up to 250 MVA with SF6 gas insulated switchgear and IEC 61850 numerical differential relays for NTDC & mine grids.",
    img: "/maxpower/sol_maxgrid_substation.jpg",
    specs: ["132kV / 220kV / 500kV Transmission", "SF6 Gas Insulated Switchgear", "Sub Cycle Fault Protection"],
  },
  {
    name: "MaxStorage PowerVault 20MWh BESS",
    tag: "Grid & Mining Storage",
    desc: "Tier 1 Liquid Cooled LFP containerized battery storage providing sub 20ms primary frequency regulation, solar duck curve smoothing, and mine backup.",
    img: "/maxpower/sol_maxstorage_bess.jpg",
    specs: ["20 MWh Liquid Cooled LFP", "Sub 20ms Frequency Response", "Black Start & Mining Islanding"],
  },
];

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Energy & Mine Load Feasibility",
    desc: "Analyzing industrial/mining load curves, NTDC/DISCO interconnection headroom, solar/wind yield, and geotechnical site conditions.",
  },
  {
    num: "02",
    title: "Single Line CAD & ETAP Design",
    desc: "Developing optimized electrical schematics, transformer thermal sizing, arc flash studies, and IEC 61850 protection coordination.",
  },
  {
    num: "03",
    title: "Global OEM Sourcing",
    desc: "Procuring Tier 1 250 MVA transformers, SF6 GIS switchgear, bifacial PV modules, LFP battery racks, and galvanized lattice steel.",
  },
  {
    num: "04",
    title: "Heavy Civil & Electrical Build",
    desc: "Executing reinforced substation foundations, 132kV/500kV pylon erection, ACSR stringing, and switchyard rigging under zero harm HSE.",
  },
  {
    num: "05",
    title: "Hi Pot Testing & COD Sync",
    desc: "High potential dielectric testing, SCADA RTU verification, NEPRA/ISMO compliance audits, and commercial COD grid synchronization.",
  },
  {
    num: "06",
    title: "24/7 O&M Asset Management",
    desc: "Deploying on site certified plant engineers, thermographic drone inspections, dissolved gas oil analysis (DGA), and spare parts SLAs.",
  },
];

const FAQS = [
  {
    q: "What is Max Power Corporation's installed power generation capacity across Pakistan?",
    a: "Max Power Corporation has engineered, constructed, and commissioned over 2,000 MW of power capacity across Pakistan, spanning utility solar parks, Thar & industrial thermal generation, 132kV 500kV transmission substations, and grid scale BESS installations.",
  },
  {
    q: "How does Max Power support Pakistan's major mining belts like Thar Coal, Reko Diq, Saindak, and Khewra?",
    a: "We deliver both dedicated 132kV grid electrification lines (such as replacing high cost diesel generators at open pit mines in Thar and the Salt Range with reliable grid power) and off grid hybrid Solar PV + Liquid Cooled BESS + Captive Thermal microgrids for remote Chagai mineral belts.",
  },
  {
    q: "Does Max Power execute high voltage grid substations up to 500kV for NTDC and IPPs?",
    a: "Yes. We hold PEC Category C A (No Limit) constructor licensing and deliver turnkey 132kV, 220kV, and 500kV Air Insulated (AIS) and Gas Insulated (GIS) grid substations, auto transformers up to 250 MVA, and double circuit transmission lines.",
  },
  {
    q: "Can Max Power integrate NEPRA compliant Battery Energy Storage Systems (BESS) for solar and industrial clients?",
    a: "Yes. With Pakistan's rapid solar expansion surpassing 7,300+ MW of net metered capacity, we supply 1 MWh to 50 MWh containerized LFP BESS solutions that meet modern 10%+ firm capacity requirements, manage duck curve evening peaks, and eliminate industrial outages.",
  },
];

export default function MaxPowerHomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  return (
    <main className="min-h-screen bg-white text-[#0B2545] font-sans antialiased overflow-x-hidden">
      <MaxPowerNavbar />

      {/* Hero Section with 4-Slide Image Carousel */}
      <section
        className="relative py-10 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8 border-b bg-gradient-to-b from-[#F8FAFC] to-white overflow-hidden"
        style={{ borderColor: theme.border }}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="w-full max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7">
              <div
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs sm:text-[13px] font-black uppercase tracking-[0.14em] mb-3.5 bg-white shadow-2xs"
                style={{ borderColor: theme.border, color: theme.teal }}
              >
                <Zap size={14} style={{ color: theme.green }} />
                <span>CLEAN ENERGY · NATIONAL GRID · MINING POWER EPC</span>
              </div>

              <h1
                className="text-3xl sm:text-4xl lg:text-[48px] font-black tracking-tight leading-[1.12] uppercase mb-4"
                style={{ color: theme.navy }}
              >
                MAX POWER <span style={{ color: theme.teal }}>CORPORATION</span>
              </h1>

              <p
                className="text-base sm:text-lg lg:text-[19px] font-medium leading-relaxed mb-5 max-w-2xl"
                style={{ color: theme.textMuted }}
              >
                Delivering turnkey utility solar &amp; wind farms, 132kV 500kV NTDC substations, grid scale BESS storage, and dedicated power infrastructure for Pakistan&apos;s heavy industries and mineral corridors.
              </p>

              {/* 3 Value Indicators */}
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <div className="flex items-center gap-2 px-3.5 py-2 rounded-lg border bg-white shadow-2xs text-xs sm:text-sm font-bold" style={{ borderColor: theme.border, color: theme.navy }}>
                  <ShieldCheck size={16} style={{ color: theme.green }} />
                  <span>PEC C A (No Limit) EPC</span>
                </div>
                <div className="flex items-center gap-2 px-3.5 py-2 rounded-lg border bg-white shadow-2xs text-xs sm:text-sm font-bold" style={{ borderColor: theme.border, color: theme.navy }}>
                  <Leaf size={16} style={{ color: theme.green }} />
                  <span>Solar, Wind &amp; BESS</span>
                </div>
                <div className="flex items-center gap-2 px-3.5 py-2 rounded-lg border bg-white shadow-2xs text-xs sm:text-sm font-bold" style={{ borderColor: theme.border, color: theme.navy }}>
                  <Mountain size={16} style={{ color: theme.teal }} />
                  <span>Thar &amp; Chagai Mine Power</span>
                </div>
              </div>

              {/* Strategic CTAs */}
              <div className="flex flex-wrap items-center gap-3.5 mb-6">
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
                  <span>Talk To An Engineer</span>
                </Link>
              </div>

              {/* Slider Navigation Controls */}
              <div className="flex items-center gap-4 pt-3 border-t" style={{ borderColor: theme.border }}>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={prevSlide}
                    className="w-9 h-9 rounded-lg border flex items-center justify-center transition-colors bg-white hover:bg-slate-50 cursor-pointer"
                    style={{ borderColor: theme.border, color: theme.navy }}
                    aria-label="Previous Slide"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    onClick={nextSlide}
                    className="w-9 h-9 rounded-lg border flex items-center justify-center transition-colors bg-white hover:bg-slate-50 cursor-pointer"
                    style={{ borderColor: theme.border, color: theme.navy }}
                    aria-label="Next Slide"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  {HERO_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.tag}
                      onClick={() => setCurrentSlide(idx)}
                      className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                        currentSlide === idx ? "w-8" : "w-2.5 hover:w-3.5"
                      }`}
                      style={{
                        backgroundColor: currentSlide === idx ? theme.teal : "#CBD5E1",
                      }}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                </div>

                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {currentSlide + 1} / {HERO_SLIDES.length}
                </span>
              </div>
            </div>

            {/* Right Hero Image Card */}
            <div className="lg:col-span-5 w-full flex justify-center">
              <div
                className="relative w-full max-w-[560px] h-[320px] sm:h-[370px] rounded-3xl overflow-hidden shadow-lg border group bg-slate-50"
                style={{ borderColor: theme.border }}
              >
                {HERO_SLIDES.map((slide, idx) => (
                  <div
                    key={slide.img}
                    className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                      currentSlide === idx ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                    }`}
                  >
                    <Image
                      src={slide.img}
                      alt={slide.alt}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      priority={idx === 0}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#061527]/85 via-[#061527]/20 to-transparent flex items-end p-5">
                      <div
                        className="bg-white/95 backdrop-blur-md rounded-2xl p-4 border shadow-md w-full"
                        style={{ borderColor: theme.border }}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-black uppercase tracking-wider" style={{ color: theme.green }}>
                            {slide.badgeTitle}
                          </span>
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                        </div>
                        <p className="text-sm sm:text-[15px] font-bold" style={{ color: theme.navy }}>
                          {slide.badgeSubtitle}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Counter Section */}
      <section className="py-8 sm:py-10 px-4 sm:px-6 lg:px-8 border-b bg-white" style={{ borderColor: theme.border }}>
        <div className="w-full max-w-[1400px] mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
            {STATS.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="max-power-counter-box rounded-2xl p-5 text-center flex flex-col items-center justify-center bg-white shadow-2xs"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-2.5 bg-[#F8FAFC]"
                    style={{ border: `1px solid ${theme.border}` }}
                  >
                    <Icon size={20} style={{ color: theme.teal }} />
                  </div>
                  <div className="mb-1" style={{ color: theme.navy }}>
                    <AnimatedCounter targetValue={stat.value} duration={1400 + i * 100} />
                    {stat.suffix && (
                      <span className="font-black text-xl sm:text-2xl" style={{ color: theme.teal }}>
                        {stat.suffix}
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-[13px] font-bold uppercase tracking-wide whitespace-pre-line text-slate-600">
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Section with Energy Ecosystem Image */}
      <section className="py-11 sm:py-14 px-4 sm:px-6 lg:px-8 border-b bg-[#F8FAFC]" style={{ borderColor: theme.border }}>
        <div className="w-full max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Visual */}
            <div className="lg:col-span-6">
              <div
                className="mp-img-wrapper relative w-full h-[340px] sm:h-[400px] rounded-3xl overflow-hidden border shadow-md group bg-slate-50"
                style={{ borderColor: theme.border }}
              >
                <Image
                  src="/maxpower/about_energy_ecosystem.jpg"
                  alt="Max Power Corporation Energy Infrastructure and Power Ecosystem"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B2545]/88 via-transparent to-transparent flex items-end p-6">
                  <div className="text-white">
                    <p className="text-xs sm:text-[13px] font-black uppercase tracking-widest text-[#F59E0B] mb-1">
                      Turnkey EPC · National Grid · Mining Electrification
                    </p>
                    <h4 className="text-base sm:text-lg font-bold">
                      Reliable Energy + Engineering + Sustainability + Mineral Corridors
                    </h4>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Text */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <SectionLabel>About Our Enterprise</SectionLabel>
              <SectionHeading className="mb-4">Reliable Energy Solutions For National Progress</SectionHeading>

              <p className="text-base sm:text-[17px] font-normal leading-relaxed mb-5" style={{ color: theme.textMuted }}>
                Max Power Corporation delivers end to end electrical engineering and energy infrastructure across Pakistan. From utility solar PV parks and 500kV NTDC transmission grid stations to Thar coal mine electrification, Chagai off grid mining hybrid plants, and containerized BESS storage, we energize heavy industries and national utilities with 99.8% uptime.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-6">
                <div
                  className="flex items-center gap-3 p-3.5 rounded-xl border bg-white shadow-2xs"
                  style={{ borderColor: theme.border }}
                >
                  <CheckCircle2 size={18} style={{ color: theme.green }} className="flex-shrink-0" />
                  <span className="text-sm font-bold text-slate-800">PEC Category C A (No Limit) EPC</span>
                </div>
                <div
                  className="flex items-center gap-3 p-3.5 rounded-xl border bg-white shadow-2xs"
                  style={{ borderColor: theme.border }}
                >
                  <CheckCircle2 size={18} style={{ color: theme.green }} className="flex-shrink-0" />
                  <span className="text-sm font-bold text-slate-800">2,000+ MW Installed Capacity</span>
                </div>
                <div
                  className="flex items-center gap-3 p-3.5 rounded-xl border bg-white shadow-2xs"
                  style={{ borderColor: theme.border }}
                >
                  <CheckCircle2 size={18} style={{ color: theme.green }} className="flex-shrink-0" />
                  <span className="text-sm font-bold text-slate-800">132kV 500kV Substations &amp; Mine Feeders</span>
                </div>
                <div
                  className="flex items-center gap-3 p-3.5 rounded-xl border bg-white shadow-2xs"
                  style={{ borderColor: theme.border }}
                >
                  <CheckCircle2 size={18} style={{ color: theme.green }} className="flex-shrink-0" />
                  <span className="text-sm font-bold text-slate-800">NEPRA / IEC 61850 SCADA &amp; BESS</span>
                </div>
              </div>

              <Link
                href="/group-companies/max-power/about"
                className="inline-flex items-center gap-2 text-sm sm:text-[15px] font-bold uppercase tracking-wider transition-all hover:gap-3 w-fit"
                style={{ color: theme.teal }}
              >
                <span>Read Full Corporate Profile</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section - 6 Core Divisions */}
      <section className="py-11 sm:py-14 px-4 sm:px-6 lg:px-8 border-b bg-white" style={{ borderColor: theme.border }}>
        <div className="w-full max-w-[1400px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <SectionLabel>What We Deliver</SectionLabel>
              <SectionHeading>Our Core Power Divisions</SectionHeading>
            </div>

            <Link
              href="/group-companies/max-power/services"
              className="inline-flex items-center gap-1.5 text-sm sm:text-[15px] font-bold uppercase tracking-wider hover:underline w-fit"
              style={{ color: theme.teal }}
            >
              <span>View All Services</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((svc) => {
              const Icon = svc.icon;
              return (
                <div
                  key={svc.title}
                  className="mp-card group rounded-2xl overflow-hidden bg-white shadow-2xs flex flex-col justify-between"
                >
                  <div>
                    <div className="mp-img-wrapper relative w-full aspect-[16/10] bg-slate-100">
                      <Image
                        src={svc.img}
                        alt={svc.title}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute top-3.5 left-3.5">
                        <span className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-white/95 backdrop-blur-xs text-slate-800 shadow-xs">
                          {svc.tag}
                        </span>
                      </div>
                    </div>

                    <div className="p-5 sm:p-6">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center mb-3.5 bg-[#F8FAFC]"
                        style={{ border: `1px solid ${theme.border}` }}
                      >
                        <Icon size={20} style={{ color: theme.teal }} />
                      </div>

                      <h3 className="text-lg sm:text-xl font-black mb-2 leading-snug" style={{ color: theme.navy }}>
                        {svc.title}
                      </h3>

                      <p className="text-sm sm:text-[15px] font-normal leading-relaxed" style={{ color: theme.textMuted }}>
                        {svc.desc}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 sm:px-6 pb-5 pt-0">
                    <div
                      className="h-1 w-12 rounded-full transition-all duration-300 group-hover:w-full"
                      style={{ backgroundColor: theme.teal }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* NEW: Pakistan Energy & Mining Power Corridors Section (Real 2025-2026 Researched Data) */}
      <section className="py-11 sm:py-14 px-4 sm:px-6 lg:px-8 border-b bg-[#F8FAFC]" style={{ borderColor: theme.border }}>
        <div className="w-full max-w-[1400px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-7 sm:mb-9">
            <div className="max-w-3xl">
              <SectionLabel>National Grid &amp; Mineral Belt Intelligence</SectionLabel>
              <SectionHeading className="mb-2.5">Powering Pakistan&apos;s Mines &amp; Energy Corridors</SectionHeading>
              <p className="text-base sm:text-[17px] font-normal leading-relaxed" style={{ color: theme.textMuted }}>
                Aligned with NEPRA, NTDC, and SIFC priorities, connecting Pakistan&apos;s indigenous coal, copper gold, rock salt, and renewable corridors to high efficiency transmission grids and hybrid BESS plants.
              </p>
            </div>
            <Link
              href="/group-companies/max-power/projects"
              className="inline-flex items-center gap-1.5 text-sm sm:text-[15px] font-bold uppercase tracking-wider hover:underline shrink-0 w-fit"
              style={{ color: theme.teal }}
            >
              <span>Explore All Projects</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* 4 Macro Real-World Pakistan Power & Mine Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-7">
            {PAKISTAN_ENERGY_MACRO.map((item) => (
              <div
                key={item.value}
                className="rounded-2xl border p-5 bg-white shadow-2xs"
                style={{ borderColor: theme.border }}
              >
                <p className="text-2xl sm:text-[26px] font-black tracking-tight mb-1.5" style={{ color: theme.teal }}>
                  {item.value}
                </p>
                <p className="text-sm font-medium leading-snug" style={{ color: theme.textMuted }}>
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          {/* 4 Corridor Cards (100% Unique Photos) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PAKISTAN_POWER_MINE_CORRIDORS.map((corridor) => (
              <div
                key={corridor.title}
                className="mp-card group rounded-2xl overflow-hidden bg-white shadow-2xs flex flex-col justify-between"
              >
                <div>
                  <div className="mp-img-wrapper relative w-full h-56 sm:h-64 bg-slate-900">
                    <Image
                      src={corridor.img}
                      alt={corridor.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#061527]/85 via-[#061527]/15 to-transparent" />
                    <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-2">
                      <span className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-white/95 text-[#0B2545] shadow-xs">
                        {corridor.status}
                      </span>
                    </div>
                    <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2 text-white">
                      <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-amber-300">
                        <MapPin size={14} />
                        <span>{corridor.region}</span>
                      </span>
                      <span className="text-xs font-extrabold uppercase px-2.5 py-1 rounded-md bg-white/15 backdrop-blur-xs border border-white/25">
                        {corridor.metric}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6">
                    <h3 className="text-lg sm:text-xl font-black mb-2 leading-snug" style={{ color: theme.navy }}>
                      {corridor.title}
                    </h3>
                    <p className="text-sm sm:text-[15.5px] font-normal leading-relaxed" style={{ color: theme.textMuted }}>
                      {corridor.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Power Solutions */}
      <section className="py-11 sm:py-14 px-4 sm:px-6 lg:px-8 border-b bg-white" style={{ borderColor: theme.border }}>
        <div className="w-full max-w-[1400px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <SectionLabel>Engineered Packages</SectionLabel>
              <SectionHeading>Featured Power Solutions</SectionHeading>
            </div>

            <Link
              href="/group-companies/max-power/solutions"
              className="inline-flex items-center gap-1.5 text-sm sm:text-[15px] font-bold uppercase tracking-wider hover:underline w-fit"
              style={{ color: theme.teal }}
            >
              <span>View All Solutions</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SOLUTIONS_PREVIEW.map((p) => (
              <div
                key={p.name}
                className="mp-card group rounded-2xl overflow-hidden bg-white shadow-2xs flex flex-col justify-between"
              >
                <div>
                  <div className="mp-img-wrapper relative w-full aspect-[16/10] bg-slate-100">
                    <Image
                      src={p.img}
                      alt={p.name}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-3.5 left-3.5">
                      <span className="text-xs font-extrabold uppercase px-3 py-1 rounded-full bg-white/95 backdrop-blur-xs text-slate-800 shadow-xs">
                        {p.tag}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6">
                    <h3 className="text-lg sm:text-xl font-black mb-2 leading-snug" style={{ color: theme.navy }}>
                      {p.name}
                    </h3>
                    <p className="text-sm sm:text-[15px] font-normal leading-relaxed mb-4" style={{ color: theme.textMuted }}>
                      {p.desc}
                    </p>

                    <div className="space-y-2 pt-3 border-t" style={{ borderColor: theme.border }}>
                      {p.specs.map((spec) => (
                        <div key={spec} className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                          <CheckCircle2 size={15} style={{ color: theme.green }} className="flex-shrink-0" />
                          <span>{spec}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 pt-0">
                  <div
                    className="h-1 w-12 rounded-full transition-all duration-300 group-hover:w-full"
                    style={{ backgroundColor: theme.green }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Executive Leadership & Team Section (Home Page) */}
      <MaxPowerTeamSection bgClass="bg-[#F8FAFC]" />

      {/* 6-Stage Power EPC Lifecycle */}
      <section className="py-11 sm:py-14 px-4 sm:px-6 lg:px-8 border-b bg-white" style={{ borderColor: theme.border }}>
        <div className="w-full max-w-[1400px] mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
            <SectionLabel center>Disciplined Protocol</SectionLabel>
            <SectionHeading center className="mb-3">6 Stage Power EPC Lifecycle</SectionHeading>
            <p className="text-base sm:text-[17px] font-normal" style={{ color: theme.textMuted }}>
              From initial energy &amp; mining load modeling to heavy switchgear erection, NTDC grid synchronization, and 24/7 O&amp;M asset management.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.num}
                className="mp-card p-6 rounded-2xl bg-white shadow-2xs flex flex-col justify-between"
              >
                <div>
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center font-black text-base text-white mb-4 shadow-xs"
                    style={{ backgroundColor: theme.navy }}
                  >
                    {step.num}
                  </div>
                  <h4 className="text-lg font-extrabold mb-2" style={{ color: theme.navy }}>
                    {step.title}
                  </h4>
                  <p className="text-sm sm:text-[15px] font-normal leading-relaxed" style={{ color: theme.textMuted }}>
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-11 sm:py-14 px-4 sm:px-6 lg:px-8 border-b bg-[#F8FAFC]" style={{ borderColor: theme.border }}>
        <div className="w-full max-w-[1400px] mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
            <SectionLabel center>Technical Queries</SectionLabel>
            <SectionHeading center className="mb-2">Frequently Asked Questions</SectionHeading>
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {FAQS.map((faq, idx) => (
              <div
                key={faq.q}
                className="rounded-2xl border overflow-hidden bg-white shadow-2xs transition-all"
                style={{ borderColor: theme.border }}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-base sm:text-[17px] cursor-pointer"
                  style={{ color: theme.navy }}
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    size={20}
                    className={`transition-transform duration-300 flex-shrink-0 ${
                      openFaq === idx ? "rotate-180 text-teal-700" : "text-slate-400"
                    }`}
                  />
                </button>
                {openFaq === idx && (
                  <div
                    className="px-5 pb-5 text-sm sm:text-[15.5px] font-normal leading-relaxed border-t pt-4 text-slate-600"
                    style={{ borderColor: theme.border }}
                  >
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="w-full max-w-[1400px] mx-auto">
          <div
            className="rounded-3xl p-6 sm:p-10 flex flex-col lg:flex-row gap-6 lg:gap-8 items-center justify-between shadow-md border bg-[#F8FAFC]"
            style={{ borderColor: theme.border }}
          >
            <div>
              <span
                className="text-xs sm:text-[13px] font-black uppercase tracking-widest block mb-2"
                style={{ color: theme.teal }}
              >
                READY TO ELECTRIFY YOUR INDUSTRIAL OR MINING ENTERPRISE?
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold mb-2" style={{ color: theme.navy }}>
                Schedule An Energy Engineering Consultation
              </h2>
              <p className="text-sm sm:text-base font-normal max-w-2xl" style={{ color: theme.textMuted }}>
                Connect with our senior electrical engineers to review 132kV 500kV substations, utility solar + BESS integration, and turnkey mine corridor power deployment.
              </p>
            </div>

            <div className="flex flex-wrap gap-3.5 flex-shrink-0 w-full lg:w-auto">
              <Link
                href="/group-companies/max-power/contact"
                className="flex-1 lg:flex-none justify-center px-6 py-3.5 rounded-xl text-sm sm:text-base font-bold text-white flex items-center gap-2 transition-all duration-300 shadow-sm hover:opacity-95 cursor-pointer"
                style={{ backgroundColor: theme.navy }}
              >
                <span>Request Energy Proposal</span>
                <ArrowRight size={16} />
              </Link>
              <a
                href="tel:00924238924737"
                className="flex-1 lg:flex-none justify-center px-6 py-3.5 rounded-xl text-sm sm:text-base font-bold border-2 flex items-center gap-2 transition-all duration-300 hover:bg-white cursor-pointer"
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
