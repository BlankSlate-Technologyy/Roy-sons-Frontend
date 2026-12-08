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
  Headphones,
  ChevronRight,
  Zap,
  Cpu,
  BatteryCharging,
  Sun,
  Truck,
  Award,
} from "lucide-react";

export const theme = {
  primary: "#16A34A", // Clean Tech Green
  primaryDark: "#15803D",
  primaryLight: "#22C55E",
  charcoal: "#1E293B", // Deep Slate Charcoal
  charcoalDark: "#0F172A",
  white: "#FFFFFF",
  bgLight: "#F4F7FA",
  border: "#D6E2F0",
  textMuted: "#475569",
  textLight: "#64748B",
};

export const NAV_LINKS = [
  { label: "Home", href: "/group-companies/GTX" },
  { label: "About Us", href: "/group-companies/GTX/about" },
  { label: "Services", href: "/group-companies/GTX/services" },
  { label: "Products", href: "/group-companies/GTX/products" },
  { label: "Projects", href: "/group-companies/GTX/projects" },
  { label: "Sustainability", href: "/group-companies/GTX/sustainability" },
  { label: "Contact", href: "/group-companies/GTX/contact" },
];

export const FOOTER_SERVICES = [
  { label: "DC Ultra Fast EV Charging (60kW to 360kW)", href: "/group-companies/GTX/services#dc-fast-charging" },
  { label: "E Bus & Commercial Fleet Depots", href: "/group-companies/GTX/services#fleet-electrification" },
  { label: "Battery Energy Storage Systems (BESS)", href: "/group-companies/GTX/services#battery-storage" },
  { label: "Solar Powered EV Canopy Hubs", href: "/group-companies/GTX/services#solar-charging" },
  { label: "OCPP 2.0.1 Smart Charging CMS", href: "/group-companies/GTX/services#energy-management" },
  { label: "DISCO Grid Interconnection & EPC", href: "/group-companies/GTX/services#ev-consultancy" },
];

export const GTX_LEADERSHIP_TEAM = [
  {
    name: "Ijaz Naseer",
    role: "Chairman & Chief Executive Officer",
    department: "Executive Governance",
    image: "/logos/chairman.jpeg",
    credentials: "Roy & Sons Group Founder",
    bio: "Directing national clean mobility investments and strategic industrial alliances supporting Pakistan's NEV Policy 2025 to 2030 charging infrastructure roadmap.",
  },
  {
    name: "Hesham Sultan Ijaz",
    role: "Executive Director, EV Mobility & Strategy",
    department: "Strategic Partnerships",
    image: "/Hesham Sultan Ijaz.jpg.jpeg",
    credentials: "Public Private EV Corridors",
    bio: "Leading commercial deployment partnerships across NHA motorway service areas, provincial e bus transit depots, fuel OMCs, and smart urban districts.",
  },
  {
    name: "Dr. Ahsan Sardar",
    role: "Group Director, Regulatory & Policy",
    department: "NEPRA / NEECA Compliance",
    image: "/logos/ashan sardar.jpeg",
    credentials: "Energy Tariff & ESG Governance",
    bio: "Overseeing NEPRA EVCS tariff alignment, NEECA equipment safety compliance, carbon offset verification, and institutional green financing structures.",
  },
  {
    name: "Engr. Bilal Tariq",
    role: "Director, Power Electronics & Grid EPC",
    department: "High Voltage Engineering",
    image: "/team/project_engineer.jpg",
    credentials: "PEC Registered · IEC/DIN Lead",
    bio: "Chief electrical systems engineer leading 360kW liquid cooled DC stations, dual CCS2 & GB/T bus depot design, 11kV transformer sanctions, and LFP BESS integration.",
  },
];

const ENGINEERING_DISCIPLINES = [
  {
    icon: Zap,
    title: "High Voltage Power Electronics",
    count: "35+ Engineers",
    desc: "Liquid cooled 500A DC cabinets, 11kV/0.4kV substation sizing, harmonic filtration, and DISCO protection relays.",
  },
  {
    icon: Truck,
    title: "E Bus & Fleet Depot Systems",
    count: "25+ Specialists",
    desc: "Dual CCS2 & GB/T heavy vehicle depot engineering supporting Punjab and Sindh electric mass transit expansions.",
  },
  {
    icon: Cpu,
    title: "OCPP 2.0.1 & Cloud Telemetry",
    count: "20+ Developers",
    desc: "24/7 NOC uptime monitoring, AI dynamic load management, JazzCash/Easypaisa billing, and driver mobile apps.",
  },
  {
    icon: Sun,
    title: "Solar Microgrid & LFP BESS",
    count: "20+ EPC Leads",
    desc: "Bifacial photovoltaic carports coupled with containerized LFP battery storage for peak shaving and zero blackouts.",
  },
];

export function SectionLabel({ children, center, dark = false }) {
  return (
    <div
      className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.16em] mb-3.5 ${
        center ? "mx-auto" : ""
      } ${dark ? "bg-emerald-500/15 border-emerald-400/30 text-emerald-300" : "bg-emerald-50/80"}`}
      style={dark ? undefined : { borderColor: "#BBF7D0", color: theme.primaryDark }}
    >
      <Zap size={14} className={dark ? "text-emerald-400" : "text-[#16A34A]"} />
      <span>{children}</span>
    </div>
  );
}

export function SectionHeading({ children, className = "", center, dark = false }) {
  return (
    <h2
      className={`text-2xl sm:text-3xl lg:text-[40px] font-extrabold tracking-tight leading-[1.15] uppercase ${
        center ? "text-center" : ""
      } ${className}`}
      style={{ color: dark ? theme.white : theme.charcoal }}
    >
      {children}
    </h2>
  );
}

export function AnimatedCounter({ targetValue, duration = 1500 }) {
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
    <span ref={elementRef} className="font-black text-3xl sm:text-4xl tracking-tight">
      {count}
      {suffix}
    </span>
  );
}

// ─── Reusable Leadership & Engineering Team Section ─────────────────
export function GTXTeamSection({ showDisciplines = false }) {
  return (
    <section
      className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b"
      style={{ borderColor: theme.border, backgroundColor: theme.bgLight }}
    >
      <div className="mx-auto max-w-screen-xl">
        <div className="text-center max-w-3xl mx-auto mb-9 sm:mb-11">
          <SectionLabel center>Leadership &amp; Engineering Team</SectionLabel>
          <SectionHeading center className="mb-3">
            The Experts Powering Pakistan&apos;s EV Grid
          </SectionHeading>
          <p className="text-base sm:text-[17px] font-medium leading-relaxed" style={{ color: theme.textMuted }}>
            Guided by seasoned industrial directors and PEC certified electrical engineers delivering DIN/IEC-compliant fast charging corridors, e bus depots, and megawatt battery storage across Pakistan.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {GTX_LEADERSHIP_TEAM.map((member) => (
            <div
              key={member.name}
              className="gtx-card-hover rounded-3xl border overflow-hidden flex flex-col bg-white shadow-xs"
              style={{ borderColor: theme.border }}
            >
              <div className="gtx-img-wrapper relative w-full h-64 sm:h-72 bg-slate-100">
                <Image
                  src={member.image}
                  alt={`${member.name} · ${member.role}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0F172A]/85 via-[#0F172A]/35 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4">
                  <span className="inline-block text-xs font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#16A34A] text-white shadow-sm">
                    {member.department}
                  </span>
                </div>
              </div>

              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <h3 className="text-xl font-black leading-snug mb-1" style={{ color: theme.charcoal }}>
                    {member.name}
                  </h3>
                  <p className="text-sm font-bold mb-3" style={{ color: theme.primaryDark }}>
                    {member.role}
                  </p>
                  <p className="text-sm font-medium leading-relaxed" style={{ color: theme.textMuted }}>
                    {member.bio}
                  </p>
                </div>

                <div
                  className="mt-4 pt-3.5 border-t flex items-center gap-2 text-xs font-bold uppercase tracking-wider"
                  style={{ borderColor: theme.border, color: theme.charcoal }}
                >
                  <Award size={15} className="text-[#16A34A] flex-shrink-0" />
                  <span>{member.credentials}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {showDisciplines && (
          <div className="mt-10 pt-10 border-t" style={{ borderColor: theme.border }}>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs sm:text-[13px] font-black uppercase tracking-[0.16em] text-[#16A34A] mb-1">
                  100+ Field &amp; Systems Personnel
                </p>
                <h3 className="text-xl sm:text-2xl font-extrabold uppercase" style={{ color: theme.charcoal }}>
                  Specialized Technical Divisions
                </h3>
              </div>
              <Link
                href="/group-companies/GTX/contact"
                className="gtx-link-arrow inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#16A34A]"
              >
                <span>Speak With Our Engineers</span>
                <ChevronRight size={16} />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {ENGINEERING_DISCIPLINES.map((disc) => {
                const Icon = disc.icon;
                return (
                  <div
                    key={disc.title}
                    className="rounded-2xl border p-5 bg-white shadow-xs"
                    style={{ borderColor: theme.border }}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center"
                        style={{ backgroundColor: `${theme.primary}14` }}
                      >
                        <Icon size={21} style={{ color: theme.primary }} />
                      </div>
                      <span className="text-xs font-extrabold px-2.5 py-1 rounded-full bg-emerald-50 text-[#15803D]">
                        {disc.count}
                      </span>
                    </div>
                    <h4 className="text-base font-extrabold mb-1.5" style={{ color: theme.charcoal }}>
                      {disc.title}
                    </h4>
                    <p className="text-sm font-medium leading-relaxed" style={{ color: theme.textMuted }}>
                      {disc.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

// ─── Reusable Navbar ────────────────────────────────────────────────
export function GTXNavbar() {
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
    if (href === "/group-companies/GTX") {
      return pathname === "/group-companies/GTX" || pathname === "/group-companies/GTX/";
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
      <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/group-companies/GTX" className="flex items-center gap-3 select-none group">
          <div className="relative w-12 h-12 sm:w-14 sm:h-14 lg:w-15 lg:h-15 flex items-center justify-center flex-shrink-0">
            <Image
              src="/logos/18.png"
              alt="GTX Logo"
              width={80}
              height={80}
              className="object-contain w-full h-full group-hover:scale-105 transition-transform duration-300"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span
              className="text-base sm:text-lg lg:text-xl font-black tracking-tight leading-none uppercase"
              style={{ color: theme.charcoal }}
            >
              GTX
            </span>
            <span
              className="text-[11px] sm:text-xs font-bold tracking-[0.14em] uppercase mt-1"
              style={{ color: theme.primaryDark }}
            >
              German Technology Xpert
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-7">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.label}
                href={link.href}
                className="text-[15px] xl:text-[16px] font-bold tracking-wide uppercase transition-all duration-200 relative py-1.5 px-0.5 hover:text-[#16A34A] cursor-pointer whitespace-nowrap"
                style={{
                  color: active ? theme.primary : theme.charcoal,
                }}
              >
                {link.label}
                {active && (
                  <span
                    className="absolute bottom-0 left-0 w-full h-[2.5px] rounded-full"
                    style={{ backgroundColor: theme.primary }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Portal Icon & Mobile Menu Toggle */}
        <div className="flex items-center gap-2 sm:gap-3">
          <RoysonsPortalButton />
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-lg border transition-colors bg-white cursor-pointer"
            style={{ borderColor: theme.border, color: theme.charcoal }}
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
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
                className="block text-[15px] font-bold tracking-wide uppercase py-2.5 px-3 rounded-lg transition-colors"
                style={{
                  backgroundColor: active ? `${theme.primary}12` : "transparent",
                  color: active ? theme.primary : theme.charcoal,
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
export function GTXFooter() {
  return (
    <footer
      className="border-t bg-white pt-12 pb-8"
      style={{
        borderColor: theme.border,
        backgroundColor: theme.white,
      }}
    >
      <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b"
          style={{ borderColor: theme.border }}
        >
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/group-companies/GTX" className="flex items-center gap-3.5 mb-4 select-none">
              <div
                className="w-14 h-14 rounded-xl bg-slate-50 p-1.5 border shadow-xs flex items-center justify-center flex-shrink-0"
                style={{ borderColor: theme.border }}
              >
                <Image
                  src="/logos/18.png"
                  alt="GTX Logo"
                  width={56}
                  height={56}
                  className="object-contain w-full h-full"
                />
              </div>
              <div>
                <p className="text-lg font-black uppercase tracking-wider leading-tight" style={{ color: theme.charcoal }}>
                  GTX
                </p>
                <p className="text-xs font-bold tracking-[0.14em] uppercase mt-0.5" style={{ color: theme.primaryDark }}>
                  German Technology Xpert (Pvt) Ltd
                </p>
              </div>
            </Link>

            <p className="text-sm sm:text-[15px] font-medium leading-relaxed mb-5" style={{ color: theme.textMuted }}>
              Engineering Pakistan&apos;s electric mobility backbone with 60kW to 360kW CCS2 &amp; GB/T fast chargers, e bus depots, LFP battery storage (BESS), and solar microgrids aligned with NEV Policy 2025 to 2030.
            </p>

            <div className="flex flex-wrap items-center gap-2.5">
              <div
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-bold bg-slate-50"
                style={{ borderColor: theme.border, color: theme.charcoal }}
              >
                <ShieldCheck size={15} style={{ color: theme.primary }} />
                <span>DIN / IEC Certified</span>
              </div>
              <div
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-bold bg-slate-50"
                style={{ borderColor: theme.border, color: theme.charcoal }}
              >
                <BatteryCharging size={15} style={{ color: theme.primary }} />
                <span>CCS2 &amp; GB/T Ready</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-black uppercase tracking-wider mb-4" style={{ color: theme.charcoal }}>
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm font-semibold">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="hover:underline transition-colors hover:text-[#16A34A] flex items-center gap-1.5"
                    style={{ color: theme.textMuted }}
                  >
                    <ChevronRight size={14} style={{ color: theme.primary }} />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* EV Capabilities */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-black uppercase tracking-wider mb-4" style={{ color: theme.charcoal }}>
              EV Solutions
            </h4>
            <ul className="space-y-2.5 text-sm font-semibold">
              {FOOTER_SERVICES.map((s) => (
                <li key={s.label}>
                  <Link
                    href={s.href}
                    className="hover:underline transition-colors hover:text-[#16A34A] flex items-start gap-1.5"
                    style={{ color: theme.textMuted }}
                  >
                    <ChevronRight size={14} className="mt-1 flex-shrink-0" style={{ color: theme.primary }} />
                    <span>{s.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Coordinates */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-black uppercase tracking-wider mb-4" style={{ color: theme.charcoal }}>
              EV Engineering Desk
            </h4>
            <div className="space-y-3 text-sm font-medium" style={{ color: theme.textMuted }}>
              <div className="flex items-start gap-2.5">
                <MapPin size={18} className="flex-shrink-0 mt-0.5" style={{ color: theme.primary }} />
                <span>First Floor, Rehman Centre-2, Service Lane Ring Road, Near ASK-11 Gate #3, Lahore.</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={18} className="flex-shrink-0" style={{ color: theme.primary }} />
                <a href="tel:00924238924737" className="hover:underline font-bold" style={{ color: theme.charcoal }}>
                  0092-42-38924737 / 0092-321-8431665
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail size={18} className="flex-shrink-0" style={{ color: theme.primary }} />
                <a href="mailto:info@roysons.org" className="hover:underline">
                  info@roysons.org
                </a>
              </div>
            </div>

            <div
              className="mt-5 p-3.5 rounded-xl border bg-slate-50 flex items-center gap-3"
              style={{ borderColor: theme.border }}
            >
              <Headphones size={24} className="flex-shrink-0" style={{ color: theme.primary }} />
              <div>
                <p className="text-xs sm:text-[13px] font-extrabold uppercase" style={{ color: theme.charcoal }}>
                  24/7 EV Grid NOC Support
                </p>
                <p className="text-xs font-medium" style={{ color: theme.textMuted }}>
                  Direct OCPP telemetry &amp; dispatch hotline
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright Sub-bar */}
        <div
          className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm font-medium"
          style={{ color: theme.textLight }}
        >
          <p>&copy; 2026 German Technology Xpert (GTX) (Pvt) Ltd. A Roy &amp; Sons Group Company.</p>
          <div className="flex items-center gap-4">
            <Link href="/group-companies/GTX/contact" className="hover:underline hover:text-[#16A34A]">
              DISCO Grid Interconnection
            </Link>
            <span>•</span>
            <Link href="/group-companies/GTX/contact" className="hover:underline hover:text-[#16A34A]">
              NEECA &amp; IEC Safety Standards
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
