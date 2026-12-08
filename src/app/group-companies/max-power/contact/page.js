"use client";

import React, { useState } from "react";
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
  MaxPowerNavbar,
  MaxPowerFooter,
  SectionLabel,
  SectionHeading,
} from "../components/MaxPowerShared";

const OFFICES = [
  {
    city: "Lahore Headquarters (Principal Power & Grid EPC Desk)",
    address: "First Floor, Rehman Centre-2, Near Zakir Tikka, Service Lane Ring Road, Near ASK-11 Gate #3, Lahore.",
    phone: "0092-42-38924737 / 0092-321-8431665",
    whatsapp: "0092-304-7527498",
    email: "info@roysons.org",
    timing: "Mon to Sat: 9:00 AM to 6:00 PM (Grid Control Desk 24/7)",
    tag: "Principal HQ",
  },
  {
    city: "Islamabad & Northern Grid Operations Desk (Blue Area)",
    address: "Executive Corporate Tower, Jinnah Avenue, Blue Area, Islamabad",
    phone: "0092-321-8431665",
    whatsapp: "0092-304-7527498",
    email: "islamabad.power@roysons.org",
    timing: "Mon to Sat: 9:00 AM to 6:00 PM",
    tag: "Capital Power Hub",
  },
  {
    city: "Karachi, Sindh & Thar Energy Corridor Desk",
    address: "Financial Trade Center, Shahrah e Faisal / Port Qasim Industrial, Karachi",
    phone: "0092-42-38924737",
    whatsapp: "0092-304-7527498",
    email: "karachi.power@roysons.org",
    timing: "Mon to Sat: 9:00 AM to 6:00 PM",
    tag: "South & Thar Desk",
  },
];

const INITIAL_FORM = {
  name: "",
  email: "",
  phone: "",
  organization: "",
  sector: "Heavy Manufacturing & Industrial Complex",
  solution: "Utility Scale Solar PV Farm EPC (10MW to 100MW)",
  capacity: "20 MW to 50 MW Required",
  city: "Lahore / Central Punjab",
  message: "",
};

export default function MaxPowerContactPage() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ type: null, message: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const cleanName = formData.name.trim();
    const cleanEmail = formData.email.trim();
    const cleanPhone = formData.phone.trim();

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
        message: "Please enter a valid official email address.",
      });
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: "" });

    try {
      const res = await fetch("/api/company-contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companySlug: "max-power",
          companyName: "Max Power Corporation",
          fullName: cleanName,
          email: cleanEmail,
          phone: cleanPhone,
          subject: `Power Project: ${formData.solution} (${formData.sector})`,
          message:
            formData.message.trim() ||
            `Requested ${formData.solution} · Capacity: ${formData.capacity} in ${formData.city} (${formData.sector})`,
          additionalFields: {
            organization: formData.organization.trim(),
            sector: formData.sector,
            solution: formData.solution,
            capacity: formData.capacity,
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
            "Your power project inquiry has been registered. Our electrical transmission systems engineer will contact you within 24 hours.",
        });
        setFormData(INITIAL_FORM);
      } else {
        setSubmitStatus({
          type: "error",
          message:
            data.message ||
            "Failed to submit power project inquiry. Please verify your details and try again.",
        });
      }
    } catch {
      setSubmitStatus({
        type: "error",
        message:
          "An unexpected network error occurred. Please try again or call our 24/7 engineering hotline.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-white text-[#0B2545] font-sans antialiased overflow-x-hidden">
      <MaxPowerNavbar />

      {/* Hero Section */}
      <section
        className="relative py-10 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8 border-b bg-gradient-to-b from-[#F8FAFC] to-white"
        style={{ borderColor: theme.border }}
      >
        <div className="w-full max-w-[1400px] mx-auto">
          <div className="text-center max-w-3xl mx-auto">
            <SectionLabel center>Engineering &amp; EPC Sales Desk</SectionLabel>

            <h1
              className="text-3xl sm:text-4xl lg:text-[46px] font-black tracking-tight leading-[1.14] uppercase mb-4"
              style={{ color: theme.navy }}
            >
              Commission Power Projects &amp;{" "}
              <span style={{ color: theme.teal }}>Consult Our Engineers</span>
            </h1>

            <p
              className="text-base sm:text-lg font-medium leading-relaxed mb-6"
              style={{ color: theme.textMuted }}
            >
              Whether you are planning a utility scale solar park, 132kV 500kV NTDC substation, Thar or Chagai mine electrification microgrid, or containerized BESS installation, our PEC C A engineering team provides turnkey EPC support.
            </p>

            <div
              className="inline-flex flex-wrap items-center justify-center gap-4 px-5 py-3.5 rounded-2xl border bg-white shadow-xs"
              style={{ borderColor: theme.border }}
            >
              <div className="flex items-center gap-2 text-sm font-bold" style={{ color: theme.navy }}>
                <Phone size={16} style={{ color: theme.teal }} />
                <span>Power Systems Line:</span>
                <a
                  href="tel:00924238924737"
                  className="hover:underline text-sm sm:text-base font-extrabold"
                  style={{ color: theme.teal }}
                >
                  0092-42-38924737
                </a>
              </div>
              <span className="hidden sm:inline text-slate-300">|</span>
              <div className="flex items-center gap-2 text-sm font-bold" style={{ color: theme.navy }}>
                <MessageCircle size={16} style={{ color: "#25D366" }} />
                <span>WhatsApp:</span>
                <a
                  href="https://wa.me/923047527498"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline text-sm sm:text-base font-extrabold"
                  style={{ color: theme.teal }}
                >
                  0092-304-7527498
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Quotation & Office Grid */}
      <section
        className="py-11 sm:py-14 px-4 sm:px-6 lg:px-8 border-b bg-white"
        style={{ borderColor: theme.border }}
      >
        <div className="w-full max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Contact Information */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <SectionLabel>Engineering Bureaus &amp; Regional Stations</SectionLabel>
                <SectionHeading className="mb-3">Regional Power Desks</SectionHeading>
                <p
                  className="text-base font-normal leading-relaxed"
                  style={{ color: theme.textMuted }}
                >
                  Our electrical engineers and field dispatch crews coordinate transformer commissioning, grid interconnection studies, mining corridor electrification, and 24/7 plant O&amp;M across Pakistan.
                </p>
              </div>

              <div className="space-y-4">
                {OFFICES.map((office) => (
                  <div
                    key={office.city}
                    className="mp-card p-5 sm:p-6 rounded-2xl bg-white shadow-xs space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="text-base sm:text-lg font-extrabold leading-snug" style={{ color: theme.navy }}>
                        {office.city}
                      </h4>
                      <span
                        className="text-xs font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#F8FAFC] border shrink-0"
                        style={{ borderColor: theme.border, color: theme.teal }}
                      >
                        {office.tag}
                      </span>
                    </div>

                    <div className="space-y-2 text-sm font-medium text-slate-600">
                      <div className="flex items-start gap-2.5">
                        <MapPin size={16} className="flex-shrink-0 mt-0.5" style={{ color: theme.teal }} />
                        <span>{office.address}</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Phone size={16} className="flex-shrink-0" style={{ color: theme.teal }} />
                        <span className="font-bold text-slate-800">{office.phone}</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <MessageCircle size={16} className="flex-shrink-0" style={{ color: "#25D366" }} />
                        <span>{office.whatsapp}</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Mail size={16} className="flex-shrink-0" style={{ color: theme.teal }} />
                        <span>{office.email}</span>
                      </div>
                      <div className="flex items-center gap-2.5 pt-1">
                        <Clock size={16} className="flex-shrink-0" style={{ color: theme.teal }} />
                        <span className="font-semibold text-slate-700">{office.timing}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Booking Form */}
            <div className="lg:col-span-7">
              <div
                className="p-6 sm:p-9 rounded-3xl border bg-white shadow-lg"
                style={{ borderColor: theme.border }}
              >
                <div className="mb-6">
                  <span
                    className="text-xs sm:text-[13px] font-black uppercase tracking-widest block mb-1.5"
                    style={{ color: theme.teal }}
                  >
                    POWER EPC &amp; ENERGY SYSTEMS INQUIRY
                  </span>
                  <h3 className="text-2xl sm:text-[26px] font-black uppercase" style={{ color: theme.navy }}>
                    Submit Power Project Specifications
                  </h3>
                  <p className="text-sm sm:text-[15px] font-medium text-slate-600 mt-1.5">
                    Receive single line diagrams, tariff payback calculations, mining feeder designs, and turnkey EPC pricing models.
                  </p>
                </div>

                {submitStatus.type === "success" && (
                  <div
                    role="status"
                    className="mb-5 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-start gap-3 text-emerald-900 text-sm font-medium"
                  >
                    <CheckCircle2 size={20} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>{submitStatus.message}</span>
                  </div>
                )}

                {submitStatus.type === "error" && (
                  <div
                    role="alert"
                    className="mb-5 p-4 rounded-2xl bg-rose-50 border border-rose-200 flex items-start gap-3 text-rose-900 text-sm font-medium"
                  >
                    <ShieldCheck size={20} className="text-rose-600 flex-shrink-0 mt-0.5" />
                    <span>{submitStatus.message}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold mb-1.5" style={{ color: theme.navy }}>
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        minLength={2}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Engr. Mansoor Ahmed"
                        className="w-full px-4 py-3 rounded-xl border text-sm sm:text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#0D7A82] bg-white"
                        style={{ borderColor: theme.border }}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-bold mb-1.5" style={{ color: theme.navy }}>
                        Official Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="mansoor@powergeneration.com"
                        className="w-full px-4 py-3 rounded-xl border text-sm sm:text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#0D7A82] bg-white"
                        style={{ borderColor: theme.border }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold mb-1.5" style={{ color: theme.navy }}>
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="0092-300-1234567"
                        className="w-full px-4 py-3 rounded-xl border text-sm sm:text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#0D7A82] bg-white"
                        style={{ borderColor: theme.border }}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-bold mb-1.5" style={{ color: theme.navy }}>
                        Company / Organization Name
                      </label>
                      <input
                        type="text"
                        value={formData.organization}
                        onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                        placeholder="e.g. Indus Power & Mining Energy Ltd"
                        className="w-full px-4 py-3 rounded-xl border text-sm sm:text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#0D7A82] bg-white"
                        style={{ borderColor: theme.border }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold mb-1.5" style={{ color: theme.navy }}>
                        Industry Sector
                      </label>
                      <select
                        value={formData.sector}
                        onChange={(e) => setFormData({ ...formData, sector: e.target.value })}
                        className="w-full px-3.5 py-3 rounded-xl border text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#0D7A82] bg-white cursor-pointer"
                        style={{ borderColor: theme.border }}
                      >
                        <option value="Heavy Manufacturing & Industrial Complex">Heavy Manufacturing &amp; Industrial</option>
                        <option value="Mining & Mineral Extraction Corridor">Mining &amp; Mineral Corridor (Thar / Chagai / Salt Range)</option>
                        <option value="Independent Power Producer (IPP)">Independent Power Producer (IPP)</option>
                        <option value="Government Utility (NTDC / DISCO / KE)">Government Utility (NTDC / DISCO / KE)</option>
                        <option value="Textile & Spinning Mill">Textile / Cement / Industrial Mill</option>
                        <option value="Special Economic Zone (SEZ)">Special Economic Zone (SEZ)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-bold mb-1.5" style={{ color: theme.navy }}>
                        Project Region / Corridor
                      </label>
                      <select
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className="w-full px-3.5 py-3 rounded-xl border text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#0D7A82] bg-white cursor-pointer"
                        style={{ borderColor: theme.border }}
                      >
                        <option value="Lahore / Central Punjab">Lahore / Central Punjab</option>
                        <option value="Tharparkar / Thar Coalfield, Sindh">Tharparkar / Thar Coalfield (Sindh)</option>
                        <option value="Chagai / Balochistan Mining Belt">Chagai / Balochistan Mining Belt</option>
                        <option value="Karachi / Gharo Jhimpir Corridor">Karachi / Gharo Jhimpir Corridor</option>
                        <option value="Salt Range / Khewra & M-3 SEZ">Salt Range / Khewra &amp; M-3 Faisalabad</option>
                        <option value="Bahawalpur / South Punjab">Bahawalpur / South Punjab</option>
                        <option value="Islamabad / KP & Northern Grid">Islamabad / KP &amp; Northern Grid</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold mb-1.5" style={{ color: theme.navy }}>
                        Required Solution
                      </label>
                      <select
                        value={formData.solution}
                        onChange={(e) => setFormData({ ...formData, solution: e.target.value })}
                        className="w-full px-3.5 py-3 rounded-xl border text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#0D7A82] bg-white cursor-pointer"
                        style={{ borderColor: theme.border }}
                      >
                        <option value="Utility Scale Solar PV Farm EPC (10MW to 100MW)">Utility Solar Farm EPC</option>
                        <option value="132kV / 220kV / 500kV Substation EPC">132kV 500kV Substation &amp; Mine Feeder EPC</option>
                        <option value="Mining Hybrid Solar + BESS Microgrid">Mining Hybrid Solar + BESS Microgrid</option>
                        <option value="Industrial Combined Cycle Gas / Coal Co Gen">Thermal, Coal &amp; Captive Co Gen Plant</option>
                        <option value="Containerized BESS Battery Energy Storage">Grid Scale BESS Storage (1 to 50 MWh)</option>
                        <option value="Medium Voltage Switchgear & SCADA">MV Switchgear &amp; IEC 61850 SCADA</option>
                        <option value="Full Plant Operations & Maintenance (O&M)">24/7 Plant O&amp;M Contract</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-bold mb-1.5" style={{ color: theme.navy }}>
                        Power Capacity
                      </label>
                      <select
                        value={formData.capacity}
                        onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                        className="w-full px-3.5 py-3 rounded-xl border text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#0D7A82] bg-white cursor-pointer"
                        style={{ borderColor: theme.border }}
                      >
                        <option value="1 MW to 5 MW Required">1 MW to 5 MW</option>
                        <option value="5 MW to 20 MW Required">5 MW to 20 MW</option>
                        <option value="20 MW to 50 MW Required">20 MW to 50 MW</option>
                        <option value="50 MW to 200+ MW Utility Project">50 MW to 200+ MW Utility</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold mb-1.5" style={{ color: theme.navy }}>
                      Project Specifications &amp; Grid Interconnection
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Specify site coordinates, nearest NTDC/DISCO grid station distance, mine/plant peak load, voltage level (11kV/132kV/220kV), and target COD..."
                      className="w-full px-4 py-3 rounded-xl border text-sm sm:text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#0D7A82] bg-white"
                      style={{ borderColor: theme.border }}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 rounded-xl text-sm sm:text-base font-bold text-white flex items-center justify-center gap-2 shadow-md transition-all duration-300 hover:opacity-95 cursor-pointer disabled:opacity-50"
                    style={{ backgroundColor: theme.navy }}
                  >
                    <Send size={17} />
                    <span>
                      {isSubmitting
                        ? "Transmitting Power Project Request..."
                        : "Submit Power EPC Proposal Request"}
                    </span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <MaxPowerFooter />
    </main>
  );
}
