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
  ShieldCheck,
  CheckCircle2,
  Clock,
  Send,
  Headphones,
  Award,
  ChevronRight,
  Sofa,
  Home,
  Briefcase,
  Utensils,
  Compass,
  Hammer,
  Layers,
  Palette,
  Ruler,
  Sparkles,
} from "lucide-react";

export const theme = {
  primary: "#5C3A21", // Warm Rich Wood Brown
  darkWood: "#3A2312",
  darkerWood: "#21140A",
  gold: "#D4A373", // Warm Wood Gold / Amber
  goldHover: "#BA7A3E",
  amber: "#E6A15C",
  white: "#FFFFFF",
  cream: "#FDFBF7",
  border: "#E8DFD5",
  textMuted: "#5C5248",
  textLight: "#7A6F64",
};

export const NAV_LINKS = [
  { label: "Home", href: "/group-companies/max-wood" },
  { label: "About Us", href: "/group-companies/max-wood/about" },
  { label: "Services", href: "/group-companies/max-wood/services" },
  { label: "Collections & Solutions", shortLabel: "Collections", href: "/group-companies/max-wood/solutions" },
  { label: "Projects", href: "/group-companies/max-wood/projects" },
  { label: "Sustainability", href: "/group-companies/max-wood/sustainability" },
  { label: "Contact", href: "/group-companies/max-wood/contact" },
];

export const FOOTER_SERVICES = [
  { label: "Bespoke Luxury Residential Furniture Manufacturing", href: "/group-companies/max-wood/services#custom-furniture" },
  { label: "Corporate Executive Office Fitouts & Workstations", href: "/group-companies/max-wood/services#office-furniture" },
  { label: "Turnkey Luxury Interior Architecture & Design", href: "/group-companies/max-wood/services#interior-design" },
  { label: "Hospitality & 5-Star Hotel Furniture Fitouts", href: "/group-companies/max-wood/services#hospitality-furniture" },
  { label: "Architectural Wood Paneling & Fluted Ceilings", href: "/group-companies/max-wood/services#architectural-woodwork" },
  { label: "Modular High-Gloss Kitchens & Smart Wardrobes", href: "/group-companies/max-wood/services#modular-kitchens" },
];

export function SectionLabel({ children, center }) {
  return (
    <div
      className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-black uppercase tracking-[0.2em] mb-4 bg-amber-50/60 ${
        center ? "mx-auto" : ""
      }`}
      style={{ borderColor: theme.border, color: theme.primary }}
    >
      <Hammer size={14} style={{ color: theme.gold }} />
      <span>{children}</span>
    </div>
  );
}

export function SectionHeading({ children, className = "", center }) {
  return (
    <h2
      className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight uppercase ${
        center ? "text-center" : ""
      } ${className}`}
      style={{ color: theme.darkWood }}
    >
      {children}
    </h2>
  );
}

export function AnimatedCounter({ targetValue, duration = 1600 }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const hasAnimated = useRef(false);

  const numericTarget = parseInt(String(targetValue).replace(/[^0-9]/g, ""), 10) || 0;
  const suffix = String(targetValue).replace(/[0-9]/g, "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let startTimestamp = null;

          const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const easeProgress = 1 - (1 - progress) * (1 - progress);
            setCount(Math.floor(easeProgress * numericTarget));
            if (progress < 1) {
              window.requestAnimationFrame(step);
            } else {
              setCount(numericTarget);
            }
          };

          window.requestAnimationFrame(step);
        }
      },
      { threshold: 0.2 }
    );

    const node = elementRef.current;
    if (node) {
      observer.observe(node);
    }

    return () => {
      if (node) {
        observer.unobserve(node);
      }
    };
  }, [numericTarget, duration]);

  return (
    <span ref={elementRef} className="font-black text-2xl sm:text-3xl lg:text-4xl tracking-tight">
      {count}
      {suffix}
    </span>
  );
}

// ─── Reusable Navbar ────────────────────────────────────────────────
export function MaxWoodNavbar() {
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
    if (href === "/group-companies/max-wood") {
      return pathname === "/group-companies/max-wood" || pathname === "/group-companies/max-wood/";
    }
    return pathname.startsWith(href);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 w-full bg-white ${
        scrolled ? "shadow-md py-1.5 sm:py-2" : "py-2 sm:py-2.5"
      }`}
      style={{
        borderBottom: `1px solid ${theme.border}`,
        backgroundColor: theme.white,
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Brand Logo - Aligned to left */}
        <Link href="/group-companies/max-wood" className="flex items-center gap-2.5 sm:gap-3 select-none group flex-shrink-0 mr-4">
          <div className="relative w-11 h-11 sm:w-13 sm:h-13 lg:w-14 lg:h-14 flex items-center justify-center flex-shrink-0">
            <Image
              src="/logos/00.png"
              alt="Max Wood Corporation Logo"
              width={70}
              height={70}
              className="object-contain w-full h-full group-hover:scale-105 transition-transform duration-300"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="text-[14px] sm:text-base lg:text-[17px] xl:text-[18px] font-black tracking-tight leading-none uppercase" style={{ color: theme.darkWood }}>
              MAX Wood Corporation
            </span>
            <span className="text-[9px] sm:text-[9.5px] lg:text-[10px] font-bold tracking-widest uppercase mt-1" style={{ color: theme.goldHover }}>
              Furniture &amp; Interior Architecture
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center justify-end gap-2 xl:gap-3 2xl:gap-4 flex-1">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.label}
                href={link.href}
                className="maxwood-nav-link text-[14px] xl:text-[15.5px] 2xl:text-[16px] font-bold tracking-normal uppercase transition-all duration-200 relative py-1.5 px-1.5 xl:px-2.5 hover:text-[#5C3A21] cursor-pointer whitespace-nowrap"
                style={{
                  color: active ? theme.primary : theme.darkWood,
                }}
              >
                {link.shortLabel ? (
                  <>
                    <span className="inline xl:hidden">{link.shortLabel}</span>
                    <span className="hidden xl:inline">{link.label}</span>
                  </>
                ) : (
                  link.label
                )}
                <span
                  className={`absolute bottom-0 left-0 h-[2.5px] rounded-full transition-all duration-300 ${
                    active ? "w-full" : "w-0 hover:w-full"
                  }`}
                  style={{ backgroundColor: theme.gold }}
                />
              </Link>
            );
          })}
        </nav>

        {/* Right Portal & Mobile Menu Toggle */}
        <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
          <RoysonsPortalButton />
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-1.5 rounded-lg border transition-colors bg-white cursor-pointer flex-shrink-0"
            style={{ borderColor: theme.border, color: theme.darkWood }}
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="lg:hidden border-t px-5 py-4 space-y-2 bg-white shadow-xl"
          style={{ borderColor: theme.border }}
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block text-[15px] sm:text-[16px] font-bold tracking-wide uppercase py-2.5 px-3 rounded-lg transition-colors"
                style={{
                  backgroundColor: active ? `${theme.primary}12` : "transparent",
                  color: active ? theme.primary : theme.darkWood,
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

// ─── Reusable Footer ────────────────────────────────────────────────
export function MaxWoodFooter() {
  return (
    <footer
      className="border-t bg-white pt-16 pb-10"
      style={{
        borderColor: theme.border,
        backgroundColor: theme.white,
      }}
    >
      <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b" style={{ borderColor: theme.border }}>
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/group-companies/max-wood" className="flex items-center gap-3.5 mb-5 select-none">
              <div className="w-13 h-13 rounded-xl bg-white p-1 border shadow-xs flex items-center justify-center flex-shrink-0" style={{ borderColor: theme.border }}>
                <Image
                  src="/logos/00.png"
                  alt="Max Wood Corporation Logo"
                  width={52}
                  height={52}
                  className="object-contain"
                />
              </div>
              <div>
                <p className="text-base font-black uppercase tracking-wider leading-tight" style={{ color: theme.darkWood }}>
                  Max Wood Corporation
                </p>
                <p className="text-[10px] font-bold tracking-[0.2em] uppercase" style={{ color: theme.goldHover }}>
                  Furniture &amp; Interior Architecture
                </p>
              </div>
            </Link>

            <p className="text-xs sm:text-sm font-medium leading-relaxed mb-6" style={{ color: theme.textMuted }}>
              Crafting premium furniture and transforming modern spaces. Specializing in bespoke luxury residential furniture, corporate office fitouts, 5-star hospitality interiors, architectural woodwork, and 5-axis CNC joinery across 30+ cities.
            </p>

            <div className="flex items-center gap-2.5">
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11px] font-bold bg-amber-50/50" style={{ borderColor: theme.border, color: theme.darkWood }}>
                <ShieldCheck size={14} style={{ color: theme.gold }} />
                <span>FSC Certified Timber</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11px] font-bold bg-amber-50/50" style={{ borderColor: theme.border, color: theme.darkWood }}>
                <Home size={14} style={{ color: theme.gold }} />
                <span>1,500+ Interior Fitouts</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-black uppercase tracking-widest mb-4" style={{ color: theme.darkWood }}>
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs font-semibold">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="hover:underline transition-colors hover:text-[#5C3A21] flex items-center gap-1.5"
                    style={{ color: theme.textMuted }}
                  >
                    <ChevronRight size={12} style={{ color: theme.gold }} />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Woodwork Divisions */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-black uppercase tracking-widest mb-4" style={{ color: theme.darkWood }}>
              Woodwork Divisions
            </h4>
            <ul className="space-y-2.5 text-xs font-semibold">
              {FOOTER_SERVICES.map((s) => (
                <li key={s.label}>
                  <Link
                    href={s.href}
                    className="hover:underline transition-colors hover:text-[#5C3A21] flex items-center gap-1.5"
                    style={{ color: theme.textMuted }}
                  >
                    <ChevronRight size={12} style={{ color: theme.gold }} />
                    <span>{s.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Coordinates */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-black uppercase tracking-widest mb-4" style={{ color: theme.darkWood }}>
              Design &amp; Woodcraft Studio
            </h4>
            <div className="space-y-3 text-xs font-medium" style={{ color: theme.textMuted }}>
              <div className="flex items-start gap-2.5">
                <MapPin size={16} className="flex-shrink-0 mt-0.5" style={{ color: theme.primary }} />
                <span>First Floor, Rehman Centre-2, Service Lane Ring Road, Near ASK-11 Gate #3, Lahore.</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={16} className="flex-shrink-0" style={{ color: theme.primary }} />
                <a href="tel:00924238924737" className="hover:underline font-bold" style={{ color: theme.darkWood }}>
                  0092-42-38924737 / 0092-321-8431665
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail size={16} className="flex-shrink-0" style={{ color: theme.primary }} />
                <a href="mailto:info@roysons.org" className="hover:underline">
                  info@roysons.org
                </a>
              </div>
            </div>

            <div className="mt-5 p-3.5 rounded-xl border bg-amber-50/50 flex items-center gap-3" style={{ borderColor: theme.border }}>
              <Headphones size={24} style={{ color: theme.primary }} />
              <div>
                <p className="text-[11px] font-bold uppercase" style={{ color: theme.darkWood }}>Bespoke Fitout Studio</p>
                <p className="text-[10.5px] font-medium" style={{ color: theme.textMuted }}>Direct interior architect consultation</p>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright Sub-bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium" style={{ color: theme.textLight }}>
          <p>&copy; 2026 Max Wood Corporation. A Roy &amp; Sons Group Company.</p>
          <div className="flex items-center gap-4">
            <Link href="/group-companies/max-wood/contact" className="hover:underline hover:text-[#5C3A21]">
              FSC Sustainable Forestry Policy
            </Link>
            <span>•</span>
            <Link href="/group-companies/max-wood/contact" className="hover:underline hover:text-[#5C3A21]">
              Architectural Joinery Quality Guarantee
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Executive Leadership Team Section ──────────────────────────────
export function MaxWoodTeamSection({ className = "" }) {
  const teamMembers = [
    {
      name: "Ahsan Sardar",
      role: "Chairman & Group Patron",
      affiliation: "Roysons Group of Companies",
      image: "/logos/chairman.jpeg",
      experience: "30+ Years",
      specialization: "Corporate Governance, Industrial Expansion & Forestry Stewardship",
      quote: "Transforming raw sustainably sourced timber into architectural landmarks across the globe.",
    },
    {
      name: "Hesham Sultan Ijaz",
      role: "Chief Executive Officer & MD",
      affiliation: "MAX Wood Corporation Pvt. Ltd.",
      image: "/Hesham Sultan Ijaz.jpg.jpeg",
      experience: "15+ Years",
      specialization: "Bespoke Luxury Fitouts, Strategic Alliances & German Millwork Technology",
      quote: "Every contour and joint we craft represents an uncompromising pledge to timeless design and structural excellence.",
    },
    {
      name: "Engr. Tariq Mehmood",
      role: "Director of Joinery & Factory Operations",
      affiliation: "MAX Wood Production Facility",
      image: "/images/walton/team_01_tariq.jpg",
      experience: "22+ Years",
      specialization: "5-Axis CNC Precision Milling, Kiln Dehumidification & Structural Hardwoods",
      quote: "Achieving true millimeter joinery precision requires seasoned artisan patience alongside cutting-edge computer engineering.",
    },
    {
      name: "Ar. Sara Khan",
      role: "Principal Architectural Interior Designer",
      affiliation: "Design Studio & 3D Visualization",
      image: "/images/walton/team_03_sara.jpg",
      experience: "12+ Years",
      specialization: "LOD 400 Spatial Modeling, Turnkey Luxury Interiors & Fluted Cladding",
      quote: "We don't just supply furniture — we architect harmonious living environments that uplift human well-being.",
    },
  ];

  return (
    <section className={`py-12 sm:py-16 bg-white border-y ${className}`} style={{ borderColor: theme.border }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <SectionLabel center>Master Leadership &amp; Artisans</SectionLabel>
          <SectionHeading center className="mt-2 mb-3">
            Executive Leadership &amp; Master Craftsmanship
          </SectionHeading>
          <p className="text-sm sm:text-base leading-relaxed" style={{ color: theme.textMuted }}>
            Guided by visionary corporate stewards, master joinery directors, and licensed architectural interior designers with over two decades of excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
          {teamMembers.map((member, idx) => (
            <div
              key={idx}
              className="group rounded-2xl border bg-white overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col hover:-translate-y-1"
              style={{ borderColor: theme.border }}
            >
              <div className="relative aspect-[4/4.5] w-full overflow-hidden bg-amber-50">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider mb-1 bg-amber-500/90 text-white backdrop-blur-xs">
                    {member.experience}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold tracking-tight text-white leading-snug drop-shadow-xs">
                    {member.name}
                  </h3>
                  <p className="text-xs font-semibold text-amber-200 tracking-wide">
                    {member.role}
                  </p>
                </div>
              </div>

              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider mb-1.5" style={{ color: theme.primary }}>
                    {member.affiliation}
                  </p>
                  <p className="text-xs sm:text-sm font-medium leading-relaxed mb-3" style={{ color: theme.textMuted }}>
                    {member.specialization}
                  </p>
                </div>
                <div className="pt-3 border-t italic text-xs leading-normal" style={{ borderColor: theme.border, color: theme.textLight }}>
                  &ldquo;{member.quote}&rdquo;
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

