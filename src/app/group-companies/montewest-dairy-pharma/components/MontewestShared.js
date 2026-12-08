"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  Download,
  ExternalLink,
  FileText,
  FlaskConical,
  Globe,
  Globe2,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Microscope,
  Phone,
  Pill,
  Printer,
  QrCode,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Stethoscope,
  Target,
  ThermometerSnowflake,
  X,
} from "lucide-react";
import MontewestLogo from "./MontewestLogo";
import { useMWLanguage } from "./MontewestThemeShell";
import {
  MW_BASE_PATH,
  MONTE_VET_PATH,
  MW_CONFIG,
  NAV_ITEMS,
  REGULATORY_DISCLAIMERS,
  getMWWhatsAppLink,
} from "../data/site-config";

const BADGE_ICON_MAP = {
  shield: ShieldCheck,
  globe: Globe2,
  award: Award,
  target: Target,
  snowflake: Snowflake,
  flask: FlaskConical,
  microscope: Microscope,
  sparkles: Sparkles,
  pill: Pill,
  book: BookOpen,
  building: Building2,
  alert: AlertTriangle,
  clipboard: ClipboardCheck,
  activity: Activity,
  check: CheckCircle2,
  thermometer: ThermometerSnowflake,
};

export function SectionBadge({ children, dark = false, icon, iconName }) {
  const Icon = icon || BADGE_ICON_MAP[iconName] || ShieldCheck;
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border ${
        dark
          ? "bg-white/10 text-[#EAF4F8] border-white/20"
          : "bg-[#EAF4F8] text-[#103B65] border-[#008D80]/25"
      }`}
    >
      <Icon size={13} className={dark ? "text-[#70B544]" : "text-[#008D80]"} />
      <span>{children}</span>
    </span>
  );
}

export function SectionTitle({ children, center = false, dark = false, className = "" }) {
  return (
    <h2
      className={`mw-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight ${
        center ? "text-center" : ""
      } ${dark ? "text-white" : "text-[#103B65]"} ${className}`}
    >
      {children}
    </h2>
  );
}

export function RegulatoryNoticeBox({ title, text, variant = "clinical" }) {
  const isAmber = variant === "warning";
  return (
    <div
      className={`rounded-2xl p-5 sm:p-6 border flex items-start gap-3.5 ${
        isAmber
          ? "bg-amber-50/90 border-amber-200 text-amber-950"
          : "bg-[#EAF4F8] border-[#103B65]/15 text-[#103B65]"
      }`}
    >
      <div
        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
          isAmber ? "bg-amber-100 text-amber-700" : "bg-[#103B65] text-white"
        }`}
      >
        <AlertTriangle size={19} />
      </div>
      <div className="space-y-1 text-sm leading-relaxed">
        <p className="mw-heading font-bold text-sm uppercase tracking-wide">
          {title || "Regulatory & Veterinary Stewardship Notice"}
        </p>
        <p className={isAmber ? "text-amber-900/90" : "text-[#334E68]"}>{text}</p>
      </div>
    </div>
  );
}

export function PageHeroBanner({
  badge,
  title,
  titleUr,
  subtitle,
  subtitleUr,
  breadcrumbs = [],
  actions = null,
}) {
  const { isUrdu } = useMWLanguage();
  return (
    <section className="mw-navy-grid text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-white/10">
      <div className="max-w-7xl mx-auto">
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-[#EAF4F8]/75">
              <li>
                <Link href={MW_BASE_PATH} className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              {breadcrumbs.map((crumb, idx) => (
                <li key={crumb.label} className="inline-flex items-center gap-1.5">
                  <ChevronRight size={13} className="text-[#70B544]" />
                  {crumb.href && idx < breadcrumbs.length - 1 ? (
                    <Link href={crumb.href} className="hover:text-white transition-colors">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-white font-bold">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className="max-w-4xl space-y-4">
          {badge && <SectionBadge dark>{badge}</SectionBadge>}
          <h1 className="mw-heading text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight leading-tight text-white">
            {isUrdu && titleUr ? <span className="mw-urdu block" dir="rtl">{titleUr}</span> : title}
          </h1>
          <p
            className={`text-base sm:text-lg text-[#EAF4F8]/90 leading-relaxed max-w-3xl ${
              isUrdu && subtitleUr ? "mw-urdu" : ""
            }`}
            dir={isUrdu && subtitleUr ? "rtl" : "ltr"}
          >
            {isUrdu && subtitleUr ? subtitleUr : subtitle}
          </p>
          {actions && <div className="pt-2 flex flex-wrap gap-3">{actions}</div>}
        </div>
      </div>
    </section>
  );
}

// Downloadable / Printable Technical Datasheet Modal
export function DatasheetModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [item, onClose]);

  if (!item) return null;

  const handleDownloadHtml = () => {
    const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${item.title} — Technical Datasheet | MONTEWEST DAIRY PHARMA</title>
<style>
  body { font-family: Inter, Arial, sans-serif; color: #103B65; margin: 36px; line-height: 1.55; }
  .header { border-bottom: 3px solid #008D80; padding-bottom: 14px; margin-bottom: 24px; display: flex; justify-content: space-between; align-items: center; }
  .brand { font-size: 20px; font-weight: 800; color: #103B65; }
  .tag { font-size: 12px; color: #008D80; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; }
  h1 { font-size: 24px; margin: 0 0 8px; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin: 18px 0; }
  .box { background: #EAF4F8; border: 1px solid #C8DEE9; border-radius: 10px; padding: 14px; }
  .box h3 { font-size: 12px; text-transform: uppercase; letter-spacing: 0.8px; color: #008D80; margin: 0 0 6px; }
  .notice { margin-top: 24px; padding: 14px; border-left: 4px solid #103B65; background: #F8FAFC; font-size: 12px; color: #334E68; }
</style>
</head>
<body>
  <div class="header">
    <div>
      <div class="brand">MONTEWEST DAIRY PHARMA</div>
      <div class="tag">Western Quality · Local Expertise · Healthier Animals</div>
    </div>
    <div style="text-align:right;font-size:12px;">
      <strong>Technical Portfolio Datasheet</strong><br/>
      Target Market: Pakistan (DRAP-Aligned)
    </div>
  </div>
  <h1>${item.title}</h1>
  <p>${item.summary || ""}</p>
  <div class="grid">
    <div class="box"><h3>Category / Division</h3><div>${item.category || "Veterinary Healthcare"}</div></div>
    <div class="box"><h3>Target Animal Species</h3><div>${(item.species || []).join(", ")}</div></div>
    <div class="box"><h3>Active Composition / Pathogen</h3><div>${item.actives || item.pathogenType || "Per registered product specification"}</div></div>
    <div class="box"><h3>Storage / Cold-Chain Requirement</h3><div>${item.coldChain || "Store below 25°C protected from light (or 2°C–8°C for biologicals)"}</div></div>
    <div class="box"><h3>Dosage Form / Presentation</h3><div>${item.presentation || "Supplied per registered presentation"}</div></div>
    <div class="box"><h3>Pakistan Field Relevance</h3><div>${item.pakistanRelevance || "Evaluated for regional Pakistani field conditions"}</div></div>
  </div>
  ${item.withdrawalNotice ? `<div class="box"><h3>Withdrawal Period & Stewardship</h3><div>${item.withdrawalNotice}</div></div>` : ""}
  <div class="notice">
    <strong>Regulatory & Veterinary Notice:</strong> Proposed product portfolio specification for technical reference only. Actual supply, species approval, DRAP registration status, and dosage schedules must be confirmed with a licensed veterinarian (RVMP DVM).<br/>
    Contact: ${MW_CONFIG.email} | Technical Hotline: ${MW_CONFIG.phoneDisplay}
  </div>
</body>
</html>`;

    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `MONTEWEST-${item.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-datasheet.html`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-[10000] bg-[#092440]/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Technical Datasheet for ${item.title}`}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white shadow-2xl border border-[#103B65]/15"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-gradient-to-r from-[#103B65] to-[#008D80] p-6 text-white flex items-start justify-between gap-4">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#EAF4F8]/90">
              <FileText size={13} className="text-[#70B544]" />
              <span>Technical Product Information Sheet</span>
            </span>
            <h3 className="mw-heading text-xl sm:text-2xl font-extrabold text-white">{item.title}</h3>
            {item.category && (
              <p className="text-xs font-semibold text-[#EAF4F8]/85">{item.category}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close technical datasheet"
            className="p-2 rounded-xl bg-white/15 hover:bg-white/25 text-white cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {item.summary && <p className="text-sm text-[#334E68] leading-relaxed">{item.summary}</p>}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm">
            <div className="rounded-xl bg-[#EAF4F8] p-3.5 border border-[#103B65]/10">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#008D80] mb-1">
                Active / Pathogen Profile
              </p>
              <p className="font-semibold text-[#103B65]">
                {item.actives || item.pathogenType || "Per authorized registration dossier"}
              </p>
            </div>
            <div className="rounded-xl bg-[#EAF4F8] p-3.5 border border-[#103B65]/10">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#008D80] mb-1">
                Target Species
              </p>
              <p className="font-semibold text-[#103B65]">
                {(item.species || ["Livestock & Animals"]).join(", ")}
              </p>
            </div>
            <div className="rounded-xl bg-[#EAF4F8] p-3.5 border border-[#103B65]/10">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#008D80] mb-1">
                Cold-Chain / Storage
              </p>
              <p className="font-semibold text-[#103B65]">
                {item.coldChain || "Controlled ambient (<25°C) or 2°C–8°C for vaccines"}
              </p>
            </div>
            <div className="rounded-xl bg-[#EAF4F8] p-3.5 border border-[#103B65]/10">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#008D80] mb-1">
                Presentation / Route
              </p>
              <p className="font-semibold text-[#103B65]">
                {item.presentation || item.route || "Veterinary clinical presentation"}
              </p>
            </div>
          </div>

          {item.pakistanRelevance && (
            <div className="rounded-xl bg-white border border-[#008D80]/25 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#008D80] mb-1">
                Pakistan Field & Surveillance Relevance
              </p>
              <p className="text-sm text-[#334E68] leading-relaxed">{item.pakistanRelevance}</p>
            </div>
          )}

          {item.withdrawalNotice && (
            <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-950 leading-relaxed">
              <strong className="block font-bold uppercase tracking-wider text-amber-800 mb-1">
                Withdrawal Period & Veterinary Supervision
              </strong>
              {item.withdrawalNotice}
            </div>
          )}

          <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200">
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={handleDownloadHtml}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#103B65] hover:bg-[#092440] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                <Download size={16} />
                <span>Download Datasheet</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#EAF4F8] hover:bg-[#d7ebf3] text-[#103B65] text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                <Printer size={16} />
                <span>Print Sheet</span>
              </button>
            </div>
            <Link
              href={`${MW_BASE_PATH}/distributors?tab=quote&product=${encodeURIComponent(item.title)}`}
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#008D80] hover:bg-[#006D63] text-white text-xs sm:text-sm font-bold transition-colors"
            >
              <span>Request Wholesale Quote</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export function MontewestNavbar() {
  const pathname = usePathname();
  const { lang, isUrdu, toggleLang, t } = useMWLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const isActive = (href) => {
    if (href === MW_BASE_PATH) {
      return pathname === MW_BASE_PATH || pathname === `${MW_BASE_PATH}/`;
    }
    return pathname?.startsWith(href);
  };

  return (
    <div className="mw-no-print sticky top-0 z-40">
      {/* Top Clinical Utility Strip */}
      <div className="bg-[#103B65] text-white text-xs py-2 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-3.5 text-[#EAF4F8]/90 font-medium">
            <span className="inline-flex items-center gap-1.5">
              <Snowflake size={13} className="text-[#70B544]" />
              <span>2°C–8°C Validated Cold Chain</span>
            </span>
            <span className="hidden md:inline text-white/25">|</span>
            <span className="hidden md:inline-flex items-center gap-1.5">
              <ShieldCheck size={13} className="text-[#70B544]" />
              <span>DRAP-Aligned Pakistan Veterinary Portfolio</span>
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <a
              href={MW_CONFIG.phoneHref}
              className="hidden sm:inline-flex items-center gap-1.5 font-semibold text-[#EAF4F8] hover:text-[#70B544] transition-colors"
            >
              <Phone size={12} className="text-[#70B544]" />
              <span>{MW_CONFIG.phoneDisplay}</span>
            </a>
            <Link
              href={`${MW_BASE_PATH}/quality-assurance#pharmacovigilance`}
              className="hidden lg:inline-flex items-center gap-1 font-semibold text-[#EAF4F8]/90 hover:text-white transition-colors"
            >
              <Stethoscope size={13} className="text-[#70B544]" />
              <span>Pharmacovigilance</span>
            </Link>
            <button
              type="button"
              onClick={toggleLang}
              aria-label="Toggle English and Urdu Language"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/12 hover:bg-white/20 border border-white/20 text-white font-bold text-xs transition-colors cursor-pointer"
            >
              <Globe size={13} className="text-[#70B544]" />
              <span>{lang === "en" ? "EN / اردو" : "اردو / EN"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Pharmaceutical Header */}
      <header className="bg-white/96 backdrop-blur-md border-b border-[#D5E5EE] shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-[74px] flex items-center justify-between gap-3">
            <Link href={MW_BASE_PATH} className="shrink-0">
              <MontewestLogo variant="light" size="md" />
            </Link>

            {/* Desktop Navigation */}
            <nav aria-label="MONTEWEST Main Navigation" className="hidden xl:flex items-center gap-0.5">
              {NAV_ITEMS.map((item) => {
                const hasChildren = Boolean(item.children?.length);
                const active =
                  isActive(item.href) ||
                  (hasChildren && item.children.some((c) => isActive(c.href)));

                if (hasChildren) {
                  return (
                    <div
                      key={item.label}
                      className="relative"
                      onMouseEnter={() => setOpenDropdown(item.label)}
                      onMouseLeave={() => setOpenDropdown(null)}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setOpenDropdown((prev) => (prev === item.label ? null : item.label))
                        }
                        className={`inline-flex items-center gap-1 px-3 py-2 rounded-xl text-[13px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? "bg-[#EAF4F8] text-[#008D80]"
                            : "text-[#103B65] hover:bg-[#EAF4F8]/70 hover:text-[#008D80]"
                        }`}
                      >
                        <span className={isUrdu ? "mw-urdu text-sm" : ""}>
                          {isUrdu ? item.labelUr : item.label}
                        </span>
                        <ChevronDown size={14} />
                      </button>

                      {openDropdown === item.label && (
                        <div className="absolute left-0 top-full pt-2 w-80 z-50">
                          <div className="rounded-2xl bg-white shadow-2xl border border-[#D5E5EE] p-2.5 space-y-1">
                            {item.children.map((child) => (
                              <Link
                                key={child.href}
                                href={child.href}
                                onClick={() => setOpenDropdown(null)}
                                className={`block rounded-xl px-3.5 py-2.5 transition-colors ${
                                  isActive(child.href)
                                    ? "bg-[#EAF4F8] text-[#008D80]"
                                    : "hover:bg-[#EAF4F8]/70 text-[#103B65]"
                                }`}
                              >
                                <span className="block text-sm font-bold">
                                  {isUrdu ? child.labelUr : child.label}
                                </span>
                                <span className="block text-xs text-[#526A80] mt-0.5">
                                  {child.desc}
                                </span>
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-3 py-2 rounded-xl text-[13px] font-bold transition-colors whitespace-nowrap ${
                      active
                        ? "bg-[#EAF4F8] text-[#008D80]"
                        : "text-[#103B65] hover:bg-[#EAF4F8]/70 hover:text-[#008D80]"
                    }`}
                  >
                    <span className={isUrdu ? "mw-urdu text-sm" : ""}>
                      {isUrdu ? item.labelUr : item.label}
                    </span>
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Action CTAs */}
            <div className="hidden lg:flex items-center gap-2 shrink-0">
              <Link
                href={`${MW_BASE_PATH}/product-verification`}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#EAF4F8] hover:bg-[#d8ecf4] border border-[#008D80]/25 text-[#103B65] text-xs font-extrabold transition-colors whitespace-nowrap"
              >
                <QrCode size={14} className="text-[#008D80]" />
                <span>{t.verifyBatch}</span>
              </Link>
              <Link
                href={`${MW_BASE_PATH}/distributors`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#008D80] hover:bg-[#006D63] text-white text-xs font-extrabold shadow-sm transition-colors whitespace-nowrap"
              >
                <span>{t.vetPortal}</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            {/* Mobile Toggle */}
            <div className="flex xl:hidden items-center gap-2">
              <Link
                href={`${MW_BASE_PATH}/product-verification`}
                aria-label="Verify Batch or QR Code"
                className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl bg-[#EAF4F8] text-[#103B65] text-xs font-bold"
              >
                <QrCode size={15} className="text-[#008D80]" />
                <span className="hidden sm:inline">Verify</span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen((p) => !p)}
                aria-label="Toggle Menu"
                className="p-2.5 rounded-xl border border-[#D5E5EE] text-[#103B65] hover:bg-[#EAF4F8] cursor-pointer"
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile / Tablet Drawer */}
        {mobileOpen && (
          <div className="xl:hidden border-t border-[#D5E5EE] bg-white px-4 py-4 shadow-xl max-h-[80vh] overflow-y-auto">
            <div className="space-y-1">
              {NAV_ITEMS.map((item) => (
                <div key={item.label}>
                  {item.children ? (
                    <div className="py-1">
                      <p className="px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#008D80]">
                        {isUrdu ? item.labelUr : item.label}
                      </p>
                      <div className="pl-2 space-y-1">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setMobileOpen(false)}
                            className={`block px-3 py-2 rounded-xl text-sm font-bold ${
                              isActive(child.href)
                                ? "bg-[#EAF4F8] text-[#008D80]"
                                : "text-[#103B65] hover:bg-[#EAF4F8]/60"
                            }`}
                          >
                            {isUrdu ? child.labelUr : child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`block px-3 py-2.5 rounded-xl text-sm font-bold ${
                        isActive(item.href)
                          ? "bg-[#EAF4F8] text-[#008D80]"
                          : "text-[#103B65] hover:bg-[#EAF4F8]/60"
                      }`}
                    >
                      {isUrdu ? item.labelUr : item.label}
                    </Link>
                  )}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-4 mt-4 border-t border-[#D5E5EE]">
              <Link
                href={`${MW_BASE_PATH}/product-verification`}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#EAF4F8] text-[#103B65] text-xs font-extrabold"
              >
                <QrCode size={15} className="text-[#008D80]" />
                <span>Verify Batch</span>
              </Link>
              <Link
                href={`${MW_BASE_PATH}/distributors`}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#008D80] text-white text-xs font-extrabold"
              >
                <span>B2B &amp; DVM Portal</span>
              </Link>
            </div>
          </div>
        )}
      </header>
    </div>
  );
}

export function MontewestFooter() {
  return (
    <footer className="mw-no-print bg-[#103B65] text-white pt-16 pb-8 border-t-4 border-[#008D80]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <MontewestLogo variant="dark" size="lg" showTagline />
            <p className="text-sm font-semibold text-[#70B544]">{MW_CONFIG.altTagline}</p>
            <p className="text-sm text-[#EAF4F8]/80 leading-relaxed">{MW_CONFIG.profile}</p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={getMWWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#008D80] hover:bg-[#007368] text-white text-xs font-bold transition-colors"
              >
                <MessageCircle size={15} />
                <span>WhatsApp Technical Support</span>
              </a>
              <Link
                href={`${MW_BASE_PATH}/product-verification`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold transition-colors"
              >
                <QrCode size={15} className="text-[#70B544]" />
                <span>Verify Batch</span>
              </Link>
            </div>
          </div>

          {/* Product Portfolio */}
          <div className="lg:col-span-2">
            <h4 className="mw-heading text-xs font-extrabold uppercase tracking-widest text-[#70B544] mb-4">
              Portfolio
            </h4>
            <ul className="space-y-2.5 text-sm text-[#EAF4F8]/85">
              <li>
                <Link href={`${MW_BASE_PATH}/vaccines`} className="hover:text-white transition-colors">
                  Our Vaccines
                </Link>
              </li>
              <li>
                <Link href={`${MW_BASE_PATH}/pharmaceuticals`} className="hover:text-white transition-colors">
                  Veterinary Pharmaceuticals
                </Link>
              </li>
              <li>
                <Link href={`${MW_BASE_PATH}/animal-nutrition`} className="hover:text-white transition-colors">
                  Animal Nutrition
                </Link>
              </li>
              <li>
                <Link href={`${MW_BASE_PATH}/animals`} className="hover:text-white transition-colors">
                  Browse by Animal (12)
                </Link>
              </li>
              <li>
                <Link href={`${MW_BASE_PATH}/product-verification`} className="hover:text-white transition-colors">
                  Product Verification
                </Link>
              </li>
            </ul>
          </div>

          {/* Science, Quality & Corporate */}
          <div className="lg:col-span-3">
            <h4 className="mw-heading text-xs font-extrabold uppercase tracking-widest text-[#70B544] mb-4">
              Science &amp; Governance
            </h4>
            <ul className="space-y-2.5 text-sm text-[#EAF4F8]/85">
              <li>
                <Link href={`${MW_BASE_PATH}/pakistan-disease-solutions`} className="hover:text-white transition-colors">
                  Pakistan Disease Solutions
                </Link>
              </li>
              <li>
                <Link href={`${MW_BASE_PATH}/research-innovation`} className="hover:text-white transition-colors">
                  Research &amp; Innovation
                </Link>
              </li>
              <li>
                <Link href={`${MW_BASE_PATH}/international-partners`} className="hover:text-white transition-colors">
                  International Partners
                </Link>
              </li>
              <li>
                <Link href={`${MW_BASE_PATH}/quality-assurance`} className="hover:text-white transition-colors">
                  Quality Assurance &amp; DRAP
                </Link>
              </li>
              <li>
                <Link href={`${MW_BASE_PATH}/knowledge-center`} className="hover:text-white transition-colors">
                  Veterinary Knowledge Center
                </Link>
              </li>
              <li>
                <Link href={`${MW_BASE_PATH}/about`} className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Portals & Contact */}
          <div className="lg:col-span-3 space-y-3.5">
            <h4 className="mw-heading text-xs font-extrabold uppercase tracking-widest text-[#70B544] mb-4">
              Pakistan Operations
            </h4>
            <div className="space-y-2.5 text-sm text-[#EAF4F8]/85">
              <div className="flex items-start gap-2.5">
                <MapPin size={15} className="text-[#70B544] shrink-0 mt-0.5" />
                <span>Lahore HQ &amp; Cold-Chain Hub · Islamabad Regulatory Desk · Karachi Port Hub</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={15} className="text-[#70B544] shrink-0" />
                <a href={MW_CONFIG.phoneHref} className="hover:text-white font-semibold">
                  {MW_CONFIG.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail size={15} className="text-[#70B544] shrink-0" />
                <a href={`mailto:${MW_CONFIG.email}`} className="hover:text-white break-all">
                  {MW_CONFIG.email}
                </a>
              </div>
            </div>

            <div className="pt-2 space-y-2">
              <Link
                href={`${MW_BASE_PATH}/distributors`}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/8 hover:bg-white/15 border border-white/15 text-xs font-bold text-white transition-colors"
              >
                <span>Become a Distributor / DVM Portal</span>
                <ArrowRight size={14} className="text-[#70B544]" />
              </Link>
              <Link
                href={MONTE_VET_PATH}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#008D80]/25 hover:bg-[#008D80]/40 border border-[#008D80]/40 text-xs font-bold text-[#EAF4F8] transition-colors"
              >
                <span>Sister Venture: MONTE VET SERVICES</span>
                <ExternalLink size={13} className="text-[#70B544]" />
              </Link>
            </div>
          </div>
        </div>

        {/* Regulatory Notice Strip */}
        <div className="py-5 border-b border-white/10 text-xs text-[#EAF4F8]/75 leading-relaxed">
          <strong className="text-white">Regulatory &amp; Portfolio Notice:</strong>{" "}
          {REGULATORY_DISCLAIMERS.masterRegister} {REGULATORY_DISCLAIMERS.pharmaceuticals}
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#EAF4F8]/75">
          <p>© {new Date().getFullYear()} {MW_CONFIG.brandName}. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href={`${MW_BASE_PATH}/quality-assurance#pharmacovigilance`} className="hover:text-white">
              Adverse Reaction Reporting
            </Link>
            <Link href={`${MW_BASE_PATH}/contact`} className="hover:text-white">
              Contact Us
            </Link>
            <Link href="/group-companies" className="hover:text-white">
              Group Directory
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
