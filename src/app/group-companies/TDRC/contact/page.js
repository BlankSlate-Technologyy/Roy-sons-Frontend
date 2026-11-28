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
} from "lucide-react";
import {
  theme,
  TDRCNavbar,
  TDRCFooter,
  SectionLabel,
  SectionHeading,
} from "../components/TDRCShared";

const OFFICES = [
  {
    city: "Lahore Headquarters (Principal Research Secretariat & GIS Lab)",
    address:
      "First Floor, Rehman Centre-2, Near Zakir Tikka, Service Lane Ring Road, Near ASK-11 Gate #3, Lahore.",
    phone: "0092-42-38924737 / 0092-321-8431665",
    phoneHref: "tel:00924238924737",
    whatsapp: "0092-304-7527498",
    email: "info@roysons.org",
    timing:
      "Mon – Sat: 9:00 AM – 6:00 PM (Field Research Stations Active 24/7)",
    tag: "Principal Secretariat",
  },
  {
    city: "Bhakkar Arid Zone Research Sub-Station & Demonstration Farm",
    address: "Chak 45/TDA, Main Darya Khan Road, District Bhakkar, Punjab",
    phone: "0092-321-8431665",
    phoneHref: "tel:00923218431665",
    whatsapp: "0092-304-7527498",
    email: "bhakkar.station@roysons.org",
    timing: "Mon – Sat: 8:00 AM – 5:00 PM",
    tag: "Field Demonstration Farm",
  },
  {
    city: "Layyah Community Livelihoods & Agro-Processing Hub",
    address: "Civil Lines, Near Agriculture Complex, Layyah, South Punjab",
    phone: "0092-42-38924737",
    phoneHref: "tel:00924238924737",
    whatsapp: "0092-304-7527498",
    email: "layyah.hub@roysons.org",
    timing: "Mon – Sat: 8:30 AM – 5:00 PM",
    tag: "Community Field Hub",
  },
];

const SERVICE_OPTIONS = [
  "Environmental Impact Assessment (EIA & IEE)",
  "Applied Ecological & Botanical Research",
  "Climate Adaptation & Desert Greening",
  "Hydrological Aquifer Telemetry & MAR",
  "Evidence-Based Policy Research",
  "GIS Mapping & Drone Surveys",
];

function TDRCContactFormSection() {
  const searchParams = useSearchParams();
  const statusBannerRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    organization: "",
    sector: "Government Ministry / Public Authority",
    service: "Environmental Impact Assessment (EIA & IEE)",
    region: "Punjab (Thal / Central / South)",
    timeline: "Immediate (1 - 3 Months)",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ type: null, message: "" });

  useEffect(() => {
    const preselectedService = searchParams.get("service");
    const preselectedTopic = searchParams.get("topic");

    if (preselectedService || preselectedTopic) {
      setFormData((prev) => ({
        ...prev,
        service:
          preselectedService && SERVICE_OPTIONS.includes(preselectedService)
            ? preselectedService
            : prev.service,
        message:
          preselectedTopic && !prev.message
            ? `Inquiry regarding: ${preselectedTopic}\n\nPlease share the methodology framework, timeline, and fee schedule.`
            : prev.message,
      }));
    }
  }, [searchParams]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const cleanName = formData.name.trim();
    const cleanEmail = formData.email.trim();
    const cleanPhone = formData.phone.trim();
    const cleanMessage = formData.message.trim();

    if (cleanName.length < 2) {
      setSubmitStatus({
        type: "error",
        message: "Please enter your full name (at least 2 characters).",
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)) {
      setSubmitStatus({
        type: "error",
        message: "Please provide a valid official email address.",
      });
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: "" });

    try {
      const res = await fetch("/group-companies/TDRC/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companySlug: "TDRC",
          companyName: "TDRC – Thal Development & Research Centre",
          fullName: cleanName,
          email: cleanEmail,
          phone: cleanPhone,
          subject: `Research ToR: ${formData.service} (${formData.sector})`,
          message:
            cleanMessage ||
            `Requesting Terms of Reference for ${formData.service}. Region: ${formData.region}, Timeline: ${formData.timeline}.`,
          additionalFields: {
            organization: formData.organization.trim(),
            sector: formData.sector,
            service: formData.service,
            region: formData.region,
            timeline: formData.timeline,
          },
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        setSubmitStatus({
          type: "success",
          message:
            data.message ||
            "Your research inquiry has been registered. Our Scientific Directorate will contact you within 24 hours.",
        });
        setFormData({
          name: "",
          email: "",
          phone: "",
          organization: "",
          sector: "Government Ministry / Public Authority",
          service: "Environmental Impact Assessment (EIA & IEE)",
          region: "Punjab (Thal / Central / South)",
          timeline: "Immediate (1 - 3 Months)",
          message: "",
        });
      } else {
        setSubmitStatus({
          type: "error",
          message:
            data.message ||
            "Failed to submit research inquiry. Please check your details and try again.",
        });
      }
    } catch {
      setSubmitStatus({
        type: "error",
        message:
          "An unexpected network error occurred. Please try again or call our Lahore Research Secretariat directly.",
      });
    } finally {
      setIsSubmitting(false);
      setTimeout(() => {
        statusBannerRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        });
      }, 60);
    }
  };

  return (
    <div
      className="p-6 sm:p-9 lg:p-10 rounded-3xl border bg-white shadow-lg"
      style={{ borderColor: theme.border }}
    >
      {/* Consultation Meeting Image Banner */}
      <div
        className="relative w-full h-48 rounded-2xl overflow-hidden mb-7 border shadow-xs group bg-[#0E1F17]"
        style={{ borderColor: theme.border }}
      >
        <Image
          src="/images/tdrc/contact_advisory_session.jpg"
          alt="Scientific Consultation & Research Planning"
          fill
          className="object-cover tdrc-img-zoom"
          sizes="(max-width: 1024px) 100vw, 680px"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E1F17]/85 via-[#0E1F17]/25 to-transparent flex items-end p-5">
          <div>
            <span className="text-[12.5px] font-extrabold uppercase tracking-widest text-[#7BE0A0] block mb-0.5">
              Scientific Advisory Session
            </span>
            <p className="text-[15.5px] sm:text-[17px] font-bold text-white">
              Direct consultation with PhD scientists, hydrologists &amp; policy
              experts
            </p>
          </div>
        </div>
      </div>

      <div className="mb-6">
        <span className="text-[13px] font-extrabold uppercase tracking-widest block mb-1 text-[#1F7A3E]">
          SCIENTIFIC CONSULTATION &amp; STUDY INQUIRY
        </span>
        <h3
          className="text-[23px] sm:text-[26px] font-black uppercase leading-tight"
          style={{ color: theme.ink }}
        >
          Commission Research Study / Request ToR
        </h3>
        <p
          className="text-[15px] font-medium mt-1.5"
          style={{ color: theme.textMuted }}
        >
          Receive complete methodology frameworks, surveying milestones, and
          institutional fee schedules.
        </p>
      </div>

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
            <ShieldCheck size={20} className="text-rose-600 shrink-0 mt-0.5" />
            <span>{submitStatus.message}</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="tdrc-name"
              className="block text-[13.5px] font-bold uppercase tracking-wider mb-2"
              style={{ color: theme.ink }}
            >
              Your Full Name *
            </label>
            <input
              id="tdrc-name"
              type="text"
              required
              minLength={2}
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              placeholder="e.g. Dr. Asim Qureshi"
              className="w-full px-4 py-3 rounded-xl border text-[15.5px] font-medium focus:outline-none focus:ring-2 focus:ring-[#2E9E54] bg-white"
              style={{ borderColor: theme.border }}
            />
          </div>

          <div>
            <label
              htmlFor="tdrc-email"
              className="block text-[13.5px] font-bold uppercase tracking-wider mb-2"
              style={{ color: theme.ink }}
            >
              Official Email *
            </label>
            <input
              id="tdrc-email"
              type="email"
              required
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              placeholder="asim@development.org"
              className="w-full px-4 py-3 rounded-xl border text-[15.5px] font-medium focus:outline-none focus:ring-2 focus:ring-[#2E9E54] bg-white"
              style={{ borderColor: theme.border }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="tdrc-phone"
              className="block text-[13.5px] font-bold uppercase tracking-wider mb-2"
              style={{ color: theme.ink }}
            >
              Phone / WhatsApp *
            </label>
            <input
              id="tdrc-phone"
              type="tel"
              required
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              placeholder="0092-300-1234567"
              className="w-full px-4 py-3 rounded-xl border text-[15.5px] font-medium focus:outline-none focus:ring-2 focus:ring-[#2E9E54] bg-white"
              style={{ borderColor: theme.border }}
            />
          </div>

          <div>
            <label
              htmlFor="tdrc-org"
              className="block text-[13.5px] font-bold uppercase tracking-wider mb-2"
              style={{ color: theme.ink }}
            >
              Organization / University / Donor
            </label>
            <input
              id="tdrc-org"
              type="text"
              value={formData.organization}
              onChange={(e) =>
                setFormData({ ...formData, organization: e.target.value })
              }
              placeholder="e.g. Provincial EPA / World Bank"
              className="w-full px-4 py-3 rounded-xl border text-[15.5px] font-medium focus:outline-none focus:ring-2 focus:ring-[#2E9E54] bg-white"
              style={{ borderColor: theme.border }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="tdrc-sector"
              className="block text-[13.5px] font-bold uppercase tracking-wider mb-2"
              style={{ color: theme.ink }}
            >
              Organization Type
            </label>
            <select
              id="tdrc-sector"
              value={formData.sector}
              onChange={(e) =>
                setFormData({ ...formData, sector: e.target.value })
              }
              className="w-full px-3.5 py-3 rounded-xl border text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#2E9E54] bg-white cursor-pointer"
              style={{ borderColor: theme.border }}
            >
              <option value="Government Ministry / Public Authority">
                Government / Ministry
              </option>
              <option value="International Donor (UN / WB / ADB)">
                International Donor
              </option>
              <option value="University / Academic Institution">
                Academic University
              </option>
              <option value="Private Infrastructure Developer">
                Private Developer
              </option>
              <option value="Non-Governmental Organization (NGO)">
                NGO / Development Trust
              </option>
            </select>
          </div>

          <div>
            <label
              htmlFor="tdrc-service"
              className="block text-[13.5px] font-bold uppercase tracking-wider mb-2"
              style={{ color: theme.ink }}
            >
              Research Service
            </label>
            <select
              id="tdrc-service"
              value={formData.service}
              onChange={(e) =>
                setFormData({ ...formData, service: e.target.value })
              }
              className="w-full px-3.5 py-3 rounded-xl border text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#2E9E54] bg-white cursor-pointer"
              style={{ borderColor: theme.border }}
            >
              <option value="Environmental Impact Assessment (EIA & IEE)">
                EIA &amp; IEE Studies
              </option>
              <option value="Applied Ecological & Botanical Research">
                Applied Ecology &amp; Soil
              </option>
              <option value="Climate Adaptation & Desert Greening">
                Climate &amp; Afforestation
              </option>
              <option value="Hydrological Aquifer Telemetry & MAR">
                Hydrology &amp; Aquifers
              </option>
              <option value="Evidence-Based Policy Research">
                Policy &amp; Governance
              </option>
              <option value="GIS Mapping & Drone Surveys">
                GIS &amp; Remote Sensing
              </option>
            </select>
          </div>

          <div>
            <label
              htmlFor="tdrc-region"
              className="block text-[13.5px] font-bold uppercase tracking-wider mb-2"
              style={{ color: theme.ink }}
            >
              Target Study Region
            </label>
            <select
              id="tdrc-region"
              value={formData.region}
              onChange={(e) =>
                setFormData({ ...formData, region: e.target.value })
              }
              className="w-full px-3.5 py-3 rounded-xl border text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#2E9E54] bg-white cursor-pointer"
              style={{ borderColor: theme.border }}
            >
              <option value="Punjab (Thal / Central / South)">
                Punjab (Thal / Central / South)
              </option>
              <option value="Sindh (Thar & Indus Delta)">
                Sindh (Thar &amp; Indus Delta)
              </option>
              <option value="Balochistan Arid Basins">
                Balochistan Arid Basins
              </option>
              <option value="Khyber Pakhtunkhwa & Northern Watersheds">
                KP &amp; Northern Watersheds
              </option>
              <option value="Nationwide / Multi-Province Study">
                Nationwide / Multi-Province
              </option>
            </select>
          </div>

          <div>
            <label
              htmlFor="tdrc-timeline"
              className="block text-[13.5px] font-bold uppercase tracking-wider mb-2"
              style={{ color: theme.ink }}
            >
              Target Timeline
            </label>
            <select
              id="tdrc-timeline"
              value={formData.timeline}
              onChange={(e) =>
                setFormData({ ...formData, timeline: e.target.value })
              }
              className="w-full px-3.5 py-3 rounded-xl border text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#2E9E54] bg-white cursor-pointer"
              style={{ borderColor: theme.border }}
            >
              <option value="Immediate (1 - 3 Months)">
                Immediate (1 – 3 Months)
              </option>
              <option value="Medium-Term (3 - 6 Months)">
                Medium-Term (3 – 6 Months)
              </option>
              <option value="Long-Term Program (1+ Year)">
                Multi-Year Program
              </option>
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="tdrc-message"
            className="block text-[13.5px] font-bold uppercase tracking-wider mb-2"
            style={{ color: theme.ink }}
          >
            Project Scope &amp; Research Requirements
          </label>
          <textarea
            id="tdrc-message"
            rows={4}
            value={formData.message}
            onChange={(e) =>
              setFormData({ ...formData, message: e.target.value })
            }
            placeholder="Please outline study objectives, geographical boundaries, sample size, or statutory EPA requirements..."
            className="w-full px-4 py-3 rounded-xl border text-[15.5px] font-medium focus:outline-none focus:ring-2 focus:ring-[#2E9E54] bg-white"
            style={{ borderColor: theme.border }}
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="tdrc-btn w-full py-4 rounded-xl text-[15.5px] font-bold text-white flex items-center justify-center gap-2.5 shadow-lg transition-all duration-300 hover:opacity-95 cursor-pointer disabled:opacity-50"
          style={{ backgroundColor: theme.primaryDark }}
        >
          <Send size={17} />
          <span>
            {isSubmitting
              ? "Transmitting Research Proposal Request..."
              : "Submit Research Proposal Request"}
          </span>
        </button>
      </form>
    </div>
  );
}

export default function TDRCContactPage() {
  return (
    <main className="min-h-screen bg-white text-[#0E1F17] font-sans antialiased overflow-x-hidden">
      <TDRCNavbar />

      {/* 1. Hero Section */}
      <section
        className="relative py-10 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8 border-b bg-white"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="text-center max-w-3xl mx-auto">
            <SectionLabel center>
              Scientific Secretariat &amp; Advisory Desk
            </SectionLabel>

            <h1
              className="text-[32px] sm:text-[40px] lg:text-[48px] font-black tracking-tight leading-[1.12] uppercase mb-4"
              style={{ color: theme.ink }}
            >
              Commission Research &amp;{" "}
              <span style={{ color: theme.primaryDark }}>
                Consult Our Scientists
              </span>
            </h1>

            <p
              className="text-[16.5px] sm:text-[18px] font-medium leading-relaxed mb-6"
              style={{ color: theme.textMuted }}
            >
              Whether you are preparing a multi-basin environmental impact
              assessment, planning arid irrigation infrastructure, or
              commissioning socio-economic baseline surveys, our senior
              scientists are ready to assist.
            </p>

            <div
              className="inline-flex flex-wrap items-center justify-center gap-4 px-5 py-3.5 rounded-2xl border bg-[#F5F9F6] shadow-xs"
              style={{ borderColor: theme.border }}
            >
              <div
                className="flex items-center gap-2 text-[14.5px] font-bold"
                style={{ color: theme.ink }}
              >
                <Phone size={17} style={{ color: theme.primaryDark }} />
                <span>Research Hotline:</span>
                <a
                  href="tel:00924238924737"
                  className="hover:underline text-[15.5px] font-extrabold"
                  style={{ color: theme.primaryDark }}
                >
                  0092-42-38924737
                </a>
              </div>
              <span className="hidden sm:inline text-emerald-300">|</span>
              <div
                className="flex items-center gap-2 text-[14.5px] font-bold"
                style={{ color: theme.ink }}
              >
                <MessageCircle size={17} style={{ color: "#25D366" }} />
                <span>WhatsApp:</span>
                <a
                  href="https://wa.me/923047527498"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline text-[15.5px] font-extrabold"
                  style={{ color: theme.primaryDark }}
                >
                  0092-304-7527498
                </a>
              </div>
            </div>

            {/* Contact Hero Architectural Visual Banner */}
            <div
              className="relative w-full max-w-4xl mx-auto h-[230px] sm:h-[300px] rounded-3xl overflow-hidden border shadow-lg mt-8 group bg-[#0E1F17]"
              style={{ borderColor: theme.border }}
            >
              <Image
                src="/images/tdrc/contact_hq_building.jpg"
                alt="TDRC Scientific Research Institute Headquarters, Lahore"
                fill
                className="object-cover tdrc-img-zoom"
                priority
                sizes="(max-width: 1024px) 100vw, 900px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E1F17]/85 via-[#0E1F17]/30 to-transparent flex items-end p-6 sm:p-8">
                <div className="text-white text-left">
                  <span className="text-[13px] font-extrabold uppercase tracking-widest text-[#7BE0A0] block mb-1">
                    Principal Research Secretariat
                  </span>
                  <h3 className="text-[18px] sm:text-[22px] font-bold leading-snug">
                    Lahore Institute Headquarters, Analytical Laboratories &amp;
                    Geospatial Telemetry Wing
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Main Quotation & Office Grid */}
      <section
        className="py-10 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8 border-b bg-[#F5F9F6]"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Contact Information */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <SectionLabel>
                  Scientific Centers &amp; Laboratories
                </SectionLabel>
                <SectionHeading className="mb-3">
                  Regional Research Desks
                </SectionHeading>
                <p
                  className="text-[15.5px] sm:text-[16px] font-medium leading-relaxed mb-5"
                  style={{ color: theme.textMuted }}
                >
                  Our research scientists maintain certified analytical testing
                  laboratories, GIS satellite telemetry suites, and field
                  stations across Pakistan&apos;s key agro-ecological zones.
                </p>

                {/* Research Centers Showcase Card */}
                <div
                  className="relative w-full h-52 rounded-2xl overflow-hidden border shadow-sm group bg-[#0E1F17]"
                  style={{ borderColor: theme.border }}
                >
                  <Image
                    src="/images/tdrc/contact_field_stations.jpg"
                    alt="TDRC Regional Research Stations & Demonstration Farm"
                    fill
                    className="object-cover tdrc-img-zoom"
                    sizes="(max-width: 1024px) 100vw, 480px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E1F17]/85 via-transparent to-transparent flex items-end p-4">
                    <span className="text-[13.5px] font-bold text-white uppercase tracking-wider">
                      Bhakkar Research Station &middot; Layyah Hub &middot;
                      Lahore Secretariat
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {OFFICES.map((office) => (
                  <div
                    key={office.city}
                    className="p-5 sm:p-6 rounded-2xl border bg-white shadow-xs hover:shadow-md transition-all space-y-3"
                    style={{ borderColor: theme.border }}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h4
                        className="text-[17px] font-black leading-snug flex-1"
                        style={{ color: theme.ink }}
                      >
                        {office.city}
                      </h4>
                      <span
                        className="text-[12px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-[#F5F9F6] border text-[#1F7A3E] shrink-0"
                        style={{ borderColor: theme.border }}
                      >
                        {office.tag}
                      </span>
                    </div>

                    <div
                      className="space-y-2 text-[14.5px] font-medium"
                      style={{ color: theme.textMuted }}
                    >
                      <div className="flex items-start gap-2.5">
                        <MapPin
                          size={17}
                          className="shrink-0 mt-0.5 text-[#1F7A3E]"
                        />
                        <span>{office.address}</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Phone size={17} className="shrink-0 text-[#1F7A3E]" />
                        <a
                          href={office.phoneHref}
                          className="font-bold hover:underline"
                          style={{ color: theme.ink }}
                        >
                          {office.phone}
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
                          className="hover:underline"
                        >
                          {office.whatsapp}
                        </a>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Mail size={17} className="shrink-0 text-[#1F7A3E]" />
                        <a
                          href={`mailto:${office.email}`}
                          className="hover:underline"
                        >
                          {office.email}
                        </a>
                      </div>
                      <div className="flex items-start gap-2.5 pt-1">
                        <Clock
                          size={17}
                          className="shrink-0 mt-0.5 text-[#1F7A3E]"
                        />
                        <span
                          className="font-semibold"
                          style={{ color: theme.ink }}
                        >
                          {office.timing}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Booking Form (Wrapped in Suspense for Next.js 16 useSearchParams) */}
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div
                    className="p-10 rounded-3xl border bg-white text-center text-[15.5px] font-semibold"
                    style={{
                      borderColor: theme.border,
                      color: theme.textMuted,
                    }}
                  >
                    Loading research inquiry form...
                  </div>
                }
              >
                <TDRCContactFormSection />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      <TDRCFooter />
    </main>
  );
}
