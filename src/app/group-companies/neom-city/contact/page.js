"use client";

import React, { useState } from "react";
import Image from "next/image";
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
  NeomCityNavbar,
  NeomCityFooter,
  SectionLabel,
  SectionHeading,
} from "../components/NeomCityShared";
import { COMPANY_INFO } from "../neom-city-data";

const QUICK_DIVISIONS = [
  "Smart City Master Planning & GIS",
  "Urban Infrastructure & Civil Works",
  "Commercial & Financial Skyscraper District",
  "Special Economic Zone & Industrial Park",
  "Smart Transportation & Autonomous BRT",
  "Digital Twin & Municipal Command Center",
];

export default function NeomCityContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    organization: "",
    entityType: "Government Urban Development Authority",
    serviceDivision: "Smart City Master Planning & GIS",
    projectScale: "100 to 1,000 Hectares Phase 1",
    city: "Lahore / Islamabad",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ type: null, message: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: "" });

    try {
      const res = await fetch("/group-companies/neom-city/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.name,
          email: formData.email,
          phone: formData.phone,
          subject: `Urban Planning: ${formData.serviceDivision} (${formData.entityType})`,
          message:
            formData.message.trim() ||
            `Scale: ${formData.projectScale} | Division: ${formData.serviceDivision} | Target Corridor: ${formData.city}`,
          additionalFields: {
            organization: formData.organization,
            entityType: formData.entityType,
            serviceDivision: formData.serviceDivision,
            projectScale: formData.projectScale,
            city: formData.city,
          },
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        setSubmitStatus({
          type: "success",
          message:
            data.message ||
            "Your urban planning inquiry has been registered. Our master planning directorate will contact you within 24 hours.",
        });
        setFormData({
          name: "",
          email: "",
          phone: "",
          organization: "",
          entityType: "Government Urban Development Authority",
          serviceDivision: "Smart City Master Planning & GIS",
          projectScale: "100 to 1,000 Hectares Phase 1",
          city: "Lahore / Islamabad",
          message: "",
        });
      } else {
        setSubmitStatus({
          type: "error",
          message:
            data.message ||
            "Failed to submit urban planning inquiry. Please try again.",
        });
      }
    } catch {
      setSubmitStatus({
        type: "error",
        message:
          "An unexpected network error occurred. Please try again or call our hotline directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-white text-[#334155] font-sans antialiased overflow-x-hidden">
      <NeomCityNavbar />

      {/* Compact Split Hero */}
      <section
        className="relative py-10 sm:py-12 px-4 sm:px-6 lg:px-8 border-b bg-white"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <SectionLabel>Urban Master Planning &amp; Concessions Desk</SectionLabel>

              <h1
                className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight uppercase mb-4"
                style={{ color: theme.navyDark }}
              >
                Request Master Planning &amp;{" "}
                <span style={{ color: theme.teal }}>Infrastructure RFP</span>
              </h1>

              <p className="text-[15.5px] sm:text-lg font-medium leading-relaxed mb-6 text-slate-600">
                Whether you represent a municipal development authority, institutional developer, or PPP concessionaire, our urban planners, civil engineers, and transaction advisors are ready to support your project.
              </p>

              <div
                className="inline-flex flex-wrap items-center gap-4 p-4 rounded-2xl border bg-teal-50/70 shadow-xs"
                style={{ borderColor: theme.border }}
              >
                <div
                  className="flex items-center gap-2 text-[14.5px] font-bold"
                  style={{ color: theme.navyDark }}
                >
                  <Phone size={17} className="text-[#008080]" />
                  <span>Planning Hotline:</span>
                  <a
                    href="tel:00924238924737"
                    className="hover:underline font-extrabold text-[#008080]"
                  >
                    0092-42-38924737
                  </a>
                </div>
                <span className="hidden sm:inline text-slate-300">|</span>
                <div
                  className="flex items-center gap-2 text-[14.5px] font-bold"
                  style={{ color: theme.navyDark }}
                >
                  <MessageCircle size={17} style={{ color: "#16A34A" }} />
                  <span>WhatsApp:</span>
                  <a
                    href="https://wa.me/923047527498"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline font-extrabold text-[#008080]"
                  >
                    0092-304-7527498
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div
                className="relative w-full h-[290px] sm:h-[330px] rounded-3xl overflow-hidden shadow-xl border bg-slate-50"
                style={{ borderColor: theme.border }}
              >
                <Image
                  src="/maxwood/executive_boardroom.jpg"
                  alt="Neom City Executive Urban Planning and Concession Boardroom"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05172A]/85 via-transparent to-transparent flex items-end p-5">
                  <div
                    className="bg-white/95 backdrop-blur-md rounded-2xl p-4 border shadow-lg w-full"
                    style={{ borderColor: theme.border }}
                  >
                    <p
                      className="text-[12.5px] font-black uppercase tracking-wider mb-1"
                      style={{ color: theme.teal }}
                    >
                      24 Hour Executive Response
                    </p>
                    <p
                      className="text-[15px] font-bold"
                      style={{ color: theme.navyDark }}
                    >
                      GIS Spatial Scoping · PPP Advisory · Concessions
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Quotation & Office Grid */}
      <section
        className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 border-b bg-[#F8FAFC]"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Contact Information */}
            <div className="lg:col-span-5 space-y-5">
              <div>
                <SectionLabel>Urban Bureaus &amp; Desks</SectionLabel>
                <SectionHeading className="mb-2.5">
                  Regional Planning Offices
                </SectionHeading>
                <p className="text-[15px] font-medium leading-relaxed text-slate-600">
                  Our planning bureaus feature GIS cartography terminals, 3D architectural scale model labs, and PPP transaction advisory desks.
                </p>
              </div>

              <div className="space-y-4">
                {COMPANY_INFO.regionalOffices.map((office) => (
                  <div
                    key={office.city}
                    className="p-5 sm:p-6 rounded-2xl border bg-white shadow-xs hover:shadow-md transition-all space-y-3"
                    style={{ borderColor: theme.border }}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h3
                        className="text-[16px] font-black leading-snug"
                        style={{ color: theme.navyDark }}
                      >
                        {office.city}
                      </h3>
                      <span
                        className="text-[12px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-teal-50 border text-[#008080] shrink-0"
                        style={{ borderColor: theme.border }}
                      >
                        {office.tag}
                      </span>
                    </div>

                    <div className="space-y-2 text-[14px] font-medium text-slate-700">
                      <div className="flex items-start gap-2.5">
                        <MapPin
                          size={16}
                          className="flex-shrink-0 mt-0.5 text-[#008080]"
                        />
                        <span>{office.address}</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Phone
                          size={16}
                          className="flex-shrink-0 text-[#008080]"
                        />
                        <span className="font-bold text-slate-900">
                          {office.phone}
                        </span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <MessageCircle
                          size={16}
                          className="flex-shrink-0"
                          style={{ color: "#16A34A" }}
                        />
                        <span>{office.whatsapp}</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Mail
                          size={16}
                          className="flex-shrink-0 text-[#008080]"
                        />
                        <span>{office.email}</span>
                      </div>
                      <div className="flex items-center gap-2.5 pt-1">
                        <Clock
                          size={16}
                          className="flex-shrink-0 text-[#008080]"
                        />
                        <span className="font-semibold text-slate-700">
                          {office.timing}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Booking Form */}
            <div className="lg:col-span-7">
              <div
                className="p-6 sm:p-8 lg:p-10 rounded-3xl border bg-white shadow-xl"
                style={{ borderColor: theme.border }}
              >
                <div className="mb-6">
                  <span className="text-[12.5px] font-black uppercase tracking-widest block mb-1 text-[#008080]">
                    URBAN PLANNING &amp; INFRASTRUCTURE RFP
                  </span>
                  <h2
                    className="text-2xl font-black uppercase"
                    style={{ color: theme.navyDark }}
                  >
                    Submit Project Parameters
                  </h2>
                  <p className="text-[14.5px] font-medium text-slate-600 mt-1">
                    Receive Terms of Reference (TOR) blueprints, GIS spatial feasibility data, and transaction structure guidelines.
                  </p>
                </div>

                {/* Quick-Select Division Pills */}
                <div className="mb-6">
                  <span className="block text-[13px] font-extrabold uppercase tracking-wider text-slate-700 mb-2">
                    Quick Select Urban Division:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {QUICK_DIVISIONS.map((div) => {
                      const active = formData.serviceDivision === div;
                      return (
                        <button
                          key={div}
                          type="button"
                          onClick={() =>
                            setFormData({ ...formData, serviceDivision: div })
                          }
                          className={`px-3.5 py-2 rounded-xl text-[13px] font-bold transition-all cursor-pointer border ${
                            active
                              ? "bg-[#0A2540] text-white border-[#0A2540] shadow-xs"
                              : "bg-slate-50 text-slate-700 border-slate-200 hover:border-[#008080]"
                          }`}
                        >
                          {div}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {submitStatus.type === "success" && (
                  <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-start gap-3 text-emerald-900 text-[14.5px] font-semibold">
                    <CheckCircle2
                      size={20}
                      className="text-emerald-600 flex-shrink-0 mt-0.5"
                    />
                    <span>{submitStatus.message}</span>
                  </div>
                )}

                {submitStatus.type === "error" && (
                  <div className="mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 flex items-start gap-3 text-rose-900 text-[14.5px] font-semibold">
                    <ShieldCheck
                      size={20}
                      className="text-rose-600 flex-shrink-0 mt-0.5"
                    />
                    <span>{submitStatus.message}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        className="block text-[13.5px] font-bold uppercase tracking-wide mb-1.5"
                        style={{ color: theme.navyDark }}
                      >
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder="e.g. Engr. Tariq Mehmood"
                        className="w-full px-4 py-3 rounded-xl border text-[15px] font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#008080]/30 focus:border-[#008080] bg-white"
                        style={{ borderColor: theme.border }}
                      />
                    </div>

                    <div>
                      <label
                        className="block text-[13.5px] font-bold uppercase tracking-wide mb-1.5"
                        style={{ color: theme.navyDark }}
                      >
                        Official Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="tariq@development-authority.gov.pk"
                        className="w-full px-4 py-3 rounded-xl border text-[15px] font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#008080]/30 focus:border-[#008080] bg-white"
                        style={{ borderColor: theme.border }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        className="block text-[13.5px] font-bold uppercase tracking-wide mb-1.5"
                        style={{ color: theme.navyDark }}
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        placeholder="0092-300-1234567"
                        className="w-full px-4 py-3 rounded-xl border text-[15px] font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#008080]/30 focus:border-[#008080] bg-white"
                        style={{ borderColor: theme.border }}
                      />
                    </div>

                    <div>
                      <label
                        className="block text-[13.5px] font-bold uppercase tracking-wide mb-1.5"
                        style={{ color: theme.navyDark }}
                      >
                        Authority / Developer Name
                      </label>
                      <input
                        type="text"
                        value={formData.organization}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            organization: e.target.value,
                          })
                        }
                        placeholder="e.g. Capital Development Authority"
                        className="w-full px-4 py-3 rounded-xl border text-[15px] font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#008080]/30 focus:border-[#008080] bg-white"
                        style={{ borderColor: theme.border }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label
                        className="block text-[13.5px] font-bold uppercase tracking-wide mb-1.5"
                        style={{ color: theme.navyDark }}
                      >
                        Entity Type
                      </label>
                      <select
                        value={formData.entityType}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            entityType: e.target.value,
                          })
                        }
                        className="w-full px-3.5 py-3 rounded-xl border text-[14.5px] font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#008080]/30 focus:border-[#008080] bg-white cursor-pointer"
                        style={{ borderColor: theme.border }}
                      >
                        <option value="Government Urban Development Authority">
                          Government Authority
                        </option>
                        <option value="Real Estate Master Developer / Conglomerate">
                          Private Master Developer
                        </option>
                        <option value="Infrastructure & Transit Authority">
                          Transit Authority
                        </option>
                        <option value="Multilateral Development Bank / Investor">
                          Institutional Investor
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        className="block text-[13.5px] font-bold uppercase tracking-wide mb-1.5"
                        style={{ color: theme.navyDark }}
                      >
                        Urban Division
                      </label>
                      <select
                        value={formData.serviceDivision}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            serviceDivision: e.target.value,
                          })
                        }
                        className="w-full px-3.5 py-3 rounded-xl border text-[14.5px] font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#008080]/30 focus:border-[#008080] bg-white cursor-pointer"
                        style={{ borderColor: theme.border }}
                      >
                        {QUICK_DIVISIONS.map((div) => (
                          <option key={div} value={div}>
                            {div}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        className="block text-[13.5px] font-bold uppercase tracking-wide mb-1.5"
                        style={{ color: theme.navyDark }}
                      >
                        Project Scale
                      </label>
                      <select
                        value={formData.projectScale}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            projectScale: e.target.value,
                          })
                        }
                        className="w-full px-3.5 py-3 rounded-xl border text-[14.5px] font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#008080]/30 focus:border-[#008080] bg-white cursor-pointer"
                        style={{ borderColor: theme.border }}
                      >
                        <option value="Municipal Pilot Under 100 Hectares">
                          Under 100 Hectares
                        </option>
                        <option value="100 to 1,000 Hectares Phase 1">
                          100 to 1,000 Hectares
                        </option>
                        <option value="1,000 to 5,000+ Hectares Megacity">
                          1,000 to 5,000+ Hectares
                        </option>
                        <option value="Metropolitan Concession">
                          Metropolitan Concession
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      className="block text-[13.5px] font-bold uppercase tracking-wide mb-1.5"
                      style={{ color: theme.navyDark }}
                    >
                      Project Background &amp; Scope of Work (TOR) *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Please specify site coordinates, target population, planned land use mix (residential, commercial, industrial), and required timeline..."
                      className="w-full px-4 py-3 rounded-xl border text-[15px] font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#008080]/30 focus:border-[#008080] bg-white"
                      style={{ borderColor: theme.border }}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl text-[15px] font-black uppercase tracking-wider text-white flex items-center justify-center gap-2 shadow-lg transition-all duration-300 hover:opacity-95 cursor-pointer disabled:opacity-50"
                    style={{ backgroundColor: theme.navy }}
                  >
                    <Send size={17} />
                    <span>
                      {isSubmitting
                        ? "Transmitting Master Plan Inquiry..."
                        : "Submit Urban Development Proposal Request"}
                    </span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <NeomCityFooter />
    </main>
  );
}
