"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  CalendarCheck,
  CheckCircle2,
  Clock,
  MessageCircle,
  PawPrint,
  Phone,
  Send,
  ShieldAlert,
  Stethoscope,
} from "lucide-react";
import {
  CLINIC_BASE_PATH,
  CLINIC_CONFIG,
  CLINIC_BRANCHES,
  VET_DOCTORS,
  VISIT_TYPES,
  ANIMAL_SPECIES,
  TIME_SLOTS,
  getWhatsAppLink,
} from "../data/clinic-config";
import { VETERINARY_SERVICES } from "../data/services-data";
import {
  MonteVetNavbar,
  MonteVetFooter,
  SectionLabel,
} from "./MonteVetShared";

function getTodayDateString() {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

export default function BookingClient() {
  const [formData, setFormData] = useState({
    ownerName: "",
    email: "",
    phone: "",
    petName: "",
    species: ANIMAL_SPECIES[0],
    service: VETERINARY_SERVICES[0].title,
    visitType: VISIT_TYPES[0],
    branch: CLINIC_BRANCHES[0].name,
    preferredDoctor: "First Available Specialist",
    preferredDate: "",
    preferredTime: TIME_SLOTS[0],
    urgency: "Standard Appointment",
    symptoms: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [confirmation, setConfirmation] = useState(null);

  useEffect(() => {
    const today = getTodayDateString();
    const params =
      typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;
    const preService = params?.get("service");
    const preDoctor = params?.get("doctor");
    const preVisitType = params?.get("visitType");

    setFormData((prev) => ({
      ...prev,
      preferredDate: prev.preferredDate || today,
      service:
        preService && VETERINARY_SERVICES.some((s) => s.title === preService)
          ? preService
          : prev.service,
      preferredDoctor:
        preDoctor && VET_DOCTORS.some((d) => d.name === preDoctor)
          ? preDoctor
          : prev.preferredDoctor,
      visitType:
        preVisitType && VISIT_TYPES.includes(preVisitType)
          ? preVisitType
          : prev.visitType,
    }));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (formData.ownerName.trim().length < 2) {
      setErrorMsg("Please enter your full name (at least 2 characters).");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch(`${CLINIC_BASE_PATH}/api/appointment`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          ownerName: formData.ownerName.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          petName: formData.petName.trim() || "Patient",
          symptoms: formData.symptoms.trim(),
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        setConfirmation(data);
      } else {
        setErrorMsg(
          data.message || "Could not complete your booking request. Please try again."
        );
      }
    } catch {
      setErrorMsg(
        "Network error while sending your booking. Please call our desk or confirm via WhatsApp."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappConfirmLink = confirmation
    ? getWhatsAppLink(
        `Hello MONTE VET SERVICES! My online appointment ref is ${confirmation.bookingRef}. Owner: ${confirmation.data.ownerName}, Pet/Animal: ${confirmation.data.petName} (${confirmation.data.species}), Service: ${confirmation.data.service}, Visit: ${confirmation.data.visitType}, Date: ${confirmation.data.preferredDate} (${confirmation.data.preferredTime}).`
      )
    : getWhatsAppLink();

  return (
    <main className="min-h-screen bg-white text-[#0F172A] overflow-x-hidden">
      <MonteVetNavbar />

      {/* ─── Header ─── */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 border-b border-slate-200 bg-gradient-to-b from-emerald-50/60 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <SectionLabel center>Online Appointment &amp; Consultation Desk</SectionLabel>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900 mb-3">
            Book Your <span className="text-[#0B5D51]">Veterinary Appointment</span> Online
          </h1>
          <p className="text-base sm:text-lg text-slate-600 font-medium leading-relaxed">
            Reserve an in clinic hospital checkup, mobile doorstep home visit, live online video telemedicine call, or on farm livestock consultation.
          </p>
        </div>
      </section>

      {/* ─── Form + Quick Help Sidebar ─── */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 bg-slate-50/50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Booking Form Column */}
          <div className="lg:col-span-8">
            {confirmation ? (
              <div className="rounded-3xl border border-emerald-200 bg-white p-7 sm:p-10 shadow-lg space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-[#0B5D51] flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 size={30} />
                  </div>
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[#0B5D51] text-xs font-extrabold uppercase tracking-wider mb-1.5">
                      Booking Reference: {confirmation.bookingRef}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                      Appointment Request Confirmed!
                    </h2>
                    <p className="text-sm sm:text-base text-slate-600 mt-1">
                      {confirmation.message}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 rounded-2xl bg-slate-50 border border-slate-200 p-5 text-sm">
                  <div>
                    <span className="text-xs font-bold uppercase text-slate-500 block">Owner / Contact</span>
                    <span className="font-extrabold text-slate-900">{confirmation.data.ownerName}</span>
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase text-slate-500 block">Patient &amp; Species</span>
                    <span className="font-extrabold text-slate-900">
                      {confirmation.data.petName} ({confirmation.data.species})
                    </span>
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase text-slate-500 block">Requested Treatment</span>
                    <span className="font-extrabold text-[#0B5D51]">{confirmation.data.service}</span>
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase text-slate-500 block">Visit Mode</span>
                    <span className="font-extrabold text-slate-900">{confirmation.data.visitType}</span>
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase text-slate-500 block">Preferred Date &amp; Time</span>
                    <span className="font-extrabold text-slate-900">
                      {confirmation.data.preferredDate} · {confirmation.data.preferredTime}
                    </span>
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase text-slate-500 block">Branch &amp; Doctor</span>
                    <span className="font-extrabold text-slate-900">
                      {confirmation.data.branch} ({confirmation.data.preferredDoctor})
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={whatsappConfirmLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-extrabold shadow-md transition-colors"
                  >
                    <MessageCircle size={17} />
                    <span>Fast Track Confirmation on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmation(null);
                      setFormData((prev) => ({ ...prev, petName: "", symptoms: "" }));
                    }}
                    className="px-6 py-3.5 rounded-xl border border-slate-300 hover:border-[#0B5D51] text-slate-800 text-sm font-extrabold cursor-pointer transition-colors"
                  >
                    Book Another Appointment
                  </button>
                </div>
              </div>
            ) : (
              <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-md">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Visit Mode Pills */}
                  <div>
                    <label className="block text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-800 mb-2.5">
                      1. Choose Consultation Type *
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {VISIT_TYPES.map((vt) => {
                        const active = formData.visitType === vt;
                        const isEmergency = vt.includes("Emergency");
                        return (
                          <button
                            key={vt}
                            type="button"
                            onClick={() =>
                              setFormData((prev) => ({
                                ...prev,
                                visitType: vt,
                                urgency: isEmergency ? "Urgent Emergency" : "Standard Appointment",
                              }))
                            }
                            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-colors cursor-pointer ${
                              active
                                ? isEmergency
                                  ? "bg-red-600 text-white border-red-600 shadow-sm"
                                  : "bg-[#0B5D51] text-white border-[#0B5D51] shadow-sm"
                                : "bg-slate-50 text-slate-700 border-slate-200 hover:border-[#0B5D51]"
                            }`}
                          >
                            {vt}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {errorMsg && (
                    <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-sm font-semibold flex items-start gap-2.5">
                      <ShieldAlert size={18} className="flex-shrink-0 mt-0.5 text-red-600" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  {/* Owner Details */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs sm:text-sm font-bold text-slate-800 mb-1.5">
                        Owner / Representative Name *
                      </label>
                      <input
                        type="text"
                        required
                        minLength={2}
                        value={formData.ownerName}
                        onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                        placeholder="e.g. Saad Mahmood"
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
                  </div>

                  {/* Animal & Service */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs sm:text-sm font-bold text-slate-800 mb-1.5">
                        Pet Name or Farm Herd Name
                      </label>
                      <input
                        type="text"
                        value={formData.petName}
                        onChange={(e) => setFormData({ ...formData, petName: e.target.value })}
                        placeholder="e.g. Milo, Luna, or Al Noor Dairy Herd"
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm sm:text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#0B5D51]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs sm:text-sm font-bold text-slate-800 mb-1.5">
                        Animal Species *
                      </label>
                      <select
                        value={formData.species}
                        onChange={(e) => setFormData({ ...formData, species: e.target.value })}
                        className="w-full px-3.5 py-3 rounded-xl border border-slate-300 text-sm sm:text-[15px] font-medium bg-white focus:outline-none focus:ring-2 focus:ring-[#0B5D51] cursor-pointer"
                      >
                        {ANIMAL_SPECIES.map((sp) => (
                          <option key={sp} value={sp}>
                            {sp}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs sm:text-sm font-bold text-slate-800 mb-1.5">
                        Select Veterinary Service (25 Treatments) *
                      </label>
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full px-3.5 py-3 rounded-xl border border-slate-300 text-sm sm:text-[15px] font-medium bg-white focus:outline-none focus:ring-2 focus:ring-[#0B5D51] cursor-pointer"
                      >
                        {VETERINARY_SERVICES.map((svc) => (
                          <option key={svc.slug} value={svc.title}>
                            {svc.number}. {svc.title}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs sm:text-sm font-bold text-slate-800 mb-1.5">
                        Preferred Clinic Branch / Region *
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
                        <option value="Home / Farm Address (Punjab or Islamabad)">
                          Home / Farm Address (Punjab or Islamabad)
                        </option>
                        <option value="Online Video Call (Nationwide)">
                          Online Video Call (Nationwide)
                        </option>
                      </select>
                    </div>
                  </div>

                  {/* Doctor, Date, Time */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs sm:text-sm font-bold text-slate-800 mb-1.5">
                        Preferred Doctor
                      </label>
                      <select
                        value={formData.preferredDoctor}
                        onChange={(e) =>
                          setFormData({ ...formData, preferredDoctor: e.target.value })
                        }
                        className="w-full px-3.5 py-3 rounded-xl border border-slate-300 text-sm sm:text-[15px] font-medium bg-white focus:outline-none focus:ring-2 focus:ring-[#0B5D51] cursor-pointer"
                      >
                        <option value="First Available Specialist">First Available Specialist</option>
                        {VET_DOCTORS.map((d) => (
                          <option key={d.id} value={d.name}>
                            {d.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs sm:text-sm font-bold text-slate-800 mb-1.5">
                        Preferred Date *
                      </label>
                      <input
                        type="date"
                        required
                        value={formData.preferredDate}
                        onChange={(e) =>
                          setFormData({ ...formData, preferredDate: e.target.value })
                        }
                        className="w-full px-3.5 py-3 rounded-xl border border-slate-300 text-sm sm:text-[15px] font-medium bg-white focus:outline-none focus:ring-2 focus:ring-[#0B5D51]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs sm:text-sm font-bold text-slate-800 mb-1.5">
                        Preferred Time Window *
                      </label>
                      <select
                        value={formData.preferredTime}
                        onChange={(e) =>
                          setFormData({ ...formData, preferredTime: e.target.value })
                        }
                        className="w-full px-3.5 py-3 rounded-xl border border-slate-300 text-sm sm:text-[15px] font-medium bg-white focus:outline-none focus:ring-2 focus:ring-[#0B5D51] cursor-pointer"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Symptoms */}
                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-slate-800 mb-1.5">
                      Symptoms, Age, Breed, or Home / Farm Address Notes
                    </label>
                    <textarea
                      rows={4}
                      value={formData.symptoms}
                      onChange={(e) => setFormData({ ...formData, symptoms: e.target.value })}
                      placeholder="Share your animal's age, breed, symptoms, vaccination status, or home/farm location for mobile visits..."
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm sm:text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#0B5D51]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl bg-[#0B5D51] hover:bg-[#073B34] text-white text-sm sm:text-base font-extrabold flex items-center justify-center gap-2 shadow-lg transition-colors cursor-pointer disabled:opacity-60"
                  >
                    <Send size={17} />
                    <span>
                      {isSubmitting ? "Confirming Your Appointment..." : "Confirm Appointment Request"}
                    </span>
                  </button>
                </form>
              </div>
            )}
          </div>

          {/* Help & Emergency Sidebar */}
          <aside className="lg:col-span-4 space-y-5">
            <div className="rounded-3xl border border-red-200 bg-red-50/80 p-6 space-y-3.5">
              <div className="flex items-center gap-2 text-red-700 font-black text-sm uppercase tracking-wider">
                <ShieldAlert size={19} />
                <span>24/7 Emergency? Do Not Wait</span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                For choking, poisoning, trauma, seizures, or severe heatstroke, call our emergency ICU directly so our team prepares before you arrive.
              </p>
              <a
                href={CLINIC_CONFIG.emergencyPhoneHref}
                className="w-full py-3.5 px-4 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-extrabold flex items-center justify-center gap-2 transition-colors"
              >
                <Phone size={16} />
                <span>Call {CLINIC_CONFIG.emergencyPhoneDisplay}</span>
              </a>
            </div>

            <div className="rounded-3xl border border-emerald-200 bg-white p-6 space-y-4 shadow-xs">
              <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                <CalendarCheck size={19} className="text-[#0B5D51]" />
                <span>What Happens Next?</span>
              </h3>
              <ul className="space-y-3 text-sm text-slate-600 font-medium">
                {[
                  "Receive an instant reference code (MVS...) immediately upon submitting.",
                  "Our reception coordinator confirms your exact slot via phone or WhatsApp within 15 minutes.",
                  "Online telemedicine clients receive a direct secure video link prior to their call.",
                  "Mobile and farm visits include live arrival alerts before our doctor reaches.",
                ].map((step) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <CheckCircle2 size={16} className="text-[#0B5D51] flex-shrink-0 mt-0.5" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 space-y-3 shadow-xs">
              <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
                <Clock size={17} className="text-amber-600" />
                <span>Prefer Instant WhatsApp Booking?</span>
              </h3>
              <p className="text-sm text-slate-600">
                Send a quick message or voice note directly to our veterinary care desk.
              </p>
              <a
                href={getWhatsAppLink("Hello MONTE VET SERVICES, I would like to book an appointment.")}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-extrabold flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle size={17} />
                <span>Book via WhatsApp</span>
              </a>
              <div className="pt-2 flex items-center justify-between text-xs font-bold text-[#0B5D51]">
                <Link href={`${CLINIC_BASE_PATH}/services`} className="hover:underline inline-flex items-center gap-1">
                  <Stethoscope size={14} /> Browse 25 Services
                </Link>
                <Link href={`${CLINIC_BASE_PATH}/contact`} className="hover:underline inline-flex items-center gap-1">
                  <PawPrint size={14} /> Clinic Branches
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <MonteVetFooter />
    </main>
  );
}
