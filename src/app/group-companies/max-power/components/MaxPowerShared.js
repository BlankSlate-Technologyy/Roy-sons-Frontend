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
  Headphones,
  Award,
  ChevronRight,
  Zap,
  Sun,
  Cpu,
  Battery,
  Radio,
  HardHat,
} from "lucide-react";

export const theme = {
  navy: "#0B2545", // Deep Navy typography & primary headings
  navyDark: "#061527",
  teal: "#0D7A82", // Modern Energy Teal
  tealDark: "#095358",
  green: "#059669", // Energy Green
  greenDark: "#047857",
  blue: "#0284C7", // High-Voltage Electric Blue
  gold: "#D97706", // High-Voltage Amber / Gold accent
  goldLight: "#F59E0B",
  white: "#FFFFFF",
  bgLight: "#F8FAFC",
  border: "#E2E8F0",
  borderLight: "#EDF2F7",
  textMuted: "#475569",
  textLight: "#64748B",
  // Backward compatibility aliases
  amber: "#D97706",
  amberDark: "#B45309",
  charcoal: "#334155",
  charcoalDark: "#0F172A",
};

export const NAV_LINKS = [
  { label: "Home", shortLabel: "Home", href: "/group-companies/max-power" },
  { label: "About Us", shortLabel: "About", href: "/group-companies/max-power/about" },
  { label: "Services", shortLabel: "Services", href: "/group-companies/max-power/services" },
  { label: "Solutions & Products", shortLabel: "Solutions", href: "/group-companies/max-power/solutions" },
  { label: "Projects", shortLabel: "Projects", href: "/group-companies/max-power/projects" },
  { label: "Sustainability", shortLabel: "Sustainability", href: "/group-companies/max-power/sustainability" },
  { label: "Contact", shortLabel: "Contact", href: "/group-companies/max-power/contact" },
];

export const FOOTER_SERVICES = [
  { label: "Utility Scale Solar & Wind Power Generation", href: "/group-companies/max-power/services#renewable-energy" },
  { label: "Thar Coal, Thermal & Captive Gas Power Plants", href: "/group-companies/max-power/services#power-generation" },
  { label: "High Voltage Substations & Mine Feeders (132kV 500kV)", href: "/group-companies/max-power/services#transmission-distribution" },
  { label: "Utility & Mining Battery Energy Storage (BESS)", href: "/group-companies/max-power/services#energy-storage" },
  { label: "Electrical Switchgear & SCADA Automation", href: "/group-companies/max-power/services#electrical-engineering" },
  { label: "24/7 Plant Operations & Maintenance (O&M)", href: "/group-companies/max-power/services#operations-maintenance" },
];

export const MAX_POWER_LEADERSHIP_TEAM = [
  {
    name: "Ijaz Naseer",
    role: "Chairman & Chief Executive Officer",
    badge: "Executive Leadership",
    credentials: "Founder, Roy & Sons Group",
    image: "/logos/chairman.jpeg",
    bio: "Directing national energy EPC investments, sovereign utility partnerships, and strategic CPEC & SIFC aligned power infrastructure across Pakistan for over 25 years.",
    tags: ["National Energy Strategy", "Turnkey EPC", "SIFC Alliances"],
  },
  {
    name: "Hesham Sultan Ijaz",
    role: "Executive Director, Power Projects & Commercial",
    badge: "Projects & Finance",
    credentials: "IPP & Utility Consortium Lead",
    image: "/Hesham Sultan Ijaz.jpg.jpeg",
    bio: "Leading multi megawatt project financing, OEM equipment procurement, NTDC/DISCO institutional tenders, and power evacuation agreements for industrial and mining corridors.",
    tags: ["IPP Development", "OEM Procurement", "Commercial PPA"],
  },
  {
    name: "Dr. Ahsan Sardar",
    role: "Group Director, Strategy & Institutional Affairs",
    badge: "Board of Directors",
    credentials: "LCCI Executive · Regulatory Affairs",
    image: "/logos/ashan sardar.jpeg",
    bio: "Spearheading NEPRA regulatory compliance, federal and provincial Power Division liaison, ESG governance frameworks, and industrial energy transition programs.",
    tags: ["NEPRA Governance", "Grid Policy", "ESG Compliance"],
  },
  {
    name: "Engr. Kamran Siddiqui",
    role: "Chief Technical Director, Power Systems & Grid EPC",
    badge: "Chief Power Engineer",
    credentials: "PEC C A Registered · 500kV Lead",
    image: "/team/project_engineer.jpg",
    bio: "Overseeing 132kV 500kV AIS/GIS substation design, Thar mine grid electrification, Chagai hybrid solar+BESS microgrids, ETAP fault coordination, and 24/7 SCADA dispatch.",
    tags: ["500kV Substations", "BESS Microgrids", "SCADA & Protection"],
  },
];

const POWER_DISCIPLINES = [
  { icon: Radio, count: "95+", label: "High Voltage 132kV 500kV Grid Engineers" },
  { icon: Sun, count: "80+", label: "Utility Solar, Wind & Hybrid EPC Specialists" },
  { icon: Battery, count: "55+", label: "BESS, Switchgear & IEC 61850 SCADA Experts" },
  { icon: HardHat, count: "70+", label: "Mine Electrification & 24/7 Plant O&M Crews" },
];

export function MaxPowerTeamSection({
  title = "Executive Leadership & Power Engineering Council",
  subtitle = "Led by visionary industrial leaders and PEC registered high voltage engineers delivering utility solar parks, 500kV NTDC substations, and dedicated mine corridor electrification across Pakistan.",
  bgClass = "bg-[#F8FAFC]",
  showDisciplines = false,
}) {
  return (
    <section
      id="leadership-team"
      className={`py-11 sm:py-14 px-4 sm:px-6 lg:px-8 border-b ${bgClass}`}
      style={{ borderColor: theme.border }}
    >
      <div className="w-full max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8 sm:mb-10">
          <div className="max-w-3xl">
            <SectionLabel>Leadership &amp; Engineering Governance</SectionLabel>
            <SectionHeading className="mb-3">{title}</SectionHeading>
            <p className="text-base sm:text-[17px] font-normal leading-relaxed" style={{ color: theme.textMuted }}>
              {subtitle}
            </p>
          </div>
          <Link
            href="/group-companies/max-power/contact"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-white shadow-xs transition-all duration-300 hover:opacity-95 shrink-0 w-fit cursor-pointer"
            style={{ backgroundColor: theme.navy }}
          >
            <span>Connect With Our Engineers</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* 4-Card Leadership Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MAX_POWER_LEADERSHIP_TEAM.map((member) => (
            <div
              key={member.name}
              className="mp-card group rounded-2xl overflow-hidden bg-white flex flex-col justify-between shadow-xs"
            >
              <div>
                {/* Portrait */}
                <div className="mp-img-wrapper relative h-72 sm:h-[296px] w-full bg-slate-900">
                  <Image
                    src={member.image}
                    alt={`${member.name} · ${member.role}`}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#061527]/90 via-[#061527]/20 to-transparent" />

                  <div className="absolute top-3 left-3">
                    <span
                      className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/95 border shadow-xs"
                      style={{ color: theme.navy, borderColor: theme.border }}
                    >
                      {member.badge}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3.5 right-3.5">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 tracking-wide">
                      <Award size={13} />
                      <span>{member.credentials}</span>
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div className="p-5">
                  <h3
                    className="text-xl font-extrabold tracking-tight leading-snug mb-1 group-hover:text-[#0D7A82] transition-colors"
                    style={{ color: theme.navy }}
                  >
                    {member.name}
                  </h3>
                  <p
                    className="text-sm font-bold leading-snug mb-3"
                    style={{ color: theme.teal }}
                  >
                    {member.role}
                  </p>
                  <p className="text-sm sm:text-[15px] font-normal leading-relaxed" style={{ color: theme.textMuted }}>
                    {member.bio}
                  </p>
                </div>
              </div>

              {/* Expertise Tags */}
              <div className="px-5 pb-5 pt-3 border-t flex flex-wrap gap-1.5" style={{ borderColor: theme.borderLight }}>
                {member.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-50 border text-slate-700"
                    style={{ borderColor: theme.border }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Optional Expanded Technical Workforce Strip (About Page) */}
        {showDisciplines && (
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {POWER_DISCIPLINES.map((disc) => {
              const Icon = disc.icon;
              return (
                <div
                  key={disc.label}
                  className="rounded-xl p-4 border bg-white flex items-center gap-3.5 shadow-xs"
                  style={{ borderColor: theme.border }}
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: `${theme.teal}14` }}
                  >
                    <Icon size={20} style={{ color: theme.teal }} />
                  </div>
                  <div>
                    <p className="text-xl font-extrabold leading-none" style={{ color: theme.navy }}>
                      {disc.count}
                    </p>
                    <p className="text-sm font-medium mt-1 leading-snug" style={{ color: theme.textMuted }}>
                      {disc.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export function SectionLabel({ children, center }) {
  return (
    <div
      className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.16em] mb-3 bg-[#F8FAFC] shadow-2xs ${
        center ? "mx-auto" : ""
      }`}
      style={{ borderColor: theme.border, color: theme.teal }}
    >
      <Zap size={14} style={{ color: theme.green }} />
      <span>{children}</span>
    </div>
  );
}

export function SectionHeading({ children, className = "", center }) {
  return (
    <h2
      className={`text-2xl sm:text-3xl lg:text-[38px] font-extrabold tracking-tight leading-[1.18] uppercase ${
        center ? "text-center" : ""
      } ${className}`}
      style={{ color: theme.navy }}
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
    const node = elementRef.current;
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
    <span ref={elementRef} className="font-black text-3xl sm:text-4xl tracking-tight" style={{ color: theme.navy }}>
      {count}
      {suffix}
    </span>
  );
}

// ─── Reusable Navbar ────────────────────────────────────────────────
export function MaxPowerNavbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (href) => {
    if (!pathname) return false;
    if (href === "/group-companies/max-power") {
      return pathname === "/group-companies/max-power" || pathname === "/group-companies/max-power/";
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
      <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/group-companies/max-power" className="flex items-center gap-2.5 select-none group py-0.5 shrink-0">
          <div className="relative w-10 h-10 sm:w-11 sm:h-11 lg:w-12 lg:h-12 flex items-center justify-center shrink-0">
            <Image
              src="/logos/12.png"
              alt="Max Power Logo"
              width={56}
              height={56}
              className="object-contain w-full h-full group-hover:scale-105 transition-transform duration-300"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="text-[17px] lg:text-[18.5px] font-black tracking-tight leading-none uppercase whitespace-nowrap" style={{ color: theme.navy }}>
              Max Power
            </span>
            <span className="text-[10.5px] sm:text-[11px] font-bold tracking-wider uppercase mt-1 whitespace-nowrap" style={{ color: theme.teal }}>
              Energy &amp; Power Infrastructure
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-3 xl:gap-5 2xl:gap-7 shrink">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.label}
                href={link.href}
                className="text-[14.5px] xl:text-[16px] font-bold tracking-normal uppercase transition-all duration-200 relative py-1.5 px-0.5 cursor-pointer whitespace-nowrap hover:text-[#0D7A82]"
                style={{
                  color: active ? theme.teal : theme.navy,
                }}
              >
                <span>{link.label}</span>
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

        {/* Right Portal & Mobile Menu Toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <RoysonsPortalButton />
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-1.5 rounded-lg border transition-colors bg-white cursor-pointer"
            style={{ borderColor: theme.border, color: theme.navy }}
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="lg:hidden border-t px-5 py-3.5 space-y-1.5 bg-white shadow-xl"
          style={{ borderColor: theme.border }}
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block text-base font-bold tracking-wide uppercase py-2.5 px-3 rounded-lg transition-colors"
                style={{
                  backgroundColor: active ? `${theme.teal}14` : "transparent",
                  color: active ? theme.teal : theme.navy,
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
export function MaxPowerFooter() {
  return (
    <footer
      className="border-t bg-white pt-12 pb-7"
      style={{
        borderColor: theme.border,
        backgroundColor: theme.white,
      }}
    >
      <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-8 border-b" style={{ borderColor: theme.border }}>
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/group-companies/max-power" className="flex items-center gap-3 mb-4 select-none">
              <div className="w-12 h-12 rounded-xl bg-white p-1 border shadow-2xs flex items-center justify-center flex-shrink-0" style={{ borderColor: theme.border }}>
                <Image
                  src="/logos/12.png"
                  alt="Max Power Logo"
                  width={48}
                  height={48}
                  className="object-contain"
                />
              </div>
              <div>
                <p className="text-lg font-black uppercase tracking-wider leading-tight" style={{ color: theme.navy }}>
                  Max Power
                </p>
                <p className="text-xs font-bold tracking-[0.14em] uppercase" style={{ color: theme.teal }}>
                  Max Power Corporation (Pvt) Ltd
                </p>
              </div>
            </Link>

            <p className="text-sm sm:text-[15px] font-normal leading-relaxed mb-5" style={{ color: theme.textMuted }}>
              Delivering turnkey utility scale solar and wind power generation, Thar coal &amp; mining corridor grid electrification, 132kV 500kV substations, and industrial Battery Energy Storage Systems (BESS) across Pakistan.
            </p>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-bold bg-[#F8FAFC]" style={{ borderColor: theme.border, color: theme.navy }}>
                <ShieldCheck size={14} style={{ color: theme.green }} />
                <span>PEC C A No Limit EPC</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-bold bg-[#F8FAFC]" style={{ borderColor: theme.border, color: theme.navy }}>
                <Zap size={14} style={{ color: theme.teal }} />
                <span>2,000+ MW Capacity</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-black uppercase tracking-wider mb-3.5" style={{ color: theme.navy }}>
              Navigation
            </h4>
            <ul className="space-y-2 text-sm font-medium">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="hover:underline hover:text-[#0D7A82] transition-colors flex items-center gap-1.5"
                    style={{ color: theme.textMuted }}
                  >
                    <ChevronRight size={14} style={{ color: theme.teal }} />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Power Divisions */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-black uppercase tracking-wider mb-3.5" style={{ color: theme.navy }}>
              Energy Divisions
            </h4>
            <ul className="space-y-2 text-sm font-medium">
              {FOOTER_SERVICES.map((s) => (
                <li key={s.label}>
                  <Link
                    href={s.href}
                    className="hover:underline hover:text-[#0D7A82] transition-colors flex items-center gap-1.5"
                    style={{ color: theme.textMuted }}
                  >
                    <ChevronRight size={14} style={{ color: theme.teal }} />
                    <span>{s.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Coordinates */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-black uppercase tracking-wider mb-3.5" style={{ color: theme.navy }}>
              Engineering Desk
            </h4>
            <div className="space-y-2.5 text-sm font-medium" style={{ color: theme.textMuted }}>
              <div className="flex items-start gap-2.5">
                <MapPin size={16} className="flex-shrink-0 mt-0.5" style={{ color: theme.teal }} />
                <span>First Floor, Rehman Centre-2, Service Lane Ring Road, Near ASK-11 Gate #3, Lahore.</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={16} className="flex-shrink-0" style={{ color: theme.teal }} />
                <a href="tel:00924238924737" className="hover:underline font-bold" style={{ color: theme.navy }}>
                  0092-42-38924737 / 0092-321-8431665
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail size={16} className="flex-shrink-0" style={{ color: theme.teal }} />
                <a href="mailto:info@roysons.org" className="hover:underline">
                  info@roysons.org
                </a>
              </div>
            </div>

            <div className="mt-4 p-3.5 rounded-xl border bg-[#F8FAFC] flex items-center gap-3" style={{ borderColor: theme.border }}>
              <Headphones size={22} style={{ color: theme.teal }} className="shrink-0" />
              <div>
                <p className="text-xs font-bold uppercase" style={{ color: theme.navy }}>24/7 Grid Control Support</p>
                <p className="text-xs font-medium" style={{ color: theme.textMuted }}>Substation, plant &amp; mine feeder dispatch</p>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright Sub-bar */}
        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm font-medium" style={{ color: theme.textLight }}>
          <p>&copy; {new Date().getFullYear()} Max Power Corporation (Pvt) Ltd. A Roy &amp; Sons Group Company.</p>
          <div className="flex items-center gap-4">
            <Link href="/group-companies/max-power/contact" className="hover:underline" style={{ color: theme.teal }}>
              Grid Interconnection Code
            </Link>
            <span>•</span>
            <Link href="/group-companies/max-power/contact" className="hover:underline" style={{ color: theme.teal }}>
              High Voltage Safety Standards
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
