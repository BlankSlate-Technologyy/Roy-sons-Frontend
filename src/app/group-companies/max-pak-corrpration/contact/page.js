"use client";

import React, { useState, useEffect, useRef, Suspense } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  CheckCircle2,
  Send,
  MessageCircle,
  Tag,
} from "lucide-react";
import {
  theme,
  MaxPakNavbar,
  MaxPakFooter,
  SectionLabel,
  SectionHeading,
} from "../components/MaxPakShared";

const OFFICES = [
  {
    city: "Lahore Headquarters (Procurement & Central Warehouse Hub)",
    address:
      "First Floor, Rehman Centre-2, Near Zakir Tikka, Service Lane Ring Road, Near ASK-11 Gate #3, Lahore.",
    phone: "0092-42-38924737 / 0092-321-8431665",
    phoneHref: "tel:00924238924737",
    whatsapp: "0092-304-7527498",
    whatsappHref: "https://wa.me/923047527498",
    email: "info@roysons.org",
    timing: "Mon to Sat: 8:30 AM to 6:00 PM (Emergency Industrial Support 24/7)",
    tag: "Principal HQ",
  },
  {
    city: "Karachi Maritime Port Logistics & Bonded Yard",
    address: "Port Qasim Industrial & Maritime Zone, Karachi, Sindh",
    phone: "0092-321-8431665",
    phoneHref: "tel:00923218431665",
    whatsapp: "0092-304-7527498",
    whatsappHref: "https://wa.me/923047527498",
    email: "karachi.procurement@roysons.org",
    timing: "Mon to Sat: 9:00 AM to 6:00 PM",
    tag: "Port Logistics Yard",
  },
  {
    city: "Islamabad EPC Engineering & Liaison Office",
    address: "Commercial Blue Area, Sector F-6/F 7, Islamabad",
    phone: "0092-42-38924737",
    phoneHref: "tel:00924238924737",
    whatsapp: "0092-304-7527498",
    whatsappHref: "https://wa.me/923047527498",
    email: "islamabad.epc@roysons.org",
    timing: "Mon to Sat: 9:00 AM to 6:00 PM",
    tag: "EPC Liaison Desk",
  },
];

const DIVISION_OPTIONS = [
  "Heavy Industrial Equipment & Machinery",
  "Construction Materials & Structural Steel",
  "Turnkey EPC Engineering Procurement",
  "Heavy Earthmoving Machinery & Lifting Plants",
  "Warehousing, Logistics & Supply Chain",
  "Technical Support & Spare Parts",
];

const ORDER_SCOPE_OPTIONS = [
  "Under 500 Tons / Specialized Equipment Order",
  "500 to 5,000 Tons / Medium Infrastructure",
  "5,000+ Tons / Mega EPC Project Supply",
  "Turnkey Plant & Multi Unit Fleet Package",
  "Annual Corporate Spares & PPE Contract",
];

const INITIAL_FORM = {
  name: "",
  email: "",
  phone: "",
  company: "",
  sector: "Construction & Infrastructure",
  serviceDivision: "Construction Materials & Structural Steel",
  orderScope: "500 to 5,000 Tons / Medium Infrastructure",
  destination: "Lahore / Punjab Industrial Zone",
  skuReference: "",
  message: "",
};

function inferDivisionFromSku(sku = "") {
  const s = sku.toUpperCase();
  if (s.includes("CNC") || s.includes("LASER") || s.includes("PRESS") || s.includes("BORING")) {
    return "Heavy Industrial Equipment & Machinery";
  }
  if (s.includes("REBAR") || s.includes("BEAM") || s.includes("PIPE") || s.includes("PLATE")) {
    return "Construction Materials & Structural Steel";
  }
  if (s.includes("EXCAV") || s.includes("CRANE") || s.includes("LOADER") || s.includes("FORK")) {
    return "Heavy Earthmoving Machinery & Lifting Plants";
  }
  if (s.includes("COMM-RACK")) {
    return "Warehousing, Logistics & Supply Chain";
  }
  return "Turnkey EPC Engineering Procurement";
}

function ContactFormContent() {
  const searchParams = useSearchParams();
  const statusBannerRef = useRef(null);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [prefillBadge, setPrefillBadge] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ type: null, message: "" });

  // Read ?sku=, ?item=, ?division=, ?topic= query params cleanly
  useEffect(() => {
    const sku = searchParams.get("sku") || "";
    const item = searchParams.get("item") || "";
    const division = searchParams.get("division") || "";
    const topic = searchParams.get("topic") || "";

    if (!sku && !item && !division && !topic) return;

    const matchedDivision = DIVISION_OPTIONS.includes(division)
      ? division
      : sku
      ? inferDivisionFromSku(sku)
      : INITIAL_FORM.serviceDivision;

    const refParts = [];
    if (sku) refParts.push(`SKU: ${sku}`);
    if (item) refParts.push(item);
    if (topic) refParts.push(topic);
    const refSummary = refParts.join(" · ");

    setPrefillBadge(refSummary);
    setFormData((prev) => ({
      ...prev,
      serviceDivision: matchedDivision,
      skuReference: sku,
      message:
        prev.message ||
        (refSummary
          ? `Requesting landed cost quotation, lead time, and MTC documentation for: ${refSummary}.`
          : ""),
    }));
  }, [searchParams]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanName = formData.name.trim();
    const cleanEmail = formData.email.trim();
    const cleanPhone = formData.phone.trim();
    const cleanMessage =
      formData.message.trim() ||
      `Procurement Scope: ${formData.orderScope} for ${formData.serviceDivision}, Delivery to ${formData.destination}`;

    if (cleanName.length < 2) {
      setSubmitStatus({
        type: "error",
        message: "Please enter a valid contact person name (at least 2 characters).",
      });
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: "" });

    try {
      const res = await fetch("/group-companies/max-pak-corrpration/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: cleanName,
          email: cleanEmail,
          phone: cleanPhone,
          subject: formData.skuReference
            ? `RFQ [${formData.skuReference}]: ${formData.serviceDivision}`
            : `RFQ: ${formData.serviceDivision} (${formData.sector})`,
          message: cleanMessage,
          additionalFields: {
            company: formData.company.trim(),
            sector: formData.sector,
            serviceDivision: formData.serviceDivision,
            orderScope: formData.orderScope,
            destination: formData.destination,
            skuReference: formData.skuReference,
          },
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        setSubmitStatus({
          type: "success",
          message:
            data.message ||
            "Your RFQ has been received. Our materials engineer will contact you within 24 hours.",
        });
        setFormData(INITIAL_FORM);
        setPrefillBadge("");
      } else {
        setSubmitStatus({
          type: "error",
          message:
            data.message ||
            "Failed to submit RFQ. Please check your inputs and try again.",
        });
      }
    } catch {
      setSubmitStatus({
        type: "error",
        message:
          "Network error while submitting your RFQ. Please try again or call 0092-42-38924737.",
      });
    } finally {
      setIsSubmitting(false);
      setTimeout(() => {
        statusBannerRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }, 60);
    }
  };

  return (
    <section
      className="py-10 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8 border-b bg-white"
      style={{ borderColor: theme.border }}
    >
      <div className="mx-auto max-w-screen-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Contact Information & Visual Hub */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <SectionLabel>Warehouses &amp; Logistics Hubs</SectionLabel>
              <SectionHeading className="mb-3">
                Regional Supply Centers
              </SectionHeading>
              <p
                className="text-[15.5px] sm:text-[16.5px] font-medium leading-relaxed"
                style={{ color: theme.textMuted }}
              >
                Our strategically located warehouses house heavy overhead cranes, computerized rebar cutting yards, and bonded storage for critical industrial materials.
              </p>
            </div>

            {/* Unique Regional Logistics Visual Card */}
            <div
              className="relative w-full h-52 rounded-2xl overflow-hidden border shadow-md group bg-slate-100"
              style={{ borderColor: theme.border }}
            >
              <Image
                src="/maxpak/contact_logistics_hub.jpg"
                alt="Max Pak Corporation Regional Freight & Dispatch Hub"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover mp-img-zoom"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/85 via-[#0F172A]/20 to-transparent flex items-end p-5">
                <div>
                  <span className="text-[12.5px] font-extrabold uppercase tracking-wider text-[#4ADE80] block">
                    Bonded Freight &amp; 24/7 Dispatch
                  </span>
                  <p className="text-[16px] font-black text-white">
                    Lahore &middot; Port Qasim Karachi &middot; Islamabad
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {OFFICES.map((office) => (
                <div
                  key={office.city}
                  className="p-5 sm:p-6 rounded-2xl border bg-[#F8FAFC] shadow-2xs hover:shadow-md transition-all space-y-3"
                  style={{ borderColor: theme.border }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4
                      className="text-[17px] font-black leading-snug"
                      style={{ color: theme.navyDark }}
                    >
                      {office.city}
                    </h4>
                    <span
                      className="text-[12.5px] font-extrabold uppercase tracking-wide px-3 py-1 rounded-full bg-white border text-[#1B365D]"
                      style={{ borderColor: theme.border }}
                    >
                      {office.tag}
                    </span>
                  </div>

                  <div className="space-y-2 text-[14.5px] font-medium text-slate-600">
                    <div className="flex items-start gap-2.5">
                      <MapPin
                        size={17}
                        className="shrink-0 mt-0.5 text-[#1B365D]"
                      />
                      <span>{office.address}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Phone size={16} className="shrink-0 text-[#1B365D]" />
                      <a
                        href={office.phoneHref}
                        className="font-bold text-slate-900 hover:underline"
                      >
                        {office.phone}
                      </a>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <MessageCircle
                        size={16}
                        className="shrink-0 text-[#16A34A]"
                      />
                      <a
                        href={office.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-slate-800 hover:underline"
                      >
                        {office.whatsapp} (WhatsApp)
                      </a>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Mail size={16} className="shrink-0 text-[#1B365D]" />
                      <a
                        href={`mailto:${office.email}`}
                        className="hover:underline"
                      >
                        {office.email}
                      </a>
                    </div>
                    <div className="flex items-center gap-2.5 pt-1">
                      <Clock size={16} className="shrink-0 text-[#1B365D]" />
                      <span className="font-semibold text-slate-700">
                        {office.timing}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Industrial RFQ Form */}
          <div className="lg:col-span-7">
            <div
              className="p-6 sm:p-9 lg:p-10 rounded-3xl border bg-white shadow-xl"
              style={{ borderColor: theme.border }}
            >
              <div className="mb-6">
                <span className="text-[13px] font-extrabold uppercase tracking-wider block mb-1.5 text-[#16A34A]">
                  INDUSTRIAL TRADING &amp; SUPPLIES RFQ
                </span>
                <h3
                  className="text-[24px] sm:text-[28px] font-black uppercase tracking-tight"
                  style={{ color: theme.navyDark }}
                >
                  Submit Procurement Parameters
                </h3>
                <p className="text-[15px] font-medium text-slate-600 mt-1.5">
                  Receive verified manufacturer mill test certificates (MTC), itemized unit pricing, and batch delivery schedules.
                </p>
              </div>

              {prefillBadge && (
                <div className="mb-5 p-3.5 rounded-xl bg-[#1B365D]/8 border border-[#1B365D]/20 flex items-center gap-2.5 text-[14.5px] font-bold text-[#1B365D]">
                  <Tag size={17} className="text-[#16A34A] shrink-0" />
                  <span>Active Inquiry Reference: {prefillBadge}</span>
                </div>
              )}

              <div ref={statusBannerRef} aria-live="polite">
                {submitStatus.type === "success" && (
                  <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-start gap-3 text-emerald-900 text-[15px] font-semibold">
                    <CheckCircle2
                      size={20}
                      className="text-emerald-600 shrink-0 mt-0.5"
                    />
                    <span>{submitStatus.message}</span>
                  </div>
                )}

                {submitStatus.type === "error" && (
                  <div className="mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 flex items-start gap-3 text-rose-900 text-[15px] font-semibold">
                    <ShieldCheck
                      size={20}
                      className="text-rose-600 shrink-0 mt-0.5"
                    />
                    <span>{submitStatus.message}</span>
                  </div>
                )}
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="mp-name"
                      className="block text-[13.5px] font-extrabold uppercase tracking-wide mb-2"
                      style={{ color: theme.navyDark }}
                    >
                      Contact Person Name *
                    </label>
                    <input
                      id="mp-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="e.g. Engr. Tariq Mehmood"
                      className="w-full px-4 py-3 rounded-xl border text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#1B365D] bg-white"
                      style={{ borderColor: theme.border }}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="mp-email"
                      className="block text-[13.5px] font-extrabold uppercase tracking-wide mb-2"
                      style={{ color: theme.navyDark }}
                    >
                      Official Corporate Email *
                    </label>
                    <input
                      id="mp-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="procurement@contractor-firm.com"
                      className="w-full px-4 py-3 rounded-xl border text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#1B365D] bg-white"
                      style={{ borderColor: theme.border }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="mp-phone"
                      className="block text-[13.5px] font-extrabold uppercase tracking-wide mb-2"
                      style={{ color: theme.navyDark }}
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="mp-phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      placeholder="0092-300-1234567"
                      className="w-full px-4 py-3 rounded-xl border text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#1B365D] bg-white"
                      style={{ borderColor: theme.border }}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="mp-company"
                      className="block text-[13.5px] font-extrabold uppercase tracking-wide mb-2"
                      style={{ color: theme.navyDark }}
                    >
                      Company / Contractor Name
                    </label>
                    <input
                      id="mp-company"
                      type="text"
                      value={formData.company}
                      onChange={(e) =>
                        setFormData({ ...formData, company: e.target.value })
                      }
                      placeholder="e.g. Mehmood EPC Construction Ltd"
                      className="w-full px-4 py-3 rounded-xl border text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#1B365D] bg-white"
                      style={{ borderColor: theme.border }}
                    />
                  </div>
                </div>

                {/* Balanced 2x2 Select Grid (now includes Order Scope / Volume!) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="mp-sector"
                      className="block text-[13.5px] font-extrabold uppercase tracking-wide mb-2"
                      style={{ color: theme.navyDark }}
                    >
                      Target Sector
                    </label>
                    <select
                      id="mp-sector"
                      value={formData.sector}
                      onChange={(e) =>
                        setFormData({ ...formData, sector: e.target.value })
                      }
                      className="w-full px-3.5 py-3 rounded-xl border text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#1B365D] bg-white cursor-pointer"
                      style={{ borderColor: theme.border }}
                    >
                      <option value="Construction & Infrastructure">
                        Construction &amp; Infrastructure
                      </option>
                      <option value="Heavy Manufacturing & Plants">
                        Heavy Manufacturing &amp; Plants
                      </option>
                      <option value="Energy & Power Utilities">
                        Energy &amp; Power Utilities
                      </option>
                      <option value="Oil, Gas & Petrochemical">
                        Oil, Gas &amp; Petrochemical
                      </option>
                      <option value="Mining & Minerals">
                        Mining &amp; Minerals
                      </option>
                      <option value="Automotive Assembly">
                        Automotive Assembly
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="mp-division"
                      className="block text-[13.5px] font-extrabold uppercase tracking-wide mb-2"
                      style={{ color: theme.navyDark }}
                    >
                      Procurement Division
                    </label>
                    <select
                      id="mp-division"
                      value={formData.serviceDivision}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          serviceDivision: e.target.value,
                        })
                      }
                      className="w-full px-3.5 py-3 rounded-xl border text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#1B365D] bg-white cursor-pointer"
                      style={{ borderColor: theme.border }}
                    >
                      {DIVISION_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="mp-scope"
                      className="block text-[13.5px] font-extrabold uppercase tracking-wide mb-2"
                      style={{ color: theme.navyDark }}
                    >
                      Estimated Order Scope / Volume
                    </label>
                    <select
                      id="mp-scope"
                      value={formData.orderScope}
                      onChange={(e) =>
                        setFormData({ ...formData, orderScope: e.target.value })
                      }
                      className="w-full px-3.5 py-3 rounded-xl border text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#1B365D] bg-white cursor-pointer"
                      style={{ borderColor: theme.border }}
                    >
                      {ORDER_SCOPE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="mp-destination"
                      className="block text-[13.5px] font-extrabold uppercase tracking-wide mb-2"
                      style={{ color: theme.navyDark }}
                    >
                      Target Delivery Location
                    </label>
                    <select
                      id="mp-destination"
                      value={formData.destination}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          destination: e.target.value,
                        })
                      }
                      className="w-full px-3.5 py-3 rounded-xl border text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#1B365D] bg-white cursor-pointer"
                      style={{ borderColor: theme.border }}
                    >
                      <option value="Lahore / Punjab Industrial Zone">
                        Lahore / Punjab Industrial Zone
                      </option>
                      <option value="Karachi / Port Qasim Maritime Hub">
                        Karachi / Port Qasim Maritime Hub
                      </option>
                      <option value="Gwadar Port / CPEC Corridor">
                        Gwadar Port / CPEC Corridor
                      </option>
                      <option value="Islamabad / KPK Region">
                        Islamabad / KPK Region
                      </option>
                      <option value="Other Project Site">
                        Other Project Site
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="mp-message"
                    className="block text-[13.5px] font-extrabold uppercase tracking-wide mb-2"
                    style={{ color: theme.navyDark }}
                  >
                    Bill of Quantities (BOQ), Material Specifications &amp; Delivery Timeline
                  </label>
                  <textarea
                    id="mp-message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Please specify item descriptions, required ASTM/API standards, total tonnage/quantities, project milestone dates, and on site delivery requirements..."
                    className="w-full px-4 py-3 rounded-xl border text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#1B365D] bg-white"
                    style={{ borderColor: theme.border }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mp-btn w-full py-4 rounded-xl text-[15.5px] font-extrabold uppercase tracking-wide text-white flex items-center justify-center gap-2 shadow-lg transition-all duration-300 hover:opacity-95 cursor-pointer disabled:opacity-50"
                  style={{ backgroundColor: theme.navy }}
                >
                  <Send size={17} />
                  <span>
                    {isSubmitting
                      ? "Transmitting RFQ Request..."
                      : "Submit Industrial Procurement RFQ"}
                  </span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function MaxPakContactPage() {
  return (
    <main className="min-h-screen bg-white text-[#334155] font-sans antialiased overflow-x-hidden">
      <MaxPakNavbar />

      {/* Hero Section */}
      <section
        className="relative py-10 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8 border-b bg-gradient-to-b from-[#F8FAFC] to-white"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="text-center max-w-3xl mx-auto">
            <SectionLabel center>
              Industrial RFQ &amp; Procurement Desk
            </SectionLabel>

            <h1
              className="text-[32px] sm:text-[42px] lg:text-[48px] font-black tracking-tight leading-[1.12] uppercase mb-4"
              style={{ color: theme.navyDark }}
            >
              Request Industrial Quotation &amp;{" "}
              <span style={{ color: theme.green }}>Procurement Scoping</span>
            </h1>

            <p
              className="text-[16px] sm:text-[18px] font-medium leading-relaxed mb-7"
              style={{ color: theme.textMuted }}
            >
              Whether you require bulk ASTM Grade 60 steel rebar, heavy earthmoving equipment fleets, high voltage switchgear, API linepipes, or turnkey EPC sourcing, our procurement engineers are ready to assist.
            </p>

            <div
              className="inline-flex flex-wrap items-center justify-center gap-4 px-5 py-3.5 rounded-2xl border bg-white shadow-xs"
              style={{ borderColor: theme.border }}
            >
              <div
                className="flex items-center gap-2 text-[15px] font-bold"
                style={{ color: theme.navyDark }}
              >
                <Phone size={18} className="text-[#1B365D]" />
                <span>Industrial Hotline:</span>
                <a
                  href="tel:00924238924737"
                  className="hover:underline font-extrabold text-[#1B365D]"
                >
                  0092-42-38924737
                </a>
              </div>
              <span className="hidden sm:inline text-slate-300">|</span>
              <div
                className="flex items-center gap-2 text-[15px] font-bold"
                style={{ color: theme.navyDark }}
              >
                <MessageCircle size={18} className="text-[#16A34A]" />
                <span>WhatsApp:</span>
                <a
                  href="https://wa.me/923047527498"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline font-extrabold text-[#1B365D]"
                >
                  0092-304-7527498
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="py-16 text-center text-[16px] font-bold text-slate-500">
            Loading Industrial RFQ Form...
          </div>
        }
      >
        <ContactFormContent />
      </Suspense>

      <MaxPakFooter />
    </main>
  );
}
