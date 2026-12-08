"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  Ambulance,
  Apple,
  ArrowRight,
  Award,
  Bath,
  Bone,
  Bug,
  CalendarCheck,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Cpu,
  Dna,
  FileCheck2,
  Heart,
  HeartHandshake,
  HeartPulse,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Microscope,
  PawPrint,
  Phone,
  Pill,
  Scan,
  Scissors,
  ShieldAlert,
  ShieldCheck,
  Smile,
  Sparkles,
  Stethoscope,
  Syringe,
  Tractor,
  Users,
  Video,
  X,
} from "lucide-react";
import {
  CLINIC_BASE_PATH,
  CLINIC_CONFIG,
  CLINIC_BRANCHES,
  getWhatsAppLink,
} from "../data/clinic-config";

export const mvTheme = {
  primary: "#0B5D51",
  primaryDark: "#073B34",
  primarySoft: "#ECFDF5",
  accent: "#D97706",
  emergency: "#DC2626",
  emergencyDark: "#B91C1C",
  charcoal: "#0F172A",
  textMuted: "#475569",
  border: "#E2E8F0",
};

const ICON_REGISTRY = {
  Stethoscope,
  Syringe,
  ShieldAlert,
  Scissors,
  Scan,
  Microscope,
  Smile,
  Sparkles,
  HeartPulse,
  Bone,
  Apple,
  HeartHandshake,
  Dna,
  Tractor,
  Bug,
  ShieldCheck,
  Ambulance,
  Video,
  Bath,
  Cpu,
  Heart,
  Activity,
  Pill,
  ClipboardCheck,
  FileCheck2,
  Users,
  Award,
};

export function ServiceIcon({ name, size = 22, className = "", style }) {
  const IconComp = ICON_REGISTRY[name] || Stethoscope;
  return <IconComp size={size} className={className} style={style} />;
}

export function SectionLabel({ children, center = false, light = false }) {
  return (
    <div className={`inline-flex items-center gap-2 mb-2.5 ${center ? "justify-center" : ""}`}>
      <span
        className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs sm:text-[13px] font-extrabold uppercase tracking-wider border ${
          light
            ? "bg-white/10 text-emerald-200 border-white/20"
            : "bg-emerald-50 text-[#0B5D51] border-emerald-200"
        }`}
      >
        <PawPrint size={13} />
        <span>{children}</span>
      </span>
    </div>
  );
}

export function SectionHeading({ children, center = false, light = false, className = "" }) {
  return (
    <h2
      className={`text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight leading-tight ${
        center ? "text-center" : ""
      } ${light ? "text-white" : "text-[#0F172A]"} ${className}`}
    >
      {children}
    </h2>
  );
}

export function AnimatedCounter({ targetValue, duration = 1400 }) {
  const [display, setDisplay] = useState(targetValue);
  const elRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = elRef.current;
    if (!el || hasAnimated.current) return;

    const match = String(targetValue).match(/^(\d+(?:\.\d+)?)(.*)$/);
    if (!match) {
      setDisplay(targetValue);
      return;
    }

    const numericTarget = parseFloat(match[1]);
    const suffix = match[2] || "";
    const isDecimal = match[1].includes(".");

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || hasAnimated.current) return;
        hasAnimated.current = true;
        const startTime = performance.now();

        const step = (now) => {
          const progress = Math.min((now - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = numericTarget * eased;
          setDisplay(
            `${isDecimal ? current.toFixed(1) : Math.round(current)}${suffix}`
          );
          if (progress < 1) {
            requestAnimationFrame(step);
          } else {
            setDisplay(targetValue);
          }
        };
        requestAnimationFrame(step);
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [targetValue, duration]);

  return (
    <span ref={elRef} className="text-3xl sm:text-4xl font-black tracking-tight">
      {display}
    </span>
  );
}

const NAV_LINKS = [
  { label: "Home", href: CLINIC_BASE_PATH },
  { label: "About Us", href: `${CLINIC_BASE_PATH}/about` },
  { label: "Services", href: `${CLINIC_BASE_PATH}/services` },
  { label: "Gallery", href: `${CLINIC_BASE_PATH}/gallery` },
  { label: "Blog", href: `${CLINIC_BASE_PATH}/blog` },
  { label: "Contact", href: `${CLINIC_BASE_PATH}/contact` },
];

export function EmergencyTriageModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const urgentWhatsapp = getWhatsAppLink(
    "URGENT VETERINARY EMERGENCY: I need immediate triage assistance at MONTE VET SERVICES."
  );

  return (
    <div
      className="fixed inset-0 z-[10000] bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="24/7 Emergency Veterinary Care"
    >
      <div
        className="relative w-full max-w-xl rounded-3xl bg-white shadow-2xl overflow-hidden border border-red-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-gradient-to-r from-[#B91C1C] to-[#DC2626] p-6 text-white">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center flex-shrink-0">
                <ShieldAlert size={26} className="text-white" />
              </div>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-widest text-red-100">
                  24/7 Critical Care Triage
                </p>
                <h3 className="text-xl sm:text-2xl font-black text-white">
                  Emergency Veterinary Desk
                </h3>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close emergency modal"
              className="p-2 rounded-xl bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>
          </div>
          <p className="text-sm sm:text-[15px] text-red-50 mt-3 leading-relaxed">
            No appointment needed for urgent emergencies. Call ahead while en route so our ICU oxygen and trauma team prepares immediately.
          </p>
        </div>

        <div className="p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <a
              href={CLINIC_CONFIG.emergencyPhoneHref}
              className="flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white font-extrabold text-sm sm:text-[15px] shadow-md transition-colors"
            >
              <Phone size={18} />
              <span>Call {CLINIC_CONFIG.emergencyPhoneDisplay}</span>
            </a>
            <a
              href={urgentWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-extrabold text-sm sm:text-[15px] shadow-md transition-colors"
            >
              <MessageCircle size={18} />
              <span>WhatsApp Urgent Alert</span>
            </a>
          </div>

          <div className="rounded-2xl bg-red-50/70 border border-red-100 p-4">
            <p className="text-xs font-extrabold uppercase tracking-wider text-red-800 mb-2">
              Seek Immediate Emergency Care For:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-800 font-medium">
              {[
                "Difficulty breathing or choking",
                "Suspected poisoning or toxic ingestion",
                "Road accident, fracture, or heavy bleeding",
                "Seizures, collapse, or heatstroke",
                "Repeated vomiting or swollen abdomen",
                "Prolonged difficult labor (dystocia)",
              ].map((item) => (
                <div key={item} className="flex items-start gap-2">
                  <CheckCircle2 size={15} className="text-red-600 flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-sm text-slate-700">
              <p className="font-extrabold text-slate-900">{CLINIC_BRANCHES[0].name}</p>
              <p className="text-slate-600">{CLINIC_BRANCHES[0].address}</p>
            </div>
            <Link
              href={`${CLINIC_BASE_PATH}/book-appointment?visitType=Emergency%20Triage%20Priority`}
              onClick={onClose}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0B5D51] hover:bg-[#073B34] text-white text-xs sm:text-sm font-bold whitespace-nowrap transition-colors"
            >
              <span>Priority Intake Form</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export function MonteVetNavbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [emergencyOpen, setEmergencyOpen] = useState(false);

  const isActive = (href) => {
    if (href === CLINIC_BASE_PATH) {
      return pathname === CLINIC_BASE_PATH || pathname === `${CLINIC_BASE_PATH}/`;
    }
    return pathname?.startsWith(href);
  };

  return (
    <>
      {/* Top Emergency & Hours Utility Strip */}
      <div className="bg-[#073B34] text-white text-xs sm:text-[13px] py-2 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-4 text-emerald-100 font-medium">
            <span className="inline-flex items-center gap-1.5">
              <Clock size={14} className="text-amber-400" />
              <span>{CLINIC_CONFIG.hoursRegular}</span>
            </span>
            <span className="hidden md:inline text-white/30">|</span>
            <span className="hidden md:inline-flex items-center gap-1.5">
              <MapPin size={14} className="text-amber-400" />
              <span>Lahore Flagship &amp; Islamabad Referral Centers</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={CLINIC_CONFIG.emergencyPhoneHref}
              className="inline-flex items-center gap-1.5 font-bold text-white hover:text-amber-300 transition-colors"
            >
              <Phone size={13} className="text-red-400" />
              <span>24/7 Emergency: {CLINIC_CONFIG.emergencyPhoneDisplay}</span>
            </a>
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 font-bold text-emerald-300 hover:text-white transition-colors"
            >
              <MessageCircle size={14} />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-[72px] flex items-center justify-between gap-4">
            {/* Brand Identity */}
            <Link href={CLINIC_BASE_PATH} className="flex items-center gap-3 group flex-shrink-0">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#0B5D51] to-[#073B34] text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                <PawPrint size={23} />
              </div>
              <div className="leading-tight">
                <span className="block text-base sm:text-lg font-black tracking-tight text-[#0F172A]">
                  MONTE VET <span className="text-[#0B5D51]">SERVICES</span>
                </span>
                <span className="block text-[11px] sm:text-xs font-semibold text-slate-500">
                  Veterinary &amp; Animal Healthcare
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav aria-label="Monte Vet Main Navigation" className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-3.5 py-2 rounded-xl text-sm font-bold transition-colors whitespace-nowrap ${
                      active
                        ? "bg-emerald-50 text-[#0B5D51]"
                        : "text-slate-700 hover:text-[#0B5D51] hover:bg-slate-50"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Actions: Emergency + Book Appointment */}
            <div className="hidden lg:flex items-center gap-2.5 flex-shrink-0">
              <button
                type="button"
                onClick={() => setEmergencyOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-extrabold shadow-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <ShieldAlert size={16} />
                <span>24/7 Emergency</span>
              </button>

              <Link
                href={`${CLINIC_BASE_PATH}/book-appointment`}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0B5D51] hover:bg-[#073B34] text-white text-xs sm:text-sm font-extrabold shadow-sm transition-colors whitespace-nowrap"
              >
                <CalendarCheck size={16} />
                <span>Book Appointment</span>
              </Link>
            </div>

            {/* Mobile Controls */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                type="button"
                onClick={() => setEmergencyOpen(true)}
                aria-label="Open 24/7 Emergency Info"
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-red-600 text-white text-xs font-extrabold cursor-pointer"
              >
                <ShieldAlert size={15} />
                <span>SOS</span>
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label="Toggle Menu"
                className="p-2.5 rounded-xl border border-slate-200 text-slate-800 hover:bg-slate-50 cursor-pointer"
              >
                {mobileOpen ? <X size={21} /> : <Menu size={21} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 shadow-xl">
            <div className="flex flex-col gap-1.5 mb-4">
              {NAV_LINKS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`px-4 py-3 rounded-xl text-sm font-bold transition-colors ${
                      active
                        ? "bg-emerald-50 text-[#0B5D51]"
                        : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-3 border-t border-slate-200">
              <Link
                href={`${CLINIC_BASE_PATH}/book-appointment`}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#0B5D51] text-white text-sm font-extrabold"
              >
                <CalendarCheck size={16} />
                <span>Book Appointment</span>
              </Link>
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#16A34A] text-white text-sm font-extrabold"
              >
                <MessageCircle size={16} />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </header>

      <EmergencyTriageModal isOpen={emergencyOpen} onClose={() => setEmergencyOpen(false)} />
    </>
  );
}

export function MonteVetFooter() {
  return (
    <footer className="bg-[#073B34] text-white pt-12 pb-8 px-4 sm:px-6 lg:px-8 border-t border-emerald-900">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/15">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center text-emerald-300">
                <PawPrint size={24} />
              </div>
              <div>
                <h3 className="text-lg font-black tracking-tight text-white">
                  MONTE VET SERVICES
                </h3>
                <p className="text-xs font-semibold text-emerald-200">
                  {CLINIC_CONFIG.tagline}
                </p>
              </div>
            </div>

            <p className="text-sm text-emerald-100/90 leading-relaxed">
              {CLINIC_CONFIG.description}
            </p>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs sm:text-sm font-bold transition-colors"
              >
                <MessageCircle size={16} />
                <span>WhatsApp Care Desk</span>
              </a>
              <Link
                href={`${CLINIC_BASE_PATH}/book-appointment`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-bold transition-colors"
              >
                <CalendarCheck size={16} />
                <span>Book Online</span>
              </Link>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-amber-300 mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm text-emerald-100">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={`${CLINIC_BASE_PATH}/book-appointment`}
                  className="hover:text-white transition-colors font-semibold text-amber-200"
                >
                  Book Appointment
                </Link>
              </li>
            </ul>
          </div>

          {/* Core Services */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-amber-300 mb-4">
              Popular Services
            </h4>
            <ul className="space-y-2.5 text-sm text-emerald-100">
              {[
                { label: "General Consultations", slug: "general-veterinary-consultation-checkups" },
                { label: "Animal Vaccination", slug: "animal-vaccination-immunization" },
                { label: "24/7 Emergency & ICU Care", slug: "emergency-critical-veterinary-care" },
                { label: "Digital X Ray & Ultrasound", slug: "digital-xray-ultrasound-diagnostics" },
                { label: "Livestock & Farm Visits", slug: "livestock-health-farm-veterinary-visits" },
                { label: "Artificial Insemination", slug: "artificial-insemination-services" },
                { label: "Travel Health Certificates", slug: "animal-health-certificates-travel-documentation" },
              ].map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`${CLINIC_BASE_PATH}/services/${s.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Branches */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-amber-300 mb-4">
              Clinic Contact
            </h4>
            <div className="space-y-2.5 text-sm text-emerald-100">
              <div className="flex items-start gap-2.5">
                <MapPin size={16} className="text-amber-300 flex-shrink-0 mt-0.5" />
                <span>DHA Phase 5 Extension, Lahore &amp; Sector F-7, Islamabad</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={16} className="text-red-400 flex-shrink-0" />
                <a href={CLINIC_CONFIG.emergencyPhoneHref} className="font-bold text-white hover:underline">
                  {CLINIC_CONFIG.emergencyPhoneDisplay} (24/7)
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <MessageCircle size={16} className="text-emerald-400 flex-shrink-0" />
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  WhatsApp: {CLINIC_CONFIG.whatsappDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail size={16} className="text-amber-300 flex-shrink-0" />
                <a href={`mailto:${CLINIC_CONFIG.email}`} className="hover:text-white">
                  {CLINIC_CONFIG.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock size={16} className="text-amber-300 flex-shrink-0" />
                <span>{CLINIC_CONFIG.hoursEmergency}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-emerald-200/90">
          <p>
            © {new Date().getFullYear()} {CLINIC_CONFIG.brandName}. All Rights Reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href={`${CLINIC_BASE_PATH}/services`} className="hover:text-white">
              All 25 Treatments
            </Link>
            <Link href={`${CLINIC_BASE_PATH}/blog`} className="hover:text-white">
              Pet Care Tips
            </Link>
            <Link href={`${CLINIC_BASE_PATH}/contact`} className="hover:text-white">
              Emergency Desk
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
