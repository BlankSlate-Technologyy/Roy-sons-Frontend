"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  Headphones,
  CheckCircle2,
  ArrowRight,
  Send,
  MessageCircle,
} from "lucide-react";
import {
  theme,
  PakMedicalNavbar,
  PakMedicalFooter,
  SectionLabel,
  SectionHeading,
} from "../components/PakMedicalShared";

const OFFICES = [
  {
    city: "Lahore Headquarters (Hospital Engineering & Clean Rooms)",
    address: "First Floor, Rehman Centre-2, Near Zakir Tikka, Service Lane Ring Road, Near ASK-11 Gate #3, Lahore.",
    phone: "0092-42-38924737 / 0092-321-8431665",
    whatsapp: "0092-304-7527498",
    email: "info@roysons.org",
    timing: "Mon to Sat: 9:00 AM to 6:00 PM (Emergency Hospital Support 24/7)",
    tag: "Principal HQ",
  },
  {
    city: "Islamabad Capital Healthcare Operations (Blue Area)",
    address: "Executive Corporate Tower, Jinnah Avenue, Blue Area, Islamabad",
    phone: "0092-321-8431665",
    whatsapp: "0092-304-7527498",
    email: "islamabad.med@roysons.org",
    timing: "Mon to Sat: 9:00 AM to 6:00 PM",
    tag: "Capital Medical Hub",
  },
  {
    city: "Karachi Regional Coastal Medical Center",
    address: "Financial Trade Center, Shahrah e Faisal / Korangi Medical Zone, Karachi",
    phone: "0092-42-38924737",
    whatsapp: "0092-304-7527498",
    email: "karachi.med@roysons.org",
    timing: "Mon to Sat: 9:00 AM to 6:00 PM",
    tag: "Coastal Medical Desk",
  },
];

const QUICK_PACKAGES = [
  "Modular Operation Theatre Suite (UltraMOT)",
  "ISO 14644 Clean Room System",
  "Medical Gas Pipeline (MGPS) HTM 02 to 01",
  "Hygienic Hospital HVAC & HEPA",
  "Complete Turnkey Hospital EPC",
  "Central Sterile Supply (CSSD)",
  "Annual Maintenance & Validation (AMC)",
];

export default function PakMedicalContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    organization: "",
    sector: "Tertiary Care Teaching Hospital",
    solution: "Modular Operation Theatre Suite (UltraMOT)",
    scale: "2 to 5 Operation Theatres / Suites",
    city: "Lahore",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ type: null, message: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: "" });

    try {
      const res = await fetch("/group-companies/pak-janitorial/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.name,
          email: formData.email,
          phone: formData.phone,
          subject: `Medical Supplies: ${formData.solution} (${formData.sector})`,
          message:
            formData.message.trim() ||
            `Organization: ${formData.organization} | Sector: ${formData.sector} | Package: ${formData.solution} | Scale: ${formData.scale} in ${formData.city}`,
          additionalFields: {
            organization: formData.organization,
            sector: formData.sector,
            solution: formData.solution,
            scale: formData.scale,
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
            "Your medical infrastructure inquiry has been registered. Our principal biomedical engineer will contact you within 24 hours.",
        });
        setFormData({
          name: "",
          email: "",
          phone: "",
          organization: "",
          sector: "Tertiary Care Teaching Hospital",
          solution: "Modular Operation Theatre Suite (UltraMOT)",
          scale: "2 to 5 Operation Theatres / Suites",
          city: "Lahore",
          message: "",
        });
      } else {
        setSubmitStatus({
          type: "error",
          message: data.message || "Failed to submit medical supplies inquiry. Please try again.",
        });
      }
    } catch {
      setSubmitStatus({
        type: "error",
        message: "An unexpected network error occurred. Please try again or call our hotline.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-white text-[#1E2A3A] font-sans antialiased overflow-x-hidden">
      <PakMedicalNavbar />

      {/* 1. EDITORIAL CONTACT HERO */}
      <section className="relative py-10 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8 border-b border-[#D2E4F5] bg-[#F4F8FD]">
        <div className="mx-auto max-w-screen-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              <SectionLabel>Hospital Consultation &amp; Scoping</SectionLabel>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.12] uppercase mb-5 text-[#0A2540]">
                LET&apos;S BUILD BETTER <span className="text-[#1A4FA0]">HEALTHCARE ENVIRONMENTS</span>
              </h1>

              <p className="text-[16px] sm:text-[17.5px] font-medium leading-relaxed mb-7 max-w-2xl" style={{ color: theme.textMuted }}>
                Connect with our principal biomedical engineers, cleanroom HVAC specialists, and hospital MEP designers. We support healthcare institutions nationwide from initial architectural zoning to final ISO qualification.
              </p>

              <div className="flex flex-wrap gap-3.5">
                <a
                  href="#contact-form"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-[15px] font-extrabold text-white bg-[#1A4FA0] hover:bg-[#0E3570] shadow-md transition-all cursor-pointer"
                >
                  <span>Request a Consultation</span>
                  <ArrowRight size={17} />
                </a>
                <a
                  href="tel:00924238924737"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-[15px] font-extrabold border-2 border-[#0A2540] bg-white text-[#0A2540] hover:bg-[#F4F8FD] transition-all cursor-pointer"
                >
                  <Phone size={16} className="text-[#1A4FA0]" />
                  <span>0092-42-38924737</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 w-full flex justify-center">
              <div className="relative w-full max-w-[520px] h-[320px] sm:h-[380px] rounded-3xl overflow-hidden shadow-xl border border-[#D2E4F5] group bg-white">
                <Image
                  src="/images/pakmedical/contact_hero.jpg"
                  alt="Pakistan Medical Supplies Hospital Engineering Consultancy Headquarters"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  priority
                  sizes="(max-width: 1024px) 100vw, 520px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540]/90 via-transparent to-transparent flex items-end p-5">
                  <div className="bg-white/95 backdrop-blur-md rounded-2xl p-4 border border-[#D2E4F5] shadow-lg w-full">
                    <p className="text-[13px] font-black uppercase tracking-wider mb-1 text-[#0D7C85]">
                      Direct Technical Consultation
                    </p>
                    <p className="text-[15px] font-extrabold text-[#0A2540]">
                      Lahore HQ · Islamabad Blue Area · Karachi
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TECHNICAL SCOPING FORM & CONSULTATION DETAILS */}
      <section id="contact-form" className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 border-b border-[#D2E4F5] bg-white">
        <div className="mx-auto max-w-screen-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Left Column: Context & Visuals */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
              <div>
                <SectionLabel>Direct Engineering Inquiry</SectionLabel>
                <SectionHeading>REQUEST A TECHNICAL CONSULTATION</SectionHeading>
                <p className="text-[15.5px] font-medium leading-relaxed mt-3 mb-5" style={{ color: theme.textMuted }}>
                  Fill out our clinical scoping form. Our medical facility engineers will review your requirements, prepare initial layout sketches, and arrange an on site or virtual engineering assessment.
                </p>

                <div className="relative w-full h-56 rounded-3xl overflow-hidden border border-[#D2E4F5] shadow-md mb-5">
                  <Image
                    src="/gateway/industry_diaglabs.jpg"
                    alt="Clinical Engineering & Diagnostic Facility Technical Consultation"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 500px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540]/80 via-transparent to-transparent flex items-end p-4">
                    <span className="text-[13.5px] font-extrabold text-white">
                      Complimentary Conceptual Feasibility &amp; MEP Review
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#F4F8FD] border border-[#D2E4F5]">
                    <ShieldCheck size={22} className="text-[#0D7C85] flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-[14.5px] font-extrabold text-[#0A2540] uppercase">Non Disclosure Guaranteed</h4>
                      <p className="text-[13.5px] font-medium" style={{ color: theme.textMuted }}>
                        All architectural plans and hospital schematics are kept confidential.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#F4F8FD] border border-[#D2E4F5]">
                    <Headphones size={22} className="text-[#1A4FA0] flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-[14.5px] font-extrabold text-[#0A2540] uppercase">Rapid 24 Hour Engineer Callback</h4>
                      <p className="text-[13.5px] font-medium" style={{ color: theme.textMuted }}>
                        Direct coordination with a certified biomedical &amp; cleanroom lead.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-5 rounded-2xl border border-[#38BDF8]/30 bg-[#0A2540] text-white">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-full bg-white/15 flex items-center justify-center text-[#38BDF8] flex-shrink-0">
                    <Headphones size={22} />
                  </div>
                  <div>
                    <p className="text-[14px] font-extrabold uppercase text-[#38BDF8]">24/7 Critical Hospital Support</p>
                    <p className="text-[14.5px] font-semibold text-white">
                      Oxygen leak or HVAC failure? Call: 0092-321-8431665
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Form */}
            <div className="lg:col-span-7">
              <div className="bg-[#F4F8FD]/60 rounded-3xl border border-[#D2E4F5] p-6 sm:p-9 shadow-xl">
                <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#0A2540] mb-2">
                  Healthcare Facility Scoping Form
                </h3>
                <p className="text-[15px] font-medium mb-6" style={{ color: theme.textMuted }}>
                  Select your target engineering package and share facility specifications for a tailored proposal.
                </p>

                {/* Quick Select Engineering Package Pills */}
                <div className="mb-6">
                  <p className="text-[13px] font-extrabold uppercase tracking-wider text-[#0A2540] mb-2.5">
                    Quick Select Engineering Package:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {QUICK_PACKAGES.map((pkg) => {
                      const active = formData.solution === pkg;
                      return (
                        <button
                          key={pkg}
                          type="button"
                          onClick={() => setFormData({ ...formData, solution: pkg })}
                          className={`px-3.5 py-2 rounded-xl text-[13px] font-bold transition-all cursor-pointer border ${
                            active
                              ? "bg-[#1A4FA0] text-white border-[#1A4FA0] shadow-xs"
                              : "bg-white text-[#0A2540] border-[#D2E4F5] hover:border-[#1A4FA0]"
                          }`}
                        >
                          {pkg}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {submitStatus.type && (
                  <div
                    className={`p-4 rounded-2xl mb-6 text-[14.5px] font-semibold flex items-start gap-3 ${
                      submitStatus.type === "success"
                        ? "bg-emerald-50 text-emerald-900 border border-emerald-200"
                        : "bg-rose-50 text-rose-900 border border-rose-200"
                    }`}
                  >
                    <CheckCircle2 size={20} className="flex-shrink-0 mt-0.5" />
                    <span>{submitStatus.message}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[13.5px] font-extrabold uppercase tracking-wider text-[#0A2540] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Dr. / Engr. Muhammad Khan"
                        className="w-full px-4 py-3.5 rounded-xl border border-[#D2E4F5] text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#1A4FA0] bg-white text-[#0A2540]"
                      />
                    </div>

                    <div>
                      <label className="block text-[13.5px] font-extrabold uppercase tracking-wider text-[#0A2540] mb-1.5">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="engineer@hospital.com"
                        className="w-full px-4 py-3.5 rounded-xl border border-[#D2E4F5] text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#1A4FA0] bg-white text-[#0A2540]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[13.5px] font-extrabold uppercase tracking-wider text-[#0A2540] mb-1.5">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="0321-8431665"
                        className="w-full px-4 py-3.5 rounded-xl border border-[#D2E4F5] text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#1A4FA0] bg-white text-[#0A2540]"
                      />
                    </div>

                    <div>
                      <label className="block text-[13.5px] font-extrabold uppercase tracking-wider text-[#0A2540] mb-1.5">
                        Hospital / Organization *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.organization}
                        onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                        placeholder="Teaching Hospital / Pharma Ltd."
                        className="w-full px-4 py-3.5 rounded-xl border border-[#D2E4F5] text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#1A4FA0] bg-white text-[#0A2540]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[13.5px] font-extrabold uppercase tracking-wider text-[#0A2540] mb-1.5">
                        Facility Type
                      </label>
                      <select
                        value={formData.sector}
                        onChange={(e) => setFormData({ ...formData, sector: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-xl border border-[#D2E4F5] text-[15px] font-semibold focus:outline-none focus:ring-2 focus:ring-[#1A4FA0] bg-white text-[#0A2540] cursor-pointer"
                      >
                        <option>Tertiary Care Teaching Hospital</option>
                        <option>Private Multi Specialty Surgical Center</option>
                        <option>Pharmaceutical Manufacturing Plant</option>
                        <option>Government / Military Healthcare Unit</option>
                        <option>Biotechnology &amp; Research Lab</option>
                        <option>Diagnostic &amp; Imaging Facility</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[13.5px] font-extrabold uppercase tracking-wider text-[#0A2540] mb-1.5">
                        Primary Engineering Package
                      </label>
                      <select
                        value={formData.solution}
                        onChange={(e) => setFormData({ ...formData, solution: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-xl border border-[#D2E4F5] text-[15px] font-semibold focus:outline-none focus:ring-2 focus:ring-[#1A4FA0] bg-white text-[#0A2540] cursor-pointer"
                      >
                        {QUICK_PACKAGES.map((pkg) => (
                          <option key={pkg} value={pkg}>
                            {pkg}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[13.5px] font-extrabold uppercase tracking-wider text-[#0A2540] mb-1.5">
                        Project Scale / Units
                      </label>
                      <select
                        value={formData.scale}
                        onChange={(e) => setFormData({ ...formData, scale: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-xl border border-[#D2E4F5] text-[15px] font-semibold focus:outline-none focus:ring-2 focus:ring-[#1A4FA0] bg-white text-[#0A2540] cursor-pointer"
                      >
                        <option>1 to 2 Operation Theatres / Suites</option>
                        <option>2 to 5 Operation Theatres / Suites</option>
                        <option>6+ Operation Theatres (Large Complex)</option>
                        <option>100 to 250 Bed Hospital Network</option>
                        <option>250 to 500+ Bed Hospital Network</option>
                        <option>5,000 to 20,000+ Sq Ft Clean Room</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[13.5px] font-extrabold uppercase tracking-wider text-[#0A2540] mb-1.5">
                        City / Location
                      </label>
                      <input
                        type="text"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        placeholder="Lahore / Islamabad / Karachi..."
                        className="w-full px-4 py-3.5 rounded-xl border border-[#D2E4F5] text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#1A4FA0] bg-white text-[#0A2540]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[13.5px] font-extrabold uppercase tracking-wider text-[#0A2540] mb-1.5">
                      Scope Overview / Special Technical Specifications
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Specify your project timelines, square footage, cleanroom class (e.g. ISO 7 or GMP Grade B), medical gas outlet counts, or existing civil stage..."
                      className="w-full px-4 py-3.5 rounded-xl border border-[#D2E4F5] text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#1A4FA0] bg-white text-[#0A2540]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl text-[15.5px] font-extrabold uppercase tracking-wider text-white bg-[#1A4FA0] hover:bg-[#0E3570] transition-all flex items-center justify-center gap-2.5 shadow-lg cursor-pointer disabled:opacity-50"
                  >
                    <Send size={18} />
                    <span>
                      {isSubmitting ? "Transmitting Inquiry..." : "Submit Engineering Scoping Request"}
                    </span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. REGIONAL OFFICE DESKS */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 bg-[#F4F8FD]">
        <div className="mx-auto max-w-screen-xl">
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-9">
            <SectionLabel center>Regional Engineering Desks</SectionLabel>
            <SectionHeading center>OUR NATIONAL OPERATIONAL FOOTPRINT</SectionHeading>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {OFFICES.map((office) => (
              <div
                key={office.city}
                className="p-6 rounded-3xl border border-[#D2E4F5] bg-white flex flex-col justify-between shadow-xs hover:shadow-md transition-all"
              >
                <div>
                  <span className="inline-block text-[12.5px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-[#F4F8FD] border border-[#D2E4F5] text-[#0D7C85] mb-3">
                    {office.tag}
                  </span>
                  <h4 className="text-[18px] font-black uppercase tracking-tight text-[#0A2540] mb-4 leading-snug">
                    {office.city}
                  </h4>

                  <div className="space-y-3 text-[14.5px] font-medium mb-6" style={{ color: theme.textMuted }}>
                    <div className="flex items-start gap-2.5">
                      <MapPin size={17} className="text-[#1A4FA0] flex-shrink-0 mt-0.5" />
                      <span>{office.address}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Phone size={17} className="text-[#1A4FA0] flex-shrink-0" />
                      <a href={`tel:${office.phone.split(" / ")[0]}`} className="font-extrabold text-[#0A2540] hover:underline">
                        {office.phone}
                      </a>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <MessageCircle size={17} className="text-[#0D7C85] flex-shrink-0" />
                      <span>WhatsApp: {office.whatsapp}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Mail size={17} className="text-[#1A4FA0] flex-shrink-0" />
                      <a href={`mailto:${office.email}`} className="hover:underline">
                        {office.email}
                      </a>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Clock size={17} className="text-[#0D7C85] flex-shrink-0" />
                      <span className="font-semibold text-[#0A2540]">{office.timing}</span>
                    </div>
                  </div>
                </div>

                <a
                  href={`tel:${office.phone.split(" / ")[0]}`}
                  className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl border-2 border-[#0A2540] text-[14px] font-extrabold text-[#0A2540] hover:bg-[#0A2540] hover:text-white transition-colors"
                >
                  <Phone size={15} />
                  <span>Call Desk Directly</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PakMedicalFooter />
    </main>
  );
}
