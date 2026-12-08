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
  HeartPulse,
  BriefcaseMedical,
  BadgeCheck,
} from "lucide-react";

export const theme = {
  navy: "#0A2540",
  navyCard: "#123357",
  royalBlue: "#1A4FA0",
  royalBlueDark: "#0E3570",
  teal: "#0D7C85",
  tealBright: "#2DD4BF",
  skyBlue: "#2B8DD6",
  cyan: "#38BDF8",
  charcoal: "#1E2A3A",
  charcoalDark: "#0F172A",
  white: "#FFFFFF",
  bgLight: "#F4F8FD",
  bgOffWhite: "#F4F8FD",
  border: "#D2E4F5",
  borderLight: "#E2E8F0",
  textMuted: "#3B4C63",
  textLight: "#52657E",
};

export const NAV_LINKS = [
  { label: "Home", href: "/group-companies/pak-janitorial" },
  { label: "About Us", href: "/group-companies/pak-janitorial/about" },
  { label: "Services", href: "/group-companies/pak-janitorial/services" },
  { label: "Solutions", href: "/group-companies/pak-janitorial/solutions" },
  { label: "Projects", href: "/group-companies/pak-janitorial/projects" },
  { label: "Sustainability", href: "/group-companies/pak-janitorial/sustainability" },
  { label: "Contact", href: "/group-companies/pak-janitorial/contact" },
];

export const FOOTER_SERVICES = [
  { label: "Modular Operation Theatres & Hospital Engineering", href: "/group-companies/pak-janitorial/services#hospital-engineering" },
  { label: "ISO 14644 & cGMP Pharmaceutical Clean Rooms", href: "/group-companies/pak-janitorial/services#clean-room-systems" },
  { label: "Medical Gas Pipeline Systems (MGPS) HTM 02 to 01", href: "/group-companies/pak-janitorial/services#medical-gas-pipeline" },
  { label: "Hospital HVAC, Laminar Flow & HEPA Filtration", href: "/group-companies/pak-janitorial/services#hvac-engineering" },
  { label: "Turnkey Hospital Infrastructure & Biomedical MEP", href: "/group-companies/pak-janitorial/services#turnkey-projects" },
  { label: "Surgical Pendants, OT Lamps & ICU Equipment", href: "/group-companies/pak-janitorial/services#equipment-installation" },
];

export const PAK_MEDICAL_LEADERSHIP = [
  {
    name: "Ijaz Naseer",
    role: "Chairman & Chief Executive Officer",
    badge: "Founder · ROYSONS Group",
    credentials: "25+ Years Healthcare Infrastructure Vision",
    bio: "Founder of ROYSONS Pvt. Ltd., directing strategic public sector hospital EPC alliances, tertiary healthcare expansion, and international OEM medical partnerships across Pakistan.",
    image: "/national-agricultural/team-ijaz-naseer.jpg",
  },
  {
    name: "Hesham Sultan Ijaz",
    role: "Executive Director, Healthcare EPC & Growth",
    badge: "Board of Directors",
    credentials: "Turnkey Hospital & Cleanroom Delivery",
    bio: "Leading modular surgical theatre rollouts, ISO 14644 pharmaceutical cleanroom contracts, and nationwide hospital engineering operations across Lahore, Islamabad, and Karachi.",
    image: "/national-agricultural/team-hesham-sultan.jpg",
  },
  {
    name: "Engr. Tariq Mahmood",
    role: "Director of Hospital MEP, HVAC & Clean Rooms",
    badge: "Principal Cleanroom Lead",
    credentials: "ISO 14644 & WHO cGMP Validation Lead",
    bio: "Directing laminar airflow engineering, positive/negative pressure isolation cascades, AHU heat recovery design, and DOP/PAO HEPA certification across 150+ hospital facilities.",
    image: "/team/project_engineer.jpg",
  },
  {
    name: "Dr. Bilal Qureshi",
    role: "Head of Biomedical Systems & MGPS Validation",
    badge: "HTM 02 to 01 Specialist",
    credentials: "HTM 02 to 01 & NFPA 99 Certified Engineer",
    bio: "Overseeing fail safe cryogenic oxygen networks, isolated surgical power systems, articulated ICU pendants, and 24/7 preventive biomedical maintenance across critical care wards.",
    image: "/team/medical_equipment.jpg",
  },
];

export function SectionLabel({ children, center, dark = false }) {
  return (
    <div
      className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-[12.5px] sm:text-[13px] font-extrabold uppercase tracking-[0.16em] mb-3.5 ${
        center ? "mx-auto" : ""
      }`}
      style={{
        backgroundColor: dark ? "rgba(56, 189, 248, 0.14)" : "#F4F8FD",
        borderColor: dark ? "rgba(56, 189, 248, 0.38)" : theme.border,
        color: dark ? theme.cyan : theme.royalBlue,
      }}
    >
      <HeartPulse size={15} style={{ color: dark ? theme.tealBright : theme.teal }} />
      <span>{children}</span>
    </div>
  );
}

export function SectionHeading({ children, className = "", center, dark = false }) {
  return (
    <h2
      className={`text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight uppercase leading-[1.14] ${
        center ? "text-center" : ""
      } ${className}`}
      style={{ color: dark ? "#FFFFFF" : theme.navy }}
    >
      {children}
    </h2>
  );
}

export function AnimatedCounter({ targetValue, duration = 1500 }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const hasAnimated = useRef(false);

  const rawStr = String(targetValue);
  const numericTarget = parseFloat(rawStr.replace(/[^0-9.]/g, "")) || 0;
  const hasDecimal = rawStr.includes(".");
  const suffix = rawStr.replace(/[0-9.]/g, "");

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
            const currentVal = easeProgress * numericTarget;
            setCount(hasDecimal ? Number(currentVal.toFixed(1)) : Math.floor(currentVal));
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
  }, [numericTarget, hasDecimal, duration]);

  return (
    <span ref={elementRef} className="font-black text-3xl sm:text-4xl tracking-tight leading-none">
      {count}
      {suffix}
    </span>
  );
}

// ─── Shared Executive Leadership & Biomedical Engineering Team Section (Home & About) ──
export function PakMedicalLeadershipSection({
  eyebrow = "Leadership & Biomedical Council",
  title = "Healthcare Engineering Leadership Team",
  subtitle = "Led by ROYSONS Group executives, certified ISO 14644 cleanroom architects, and HTM 02 to 01 biomedical specialists delivering Pakistan's premier clinical infrastructure.",
  showProfileLink = false,
}) {
  return (
    <section
      id="leadership-team"
      className="py-10 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8 border-b relative overflow-hidden"
      style={{
        backgroundColor: theme.navy,
        borderColor: "rgba(255,255,255,0.1)",
        color: "#FFFFFF",
      }}
    >
      <div className="mx-auto max-w-screen-xl relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-9">
          <div className="max-w-2xl">
            <SectionLabel dark>{eyebrow}</SectionLabel>
            <SectionHeading dark className="mb-3">
              {title}
            </SectionHeading>
            <p className="text-[15.5px] sm:text-[16.5px] font-medium leading-relaxed text-[#D8E7F6]">
              {subtitle}
            </p>
          </div>

          {showProfileLink && (
            <Link
              href="/group-companies/pak-janitorial/about#leadership-team"
              className="inline-flex items-center gap-2 text-[15px] font-extrabold uppercase tracking-wider shrink-0 transition-all hover:gap-3 cursor-pointer"
              style={{ color: theme.cyan }}
            >
              <span>Full Engineering Profile</span>
              <ArrowRight size={17} />
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {PAK_MEDICAL_LEADERSHIP.map((member) => (
            <div
              key={member.name}
              className="pakmed-card-hover rounded-3xl overflow-hidden flex flex-col justify-between border shadow-lg group"
              style={{
                backgroundColor: theme.navyCard,
                borderColor: "rgba(56, 189, 248, 0.24)",
              }}
            >
              <div>
                {/* Portrait */}
                <div className="relative w-full h-72 bg-[#071B30] overflow-hidden">
                  <Image
                    src={member.image}
                    alt={`${member.name} - ${member.role}`}
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540] via-transparent to-transparent" />
                  <div className="absolute top-3.5 left-3.5">
                    <span
                      className="inline-flex items-center gap-1.5 text-[12px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm"
                      style={{
                        backgroundColor: "rgba(10, 37, 64, 0.9)",
                        color: theme.cyan,
                        border: "1px solid rgba(56, 189, 248, 0.45)",
                      }}
                    >
                      <Award size={13} />
                      <span>{member.badge}</span>
                    </span>
                  </div>
                </div>

                {/* Member Info */}
                <div className="p-5 sm:p-6">
                  <h3 className="text-[20px] font-black text-white leading-snug mb-1">
                    {member.name}
                  </h3>
                  <p
                    className="text-[14px] font-bold uppercase tracking-wide mb-3"
                    style={{ color: theme.tealBright }}
                  >
                    {member.role}
                  </p>
                  <p className="text-[14.5px] sm:text-[15px] font-medium leading-relaxed text-[#DCEAF8]">
                    {member.bio}
                  </p>
                </div>
              </div>

              {/* Credentials Footer */}
              <div
                className="px-5 sm:px-6 py-4 border-t flex items-center gap-2 text-[13px] font-bold"
                style={{
                  borderColor: "rgba(255,255,255,0.12)",
                  color: "#BAE6FD",
                }}
              >
                <BadgeCheck size={16} style={{ color: theme.tealBright }} className="shrink-0" />
                <span>{member.credentials}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Crisp Corporate Navbar ─────────────────────────────────────────
export function PakMedicalNavbar() {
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
    if (href === "/group-companies/pak-janitorial") {
      return pathname === "/group-companies/pak-janitorial" || pathname === "/group-companies/pak-janitorial/";
    }
    return pathname.startsWith(href);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 w-full ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-md border-b border-[#D2E4F5] py-2"
          : "bg-white border-b border-[#D2E4F5] py-2.5"
      }`}
    >
      <div className="mx-auto max-w-screen-2xl w-full px-3 sm:px-5 lg:px-6 xl:px-8 flex items-center justify-between gap-3">
        {/* Brand Logo & Title */}
        <Link href="/group-companies/pak-janitorial" className="flex items-center gap-2.5 sm:gap-3 select-none group flex-shrink-0">
          <div className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-white border border-[#D2E4F5] p-1.5 flex items-center justify-center flex-shrink-0 shadow-xs group-hover:scale-105 transition-transform duration-200">
            <Image
              src="/logos/20.png"
              alt="Pakistan Medical Supplies Logo"
              width={48}
              height={48}
              className="object-contain w-full h-full"
              priority
            />
          </div>
          <div className="flex flex-col shrink-0">
            <span className="text-[16.5px] sm:text-[18.5px] font-black tracking-tight leading-none uppercase text-[#0A2540] whitespace-nowrap">
              Pak Medical Supplies
            </span>
            <span className="text-[11.5px] sm:text-[12px] font-extrabold tracking-[0.12em] uppercase mt-1 text-[#0D7C85] whitespace-nowrap">
              Hospital Engineering &amp; Clean Rooms
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-3.5 xl:gap-5 2xl:gap-6">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.label}
                href={link.href}
                className={`text-[14px] xl:text-[15px] font-bold tracking-wide uppercase transition-all duration-200 relative py-1.5 hover:text-[#1A4FA0] cursor-pointer whitespace-nowrap ${
                  active ? "text-[#1A4FA0]" : "text-[#0A2540]"
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute bottom-0 left-0 w-full h-[2.5px] bg-[#1A4FA0] rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Portal, CTA & Mobile Hamburger Toggle */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <RoysonsPortalButton />
          <Link
            href="/group-companies/pak-janitorial/contact"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 xl:px-4.5 xl:py-2.5 rounded-xl text-[13.5px] font-extrabold uppercase tracking-wider text-white bg-[#1A4FA0] hover:bg-[#0E3570] shadow-xs transition-all cursor-pointer whitespace-nowrap"
          >
            <span>Consult Desk</span>
            <ArrowRight size={15} />
          </Link>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-lg border border-[#D2E4F5] text-[#0A2540] hover:text-[#1A4FA0] hover:bg-[#F4F8FD] transition-colors cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#D2E4F5] bg-white shadow-xl px-5 py-4 space-y-2 mt-2">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block text-[15.5px] font-bold uppercase tracking-wide py-2.5 px-3.5 rounded-lg transition-colors ${
                  active
                    ? "bg-[#1A4FA0]/10 text-[#1A4FA0]"
                    : "text-[#0A2540] hover:bg-[#F4F8FD] hover:text-[#1A4FA0]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="pt-2">
            <Link
              href="/group-companies/pak-janitorial/contact"
              onClick={() => setMobileOpen(false)}
              className="w-full py-3 rounded-xl text-[14.5px] font-extrabold uppercase tracking-wider text-white bg-[#1A4FA0] flex items-center justify-center gap-2"
            >
              <span>Consult Bio Engineer</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

// ─── Reusable Executive Medical Navy Footer ─────────────────────────
export function PakMedicalFooter() {
  return (
    <footer
      className="border-t pt-12 pb-8"
      style={{
        backgroundColor: theme.navy,
        borderColor: "rgba(56, 189, 248, 0.25)",
        color: "#FFFFFF",
      }}
    >
      <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b"
          style={{ borderColor: "rgba(255,255,255,0.14)" }}
        >
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/group-companies/pak-janitorial" className="inline-flex items-center gap-3.5 mb-5 select-none">
              <div className="w-14 h-14 rounded-2xl bg-white p-2 border-2 border-white/40 shadow-lg flex items-center justify-center flex-shrink-0">
                <Image
                  src="/logos/20.png"
                  alt="Pakistan Medical Supplies Logo"
                  width={52}
                  height={52}
                  className="object-contain w-full h-full"
                />
              </div>
              <div>
                <p className="text-[18.5px] font-black uppercase tracking-wider leading-tight text-white">
                  Pakistan Medical Supplies
                </p>
                <p className="text-[12px] font-extrabold tracking-[0.14em] uppercase mt-0.5" style={{ color: theme.tealBright }}>
                  Hospital Engineering &amp; Clean Rooms
                </p>
              </div>
            </Link>

            <p className="text-[14.5px] sm:text-[15px] font-medium leading-relaxed mb-5 text-[#D8E7F6]">
              Pioneering turnkey hospital infrastructure, modular operation theatres (MOT), ISO Class 4 to 8 clean rooms, medical gas pipeline systems (MGPS), and pharmaceutical cGMP facilities across Pakistan.
            </p>

            <div className="flex flex-wrap items-center gap-2.5">
              <div
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-[12.5px] font-bold"
                style={{
                  backgroundColor: "rgba(255,255,255,0.08)",
                  borderColor: "rgba(56, 189, 248, 0.35)",
                  color: "#FFFFFF",
                }}
              >
                <ShieldCheck size={15} style={{ color: theme.tealBright }} />
                <span>ISO 14644 &amp; HTM 02 to 01</span>
              </div>
              <div
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-[12.5px] font-bold"
                style={{
                  backgroundColor: "rgba(255,255,255,0.08)",
                  borderColor: "rgba(56, 189, 248, 0.35)",
                  color: "#FFFFFF",
                }}
              >
                <BriefcaseMedical size={15} style={{ color: theme.cyan }} />
                <span>150+ Hospital Facilities</span>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h4 className="text-[13.5px] font-black uppercase tracking-widest mb-4" style={{ color: theme.cyan }}>
              Navigation
            </h4>
            <ul className="space-y-2.5 text-[14.5px] font-semibold">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[#E2EEF9] hover:text-[#38BDF8] transition-colors flex items-center gap-1.5"
                  >
                    <ChevronRight size={14} style={{ color: theme.tealBright }} />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Healthcare Engineering Divisions */}
          <div className="lg:col-span-3">
            <h4 className="text-[13.5px] font-black uppercase tracking-widest mb-4" style={{ color: theme.cyan }}>
              Medical Divisions
            </h4>
            <ul className="space-y-2.5 text-[14.5px] font-semibold">
              {FOOTER_SERVICES.map((s) => (
                <li key={s.label}>
                  <Link
                    href={s.href}
                    className="text-[#E2EEF9] hover:text-[#38BDF8] transition-colors flex items-center gap-1.5"
                  >
                    <ChevronRight size={14} style={{ color: theme.tealBright }} className="shrink-0" />
                    <span>{s.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Coordinates */}
          <div className="lg:col-span-3">
            <h4 className="text-[13.5px] font-black uppercase tracking-widest mb-4" style={{ color: theme.cyan }}>
              Hospital Engineering Desk
            </h4>
            <div className="space-y-3 text-[14.5px] font-medium text-[#E2EEF9]">
              <div className="flex items-start gap-2.5">
                <MapPin size={18} className="flex-shrink-0 mt-0.5" style={{ color: theme.cyan }} />
                <span>First Floor, Rehman Centre-2, Service Lane Ring Road, Near ASK-11 Gate #3, Lahore.</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={18} className="flex-shrink-0" style={{ color: theme.cyan }} />
                <a href="tel:00924238924737" className="hover:underline font-bold text-white">
                  0092-42-38924737 / 0092-321-8431665
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail size={18} className="flex-shrink-0" style={{ color: theme.cyan }} />
                <a href="mailto:info@roysons.org" className="hover:underline text-white">
                  info@roysons.org
                </a>
              </div>
            </div>

            <div
              className="mt-5 p-4 rounded-2xl border flex items-center gap-3"
              style={{
                backgroundColor: theme.navyCard,
                borderColor: "rgba(56, 189, 248, 0.3)",
              }}
            >
              <Headphones size={24} style={{ color: theme.tealBright }} className="shrink-0" />
              <div>
                <p className="text-[13.5px] font-extrabold uppercase text-white">24/7 Medical Gas &amp; HVAC Support</p>
                <p className="text-[13px] font-medium text-[#D8E7F6]">Critical care facility emergency response</p>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright Sub-bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[14px] font-medium text-[#C5DBEF]">
          <p>&copy; 2026 Pakistan Medical Supplies (Pvt) Ltd. A Roy &amp; Sons Group Company.</p>
          <div className="flex items-center gap-4">
            <Link href="/group-companies/pak-janitorial/contact" className="hover:underline text-[#E2EEF9] hover:text-[#38BDF8]">
              HTM 02 to 01 MGPS Compliance
            </Link>
            <span>•</span>
            <Link href="/group-companies/pak-janitorial/contact" className="hover:underline text-[#E2EEF9] hover:text-[#38BDF8]">
              ISO 14644 Cleanroom Protocol
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
