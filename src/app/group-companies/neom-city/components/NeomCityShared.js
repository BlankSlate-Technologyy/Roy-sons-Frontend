"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import RoysonsPortalButton from "@/components/ui/RoysonsPortalButton";
import {
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Headphones,
  Award,
  ChevronRight,
  Compass,
  Building2,
  Zap,
  Layers,
  Check,
  Loader2,
  Users2,
} from "lucide-react";
import { LEADERSHIP_TEAM } from "../neom-city-data";

export const theme = {
  navy: "#0A2540",        // Deep Smart Navy
  navyDark: "#05172A",
  navyCard: "#102F52",    // Elevated Dark Navy Card Surface
  teal: "#008080",        // Modern Teal / Cyan
  tealBright: "#2DD4BF",  // High-contrast Teal on Dark Backgrounds
  tealHover: "#006666",
  emerald: "#10B981",     // Clean Emerald Green Accent
  blueLight: "#E6F4F1",
  white: "#FFFFFF",
  bgLight: "#F8FAFC",
  border: "#E2E8F0",
  textBody: "#334155",
  textMuted: "#475569",
  textLight: "#64748B",
};

export const NAV_LINKS = [
  { label: "Home", href: "/group-companies/neom-city" },
  { label: "About Us", href: "/group-companies/neom-city/about" },
  { label: "Services", href: "/group-companies/neom-city/services" },
  { label: "Sectors", href: "/group-companies/neom-city/solutions" },
  { label: "Developments", href: "/group-companies/neom-city/projects" },
  { label: "Sustainability", href: "/group-companies/neom-city/sustainability" },
  { label: "Contact", href: "/group-companies/neom-city/contact" },
];

export const FOOTER_SERVICES = [
  {
    label: "Smart City Master Planning & GIS Zoning",
    href: "/group-companies/neom-city/services#smart-city-planning",
  },
  {
    label: "Subterranean Utility Corridors & Civil EPC",
    href: "/group-companies/neom-city/services#urban-infrastructure",
  },
  {
    label: "Financial Districts & Grade A Towers",
    href: "/group-companies/neom-city/services#commercial-development",
  },
  {
    label: "Zero Carbon Eco Communities & Housing",
    href: "/group-companies/neom-city/services#eco-residential",
  },
  {
    label: "Special Economic Zones & Logistics Dry Ports",
    href: "/group-companies/neom-city/services#industrial-zones",
  },
  {
    label: "Digital Twin Analytics & AI Microgrids",
    href: "/group-companies/neom-city/services#digital-city-solutions",
  },
];

export function SectionLabel({ children, center, dark = false }) {
  return (
    <div
      className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-[12.5px] font-extrabold uppercase tracking-[0.16em] mb-3.5 ${
        center ? "mx-auto" : ""
      } ${dark ? "bg-white/10 border-white/20 text-[#2DD4BF]" : "bg-teal-50/90 border-[#CBD5E1] text-[#0A2540]"}`}
    >
      <Compass size={14} className={dark ? "text-[#2DD4BF]" : "text-[#008080]"} />
      <span>{children}</span>
    </div>
  );
}

export function SectionHeading({ children, className = "", center, dark = false }) {
  return (
    <h2
      className={`text-2xl sm:text-3xl lg:text-[36px] font-black tracking-tight uppercase leading-tight ${
        center ? "text-center" : ""
      } ${dark ? "text-white" : "text-[#05172A]"} ${className}`}
    >
      {children}
    </h2>
  );
}

export function AnimatedCounter({ targetValue, duration = 1500 }) {
  const raw = String(targetValue);
  const match = raw.match(/^([^0-9]*)([0-9][0-9,]*(?:\.[0-9]+)?)(.*)$/);
  const prefix = match ? match[1] : "";
  const numericStr = match ? match[2] : "0";
  const suffix = match ? match[3] : raw;

  const hasCommas = numericStr.includes(",");
  const decimalPart = numericStr.includes(".") ? numericStr.split(".")[1] : "";
  const decimals = decimalPart.length;
  const numericTarget = parseFloat(numericStr.replace(/,/g, "")) || 0;

  const [displayValue, setDisplayValue] = useState(0);
  const elementRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let startTimestamp = null;

          const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const easeProgress = 1 - Math.pow(1 - progress, 2);
            const current = easeProgress * numericTarget;
            setDisplayValue(progress < 1 ? current : numericTarget);
            if (progress < 1) {
              window.requestAnimationFrame(step);
            }
          };

          window.requestAnimationFrame(step);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.unobserve(el);
  }, [numericTarget, duration]);

  const formatted =
    decimals > 0
      ? displayValue.toFixed(decimals)
      : hasCommas
        ? Math.round(displayValue).toLocaleString("en-US")
        : String(Math.round(displayValue));

  return (
    <span ref={elementRef} className="font-black text-3xl sm:text-4xl tracking-tight">
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

// ─── Reusable Leadership & Urban Planning Council Section (Home + About) ───
export function NeomCityLeadershipSection({ showProfileLink = false }) {
  return (
    <section className="py-12 sm:py-14 px-4 sm:px-6 lg:px-8 bg-[#0A2540] text-white border-b border-white/10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8 sm:mb-10">
          <div className="max-w-3xl">
            <SectionLabel dark>Executive Urban Council</SectionLabel>
            <SectionHeading dark>
              Leadership &amp; Master Planning Directorate
            </SectionHeading>
            <p className="text-[15px] sm:text-base text-slate-200 font-medium leading-relaxed mt-3">
              Neom City Corporation is steered by ROYSONS Group&apos;s executive leadership alongside specialist master planners, smart grid directors, and LEED urban sustainability leaders.
            </p>
          </div>
          {showProfileLink && (
            <Link
              href="/group-companies/neom-city/about"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-[14px] font-extrabold uppercase tracking-wider bg-[#008080] hover:bg-[#0D9488] text-white transition-all shadow-md self-start lg:self-end shrink-0 cursor-pointer"
            >
              <Users2 size={16} />
              <span>About Our Directorate</span>
              <ArrowRight size={15} />
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {LEADERSHIP_TEAM.map((member) => (
            <div
              key={member.name}
              className="rounded-2xl bg-[#102F52] border border-white/12 overflow-hidden flex flex-col justify-between hover:border-[#2DD4BF]/70 hover:-translate-y-1 transition-all duration-300 shadow-lg group"
            >
              <div>
                <div className="relative w-full h-64 bg-[#05172A] overflow-hidden">
                  <Image
                    src={member.image}
                    alt={`${member.name} · ${member.role}`}
                    fill
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540] via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] font-bold bg-[#05172A]/85 text-[#2DD4BF] border border-[#2DD4BF]/30 backdrop-blur-xs">
                      <Award size={12} />
                      <span>{member.credentials}</span>
                    </span>
                  </div>
                </div>

                <div className="p-5 space-y-2">
                  <p className="text-[12.5px] font-extrabold uppercase tracking-wider text-[#2DD4BF]">
                    {member.department}
                  </p>
                  <h3 className="text-lg font-black text-white leading-snug">
                    {member.name}
                  </h3>
                  <p className="text-[14px] font-bold text-slate-200">
                    {member.role}
                  </p>
                  <p className="text-[14px] text-slate-300 leading-relaxed pt-1">
                    {member.bio}
                  </p>
                </div>
              </div>

              <div className="px-5 py-3.5 border-t border-white/10 bg-[#05172A]/40 flex items-center gap-2 text-[13px] font-bold text-emerald-300">
                <ShieldCheck size={15} className="text-[#2DD4BF] shrink-0" />
                <span>ROYSONS Urban Governance</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Reusable Sticky Navbar ──────────────────────────────────────────
export function NeomCityNavbar({ onOpenInquiryModal }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (href) => {
    if (!pathname) return false;
    if (href === "/group-companies/neom-city") {
      return (
        pathname === "/group-companies/neom-city" ||
        pathname === "/group-companies/neom-city/"
      );
    }
    return pathname.startsWith(href);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 w-full bg-white/95 backdrop-blur-md ${
        scrolled ? "shadow-md py-2" : "py-2.5"
      }`}
      style={{ borderBottom: `1px solid ${theme.border}` }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
        {/* Brand Logo & Name */}
        <Link
          href="/group-companies/neom-city"
          className="flex items-center gap-2.5 sm:gap-3 select-none group shrink-0"
        >
          <div
            className="relative w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center shrink-0 bg-white rounded-xl p-1 border shadow-2xs"
            style={{ borderColor: theme.border }}
          >
            <Image
              src="/logos/8.png"
              alt="Neom City Corporation Logo"
              width={64}
              height={64}
              className="object-contain w-full h-full group-hover:scale-105 transition-transform duration-300"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span
              className="text-[17px] lg:text-[18px] font-black tracking-tight leading-none uppercase whitespace-nowrap"
              style={{ color: theme.navyDark }}
            >
              Neom City
            </span>
            <span className="text-[12px] font-bold tracking-wide uppercase mt-1 text-[#008080] whitespace-nowrap">
              Smart Cities &amp; Urban Development
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-3.5 xl:gap-5 2xl:gap-6 shrink">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.label}
                href={link.href}
                className="text-[14px] xl:text-[15px] font-bold tracking-normal uppercase transition-all duration-200 relative py-1.5 px-0.5 whitespace-nowrap hover:text-[#008080] cursor-pointer"
                style={{ color: active ? theme.teal : theme.navyDark }}
              >
                {link.label}
                {active && (
                  <span
                    className="absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full"
                    style={{ backgroundColor: theme.teal }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {onOpenInquiryModal ? (
            <button
              type="button"
              onClick={onOpenInquiryModal}
              className="hidden xl:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-[13px] font-extrabold uppercase tracking-wider text-white bg-[#008080] hover:bg-[#006666] transition-colors shadow-xs cursor-pointer"
            >
              <span>Request RFP</span>
              <ArrowRight size={14} />
            </button>
          ) : (
            <Link
              href="/group-companies/neom-city/contact"
              className="hidden xl:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-[13px] font-extrabold uppercase tracking-wider text-white bg-[#008080] hover:bg-[#006666] transition-colors shadow-xs cursor-pointer"
            >
              <span>Consult Desk</span>
              <ArrowRight size={14} />
            </Link>
          )}
          <RoysonsPortalButton />
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-lg border transition-colors bg-white cursor-pointer"
            style={{ borderColor: theme.border, color: theme.navyDark }}
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="lg:hidden border-t px-5 py-4 space-y-1.5 bg-white shadow-xl max-h-[85vh] overflow-y-auto"
          style={{ borderColor: theme.border }}
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block text-[15px] font-bold tracking-wide uppercase py-2.5 px-3 rounded-lg transition-colors"
                style={{
                  backgroundColor: active ? `${theme.teal}14` : "transparent",
                  color: active ? theme.teal : theme.navyDark,
                }}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}

// ─── Master Development Detail & Investor Inquiry Modal ─────────────
export function DevelopmentDetailModal({
  development,
  isOpen,
  initialTab = "overview",
  onClose,
}) {
  const modalVisible =
    typeof isOpen === "boolean"
      ? isOpen && Boolean(development)
      : Boolean(development);

  if (!modalVisible || !development) return null;

  return (
    <DevelopmentDetailModalContent
      key={`${development.id}-${initialTab}`}
      development={development}
      initialTab={initialTab}
      onClose={onClose}
    />
  );
}

function DevelopmentDetailModalContent({
  development,
  initialTab = "overview",
  onClose,
}) {
  const [activeTab, setActiveTab] = useState(initialTab || "overview");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [trackingRef, setTrackingRef] = useState("NC-DEV-2026-48192");
  const [investorData, setInvestorData] = useState({
    name: "",
    organization: "",
    email: "",
    phone: "",
    inquiryType: "Commercial Land Parcel Concession",
    estimatedInvestment: "$50M to $200M USD",
    notes: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    const generatedRef = `NC-DEV-2026-${Math.floor(10000 + Math.random() * 90000)}`;
    setTrackingRef(generatedRef);
    try {
      const res = await fetch("/group-companies/neom-city/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: investorData.name,
          email: investorData.email,
          phone: investorData.phone,
          subject: `Development Concession Inquiry: ${development.name} (${investorData.organization || "Institutional"})`,
          message: `Development: ${development.name} (${development.location})\nOrganization: ${investorData.organization || "N/A"}\nClassification: ${investorData.inquiryType}\nTarget Investment: ${investorData.estimatedInvestment}\nNotes: ${investorData.notes || "Requesting masterplan dossier & zoning specs."}`,
          additionalFields: {
            developmentId: development.id,
            developmentName: development.name,
            organization: investorData.organization,
            inquiryType: investorData.inquiryType,
            estimatedInvestment: investorData.estimatedInvestment,
            trackingRef: generatedRef,
          },
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to submit concession request.");
      }
      setSubmitted(true);
    } catch (err) {
      setError(err.message || "Failed to submit request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => {
    setSubmitted(false);
    setError("");
    setActiveTab("overview");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/65 backdrop-blur-xs overflow-y-auto"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border overflow-hidden my-auto max-h-[90vh] flex flex-col"
        style={{ borderColor: theme.border }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div
          className="p-5 sm:p-6 border-b bg-slate-50 flex items-start justify-between gap-4"
          style={{ borderColor: theme.border }}
        >
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-2.5">
              <span className="px-3 py-1 rounded-full text-[12px] font-black uppercase tracking-wider bg-teal-100 text-[#006666]">
                {development.category}
              </span>
              <span className="px-2.5 py-1 rounded-full text-[12px] font-bold bg-slate-200 text-slate-800">
                {development.totalArea}
              </span>
              <span className="px-2.5 py-1 rounded-full text-[12px] font-black bg-emerald-100 text-emerald-900">
                {development.investmentValue}
              </span>
            </div>
            <h3
              className="text-lg sm:text-xl font-black uppercase tracking-tight"
              style={{ color: theme.navyDark }}
            >
              {development.name}
            </h3>
            <p className="text-[14px] font-semibold mt-1 text-[#008080] flex items-center gap-1.5">
              <MapPin size={15} />
              <span>{development.location}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close modal"
            className="p-2 rounded-lg border bg-white hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
            style={{ borderColor: theme.border }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div
          className="flex border-b bg-white text-[13.5px] font-extrabold uppercase tracking-wider"
          style={{ borderColor: theme.border }}
        >
          <button
            type="button"
            onClick={() => setActiveTab("overview")}
            className={`flex-1 py-3.5 text-center transition-colors border-b-2 cursor-pointer ${
              activeTab === "overview"
                ? "border-[#008080] text-[#008080]"
                : "border-transparent text-slate-600 hover:text-slate-900"
            }`}
          >
            Masterplan Overview
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("inquire")}
            className={`flex-1 py-3.5 text-center transition-colors border-b-2 cursor-pointer ${
              activeTab === "inquire"
                ? "border-[#008080] text-[#008080]"
                : "border-transparent text-slate-600 hover:text-slate-900"
            }`}
          >
            Investor &amp; Concession Inquiry
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-4">
          {submitted ? (
            <div className="p-6 text-center space-y-4 my-auto">
              <div className="w-14 h-14 rounded-full bg-teal-100 text-[#008080] flex items-center justify-center mx-auto">
                <Check size={28} />
              </div>
              <h4 className="text-xl font-black uppercase text-[#05172A]">
                Concession Inquiry Registered
              </h4>
              <p className="text-[15px] text-slate-700 max-w-md mx-auto leading-relaxed">
                Thank you, <strong>{investorData.name}</strong> from{" "}
                <strong>{investorData.organization || "your enterprise"}</strong>. Our Urban Development Concession Directorate will share spatial zoning datasets within 24 hours.
              </p>
              <div className="p-4 rounded-xl bg-teal-50 border border-teal-200 inline-block text-left text-[14px] text-slate-800 space-y-1">
                <p>
                  <strong>Tracking Reference:</strong> {trackingRef}
                </p>
                <p>
                  <strong>Masterplan Sector:</strong> {development.name}
                </p>
                <p>
                  <strong>Classification:</strong> {investorData.inquiryType}
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-6 py-3 rounded-xl text-[14px] font-bold uppercase tracking-wider text-white bg-[#008080] hover:bg-[#006666] cursor-pointer"
                >
                  Close &amp; Explore Other Developments
                </button>
              </div>
            </div>
          ) : activeTab === "overview" ? (
            <>
              {/* Key Urban Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div
                  className="p-3 rounded-xl bg-slate-50 border"
                  style={{ borderColor: theme.border }}
                >
                  <span className="text-[12px] uppercase font-bold text-slate-500 block">
                    Master Area
                  </span>
                  <span className="text-[13.5px] font-extrabold text-[#05172A]">
                    {development.totalArea}
                  </span>
                </div>
                <div
                  className="p-3 rounded-xl bg-slate-50 border"
                  style={{ borderColor: theme.border }}
                >
                  <span className="text-[12px] uppercase font-bold text-slate-500 block">
                    Est. Investment
                  </span>
                  <span className="text-[13.5px] font-extrabold text-[#008080]">
                    {development.investmentValue}
                  </span>
                </div>
                <div
                  className="p-3 rounded-xl bg-slate-50 border"
                  style={{ borderColor: theme.border }}
                >
                  <span className="text-[12px] uppercase font-bold text-slate-500 block">
                    Current Status
                  </span>
                  <span className="text-[13.5px] font-extrabold text-emerald-800">
                    {development.status}
                  </span>
                </div>
                <div
                  className="p-3 rounded-xl bg-slate-50 border"
                  style={{ borderColor: theme.border }}
                >
                  <span className="text-[12px] uppercase font-bold text-slate-500 block">
                    Target Capacity
                  </span>
                  <span className="text-[13.5px] font-extrabold text-[#05172A]">
                    {development.capacity}
                  </span>
                </div>
              </div>

              {/* Zoning Details */}
              <div className="p-4 rounded-xl bg-teal-50/70 border border-teal-200/80">
                <span className="text-[12.5px] uppercase font-black tracking-wider text-[#006666] block mb-1">
                  Master Urban Zoning &amp; Density Guidelines
                </span>
                <p className="text-[14.5px] font-medium text-slate-800 leading-relaxed">
                  {development.zoning}
                </p>
              </div>

              {/* Infrastructure Features */}
              <div>
                <h5 className="text-[13.5px] font-black uppercase tracking-wider text-[#0A2540] mb-2.5 flex items-center gap-1.5">
                  <Layers size={15} style={{ color: theme.teal }} />
                  <span>Smart City Infrastructure Features</span>
                </h5>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[14px] text-slate-700">
                  {development.features?.map((f, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 bg-slate-50 p-3 rounded-xl border"
                      style={{ borderColor: theme.border }}
                    >
                      <CheckCircle2
                        size={15}
                        className="text-[#008080] flex-shrink-0 mt-0.5"
                      />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technical Specifications */}
              {development.specs && (
                <div>
                  <h5 className="text-[13.5px] font-black uppercase tracking-wider text-[#0A2540] mb-2 flex items-center gap-1.5">
                    <Zap size={15} style={{ color: theme.teal }} />
                    <span>Technical &amp; Utility Engineering Specifications</span>
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[14px]">
                    {Object.entries(development.specs).map(([key, value], i) => (
                      <div
                        key={i}
                        className="p-3 rounded-xl border bg-slate-50"
                        style={{ borderColor: theme.border }}
                      >
                        <span className="text-[12px] uppercase font-bold text-slate-500 block">
                          {key}
                        </span>
                        <span className="font-bold text-slate-900">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Sustainability Certifications */}
              {development.certifications && (
                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[13px] font-black uppercase text-emerald-950">
                    Sustainability Standards:
                  </span>
                  <span className="text-[13.5px] font-bold text-emerald-900">
                    {development.certifications}
                  </span>
                </div>
              )}
            </>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3.5 text-[14px] rounded-xl bg-rose-50 border border-rose-200 text-rose-800 font-semibold">
                  {error}
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[13px] font-bold uppercase text-slate-700 mb-1.5">
                    Representative Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={investorData.name}
                    onChange={(e) =>
                      setInvestorData({ ...investorData, name: e.target.value })
                    }
                    placeholder="e.g. Dr. Salman Qureshi"
                    className="w-full px-3.5 py-2.5 rounded-xl border text-[15px] text-slate-900 focus:outline-none focus:border-[#008080]"
                    style={{ borderColor: theme.border }}
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-bold uppercase text-slate-700 mb-1.5">
                    Enterprise / Institution Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={investorData.organization}
                    onChange={(e) =>
                      setInvestorData({
                        ...investorData,
                        organization: e.target.value,
                      })
                    }
                    placeholder="e.g. Apex Real Estate Holdings"
                    className="w-full px-3.5 py-2.5 rounded-xl border text-[15px] text-slate-900 focus:outline-none focus:border-[#008080]"
                    style={{ borderColor: theme.border }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[13px] font-bold uppercase text-slate-700 mb-1.5">
                    Official Corporate Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={investorData.email}
                    onChange={(e) =>
                      setInvestorData({ ...investorData, email: e.target.value })
                    }
                    placeholder="salman@apexholdings.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border text-[15px] text-slate-900 focus:outline-none focus:border-[#008080]"
                    style={{ borderColor: theme.border }}
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-bold uppercase text-slate-700 mb-1.5">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={investorData.phone}
                    onChange={(e) =>
                      setInvestorData({ ...investorData, phone: e.target.value })
                    }
                    placeholder="+92 300 8765432"
                    className="w-full px-3.5 py-2.5 rounded-xl border text-[15px] text-slate-900 focus:outline-none focus:border-[#008080]"
                    style={{ borderColor: theme.border }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[13px] font-bold uppercase text-slate-700 mb-1.5">
                    Concession Classification
                  </label>
                  <select
                    value={investorData.inquiryType}
                    onChange={(e) =>
                      setInvestorData({
                        ...investorData,
                        inquiryType: e.target.value,
                      })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border text-[15px] text-slate-900 bg-white focus:outline-none focus:border-[#008080]"
                    style={{ borderColor: theme.border }}
                  >
                    <option value="Commercial Land Parcel Concession">
                      Commercial Land Parcel Concession
                    </option>
                    <option value="Residential Plot / Cluster Acquisition">
                      Residential Plot / Cluster Acquisition
                    </option>
                    <option value="Industrial SEZ Manufacturing Plot">
                      Industrial SEZ Manufacturing Plot
                    </option>
                    <option value="Public Private Partnership (PPP) JV">
                      Public Private Partnership (PPP) JV
                    </option>
                    <option value="Subterranean Utility Tunnel Hookup">
                      Subterranean Utility Tunnel Hookup
                    </option>
                  </select>
                </div>
                <div>
                  <label className="block text-[13px] font-bold uppercase text-slate-700 mb-1.5">
                    Target Investment Scale
                  </label>
                  <select
                    value={investorData.estimatedInvestment}
                    onChange={(e) =>
                      setInvestorData({
                        ...investorData,
                        estimatedInvestment: e.target.value,
                      })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border text-[15px] text-slate-900 bg-white focus:outline-none focus:border-[#008080]"
                    style={{ borderColor: theme.border }}
                  >
                    <option value="$5M to $10M USD">$5M to $10M USD</option>
                    <option value="$10M to $50M USD">$10M to $50M USD</option>
                    <option value="$50M to $200M USD">$50M to $200M USD</option>
                    <option value="$200M+ Sovereign / Institutional">
                      $200M+ Sovereign / Institutional
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[13px] font-bold uppercase text-slate-700 mb-1.5">
                  Project Notes &amp; Technical Requirements
                </label>
                <textarea
                  rows={3}
                  value={investorData.notes}
                  onChange={(e) =>
                    setInvestorData({ ...investorData, notes: e.target.value })
                  }
                  placeholder="Detail your desired plot dimensions, floor area ratio (FAR) requirements, and targeted utility loads..."
                  className="w-full px-3.5 py-2.5 rounded-xl border text-[15px] text-slate-900 focus:outline-none focus:border-[#008080]"
                  style={{ borderColor: theme.border }}
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-xl text-[14px] font-black uppercase tracking-wider text-white shadow-md transition-all bg-[#008080] hover:bg-[#006666] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {submitting ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    <span>Submitting Concession Request...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Concession Request</span>
                    <ArrowRight size={15} />
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        {/* Footer Actions */}
        {!submitted && activeTab === "overview" && (
          <div
            className="p-4 sm:px-6 border-t bg-slate-50 flex flex-wrap items-center justify-between gap-3"
            style={{ borderColor: theme.border }}
          >
            <span className="text-[13.5px] font-semibold text-slate-600">
              Neom City Master Planning &amp; Concessions Authority
            </span>
            <button
              type="button"
              onClick={() => setActiveTab("inquire")}
              className="px-5 py-2.5 rounded-xl text-[13.5px] font-black uppercase tracking-wider text-white bg-[#008080] hover:bg-[#006666] flex items-center gap-1.5 cursor-pointer"
            >
              <span>Inquire for Concession</span>
              <ArrowRight size={14} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Masterplan RFP / Urban Planning Inquiry Modal ───────────────────
export function MasterplanInquiryModal({ isOpen, development = null, onClose }) {
  const modalVisible =
    typeof isOpen === "boolean" ? isOpen : Boolean(development);

  if (!modalVisible) return null;

  return (
    <MasterplanInquiryModalContent
      key={development?.id || "general-rfp"}
      development={development}
      onClose={onClose}
    />
  );
}

function MasterplanInquiryModalContent({ development = null, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [inquiryId, setInquiryId] = useState("NC-RFP-3849");
  const [rfpData, setRfpData] = useState({
    name: "",
    authority: "",
    email: "",
    phone: "",
    scope: "Smart City Master Planning",
    areaHectares: "1,000 to 5,000 Hectares",
    description: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    const generatedId = `NC-RFP-${Math.floor(1000 + Math.random() * 9000)}`;
    setInquiryId(generatedId);
    try {
      const res = await fetch("/group-companies/neom-city/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: rfpData.name,
          email: rfpData.email,
          phone: rfpData.phone,
          subject: development
            ? `Masterplan RFP: ${development.name} (${rfpData.authority})`
            : `Masterplan RFP: ${rfpData.scope} (${rfpData.authority})`,
          message: `${development ? `Target Development: ${development.name}\n` : ""}Authority / Enterprise: ${rfpData.authority}\nScope: ${rfpData.scope}\nTarget Area: ${rfpData.areaHectares}\nObjectives: ${rfpData.description || "Requesting technical scoping consultation."}`,
          additionalFields: {
            authority: rfpData.authority,
            scope: rfpData.scope,
            areaHectares: rfpData.areaHectares,
            developmentName: development?.name || "",
            inquiryId: generatedId,
          },
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to submit RFP request.");
      }
      setSubmitted(true);
    } catch (err) {
      setError(err.message || "Failed to submit RFP request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => {
    setSubmitted(false);
    setError("");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/65 backdrop-blur-xs overflow-y-auto"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl border overflow-hidden my-auto flex flex-col"
        style={{ borderColor: theme.border }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div
          className="p-5 sm:p-6 border-b bg-slate-50 flex items-center justify-between gap-3"
          style={{ borderColor: theme.border }}
        >
          <div>
            <span className="text-[12.5px] font-black uppercase tracking-wider text-[#008080] block">
              Urban Development Bureau
            </span>
            <h3
              className="text-lg sm:text-xl font-black uppercase tracking-tight"
              style={{ color: theme.navyDark }}
            >
              {development
                ? `RFP Inquiry · ${development.name}`
                : "Masterplan RFP & Urban Advisory"}
            </h3>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close modal"
            className="p-2 rounded-lg border bg-white hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
            style={{ borderColor: theme.border }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 overflow-y-auto max-h-[80vh]">
          {submitted ? (
            <div className="py-6 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center">
                <CheckCircle2 size={32} />
              </div>
              <h4 className="text-xl font-black uppercase text-[#05172A]">
                RFP Consultation Received
              </h4>
              <p className="text-[15px] text-slate-700 max-w-sm mx-auto leading-relaxed">
                Thank you. Our Chief Urban Planner will contact{" "}
                <strong>{rfpData.name}</strong> from{" "}
                <strong>{rfpData.authority}</strong> within 12 business hours.
              </p>
              <div className="p-4 bg-slate-50 rounded-xl border text-[14px] text-slate-800 inline-block text-left space-y-1">
                <p>
                  <strong>Inquiry ID:</strong> {inquiryId}
                </p>
                <p>
                  <strong>Planning Scope:</strong> {rfpData.scope}
                </p>
                <p>
                  <strong>Target Area:</strong> {rfpData.areaHectares}
                </p>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-6 py-3 rounded-xl text-[14px] font-bold uppercase text-white bg-[#008080] hover:bg-[#006666] cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3.5 text-[14px] rounded-xl bg-rose-50 border border-rose-200 text-rose-800 font-semibold">
                  {error}
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[13px] font-bold uppercase text-slate-700 mb-1.5">
                    Official Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={rfpData.name}
                    onChange={(e) =>
                      setRfpData({ ...rfpData, name: e.target.value })
                    }
                    placeholder="e.g. Engr. Tariq Masood"
                    className="w-full px-3.5 py-2.5 rounded-xl border text-[15px] text-slate-900 focus:outline-none focus:border-[#008080]"
                    style={{ borderColor: theme.border }}
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-bold uppercase text-slate-700 mb-1.5">
                    Authority / Ministry / Firm *
                  </label>
                  <input
                    type="text"
                    required
                    value={rfpData.authority}
                    onChange={(e) =>
                      setRfpData({ ...rfpData, authority: e.target.value })
                    }
                    placeholder="e.g. Capital Development Authority"
                    className="w-full px-3.5 py-2.5 rounded-xl border text-[15px] text-slate-900 focus:outline-none focus:border-[#008080]"
                    style={{ borderColor: theme.border }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[13px] font-bold uppercase text-slate-700 mb-1.5">
                    Official Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={rfpData.email}
                    onChange={(e) =>
                      setRfpData({ ...rfpData, email: e.target.value })
                    }
                    placeholder="planning@authority.gov.pk"
                    className="w-full px-3.5 py-2.5 rounded-xl border text-[15px] text-slate-900 focus:outline-none focus:border-[#008080]"
                    style={{ borderColor: theme.border }}
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-bold uppercase text-slate-700 mb-1.5">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={rfpData.phone}
                    onChange={(e) =>
                      setRfpData({ ...rfpData, phone: e.target.value })
                    }
                    placeholder="+92 321 8431665"
                    className="w-full px-3.5 py-2.5 rounded-xl border text-[15px] text-slate-900 focus:outline-none focus:border-[#008080]"
                    style={{ borderColor: theme.border }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[13px] font-bold uppercase text-slate-700 mb-1.5">
                    Consultancy Scope
                  </label>
                  <select
                    value={rfpData.scope}
                    onChange={(e) =>
                      setRfpData({ ...rfpData, scope: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border text-[15px] text-slate-900 bg-white focus:outline-none focus:border-[#008080]"
                    style={{ borderColor: theme.border }}
                  >
                    <option value="Smart City Master Planning">
                      Smart City Master Planning
                    </option>
                    <option value="Subterranean Utility Tunnel EPC">
                      Subterranean Utility Tunnel EPC
                    </option>
                    <option value="District Cooling Feasibility & Build">
                      District Cooling Feasibility &amp; Build
                    </option>
                    <option value="Digital Twin Municipal Command Center">
                      Digital Twin Municipal Command Center
                    </option>
                    <option value="Special Economic Zone (SEZ) Feasibility">
                      Special Economic Zone (SEZ) Feasibility
                    </option>
                  </select>
                </div>
                <div>
                  <label className="block text-[13px] font-bold uppercase text-slate-700 mb-1.5">
                    Target Land Area
                  </label>
                  <select
                    value={rfpData.areaHectares}
                    onChange={(e) =>
                      setRfpData({ ...rfpData, areaHectares: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border text-[15px] text-slate-900 bg-white focus:outline-none focus:border-[#008080]"
                    style={{ borderColor: theme.border }}
                  >
                    <option value="Under 500 Hectares">Under 500 Hectares</option>
                    <option value="500 to 2,000 Hectares">500 to 2,000 Hectares</option>
                    <option value="1,000 to 5,000 Hectares">1,000 to 5,000 Hectares</option>
                    <option value="10,000+ Hectares Megacity">
                      10,000+ Hectares Megacity
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[13px] font-bold uppercase text-slate-700 mb-1.5">
                  RFP Overview &amp; Key Objectives
                </label>
                <textarea
                  rows={3}
                  value={rfpData.description}
                  onChange={(e) =>
                    setRfpData({ ...rfpData, description: e.target.value })
                  }
                  placeholder="Outline your municipal project timeline, financing structure, and specific urban challenges..."
                  className="w-full px-3.5 py-2.5 rounded-xl border text-[15px] text-slate-900 focus:outline-none focus:border-[#008080]"
                  style={{ borderColor: theme.border }}
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-xl text-[14px] font-black uppercase tracking-wider text-white shadow-md transition-all bg-[#008080] hover:bg-[#006666] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {submitting ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    <span>Submitting Masterplan RFP...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Masterplan RFP</span>
                    <ArrowRight size={15} />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Executive Deep Smart Navy Footer ────────────────────────────────
export function NeomCityFooter() {
  return (
    <footer className="bg-[#0A2540] text-slate-200 pt-12 pb-8 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/15">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              href="/group-companies/neom-city"
              className="flex items-center gap-3.5 mb-4 select-none"
            >
              <div className="w-13 h-13 rounded-xl bg-white p-1.5 shadow-md flex items-center justify-center flex-shrink-0">
                <Image
                  src="/logos/8.png"
                  alt="Neom City Corporation Logo"
                  width={52}
                  height={52}
                  className="object-contain"
                />
              </div>
              <div>
                <p className="text-[17px] font-black uppercase tracking-wider leading-tight text-white">
                  Neom City Corporation
                </p>
                <p className="text-[12px] font-bold tracking-[0.14em] uppercase text-[#2DD4BF] mt-0.5">
                  Smart Cities &amp; Urban Development
                </p>
              </div>
            </Link>

            <p className="text-[14.5px] font-medium leading-relaxed mb-5 text-slate-300">
              Pioneering sustainable metropolises, high density financial districts, zero carbon eco communities, and smart multi modal transit networks across 35,000+ zoned hectares under LEED Platinum standards.
            </p>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 text-[12.5px] font-bold bg-white/10 text-white">
                <ShieldCheck size={14} className="text-[#2DD4BF]" />
                <span>LEED Platinum</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 text-[12.5px] font-bold bg-white/10 text-white">
                <Award size={14} className="text-[#2DD4BF]" />
                <span>Envision Gold</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 text-[12.5px] font-bold bg-white/10 text-white">
                <Building2 size={14} className="text-[#2DD4BF]" />
                <span>150+ Projects</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-[13.5px] font-black uppercase tracking-widest mb-4 text-[#2DD4BF]">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-[14.5px] font-semibold">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="hover:text-[#2DD4BF] transition-colors text-slate-200 flex items-center gap-1.5"
                  >
                    <ChevronRight size={14} className="text-[#2DD4BF] shrink-0" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Urban Services */}
          <div className="lg:col-span-3">
            <h4 className="text-[13.5px] font-black uppercase tracking-widest mb-4 text-[#2DD4BF]">
              Urban Disciplines
            </h4>
            <ul className="space-y-2.5 text-[14px] font-semibold">
              {FOOTER_SERVICES.map((s) => (
                <li key={s.label}>
                  <Link
                    href={s.href}
                    className="hover:text-[#2DD4BF] transition-colors text-slate-200 flex items-start gap-1.5"
                  >
                    <ChevronRight
                      size={14}
                      className="text-[#2DD4BF] shrink-0 mt-1"
                    />
                    <span>{s.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Coordinates */}
          <div className="lg:col-span-3">
            <h4 className="text-[13.5px] font-black uppercase tracking-widest mb-4 text-[#2DD4BF]">
              Master Development Bureau
            </h4>
            <div className="space-y-3 text-[14px] font-medium text-slate-200">
              <div className="flex items-start gap-2.5">
                <MapPin
                  size={17}
                  className="flex-shrink-0 mt-0.5 text-[#2DD4BF]"
                />
                <span>
                  First Floor, Rehman Centre-2, Near Zakir Tikka, Service Lane Ring Road, Near ASK-11 Gate #3, Lahore, Pakistan.
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={16} className="flex-shrink-0 text-[#2DD4BF]" />
                <a
                  href="tel:00924238924737"
                  className="hover:text-[#2DD4BF] font-bold text-white"
                >
                  0092-42-38924737 / 0092-321-8431665
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail size={16} className="flex-shrink-0 text-[#2DD4BF]" />
                <a
                  href="mailto:info@roysons.org"
                  className="hover:text-[#2DD4BF] text-slate-200"
                >
                  info@roysons.org
                </a>
              </div>
            </div>

            <div className="mt-5 p-3.5 rounded-xl border border-white/15 bg-[#102F52] flex items-center gap-3">
              <Headphones size={24} className="text-[#2DD4BF] shrink-0" />
              <div>
                <p className="text-[13px] font-extrabold uppercase text-white">
                  Concession &amp; Land Desk
                </p>
                <p className="text-[12.5px] font-medium text-slate-300">
                  Direct institutional investor liaison
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright Sub-bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13.5px] font-medium text-slate-300">
          <p>
            &copy; 2026 Neom City Corporation. A Roy &amp; Sons Group Flagship Enterprise.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/group-companies/neom-city/sustainability"
              className="hover:text-[#2DD4BF] transition-colors"
            >
              LEED Platinum Standards
            </Link>
            <span className="text-white/30">•</span>
            <Link
              href="/group-companies/neom-city/contact"
              className="hover:text-[#2DD4BF] transition-colors"
            >
              Global Concession Registry
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
