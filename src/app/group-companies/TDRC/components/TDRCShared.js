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
  ChevronRight,
  Leaf,
  MessageCircle,
} from "lucide-react";

export const theme = {
  primary: "#2E9E54",
  primaryDark: "#1F7A3E",
  primaryDeep: "#14532D",
  primaryLight: "#7BE0A0",
  ink: "#0E1F17",
  inkSoft: "#15301F",
  white: "#FFFFFF",
  bgLight: "#F5F9F6",
  border: "#D9E6DD",
  borderLight: "#E8F0EA",
  textMuted: "#3A4E42",
  textLight: "#596D61",
  gold: "#D99B26",
};

export const NAV_LINKS = [
  { label: "Home", href: "/group-companies/TDRC" },
  { label: "About Us", href: "/group-companies/TDRC/about" },
  { label: "Research & Services", href: "/group-companies/TDRC/services" },
  { label: "Programs & Projects", href: "/group-companies/TDRC/programs" },
  { label: "Publications", href: "/group-companies/TDRC/publications" },
  { label: "Sustainability", href: "/group-companies/TDRC/sustainability" },
  { label: "Contact", href: "/group-companies/TDRC/contact" },
];

export const FOOTER_SERVICES = [
  {
    label: "Applied Scientific & Ecological Research",
    href: "/group-companies/TDRC/services#applied-research",
  },
  {
    label: "Environmental Impact Assessments (EIA & IEE)",
    href: "/group-companies/TDRC/services#environmental-studies",
  },
  {
    label: "Climate Adaptation & Desert Greening",
    href: "/group-companies/TDRC/services#sustainable-development",
  },
  {
    label: "Policy Analysis & Governance Frameworks",
    href: "/group-companies/TDRC/services#policy-research",
  },
  {
    label: "Community Livelihood & Rural Development",
    href: "/group-companies/TDRC/services#social-programs",
  },
  {
    label: "GIS, Remote Sensing & Technical Training",
    href: "/group-companies/TDRC/services#capacity-building",
  },
];

export function SectionLabel({ children, center }) {
  return (
    <div
      className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-[13px] sm:text-[13.5px] font-extrabold uppercase tracking-[0.14em] mb-3 bg-[#F5F9F6] ${
        center ? "mx-auto" : ""
      }`}
      style={{ borderColor: theme.border, color: theme.primaryDark }}
    >
      <Leaf size={15} style={{ color: theme.primary }} className="shrink-0" />
      <span>{children}</span>
    </div>
  );
}

export function SectionHeading({ children, className = "", center }) {
  return (
    <h2
      className={`text-[26px] sm:text-[32px] lg:text-[38px] font-black tracking-tight leading-[1.18] uppercase ${
        center ? "text-center" : ""
      } ${className}`}
      style={{ color: theme.ink }}
    >
      {children}
    </h2>
  );
}

export function AnimatedCounter({ targetValue, duration = 1500 }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const hasAnimated = useRef(false);

  const numericTarget =
    parseInt(String(targetValue).replace(/[^0-9]/g, ""), 10) || 0;
  const suffix = String(targetValue).replace(/[0-9]/g, "");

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
            const easeProgress = 1 - Math.pow(1 - progress, 3);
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

    observer.observe(el);
    return () => observer.unobserve(el);
  }, [numericTarget, duration]);

  return (
    <span
      ref={elementRef}
      className="font-black text-[30px] sm:text-[36px] lg:text-[40px] tracking-tight leading-none"
    >
      {count}
      {suffix}
    </span>
  );
}

// ─── Reusable Executive Forest-Emerald CTA Banner ───────────────────
export function TDRCCTABanner({
  eyebrow = "NEED SCIENTIFIC CONSULTATION OR ENVIRONMENTAL SURVEY?",
  title = "Consult Our Senior Research Directorate",
  description = "Connect with our certified scientists to review project scopes, field survey protocols, and statutory EPA clearance timelines.",
  primaryLabel = "Request Consultation",
  primaryHref = "/group-companies/TDRC/contact",
  bgClass = "bg-white",
}) {
  return (
    <section className={`py-10 sm:py-12 px-4 sm:px-6 lg:px-8 ${bgClass}`}>
      <div className="mx-auto max-w-screen-xl">
        <div
          className="rounded-3xl p-7 sm:p-10 lg:p-12 flex flex-col lg:flex-row gap-7 items-center justify-between shadow-xl text-white relative overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, #0E1F17 0%, #153826 55%, #1F5C38 100%)",
          }}
        >
          {/* Decorative Soft Glow */}
          <div className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[#2E9E54]/20 blur-3xl" />

          <div className="relative z-10 max-w-2xl">
            <span className="text-[13px] sm:text-[14px] font-extrabold uppercase tracking-[0.16em] text-[#7BE0A0] block mb-2">
              {eyebrow}
            </span>
            <h2 className="text-[26px] sm:text-[32px] lg:text-[36px] font-black leading-tight text-white mb-2.5">
              {title}
            </h2>
            <p className="text-[15.5px] sm:text-[16.5px] font-normal leading-relaxed text-emerald-50/90">
              {description}
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap gap-3.5 shrink-0 w-full lg:w-auto">
            <Link
              href={primaryHref}
              className="tdrc-btn flex-1 lg:flex-none justify-center px-6 py-3.5 rounded-xl text-[15px] font-bold text-[#0E1F17] bg-[#7BE0A0] hover:bg-[#92EBB2] flex items-center gap-2 transition-all duration-200 shadow-lg cursor-pointer"
            >
              <span>{primaryLabel}</span>
              <ArrowRight size={17} />
            </Link>
            <a
              href="tel:00924238924737"
              className="tdrc-btn flex-1 lg:flex-none justify-center px-6 py-3.5 rounded-xl text-[15px] font-bold border border-white/35 text-white hover:bg-white/10 flex items-center gap-2 transition-all duration-200 cursor-pointer"
            >
              <Phone size={16} />
              <span>0092-42-38924737</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Reusable Sticky Navbar ─────────────────────────────────────────
export function TDRCNavbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 15);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (href) => {
    if (!pathname) return false;
    if (href === "/group-companies/TDRC") {
      return (
        pathname === "/group-companies/TDRC" ||
        pathname === "/group-companies/TDRC/"
      );
    }
    return pathname.startsWith(href);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 w-full bg-white/95 backdrop-blur-md h-[70px] lg:h-[76px] flex items-center border-b ${
        scrolled
          ? "shadow-[0_4px_18px_rgba(14,31,23,0.07)] border-[#D9E6DD]"
          : "border-[#E8F0EA]"
      }`}
    >
      <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8 w-full flex items-center justify-between gap-3">
        {/* Brand Logo */}
        <Link
          href="/group-companies/TDRC"
          className="flex items-center gap-2.5 sm:gap-3 select-none group shrink-0"
        >
          <div className="relative h-11 w-11 sm:h-12 sm:w-12 flex items-center justify-center shrink-0">
            <Image
              src="/logos/23.png"
              alt="TDRC Logo"
              width={48}
              height={48}
              className="object-contain h-11 sm:h-12 w-auto group-hover:scale-105 transition-transform duration-300"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span
              className="text-[18px] lg:text-[19px] font-black tracking-tight leading-none uppercase whitespace-nowrap"
              style={{ color: theme.ink }}
            >
              TDRC
            </span>
            <span
              className="text-[11.5px] sm:text-[12px] font-bold tracking-wider uppercase mt-0.5 whitespace-nowrap"
              style={{ color: theme.primaryDark }}
            >
              Thal Development &amp; Research Centre
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav
          aria-label="TDRC Navigation"
          className="hidden lg:flex items-center gap-3.5 xl:gap-5 2xl:gap-6 shrink"
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.label}
                href={link.href}
                className="text-[15px] xl:text-[16px] font-bold tracking-normal transition-colors duration-200 relative py-1.5 px-0.5 hover:text-[#1F7A3E] cursor-pointer whitespace-nowrap"
                style={{
                  color: active ? theme.primaryDark : theme.ink,
                }}
              >
                {link.label}
                {active && (
                  <span
                    className="absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full"
                    style={{ backgroundColor: theme.primary }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Portal & Mobile Toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <RoysonsPortalButton />
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-lg border transition-colors bg-white hover:bg-[#F5F9F6] cursor-pointer"
            style={{ borderColor: theme.border, color: theme.ink }}
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="lg:hidden absolute top-full left-0 w-full border-t px-5 py-4 space-y-1.5 bg-white shadow-xl"
          style={{ borderColor: theme.border }}
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block text-[16px] font-bold tracking-wide uppercase py-2.5 px-3.5 rounded-xl transition-colors"
                style={{
                  backgroundColor: active ? `${theme.primary}15` : "transparent",
                  color: active ? theme.primaryDark : theme.ink,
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
export function TDRCFooter() {
  return (
    <footer
      className="border-t bg-[#F5F9F6] pt-12 pb-8"
      style={{ borderColor: theme.border }}
    >
      <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b"
          style={{ borderColor: theme.border }}
        >
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              href="/group-companies/TDRC"
              className="flex items-center gap-3.5 mb-4 select-none"
            >
              <div
                className="w-14 h-14 rounded-2xl bg-white p-2 border shadow-xs flex items-center justify-center shrink-0"
                style={{ borderColor: theme.border }}
              >
                <Image
                  src="/logos/23.png"
                  alt="TDRC Logo"
                  width={48}
                  height={48}
                  className="object-contain w-full h-full"
                />
              </div>
              <div>
                <p
                  className="text-[19px] font-black uppercase tracking-wider leading-tight"
                  style={{ color: theme.ink }}
                >
                  TDRC
                </p>
                <p
                  className="text-[12.5px] font-bold tracking-[0.14em] uppercase mt-0.5"
                  style={{ color: theme.primaryDark }}
                >
                  Thal Development &amp; Research Centre
                </p>
              </div>
            </Link>

            <p
              className="text-[15px] font-medium leading-relaxed mb-5"
              style={{ color: theme.textMuted }}
            >
              Advancing applied scientific research, statutory environmental
              impact studies, climate adaptation programs, aquifer hydrology,
              and sustainable rural empowerment across Pakistan.
            </p>

            <div className="flex flex-wrap items-center gap-2.5">
              <div
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-[13px] font-bold bg-white"
                style={{ borderColor: theme.border, color: theme.ink }}
              >
                <ShieldCheck size={15} style={{ color: theme.primary }} />
                <span>Certified EIA Authority</span>
              </div>
              <div
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-[13px] font-bold bg-white"
                style={{ borderColor: theme.border, color: theme.ink }}
              >
                <Leaf size={15} style={{ color: theme.primary }} />
                <span>600+ Projects</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4
              className="text-[14px] font-black uppercase tracking-widest mb-4"
              style={{ color: theme.ink }}
            >
              Navigation
            </h4>
            <ul className="space-y-2.5 text-[15px] font-semibold">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="hover:underline transition-colors hover:text-[#1F7A3E] flex items-center gap-1.5"
                    style={{ color: theme.textMuted }}
                  >
                    <ChevronRight
                      size={14}
                      style={{ color: theme.primary }}
                      className="shrink-0"
                    />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Research Divisions */}
          <div className="lg:col-span-3">
            <h4
              className="text-[14px] font-black uppercase tracking-widest mb-4"
              style={{ color: theme.ink }}
            >
              Research Focus
            </h4>
            <ul className="space-y-2.5 text-[15px] font-semibold">
              {FOOTER_SERVICES.map((s) => (
                <li key={s.label}>
                  <Link
                    href={s.href}
                    className="hover:underline transition-colors hover:text-[#1F7A3E] flex items-start gap-1.5"
                    style={{ color: theme.textMuted }}
                  >
                    <ChevronRight
                      size={14}
                      style={{ color: theme.primary }}
                      className="shrink-0 mt-1"
                    />
                    <span>{s.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Coordinates */}
          <div className="lg:col-span-3">
            <h4
              className="text-[14px] font-black uppercase tracking-widest mb-4"
              style={{ color: theme.ink }}
            >
              Research Secretariat
            </h4>
            <div
              className="space-y-3 text-[14.5px] font-medium"
              style={{ color: theme.textMuted }}
            >
              <div className="flex items-start gap-2.5">
                <MapPin
                  size={17}
                  className="shrink-0 mt-0.5"
                  style={{ color: theme.primaryDark }}
                />
                <span>
                  First Floor, Rehman Centre-2, Service Lane Ring Road, Near
                  ASK-11 Gate #3, Lahore.
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone
                  size={17}
                  className="shrink-0"
                  style={{ color: theme.primaryDark }}
                />
                <a
                  href="tel:00924238924737"
                  className="hover:underline font-bold"
                  style={{ color: theme.ink }}
                >
                  0092-42-38924737 / 0092-321-8431665
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <MessageCircle
                  size={17}
                  className="shrink-0"
                  style={{ color: "#25D366" }}
                />
                <a
                  href="https://wa.me/923047527498"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline font-semibold"
                  style={{ color: theme.ink }}
                >
                  WhatsApp: 0092-304-7527498
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail
                  size={17}
                  className="shrink-0"
                  style={{ color: theme.primaryDark }}
                />
                <a
                  href="mailto:info@roysons.org"
                  className="hover:underline font-semibold"
                >
                  info@roysons.org
                </a>
              </div>
            </div>

            <Link
              href="/group-companies/TDRC/contact"
              className="mt-4 p-3.5 rounded-xl border bg-white hover:border-[#2E9E54] transition-colors flex items-center gap-3"
              style={{ borderColor: theme.border }}
            >
              <Headphones
                size={24}
                style={{ color: theme.primaryDark }}
                className="shrink-0"
              />
              <div>
                <p
                  className="text-[14px] font-bold uppercase"
                  style={{ color: theme.ink }}
                >
                  Scientific Advisory Desk
                </p>
                <p
                  className="text-[13px] font-medium"
                  style={{ color: theme.textMuted }}
                >
                  Technical consultation &amp; survey booking
                </p>
              </div>
            </Link>
          </div>
        </div>

        {/* Copyright Sub-bar */}
        <div
          className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[14px] font-medium"
          style={{ color: theme.textLight }}
        >
          <p>
            &copy; {new Date().getFullYear()} Thal Development &amp; Research
            Centre (TDRC). A Roy &amp; Sons Group Company.
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="/group-companies/TDRC/contact"
              className="hover:underline hover:text-[#1F7A3E]"
            >
              Ethics &amp; Research Governance
            </Link>
            <span>&bull;</span>
            <Link
              href="/group-companies/TDRC/contact"
              className="hover:underline hover:text-[#1F7A3E]"
            >
              Data Privacy &amp; IPR
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
