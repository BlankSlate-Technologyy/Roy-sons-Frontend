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
  GTXNavbar,
  GTXFooter,
  SectionLabel,
  SectionHeading,
} from "../components/GTXShared";

const OFFICES = [
  {
    city: "Lahore Headquarters (Principal Sales & Power Systems EPC)",
    address: "First Floor, Rehman Centre-2, Near Zakir Tikka, Service Lane Ring Road, Near ASK-11 Gate #3, Lahore.",
    phone: "0092-42-38924737 / 0092-321-8431665",
    whatsapp: "0092-304-7527498",
    email: "info@roysons.org",
    timing: "Mon to Sat: 9:00 AM to 6:00 PM (NOC Telemetry 24/7)",
    tag: "Principal HQ",
  },
  {
    city: "Islamabad & Northern Motorway Operations Desk",
    address: "Executive Corporate Tower, Jinnah Avenue, Blue Area, Islamabad",
    phone: "0092-321-8431665",
    whatsapp: "0092-304-7527498",
    email: "islamabad.ev@roysons.org",
    timing: "Mon to Sat: 9:00 AM to 6:00 PM",
    tag: "Capital Hub",
  },
  {
    city: "Karachi Coastal & Logistics Power Desk",
    address: "Financial Trade Center, Shahrah e Faisal / Port Qasim Industrial, Karachi",
    phone: "0092-42-38924737",
    whatsapp: "0092-304-7527498",
    email: "karachi.ev@roysons.org",
    timing: "Mon to Sat: 9:00 AM to 6:00 PM",
    tag: "South Region",
  },
];

const INITIAL_FORM_STATE = {
  name: "",
  email: "",
  phone: "",
  organization: "",
  sector: "Fuel Retail & Highway Service Station",
  hardware: "360kW HyperCharge DC Ultra Fast Dispenser",
  bays: "2 to 4 EV Charging Bays",
  gridPower: "100 kW to 500 kW Substation Available",
  city: "Lahore",
  message: "",
};

export default function GTXContactPage() {
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ type: null, message: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus({ type: null, message: "" });

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();

    if (trimmedName.length < 2) {
      setSubmitStatus({
        type: "error",
        message: "Please enter your full name (at least 2 characters).",
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
      setSubmitStatus({
        type: "error",
        message: "Please enter a valid email address.",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/company-contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companySlug: "GTX",
          companyName: "German Technology Xpert (GTX) (Pvt) Ltd",
          fullName: trimmedName,
          email: trimmedEmail,
          phone: formData.phone.trim(),
          subject: `EV Infrastructure: ${formData.hardware} (${formData.sector})`,
          message:
            formData.message.trim() ||
            `Bays: ${formData.bays} | Grid Capacity: ${formData.gridPower} | Location: ${formData.city}`,
          additionalFields: {
            organization: formData.organization.trim(),
            sector: formData.sector,
            hardware: formData.hardware,
            bays: formData.bays,
            gridPower: formData.gridPower,
            city: formData.city.trim(),
          },
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        setSubmitStatus({
          type: "success",
          message:
            data.message ||
            "Your EV infrastructure inquiry has been registered. Our senior power systems engineer will contact you within 24 hours.",
        });
        setFormData(INITIAL_FORM_STATE);
      } else {
        setSubmitStatus({
          type: "error",
          message: data.message || "Failed to submit EV charging inquiry. Please try again.",
        });
      }
    } catch {
      setSubmitStatus({
        type: "error",
        message: "A network error occurred. Please try again or call our engineering desk at 0092-42-38924737.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-white text-[#1E293B] font-sans antialiased overflow-x-hidden">
      <GTXNavbar />

      {/* Hero Section */}
      <section
        className="relative py-10 sm:py-14 lg:py-16 px-4 sm:px-6 lg:px-8 border-b bg-white"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              <SectionLabel>Engineering &amp; Sales Desk</SectionLabel>

              <h1
                className="text-3xl sm:text-4xl lg:text-[46px] font-black tracking-tight leading-[1.12] uppercase mb-5"
                style={{ color: theme.charcoal }}
              >
                Deploy EV Fast Chargers &amp;{" "}
                <span style={{ color: theme.primary }}>Consult Our Engineers</span>
              </h1>

              <p
                className="text-base sm:text-lg font-medium leading-relaxed mb-7 max-w-2xl"
                style={{ color: theme.textMuted }}
              >
                Whether upgrading a motorway fuel station to 360kW fast charging, engineering a provincial electric bus depot, or deploying solar EV canopies at commercial plazas, our turnkey EPC team is ready to assist.
              </p>

              <div
                className="inline-flex flex-wrap items-center gap-4 p-4 rounded-2xl border bg-slate-50 shadow-xs"
                style={{ borderColor: theme.border }}
              >
                <div className="flex items-center gap-2 text-sm font-bold" style={{ color: theme.charcoal }}>
                  <Phone size={18} style={{ color: theme.primary }} />
                  <span>EV Technical Line:</span>
                  <a
                    href="tel:00924238924737"
                    className="hover:underline text-base font-extrabold"
                    style={{ color: theme.primaryDark }}
                  >
                    0092-42-38924737
                  </a>
                </div>
                <span className="hidden sm:inline text-slate-300">|</span>
                <div className="flex items-center gap-2 text-sm font-bold" style={{ color: theme.charcoal }}>
                  <MessageCircle size={18} style={{ color: "#25D366" }} />
                  <span>WhatsApp:</span>
                  <a
                    href="https://wa.me/923047527498"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline font-extrabold"
                    style={{ color: theme.primaryDark }}
                  >
                    0092-304-7527498
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 w-full flex justify-center">
              <div
                className="gtx-img-wrapper relative w-full max-w-[520px] h-[300px] sm:h-[360px] rounded-3xl overflow-hidden shadow-xl border bg-slate-50"
                style={{ borderColor: theme.border }}
              >
                <Image
                  src="/images/walton/contact_hero.jpg"
                  alt="Roy & Sons Group, GTX Engineering Headquarters Lahore"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/85 via-transparent to-transparent flex items-end p-5">
                  <div
                    className="bg-white/95 backdrop-blur-md rounded-2xl p-4 border shadow-lg w-full"
                    style={{ borderColor: theme.border }}
                  >
                    <p className="text-xs sm:text-[13px] font-black uppercase tracking-wider mb-1 text-[#15803D]">
                      Nationwide Field Dispatch
                    </p>
                    <p className="text-sm sm:text-[15px] font-bold" style={{ color: theme.charcoal }}>
                      Lahore HQ · Islamabad Capital Desk · Karachi Coastal Desk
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
        className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b"
        style={{ borderColor: theme.border, backgroundColor: theme.bgLight }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Contact Information */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <SectionLabel>Engineering Network</SectionLabel>
                <SectionHeading className="mb-3">Regional Technical Hubs</SectionHeading>
                <p className="text-base font-medium leading-relaxed" style={{ color: theme.textMuted }}>
                  Our certified electrical teams manage DISCO transformer upgrades, concrete charger pads, OCPP CMS onboarding, and 24/7 preventive maintenance nationwide.
                </p>
              </div>

              <div className="space-y-4">
                {OFFICES.map((office) => (
                  <div
                    key={office.city}
                    className="gtx-card-hover p-6 rounded-3xl border bg-white shadow-xs space-y-3"
                    style={{ borderColor: theme.border }}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-lg font-black leading-snug" style={{ color: theme.charcoal }}>
                        {office.city}
                      </h4>
                      <span
                        className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-50 border flex-shrink-0"
                        style={{ borderColor: "#BBF7D0", color: theme.primaryDark }}
                      >
                        {office.tag}
                      </span>
                    </div>

                    <div className="space-y-2.5 text-sm font-medium text-slate-600">
                      <div className="flex items-start gap-2.5">
                        <MapPin size={17} className="flex-shrink-0 mt-0.5 text-[#16A34A]" />
                        <span>{office.address}</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Phone size={17} className="flex-shrink-0 text-[#16A34A]" />
                        <span className="font-bold text-slate-800">{office.phone}</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <MessageCircle size={17} className="flex-shrink-0" style={{ color: "#25D366" }} />
                        <span>{office.whatsapp}</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Mail size={17} className="flex-shrink-0 text-[#16A34A]" />
                        <span>{office.email}</span>
                      </div>
                      <div className="flex items-center gap-2.5 pt-1">
                        <Clock size={17} className="flex-shrink-0 text-[#16A34A]" />
                        <span className="font-semibold text-slate-700">{office.timing}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Proposal Form */}
            <div className="lg:col-span-7">
              <div
                className="p-7 sm:p-10 rounded-3xl border bg-white shadow-xl"
                style={{ borderColor: theme.border }}
              >
                <div className="mb-7">
                  <span
                    className="text-xs sm:text-[13px] font-black uppercase tracking-widest block mb-1.5"
                    style={{ color: theme.primaryDark }}
                  >
                    EV INFRASTRUCTURE INQUIRY
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black uppercase" style={{ color: theme.charcoal }}>
                    Request Proposal &amp; Technical Assessment
                  </h3>
                  <p className="text-sm sm:text-[15px] font-medium text-slate-600 mt-1.5">
                    Receive hardware datasheets, DISCO transformer requirements, NEPRA EVCS tariff sizing, and turnkey deployment timelines.
                  </p>
                </div>

                {submitStatus.type === "success" && (
                  <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-start gap-3 text-emerald-900 text-sm font-semibold">
                    <CheckCircle2 size={20} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>{submitStatus.message}</span>
                  </div>
                )}

                {submitStatus.type === "error" && (
                  <div className="mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 flex items-start gap-3 text-rose-900 text-sm font-semibold">
                    <ShieldCheck size={20} className="text-rose-600 flex-shrink-0 mt-0.5" />
                    <span>{submitStatus.message}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        className="block text-xs sm:text-[13px] font-bold uppercase tracking-wider mb-2"
                        style={{ color: theme.charcoal }}
                      >
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        minLength={2}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Engr. Usman Siddiqui"
                        className="w-full px-4 py-3 rounded-xl border text-sm sm:text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#16A34A] bg-white"
                        style={{ borderColor: theme.border }}
                      />
                    </div>

                    <div>
                      <label
                        className="block text-xs sm:text-[13px] font-bold uppercase tracking-wider mb-2"
                        style={{ color: theme.charcoal }}
                      >
                        Official Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="usman@energycorp.com"
                        className="w-full px-4 py-3 rounded-xl border text-sm sm:text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#16A34A] bg-white"
                        style={{ borderColor: theme.border }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        className="block text-xs sm:text-[13px] font-bold uppercase tracking-wider mb-2"
                        style={{ color: theme.charcoal }}
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="0092-300-1234567"
                        className="w-full px-4 py-3 rounded-xl border text-sm sm:text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#16A34A] bg-white"
                        style={{ borderColor: theme.border }}
                      />
                    </div>

                    <div>
                      <label
                        className="block text-xs sm:text-[13px] font-bold uppercase tracking-wider mb-2"
                        style={{ color: theme.charcoal }}
                      >
                        Company / Organization
                      </label>
                      <input
                        type="text"
                        value={formData.organization}
                        onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                        placeholder="e.g. Apex Logistics / OMC Network"
                        className="w-full px-4 py-3 rounded-xl border text-sm sm:text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#16A34A] bg-white"
                        style={{ borderColor: theme.border }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        className="block text-xs sm:text-[13px] font-bold uppercase tracking-wider mb-2"
                        style={{ color: theme.charcoal }}
                      >
                        Industry Sector
                      </label>
                      <select
                        value={formData.sector}
                        onChange={(e) => setFormData({ ...formData, sector: e.target.value })}
                        className="w-full px-3.5 py-3 rounded-xl border text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#16A34A] bg-white cursor-pointer"
                        style={{ borderColor: theme.border }}
                      >
                        <option value="Fuel Retail & Highway Service Station">Fuel Retail / Motorway Forecourt</option>
                        <option value="Provincial E Bus / Mass Transit Authority">E Bus / Mass Transit Authority</option>
                        <option value="Commercial Real Estate & Shopping Mall">Commercial Mall / Plaza</option>
                        <option value="Commercial Fleet / Logistics Depot">Commercial Fleet / Logistics Depot</option>
                        <option value="Smart City / Gated Housing Society">Smart City / Housing Society</option>
                        <option value="Hospitality & Hotel Chain">Hospitality &amp; Hotels</option>
                      </select>
                    </div>

                    <div>
                      <label
                        className="block text-xs sm:text-[13px] font-bold uppercase tracking-wider mb-2"
                        style={{ color: theme.charcoal }}
                      >
                        Hardware / Solution
                      </label>
                      <select
                        value={formData.hardware}
                        onChange={(e) => setFormData({ ...formData, hardware: e.target.value })}
                        className="w-full px-3.5 py-3 rounded-xl border text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#16A34A] bg-white cursor-pointer"
                        style={{ borderColor: theme.border }}
                      >
                        <option value="360kW HyperCharge DC Ultra Fast Dispenser">360kW DC Ultra Fast (CCS2)</option>
                        <option value="240kW BusDepot Dual GB/T Heavy Fleet Charger">240kW Dual GB/T E Bus Charger</option>
                        <option value="180kW DualSpeed CCS2 & GB/T Fast Charger">180kW Dual CCS2 + GB/T Fast Charger</option>
                        <option value="22kW ProWallbox AC Commercial Charger">22kW AC Destination Wallbox</option>
                        <option value="2MWh PowerVault Industrial LFP BESS">2MWh Industrial LFP BESS</option>
                        <option value="SolarFleet Bifacial Photovoltaic Canopy">Solar EV Carport Canopy</option>
                        <option value="CloudConnect OCPP 2.0.1 CMS Platform">CloudConnect OCPP 2.0.1 CMS</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <div>
                      <label
                        className="block text-xs sm:text-[13px] font-bold uppercase tracking-wider mb-2"
                        style={{ color: theme.charcoal }}
                      >
                        Charging Bays
                      </label>
                      <select
                        value={formData.bays}
                        onChange={(e) => setFormData({ ...formData, bays: e.target.value })}
                        className="w-full px-3.5 py-3 rounded-xl border text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#16A34A] bg-white cursor-pointer"
                        style={{ borderColor: theme.border }}
                      >
                        <option value="1 to 2 EV Charging Bays">1 · 2 Bays (Pilot)</option>
                        <option value="2 to 4 EV Charging Bays">2 · 4 Bays (Standard)</option>
                        <option value="5 to 10 EV Charging Bays">5 · 10 Bays (High Traffic)</option>
                        <option value="10+ Bays (Fleet Depot / Mega Hub)">10+ Bays (E Bus / Fleet)</option>
                      </select>
                    </div>

                    <div>
                      <label
                        className="block text-xs sm:text-[13px] font-bold uppercase tracking-wider mb-2"
                        style={{ color: theme.charcoal }}
                      >
                        Grid Power Capacity
                      </label>
                      <select
                        value={formData.gridPower}
                        onChange={(e) => setFormData({ ...formData, gridPower: e.target.value })}
                        className="w-full px-3.5 py-3 rounded-xl border text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#16A34A] bg-white cursor-pointer"
                        style={{ borderColor: theme.border }}
                      >
                        <option value="Under 100 kW (Upgrade Needed)">Under 100 kW (Upgrade Needed)</option>
                        <option value="100 kW to 500 kW Substation Available">100 to 500 kW Substation</option>
                        <option value="500 kW to 2 MW Dedicated 11kV Feeder">500 kW to 2 MW (11kV Feeder)</option>
                        <option value="Off Grid / Solar + BESS Hybrid Required">Off Grid Solar + BESS Hybrid</option>
                      </select>
                    </div>

                    <div>
                      <label
                        className="block text-xs sm:text-[13px] font-bold uppercase tracking-wider mb-2"
                        style={{ color: theme.charcoal }}
                      >
                        Site City / Motorway
                      </label>
                      <input
                        type="text"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        placeholder="e.g. Lahore, M-2 Bhera"
                        className="w-full px-3.5 py-3 rounded-xl border text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#16A34A] bg-white"
                        style={{ borderColor: theme.border }}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      className="block text-xs sm:text-[13px] font-bold uppercase tracking-wider mb-2"
                      style={{ color: theme.charcoal }}
                    >
                      Project Details &amp; Power Requirements
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Specify site location, DISCO region (LESCO/IESCO/KE/MEPCO), vehicle mix (CCS2/GB/T), and target deployment timeline..."
                      className="w-full px-4 py-3 rounded-xl border text-sm sm:text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#16A34A] bg-white"
                      style={{ borderColor: theme.border }}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl text-sm sm:text-base font-bold text-white flex items-center justify-center gap-2 shadow-lg transition-all duration-300 hover:bg-[#15803D] cursor-pointer disabled:opacity-50"
                    style={{ backgroundColor: theme.primary }}
                  >
                    <Send size={17} />
                    <span>{isSubmitting ? "Transmitting EV Project Request..." : "Submit EV Station Proposal Request"}</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lahore HQ Map Section */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-screen-xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <SectionLabel>Visit Our Engineering Office</SectionLabel>
              <SectionHeading>Lahore Principal Headquarters</SectionHeading>
            </div>
            <p className="text-sm sm:text-[15px] font-semibold" style={{ color: theme.textMuted }}>
              Rehman Centre-2, Service Lane Ring Road, Near ASK-11 Gate #3, Lahore
            </p>
          </div>
          <div
            className="w-full h-[320px] sm:h-[360px] rounded-3xl overflow-hidden border shadow-md bg-slate-100"
            style={{ borderColor: theme.border }}
          >
            <iframe
              title="GTX Lahore Engineering Headquarters Location"
              src="https://www.google.com/maps?q=Rehman+Centre+Ring+Road+Askari+11+Lahore+Pakistan&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <GTXFooter />
    </main>
  );
}
