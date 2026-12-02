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
  Package,
  MessageCircle,
} from "lucide-react";

export const theme = {
  navy: "#1B365D",
  navyDark: "#0F172A",
  green: "#16A34A",
  greenHover: "#15803D",
  navyLight: "#EDF2F7",
  white: "#FFFFFF",
  offWhite: "#F8FAFC",
  border: "#E2E8F0",
  textMuted: "#475569",
  textLight: "#64748B",
};

export const NAV_LINKS = [
  { label: "Home", href: "/group-companies/max-pak-corrpration" },
  { label: "About Us", href: "/group-companies/max-pak-corrpration/about" },
  { label: "Services", href: "/group-companies/max-pak-corrpration/services" },
  { label: "Products & Solutions", shortLabel: "Solutions", href: "/group-companies/max-pak-corrpration/solutions" },
  { label: "Projects", href: "/group-companies/max-pak-corrpration/projects" },
  { label: "Sustainability", href: "/group-companies/max-pak-corrpration/sustainability" },
  { label: "Contact", href: "/group-companies/max-pak-corrpration/contact" },
];

export const FOOTER_SERVICES = [
  {
    label: "Heavy Industrial Equipment & Machinery",
    href: "/group-companies/max-pak-corrpration/services#industrial-equipment",
  },
  {
    label: "Construction Materials & Structural Steel",
    href: "/group-companies/max-pak-corrpration/services#construction-materials",
  },
  {
    label: "Turnkey EPC Engineering Procurement",
    href: "/group-companies/max-pak-corrpration/services#engineering-procurement",
  },
  {
    label: "Heavy Earthmoving & Lifting Fleet",
    href: "/group-companies/max-pak-corrpration/services#heavy-machinery",
  },
  {
    label: "Warehousing, Logistics & Supply Chain",
    href: "/group-companies/max-pak-corrpration/services#supply-chain",
  },
  {
    label: "Technical Support, Commissioning & Spares",
    href: "/group-companies/max-pak-corrpration/services#technical-support",
  },
];

export function SectionLabel({ children, center }) {
  return (
    <div
      className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-[13px] sm:text-[13.5px] font-extrabold uppercase tracking-[0.14em] mb-3 bg-slate-50 ${
        center ? "mx-auto" : ""
      }`}
      style={{ borderColor: theme.border, color: theme.navy }}
    >
      <ShieldCheck size={15} style={{ color: theme.green }} />
      <span>{children}</span>
    </div>
  );
}

export function SectionHeading({ children, className = "", center }) {
  return (
    <h2
      className={`text-[26px] sm:text-[32px] lg:text-[38px] font-black tracking-tight leading-[1.15] uppercase ${
        center ? "text-center" : ""
      } ${className}`}
      style={{ color: theme.navyDark }}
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
  const numericMatch = rawStr.match(/[\d.]+/);
  const numericTarget = numericMatch ? parseFloat(numericMatch[0]) : 0;
  const hasDecimal = numericMatch ? numericMatch[0].includes(".") : false;
  const decimalPlaces = hasDecimal ? numericMatch[0].split(".")[1].length : 0;
  const prefix = rawStr.slice(0, numericMatch ? numericMatch.index : 0);
  const suffix = numericMatch
    ? rawStr.slice(numericMatch.index + numericMatch[0].length)
    : "";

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
            const current = easeProgress * numericTarget;
            setCount(hasDecimal ? Number(current.toFixed(decimalPlaces)) : Math.floor(current));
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
    if (node) observer.observe(node);

    return () => {
      if (node) observer.unobserve(node);
    };
  }, [numericTarget, duration, hasDecimal, decimalPlaces]);

  const formatted = hasDecimal
    ? count.toFixed(decimalPlaces)
    : count.toLocaleString();

  return (
    <span
      ref={elementRef}
      className="font-black text-[28px] sm:text-[34px] lg:text-[38px] tracking-tight"
    >
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

// ─── Reusable Dark-Navy Executive CTA Banner ────────────────────────
export function MaxPakCTABanner({
  eyebrow = "EPC CONTRACTORS & INDUSTRIAL BUYERS",
  title = "Initiate Your Industrial Supply Term Sheet Today",
  description = "Speak with our engineering procurement specialists to review technical specifications, EN 10204 3.1 mill test certificates, and scheduled nationwide site delivery.",
  primaryLabel = "Request Quotation",
  primaryHref = "/group-companies/max-pak-corrpration/contact",
  phone = "0092-42-38924737",
}) {
  return (
    <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="mx-auto max-w-screen-xl">
        <div
          className="rounded-3xl p-7 sm:p-10 lg:p-12 flex flex-col lg:flex-row gap-7 items-start lg:items-center justify-between shadow-xl border border-white/10"
          style={{
            background:
              "linear-gradient(135deg, #0F172A 0%, #1B365D 62%, #133B46 100%)",
          }}
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-[13px] font-extrabold uppercase tracking-[0.16em] text-[#4ADE80] mb-2.5">
              <ShieldCheck size={15} className="text-[#4ADE80]" />
              <span>{eyebrow}</span>
            </span>
            <h2 className="text-[24px] sm:text-[30px] lg:text-[34px] font-black uppercase tracking-tight leading-tight text-white mb-2.5">
              {title}
            </h2>
            <p className="text-[15.5px] sm:text-[16.5px] font-medium leading-relaxed text-slate-200">
              {description}
            </p>
          </div>

          <div className="flex flex-wrap gap-3.5 shrink-0 w-full lg:w-auto">
            <Link
              href={primaryHref}
              className="mp-btn flex-1 lg:flex-none justify-center px-6 py-3.5 rounded-xl text-[15px] font-extrabold uppercase tracking-wide text-white bg-[#16A34A] hover:bg-[#15803D] flex items-center gap-2 transition-all duration-300 shadow-lg cursor-pointer"
            >
              <span>{primaryLabel}</span>
              <ArrowRight size={16} />
            </Link>
            <a
              href={`tel:${phone.replace(/[^0-9+]/g, "")}`}
              className="mp-btn flex-1 lg:flex-none justify-center px-6 py-3.5 rounded-xl text-[15px] font-extrabold text-white border-2 border-white/30 bg-white/10 hover:bg-white/20 flex items-center gap-2 transition-all duration-300 cursor-pointer"
            >
              <Phone size={16} />
              <span>{phone}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Reusable Navbar ────────────────────────────────────────────────
export function MaxPakNavbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isActive = (href) => {
    if (!pathname) return false;
    if (href === "/group-companies/max-pak-corrpration") {
      return (
        pathname === "/group-companies/max-pak-corrpration" ||
        pathname === "/group-companies/max-pak-corrpration/"
      );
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
        <Link
          href="/group-companies/max-pak-corrpration"
          className="flex items-center gap-2.5 sm:gap-3 select-none group shrink-0 mr-2 xl:mr-4"
        >
          <div className="relative w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center shrink-0">
            <Image
              src="/logos/7.png"
              alt="Max Pak Corporation Logo"
              width={78}
              height={78}
              className="object-contain w-full h-full group-hover:scale-105 transition-transform duration-300"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span
              className="text-[17px] lg:text-[19px] font-black tracking-tight leading-none uppercase whitespace-nowrap"
              style={{ color: theme.navyDark }}
            >
              Max Pak
            </span>
            <span
              className="text-[12px] sm:text-[12.5px] font-bold tracking-wider uppercase mt-1 whitespace-nowrap"
              style={{ color: theme.green }}
            >
              Industrial Supplies &amp; Trading
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-3.5 xl:gap-5 2xl:gap-6 shrink">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.label}
                href={link.href}
                className="text-[14.5px] xl:text-[15.5px] font-bold tracking-normal uppercase transition-all duration-200 relative py-1.5 px-0.5 hover:text-[#16A34A] cursor-pointer whitespace-nowrap"
                style={{
                  color: active ? theme.green : theme.navyDark,
                }}
              >
                <span>{link.label}</span>
                {active && (
                  <span
                    className="absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full"
                    style={{ backgroundColor: theme.green }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Portal & Mobile Menu */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <RoysonsPortalButton />
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-lg border transition-colors bg-white cursor-pointer"
            style={{ borderColor: theme.border, color: theme.navyDark }}
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="lg:hidden absolute top-full left-0 w-full border-t border-b px-5 py-4 space-y-1.5 bg-white shadow-2xl z-50"
          style={{ borderColor: theme.border }}
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block text-[15.5px] font-bold tracking-wide uppercase py-2.5 px-3.5 rounded-xl transition-colors"
                style={{
                  backgroundColor: active ? `${theme.navy}12` : "transparent",
                  color: active ? theme.green : theme.navyDark,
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
export function MaxPakFooter() {
  return (
    <footer
      className="border-t bg-[#F8FAFC] pt-12 pb-8"
      style={{ borderColor: theme.border }}
    >
      <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b"
          style={{ borderColor: theme.border }}
        >
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              href="/group-companies/max-pak-corrpration"
              className="flex items-center gap-3.5 mb-4 select-none"
            >
              <div
                className="w-14 h-14 rounded-xl bg-white p-1.5 border shadow-xs flex items-center justify-center shrink-0"
                style={{ borderColor: theme.border }}
              >
                <Image
                  src="/logos/7.png"
                  alt="Max Pak Corporation Logo"
                  width={56}
                  height={56}
                  className="object-contain"
                />
              </div>
              <div>
                <p
                  className="text-[18px] font-black uppercase tracking-wide leading-tight"
                  style={{ color: theme.navyDark }}
                >
                  Max Pak Corporation
                </p>
                <p
                  className="text-[12.5px] font-bold tracking-[0.14em] uppercase mt-0.5"
                  style={{ color: theme.green }}
                >
                  Industrial Trading &amp; Supplies
                </p>
              </div>
            </Link>

            <p
              className="text-[15px] font-medium leading-relaxed mb-5"
              style={{ color: theme.textMuted }}
            >
              Powering industries with excellence. A premier industrial trading, heavy machinery, ASTM structural steel, and turnkey EPC procurement enterprise serving manufacturing and infrastructure sectors nationwide.
            </p>

            <div className="flex flex-wrap items-center gap-2.5">
              <div
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[13px] font-bold bg-white"
                style={{ borderColor: theme.border, color: theme.navyDark }}
              >
                <ShieldCheck size={15} style={{ color: theme.green }} />
                <span>ISO 9001:2015 Certified</span>
              </div>
              <div
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[13px] font-bold bg-white"
                style={{ borderColor: theme.border, color: theme.navyDark }}
              >
                <Package size={15} style={{ color: theme.navy }} />
                <span>10,000+ Products</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4
              className="text-[14px] font-black uppercase tracking-wider mb-4"
              style={{ color: theme.navyDark }}
            >
              Navigation
            </h4>
            <ul className="space-y-2.5 text-[15px] font-semibold">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="hover:underline transition-colors hover:text-[#1B365D] flex items-center gap-1.5"
                    style={{ color: theme.textMuted }}
                  >
                    <ChevronRight size={14} style={{ color: theme.green }} />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Industrial Divisions */}
          <div className="lg:col-span-3">
            <h4
              className="text-[14px] font-black uppercase tracking-wider mb-4"
              style={{ color: theme.navyDark }}
            >
              Procurement Divisions
            </h4>
            <ul className="space-y-2.5 text-[14.5px] font-semibold">
              {FOOTER_SERVICES.map((s) => (
                <li key={s.label}>
                  <Link
                    href={s.href}
                    className="hover:underline transition-colors hover:text-[#1B365D] flex items-start gap-1.5"
                    style={{ color: theme.textMuted }}
                  >
                    <ChevronRight
                      size={14}
                      className="shrink-0 mt-1"
                      style={{ color: theme.green }}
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
              className="text-[14px] font-black uppercase tracking-wider mb-4"
              style={{ color: theme.navyDark }}
            >
              Procurement Headquarters
            </h4>
            <div
              className="space-y-3 text-[14.5px] font-medium"
              style={{ color: theme.textMuted }}
            >
              <div className="flex items-start gap-2.5">
                <MapPin
                  size={17}
                  className="shrink-0 mt-0.5"
                  style={{ color: theme.navy }}
                />
                <span>
                  First Floor, Rehman Centre-2, Service Lane Ring Road, Near ASK-11 Gate #3, Lahore.
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={17} className="shrink-0" style={{ color: theme.navy }} />
                <a
                  href="tel:00924238924737"
                  className="hover:underline font-bold"
                  style={{ color: theme.navyDark }}
                >
                  0092-42-38924737
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <MessageCircle size={17} className="shrink-0 text-[#16A34A]" />
                <a
                  href="https://wa.me/923047527498"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline font-bold"
                  style={{ color: theme.navyDark }}
                >
                  0092-304-7527498 (WhatsApp)
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail size={17} className="shrink-0" style={{ color: theme.navy }} />
                <a href="mailto:info@roysons.org" className="hover:underline">
                  info@roysons.org
                </a>
              </div>
            </div>

            <div
              className="mt-4 p-3.5 rounded-xl border bg-white flex items-center gap-3 shadow-2xs"
              style={{ borderColor: theme.border }}
            >
              <Headphones size={24} className="shrink-0" style={{ color: theme.navy }} />
              <div>
                <p
                  className="text-[13.5px] font-extrabold uppercase"
                  style={{ color: theme.navyDark }}
                >
                  Industrial RFQ Desk
                </p>
                <p
                  className="text-[13px] font-medium"
                  style={{ color: theme.textMuted }}
                >
                  24/7 Turnkey procurement support
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright Sub-bar */}
        <div
          className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[14px] font-medium"
          style={{ color: theme.textLight }}
        >
          <p>&copy; 2026 Max Pak Corporation. A Roy &amp; Sons Group Company.</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/group-companies/max-pak-corrpration/contact"
              className="hover:underline hover:text-[#1B365D]"
            >
              ISO 9001:2015 Certified Supply Chain
            </Link>
            <span>&bull;</span>
            <Link
              href="/group-companies/max-pak-corrpration/solutions"
              className="hover:underline hover:text-[#1B365D]"
            >
              ASTM &amp; DIN Compliant Industrial Products
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
