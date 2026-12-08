"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Award,
  Battery,
  CheckCircle2,
  ChevronDown,
  Globe,
  LineChart,
  MapPin,
  Phone,
  PlugZap,
  ShieldCheck,
  Sun,
  Truck,
  Users2,
  Zap,
  ArrowRight,
  Compass,
  Gauge,
} from "lucide-react";
import {
  theme,
  GTXNavbar,
  GTXFooter,
  GTXTeamSection,
  SectionLabel,
  SectionHeading,
  AnimatedCounter,
} from "./components/GTXShared";

const STATS = [
  { icon: Award, value: "15+", label: "Years of German\nEngineering Precision" },
  { icon: PlugZap, value: "500+", label: "DC Fast Chargers\nDeployed Nationwide" },
  { icon: Truck, value: "200+", label: "Commercial & Fleet\nEV Projects Delivered" },
  { icon: Users2, value: "100+", label: "PEC Certified EV &\nPower Engineers" },
  { icon: ShieldCheck, value: "99.8%", label: "OCPP Charging Grid\nUptime Reliability" },
];

const PAKISTAN_EV_LANDSCAPE = [
  {
    badge: "Federal NEV Policy 2025 to 2030",
    metric: "30% NEV Target",
    title: "National Electric Vehicle Transition",
    desc: "Aligned with Pakistan's Ministry of Industries & Production roadmap targeting 30% NEV sales by 2030, $1B+ annual fuel import savings, and cleaner urban air.",
    icon: Globe,
  },
  {
    badge: "NHA & National Highways",
    metric: "3,000 Stations by 2030",
    title: "Motorway DC Fast Charging Corridors",
    desc: "Supporting Phase-1 deployment across 40 strategic motorway hubs (M-2, M-3, M-4, M-5 & N-5) spaced every 50 to 100 km with 180kW to 360kW fast dispensers.",
    icon: Compass,
  },
  {
    badge: "Punjab & Sindh Mass Transit",
    metric: "1,900+ Electric Buses",
    title: "Provincial E Bus Depot Infrastructure",
    desc: "Engineered for Punjab's Rs. 40B EV infrastructure expansion (Lahore, Multan, Rawalpindi, Gujranwala, Sialkot) and Karachi's growing electric BRT corridors.",
    icon: Truck,
  },
  {
    badge: "NEPRA Tariff & Standards",
    metric: "CCS2 + GB/T Dual Ready",
    title: "Rationalized EVCS Tariffs & Universal Plugs",
    desc: "Built for NEPRA's promotional EVCS base tariff framework and Pakistan's dual connector fleet, serving European CCS2 passenger EVs and Chinese GB/T e buses seamlessly.",
    icon: Gauge,
  },
];

const SERVICES = [
  {
    icon: Zap,
    title: "DC Ultra Fast EV Charging",
    desc: "Modular liquid cooled power cabinets scalable from 60kW to 360kW delivering 200 to 300 km of driving range in 10 to 12 minutes.",
    href: "/group-companies/GTX/services#dc-fast-charging",
    img: "/GTX-card1.png",
  },
  {
    icon: Truck,
    title: "E Bus & Fleet Electrification Depots",
    desc: "Turnkey heavy duty charging depots with dual CCS2 & GB/T dispensers, staggered overnight scheduling, and battery telemetry.",
    href: "/group-companies/GTX/services#fleet-electrification",
    img: "/services/ev-1.jpg",
  },
  {
    icon: Battery,
    title: "Battery Energy Storage (BESS)",
    desc: "Containerized utility scale LFP battery storage systems (0.5 MWh 10 MWh) for peak shaving, buffer charging, and outage immunity.",
    href: "/group-companies/GTX/services#battery-storage",
    img: "/maxpower/hero_energy_storage.jpg",
  },
  {
    icon: Sun,
    title: "Solar EV Canopy Integration",
    desc: "Architectural bifacial solar PV carports generating low cost clean electricity directly for motorway and commercial charging bays.",
    href: "/group-companies/GTX/services#solar-charging",
    img: "/GTX-card3.png",
  },
  {
    icon: LineChart,
    title: "Smart Charging CMS Software",
    desc: "Enterprise cloud telemetry platform with OCPP 2.0.1 compliance, AI dynamic load balancing, and JazzCash/Easypaisa billing.",
    href: "/group-companies/GTX/services#energy-management",
    img: "/maxpower/svc_switchgear_scada.jpg",
  },
  {
    icon: ShieldCheck,
    title: "DISCO Grid Interconnection & EPC",
    desc: "Complete 11kV/0.4kV transformer sizing, LESCO/IESCO/KE utility sanctions, civil pad builds, and IEC safety commissioning.",
    href: "/group-companies/GTX/services#ev-consultancy",
    img: "/maxpower/svc_high_voltage.jpg",
  },
];

const PRODUCTS_PREVIEW = [
  {
    name: "GTX HyperCharge 360kW DC Station",
    tag: "Ultra Fast Highway Charging",
    desc: "Dual liquid cooled 500A CCS2 dispensers engineered for M-2/M 3 motorway service areas, fuel OMCs, and high throughput commercial hubs.",
    img: "/GTX-card2.png",
  },
  {
    name: "GTX PowerVault 2MWh LFP BESS",
    tag: "Grid Energy Storage",
    desc: "Tier 1 Lithium Iron Phosphate (LFP) liquid cooled containerized storage reducing peak demand charges and eliminating grid voltage dips.",
    img: "/maxpower/sol_maxstorage_bess.jpg",
  },
  {
    name: "GTX BusDepot 240kW GB/T Hub",
    tag: "Public Transit & E Bus",
    desc: "High voltage 1000V DC fleet charging architecture engineered for Pakistan's expanding provincial electric bus fleets and logistics depots.",
    img: "/neomcity/hero_transit_infrastructure.jpg",
  },
];

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Site Power & Load Feasibility",
    desc: "Evaluating local DISCO grid capacity, transformer headroom, NEPRA EVCS tariff eligibility, and vehicle traffic flow.",
  },
  {
    num: "02",
    title: "Single Line System Design",
    desc: "Engineering CAD electrical layouts, armored cable routing, protective earthing, and dynamic load management schemes.",
  },
  {
    num: "03",
    title: "DISCO Sanctions & Civil Build",
    desc: "Managing utility meter/transformer approvals with LESCO, IESCO, MEPCO, or KE alongside concrete pads and solar canopy foundations.",
  },
  {
    num: "04",
    title: "Hardware Rigging & Cabling",
    desc: "Installing modular 60kW to 360kW DC cabinets, dual CCS2/GB/T dispensers, containerized LFP BESS units, and PV canopies.",
  },
  {
    num: "05",
    title: "OCPP 2.0.1 Commissioning",
    desc: "Executing galvanic safety insulation verification, CloudConnect CMS onboarding, QR/RFID payments, and driver app integration.",
  },
  {
    num: "06",
    title: "24/7 NOC Telemetry & SLA",
    desc: "Delivering round the clock remote fault diagnostics, firmware updates, preventive thermal checks, and rapid field technician dispatch.",
  },
];

const FAQS = [
  {
    q: "What charging speeds do GTX DC fast chargers support?",
    a: "GTX DC fast chargers range from 60kW, 120kW, and 240kW fleet units up to 360kW liquid cooled ultra fast stations delivering 200 to 300 km of driving range in approximately 10 to 12 minutes.",
  },
  {
    q: "Are GTX chargers compatible with both CCS2 and GB/T EVs in Pakistan?",
    a: "Yes. Pakistan operates a dual standard EV ecosystem. Our chargers support European CCS2 (Audi e tron, Porsche Taycan, MG, Hyundai, Kia), Chinese GB/T (BYD, Deepal, Skywell, Yutong e buses), and Type 2 AC destination charging.",
  },
  {
    q: "How does NEPRA's EVCS tariff policy impact commercial station ROI?",
    a: "NEPRA's rationalized EV Charging Station (EVCS) base electricity tariff, paired with GTX solar carports and BESS off peak buffering, dramatically lowers per kWh operating cost and accelerates payback for OMC forecourts, malls, and motorway hosts.",
  },
  {
    q: "Can GTX stations operate during grid load shedding or low voltage events?",
    a: "Yes. Our hybrid microgrid architecture pairs bifacial solar canopies with containerized Lithium Iron Phosphate (LFP) Battery Energy Storage Systems (BESS) to maintain uninterrupted fast charging independent of local grid fluctuations.",
  },
];

export default function GTXHomePage() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <main className="min-h-screen bg-white text-[#1E293B] font-sans antialiased overflow-x-hidden">
      <GTXNavbar />

      {/* Hero Section */}
      <section
        className="relative py-10 sm:py-14 lg:py-16 px-4 sm:px-6 lg:px-8 border-b bg-white"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7">
              <SectionLabel>German Engineering &amp; Pakistan EV Infrastructure</SectionLabel>

              <h1
                className="text-3xl sm:text-4xl lg:text-[48px] font-black tracking-tight leading-[1.12] uppercase mb-5"
                style={{ color: theme.charcoal }}
              >
                German Technology Xpert.{" "}
                <span style={{ color: theme.primary }}>Future Electric Mobility.</span>
              </h1>

              <p
                className="text-base sm:text-lg font-medium leading-relaxed mb-7 max-w-2xl"
                style={{ color: theme.textMuted }}
              >
                Engineering Pakistan&apos;s next generation electric mobility grid with 60kW to 360kW dual CCS2 &amp; GB/T fast chargers, provincial e bus charging depots, megawatt LFP battery storage (BESS), and solar microgrids aligned with Pakistan&apos;s NEV Policy 2025 to 2030.
              </p>

              <div className="flex flex-wrap gap-3.5 mb-7">
                <Link
                  href="/group-companies/GTX/products"
                  className="gtx-link-arrow inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm sm:text-[15px] font-bold text-white shadow-md transition-all duration-300 hover:bg-[#15803D] cursor-pointer"
                  style={{ backgroundColor: theme.primary }}
                >
                  <span>Explore EV Products</span>
                  <ArrowRight size={17} />
                </Link>

                <Link
                  href="/group-companies/GTX/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm sm:text-[15px] font-bold border-2 transition-all duration-300 hover:bg-slate-50 cursor-pointer"
                  style={{ borderColor: theme.border, color: theme.charcoal }}
                >
                  <span>Request Feasibility Study</span>
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm font-semibold" style={{ color: theme.textMuted }}>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-[#16A34A]" />
                  Dual CCS2 &amp; GB/T Interoperability
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-[#16A34A]" />
                  OCPP 2.0.1 Cloud Telemetry
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-[#16A34A]" />
                  Turnkey DISCO EPC
                </span>
              </div>
            </div>

            {/* Right Hero Image Card */}
            <div className="lg:col-span-5 w-full flex justify-center">
              <div
                className="gtx-img-wrapper relative w-full max-w-[520px] h-[340px] sm:h-[410px] rounded-3xl overflow-hidden shadow-xl border bg-slate-50"
                style={{ borderColor: theme.border }}
              >
                <Image
                  src="/GTX_hero.png"
                  alt="GTX German EV Fast Charging Network"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/85 via-transparent to-transparent flex items-end p-5">
                  <div
                    className="bg-white/95 backdrop-blur-md rounded-2xl p-4 border shadow-lg w-full"
                    style={{ borderColor: theme.border }}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs sm:text-[13px] font-black uppercase tracking-wider text-[#15803D]">
                        500+ Fast Chargers Installed
                      </span>
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                    </div>
                    <p className="text-sm sm:text-[15px] font-bold" style={{ color: theme.charcoal }}>
                      360kW DC Ultra Fast · E Bus Depots · LFP BESS
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Counter Section */}
      <section
        className="py-9 sm:py-11 px-4 sm:px-6 lg:px-8 border-b"
        style={{ borderColor: theme.border, backgroundColor: theme.bgLight }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
            {STATS.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="gtx-counter-box rounded-2xl border p-5 sm:p-6 text-center flex flex-col items-center justify-center bg-white shadow-xs"
                  style={{ borderColor: theme.border }}
                >
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center mb-3"
                    style={{ backgroundColor: `${theme.primary}14` }}
                  >
                    <Icon size={22} style={{ color: theme.primary }} />
                  </div>
                  <div className="mb-1.5" style={{ color: theme.charcoal }}>
                    <AnimatedCounter targetValue={stat.value} duration={1350 + i * 100} />
                  </div>
                  <p
                    className="text-xs sm:text-[13px] font-bold uppercase tracking-wide whitespace-pre-line leading-snug"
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

      {/* About Section */}
      <section
        className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b bg-white"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Visual */}
            <div className="lg:col-span-6">
              <div
                className="gtx-img-wrapper relative w-full h-[350px] sm:h-[420px] rounded-3xl overflow-hidden border shadow-lg bg-slate-50"
                style={{ borderColor: theme.border }}
              >
                <Image
                  src="/GTX-about.png"
                  alt="GTX Headquarters and EV Fast Charging Operations"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/85 via-transparent to-transparent flex items-end p-6">
                  <div className="text-white">
                    <p className="text-xs sm:text-[13px] font-black uppercase tracking-widest text-[#4ADE80] mb-1">
                      German Engineering Rigor
                    </p>
                    <h4 className="text-lg font-bold">Liquid Cooled 500A Ultra Fast Power Architecture</h4>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Text */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <SectionLabel>About Our Enterprise</SectionLabel>
              <SectionHeading className="mb-5">
                Shaping Pakistan&apos;s Smart Clean Mobility Grid
              </SectionHeading>

              <p
                className="text-base sm:text-[17px] font-medium leading-relaxed mb-6"
                style={{ color: theme.textMuted }}
              >
                German Technology Xpert (GTX) delivers high reliability electric vehicle charging infrastructure, containerized battery energy storage (BESS), and smart grid automation. Combining German DIN/IEC engineering rigor with local turnkey DISCO EPC execution, we empower fuel retailers, provincial e bus transit authorities, fleet operators, and smart cities to electrify without grid bottlenecks.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-7">
                <div
                  className="flex items-center gap-3 p-4 rounded-2xl border bg-slate-50"
                  style={{ borderColor: theme.border }}
                >
                  <CheckCircle2 size={20} className="text-[#16A34A] flex-shrink-0" />
                  <span className="text-sm font-bold text-slate-800">DIN, IEC &amp; NEECA Certified Systems</span>
                </div>
                <div
                  className="flex items-center gap-3 p-4 rounded-2xl border bg-slate-50"
                  style={{ borderColor: theme.border }}
                >
                  <CheckCircle2 size={20} className="text-[#16A34A] flex-shrink-0" />
                  <span className="text-sm font-bold text-slate-800">99.8% Guaranteed Network Uptime SLA</span>
                </div>
              </div>

              <Link
                href="/group-companies/GTX/about"
                className="gtx-link-arrow inline-flex items-center gap-2 text-sm sm:text-[15px] font-bold uppercase tracking-wider text-[#16A34A]"
              >
                <span>Read Full Corporate Profile</span>
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Pakistan NEV Policy 2025-2030 & Ecosystem Section */}
      <section
        className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b"
        style={{ backgroundColor: theme.charcoalDark, borderColor: "#1E293B" }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9 sm:mb-11">
            <div className="max-w-3xl">
              <SectionLabel dark>Pakistan EV Sector Outlook (2025 to 2030)</SectionLabel>
              <SectionHeading dark className="mb-3">
                Engineered For Pakistan&apos;s National Electric Vehicle Policy
              </SectionHeading>
              <p className="text-base sm:text-[17px] font-medium leading-relaxed text-slate-300">
                From NHA motorway service areas and NEPRA&apos;s dedicated EVCS tariff to Punjab and Sindh&apos;s electric bus transformation, GTX builds charging infrastructure tailored to Pakistan&apos;s real grid and fleet requirements.
              </p>
            </div>

            <Link
              href="/group-companies/GTX/projects"
              className="gtx-link-arrow inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white border border-emerald-400/40 bg-emerald-500/15 hover:bg-emerald-500/25 transition-colors flex-shrink-0 self-start lg:self-auto"
            >
              <span>Explore Pakistan Deployments</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {PAKISTAN_EV_LANDSCAPE.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-slate-700/80 bg-[#1E293B]/90 p-6 flex flex-col justify-between hover:border-[#22C55E] transition-all duration-300"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="w-11 h-11 rounded-xl bg-emerald-500/15 border border-emerald-400/25 flex items-center justify-center">
                        <Icon size={21} className="text-[#4ADE80]" />
                      </div>
                      <span className="text-xs font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-500/20 text-[#86EFAC]">
                        {item.metric}
                      </span>
                    </div>

                    <p className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-1.5">
                      {item.badge}
                    </p>
                    <h3 className="text-lg font-extrabold text-white mb-2.5 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] font-medium leading-relaxed text-slate-300">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section
        className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b bg-white"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9 sm:mb-10">
            <div>
              <SectionLabel>What We Deliver</SectionLabel>
              <SectionHeading>Our Core EV Capabilities</SectionHeading>
            </div>

            <Link
              href="/group-companies/GTX/services"
              className="gtx-link-arrow inline-flex items-center gap-2 text-sm sm:text-[15px] font-bold uppercase tracking-wider"
              style={{ color: theme.primaryDark }}
            >
              <span>View All 6 Services</span>
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {SERVICES.map((svc) => {
              const Icon = svc.icon;
              return (
                <div
                  key={svc.title}
                  className="gtx-card-hover rounded-3xl border overflow-hidden flex flex-col justify-between bg-white shadow-xs"
                  style={{ borderColor: theme.border }}
                >
                  <div>
                    <div className="gtx-img-wrapper relative w-full h-52 bg-slate-100">
                      <Image
                        src={svc.img}
                        alt={svc.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover"
                      />
                    </div>

                    <div className="p-6">
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center mb-3.5"
                        style={{ backgroundColor: `${theme.primary}14` }}
                      >
                        <Icon size={21} style={{ color: theme.primary }} />
                      </div>

                      <h3 className="text-lg sm:text-xl font-black mb-2" style={{ color: theme.charcoal }}>
                        {svc.title}
                      </h3>

                      <p className="text-sm sm:text-[15px] font-medium leading-relaxed" style={{ color: theme.textMuted }}>
                        {svc.desc}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-1">
                    <Link
                      href={svc.href}
                      className="gtx-link-arrow w-full py-3 rounded-xl border text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-emerald-50 hover:border-[#16A34A] hover:text-[#15803D] transition-colors cursor-pointer"
                      style={{ borderColor: theme.border, color: theme.charcoal }}
                    >
                      <span>Explore Capability</span>
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section
        className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b"
        style={{ borderColor: theme.border, backgroundColor: theme.bgLight }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9 sm:mb-10">
            <div>
              <SectionLabel>Hardware &amp; Storage Systems</SectionLabel>
              <SectionHeading>Featured EV Products</SectionHeading>
            </div>

            <Link
              href="/group-companies/GTX/products"
              className="gtx-link-arrow inline-flex items-center gap-2 text-sm sm:text-[15px] font-bold uppercase tracking-wider"
              style={{ color: theme.primaryDark }}
            >
              <span>Full Product Catalog</span>
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
            {PRODUCTS_PREVIEW.map((p) => (
              <div
                key={p.name}
                className="gtx-card-hover rounded-3xl border overflow-hidden flex flex-col justify-between bg-white shadow-xs"
                style={{ borderColor: theme.border }}
              >
                <div>
                  <div className="gtx-img-wrapper relative w-full h-56 bg-slate-100">
                    <Image
                      src={p.img}
                      alt={p.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <span className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-[#16A34A]/12 text-[#15803D] inline-block mb-3">
                      {p.tag}
                    </span>
                    <h3 className="text-xl font-black mb-2" style={{ color: theme.charcoal }}>
                      {p.name}
                    </h3>
                    <p className="text-sm sm:text-[15px] font-medium leading-relaxed" style={{ color: theme.textMuted }}>
                      {p.desc}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-1">
                  <Link
                    href="/group-companies/GTX/contact"
                    className="gtx-link-arrow w-full py-3 rounded-xl border text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-emerald-50 hover:border-[#16A34A] hover:text-[#15803D] transition-colors cursor-pointer"
                    style={{ borderColor: theme.border, color: theme.charcoal }}
                  >
                    <span>Request Technical Specs</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Pathway Section */}
      <section
        className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b bg-white"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="text-center max-w-3xl mx-auto mb-9 sm:mb-11">
            <SectionLabel center>Disciplined Turnkey Protocol</SectionLabel>
            <SectionHeading center className="mb-3">6 Stage EV EPC Lifecycle</SectionHeading>
            <p className="text-base sm:text-[17px] font-medium" style={{ color: theme.textMuted }}>
              From DISCO grid load flow analysis and NEPRA EVCS compliance to certified installation and 24/7 cloud telemetry.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.num}
                className="gtx-card-hover p-6 sm:p-7 rounded-3xl border bg-white shadow-xs flex flex-col justify-between"
                style={{ borderColor: theme.border }}
              >
                <div>
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center font-black text-base text-white mb-5 shadow-sm"
                    style={{ backgroundColor: theme.primary }}
                  >
                    {step.num}
                  </div>
                  <h4 className="text-lg font-extrabold mb-2.5" style={{ color: theme.charcoal }}>
                    {step.title}
                  </h4>
                  <p className="text-sm sm:text-[15px] font-medium leading-relaxed" style={{ color: theme.textMuted }}>
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership & Engineering Team Section */}
      <GTXTeamSection />

      {/* FAQ Section */}
      <section
        className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b bg-white"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
            <SectionLabel center>Frequently Asked Questions</SectionLabel>
            <SectionHeading center className="mb-3">Everything You Need To Know</SectionHeading>
            <p className="text-base sm:text-[17px] font-medium" style={{ color: theme.textMuted }}>
              Key technical and regulatory answers for commercial hosts, fleet owners, and smart city developers in Pakistan.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-3.5">
            {FAQS.map((faq, idx) => (
              <div
                key={faq.q}
                className="rounded-2xl border overflow-hidden bg-white shadow-xs transition-all"
                style={{ borderColor: openFaq === idx ? theme.primary : theme.border }}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 font-bold text-base sm:text-[17px] cursor-pointer"
                  style={{ color: theme.charcoal }}
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    size={20}
                    className={`transition-transform duration-300 flex-shrink-0 ${
                      openFaq === idx ? "rotate-180 text-[#16A34A]" : "text-slate-400"
                    }`}
                  />
                </button>
                {openFaq === idx && (
                  <div
                    className="px-5 sm:px-6 pb-5 sm:pb-6 text-sm sm:text-[15px] font-medium leading-relaxed border-t pt-4 text-slate-600"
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
      <section
        className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8"
        style={{ backgroundColor: theme.bgLight }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div
            className="rounded-3xl p-7 sm:p-10 flex flex-col lg:flex-row gap-7 items-center justify-between shadow-lg border"
            style={{ backgroundColor: theme.charcoalDark, borderColor: "#1E293B" }}
          >
            <div>
              <span className="text-xs sm:text-[13px] font-black uppercase tracking-widest block mb-2 text-[#4ADE80]">
                READY TO ELECTRIFY YOUR INFRASTRUCTURE?
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold mb-2 text-white">
                Schedule An EV Engineering Feasibility Study
              </h2>
              <p className="text-sm sm:text-base font-medium max-w-xl text-slate-300">
                Connect with our PEC certified power engineers to review dual CCS2/GB/T hardware specs, DISCO capacity, NEPRA EVCS tariffs, and deployment timelines.
              </p>
            </div>

            <div className="flex flex-wrap gap-3.5 flex-shrink-0 w-full lg:w-auto">
              <Link
                href="/group-companies/GTX/contact"
                className="gtx-link-arrow flex-1 lg:flex-none justify-center px-6 py-3.5 rounded-xl text-sm sm:text-[15px] font-bold text-white flex items-center gap-2 transition-all duration-300 shadow-md hover:bg-[#15803D] cursor-pointer"
                style={{ backgroundColor: theme.primary }}
              >
                <span>Request EV Consultation</span>
                <ArrowRight size={16} />
              </Link>
              <a
                href="tel:00924238924737"
                className="flex-1 lg:flex-none justify-center px-6 py-3.5 rounded-xl text-sm sm:text-[15px] font-bold border border-slate-500 text-white flex items-center gap-2 transition-all duration-300 hover:bg-white/10 cursor-pointer"
              >
                <Phone size={16} />
                <span>0092-42-38924737</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <GTXFooter />
    </main>
  );
}
