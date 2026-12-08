"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CalendarCheck,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldAlert,
} from "lucide-react";
import {
  CLINIC_BASE_PATH,
  CLINIC_CONFIG,
  CLINIC_BRANCHES,
  getWhatsAppLink,
} from "../data/clinic-config";
import {
  MonteVetNavbar,
  MonteVetFooter,
  SectionLabel,
  SectionHeading,
} from "./MonteVetShared";

const INITIAL_CONTACT = {
  fullName: "",
  email: "",
  phone: "",
  branch: CLINIC_BRANCHES[0].name,
  topic: "General Veterinary Inquiry",
  message: "",
};

const INQUIRY_TOPICS = [
  "General Veterinary Inquiry",
  "Vaccination & Wellness Plans",
  "Surgery or Diagnostic Imaging Quote",
  "Mobile Home Vet Visit",
  "Livestock & Dairy Farm Retainer",
  "International Pet Travel Certificates",
  "Veterinary Pharmacy & Prescription Refill",
];

export default function ContactClient() {
  const [formData, setFormData] = useState(INITIAL_CONTACT);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: null, message: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.fullName.trim().length < 2) {
      setStatus({ type: "error", message: "Please enter your full name (at least 2 characters)." });
      return;
    }
    if (formData.message.trim().length < 5) {
      setStatus({ type: "error", message: "Please share a brief message (at least 5 characters)." });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: null, message: "" });

    try {
      const res = await fetch(`${CLINIC_BASE_PATH}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.fullName.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          branch: formData.branch,
          topic: formData.topic,
          message: formData.message.trim(),
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        setStatus({
          type: "success",
          message:
            data.message ||
            "Thank you! Your inquiry has been received by MONTE VET SERVICES. Our veterinary care coordinator will contact you shortly.",
        });
        setFormData(INITIAL_CONTACT);
      } else {
        setStatus({
          type: "error",
          message: data.message || "Failed to send inquiry. Please try again.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        message: "Network error while sending your message. Please call or WhatsApp our desk directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-white text-[#0F172A] overflow-x-hidden">
      <MonteVetNavbar />

      {/* ─── Header & Emergency Banner ─── */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 border-b border-slate-200 bg-gradient-to-b from-emerald-50/60 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <SectionLabel center>Contact MONTE VET SERVICES</SectionLabel>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900 mb-3">
            Reach Our <span className="text-[#0B5D51]">Veterinary Care Desk</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 font-medium leading-relaxed mb-7">
            Visit our Lahore or Islamabad clinics, message our veterinary coordinators directly on WhatsApp, or call our 24/7 Emergency Hotline anytime.
          </p>

          <div className="inline-flex flex-wrap items-center justify-center gap-3 p-3.5 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <a
              href={CLINIC_CONFIG.emergencyPhoneHref}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-extrabold transition-colors"
            >
              <ShieldAlert size={16} />
              <span>24/7 Emergency: {CLINIC_CONFIG.emergencyPhoneDisplay}</span>
            </a>
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-extrabold transition-colors"
            >
              <MessageCircle size={16} />
              <span>WhatsApp: {CLINIC_CONFIG.whatsappDisplay}</span>
            </a>
            <Link
              href={`${CLINIC_BASE_PATH}/book-appointment`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B5D51] hover:bg-[#073B34] text-white text-sm font-extrabold transition-colors"
            >
              <CalendarCheck size={16} />
              <span>Book Appointment</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Branches + Inquiry Form ─── */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 bg-slate-50/50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Clinic Locations */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <SectionLabel>Our Veterinary Hospitals</SectionLabel>
              <SectionHeading className="mb-2">Clinic Branches &amp; Hours</SectionHeading>
              <p className="text-sm sm:text-base text-slate-600">
                Both branches offer dedicated parking, clean separated cat and dog check in, and direct ambulance access.
              </p>
            </div>

            <div className="space-y-5">
              {CLINIC_BRANCHES.map((branch) => (
                <div
                  key={branch.id}
                  className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs space-y-4"
                >
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[#0B5D51] text-xs font-extrabold mb-2">
                      {branch.badge}
                    </span>
                    <h3 className="text-lg sm:text-xl font-black text-slate-900">{branch.name}</h3>
                  </div>

                  <div className="space-y-2.5 text-sm font-medium text-slate-600">
                    <div className="flex items-start gap-2.5">
                      <MapPin size={16} className="text-[#0B5D51] flex-shrink-0 mt-0.5" />
                      <span>{branch.address}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Phone size={16} className="text-[#0B5D51] flex-shrink-0" />
                      <a href={`tel:${branch.phone.replace(/-/g, "")}`} className="font-bold text-slate-900 hover:text-[#0B5D51]">
                        {branch.phone}
                      </a>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <MessageCircle size={16} className="text-[#16A34A] flex-shrink-0" />
                      <a
                        href={getWhatsAppLink(`Hello ${branch.name}, I would like to inquire about veterinary care.`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-[#16A34A] hover:underline"
                      >
                        WhatsApp: {branch.whatsapp}
                      </a>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Mail size={16} className="text-[#0B5D51] flex-shrink-0" />
                      <span>{branch.email}</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Clock size={16} className="text-amber-600 flex-shrink-0 mt-0.5" />
                      <span className="font-semibold text-slate-800">{branch.hours}</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 space-y-1.5">
                    {branch.facilities.map((fac) => (
                      <div key={fac} className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700">
                        <CheckCircle2 size={14} className="text-[#0B5D51] flex-shrink-0" />
                        <span>{fac}</span>
                      </div>
                    ))}
                  </div>

                  <a
                    href={branch.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#0B5D51] hover:underline"
                  >
                    <span>Open Directions in Google Maps</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-md">
              <div className="mb-6">
                <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#0B5D51] block mb-1">
                  Send Us a Message
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                  Veterinary Consultation &amp; General Inquiry Form
                </h2>
                <p className="text-sm sm:text-base text-slate-600 mt-1">
                  Ask about treatment pricing, farm contracts, travel certificate timelines, or pharmacy availability.
                </p>
              </div>

              {status.type === "success" && (
                <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm font-semibold flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>{status.message}</span>
                </div>
              )}

              {status.type === "error" && (
                <div className="mb-6 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-sm font-semibold flex items-start gap-3">
                  <ShieldAlert size={20} className="text-red-600 flex-shrink-0 mt-0.5" />
                  <span>{status.message}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-slate-800 mb-1.5">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      minLength={2}
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="e.g. Ayesha Siddiqui"
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm sm:text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#0B5D51]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-slate-800 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm sm:text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#0B5D51]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-slate-800 mb-1.5">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="0092-300-1234567"
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm sm:text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#0B5D51]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-slate-800 mb-1.5">
                      Preferred Clinic Branch
                    </label>
                    <select
                      value={formData.branch}
                      onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                      className="w-full px-3.5 py-3 rounded-xl border border-slate-300 text-sm sm:text-[15px] font-medium bg-white focus:outline-none focus:ring-2 focus:ring-[#0B5D51] cursor-pointer"
                    >
                      {CLINIC_BRANCHES.map((b) => (
                        <option key={b.id} value={b.name}>
                          {b.name}
                        </option>
                      ))}
                      <option value="Mobile Home or Farm Visit">Mobile Home or Farm Visit</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-bold text-slate-800 mb-1.5">
                    Inquiry Topic
                  </label>
                  <select
                    value={formData.topic}
                    onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                    className="w-full px-3.5 py-3 rounded-xl border border-slate-300 text-sm sm:text-[15px] font-medium bg-white focus:outline-none focus:ring-2 focus:ring-[#0B5D51] cursor-pointer"
                  >
                    {INQUIRY_TOPICS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-bold text-slate-800 mb-1.5">
                    Your Message *
                  </label>
                  <textarea
                    rows={5}
                    required
                    minLength={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your pet or livestock needs, questions about procedures, or preferred call back time..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm sm:text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#0B5D51]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl bg-[#0B5D51] hover:bg-[#073B34] text-white text-sm sm:text-base font-extrabold flex items-center justify-center gap-2 shadow-lg transition-colors cursor-pointer disabled:opacity-60"
                >
                  <Send size={17} />
                  <span>{isSubmitting ? "Sending Message..." : "Send Veterinary Inquiry"}</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <MonteVetFooter />
    </main>
  );
}
