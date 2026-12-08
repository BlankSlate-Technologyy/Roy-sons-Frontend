"use client";

import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
} from "lucide-react";
import { RoysNavbar, RoysFooter } from "../_shared";

const INITIAL_FORM = {
  fullName: "",
  email: "",
  phone: "",
  company: "",
  inquiryType: "Turnkey Hospital Infrastructure",
  message: "",
};

export default function ContactPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleFormChange = (e) => {
    setErrorMsg("");
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    const trimmedName = form.fullName.trim();
    const trimmedEmail = form.email.trim();
    const trimmedMessage = form.message.trim();

    if (trimmedName.length < 2) {
      setErrorMsg("Please enter your full name (at least 2 characters).");
      return;
    }

    if (trimmedMessage.length < 5) {
      setErrorMsg("Please provide brief details of your project or inquiry.");
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch("/api/company-contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companySlug: "roys-roys",
          companyName: "Roys & Roys International",
          fullName: trimmedName,
          email: trimmedEmail,
          phone: form.phone.trim(),
          subject: form.inquiryType,
          message: trimmedMessage,
          company: form.company.trim(),
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === false) {
        throw new Error(data.message || "Failed to submit inquiry. Please try again.");
      }

      setSubmitted(true);
      setForm(INITIAL_FORM);
    } catch (err) {
      console.error("Roys & Roys submission error:", err);
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Unable to submit your request right now. Please try again or call +92 42 111 786 786."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-white text-[#0f2b48] font-sans antialiased selection:bg-[#2563eb] selection:text-white overflow-hidden">
      <RoysNavbar active="Contact" />

      {/* ─── Hero Section ─────────────────────────────────────────────────── */}
      <section className="relative bg-[#07152b] text-white pt-10 pb-12 lg:pt-12 lg:pb-14 px-6 overflow-hidden">
        <div className="relative z-10 mx-auto max-w-screen-xl text-center">
          <div
            data-aos="fade-down"
            data-aos-duration="600"
            className="inline-block px-4 py-1.5 rounded-full border border-[#B49438] bg-[#B49438]/15 text-[#d4af37] text-xs sm:text-[13px] font-bold uppercase tracking-wider mb-3.5"
          >
            GLOBAL HEADQUARTERS &amp; INQUIRIES
          </div>
          <h1
            data-aos="fade-up"
            data-aos-delay="100"
            data-aos-duration="700"
            className="text-3xl sm:text-4xl lg:text-[46px] font-black leading-[1.16] tracking-tight text-white mb-3.5 max-w-3xl mx-auto"
          >
            Connect With Our Institutional Advisory Team
          </h1>
          <p
            data-aos="fade-up"
            data-aos-delay="200"
            data-aos-duration="700"
            className="text-[15.5px] sm:text-lg text-slate-200 leading-relaxed max-w-2xl mx-auto font-normal"
          >
            Whether inquiring about turnkey healthcare infrastructure, medical equipment procurement, or strategic international trade partnerships.
          </p>
        </div>
      </section>

      {/* ─── Contact Info & Form ───────────────────────────────────────────── */}
      <section className="py-10 sm:py-12 px-6 bg-[#f8fafc]">
        <div className="mx-auto max-w-screen-xl grid lg:grid-cols-12 gap-8 items-start">
          {/* Left info cards */}
          <div className="lg:col-span-5 space-y-5" data-aos="fade-right" data-aos-duration="700">
            <div className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
              <h3 className="text-lg sm:text-xl font-black text-[#0f2b48]">Corporate Headquarters</h3>

              <div className="space-y-4 text-[14.5px] sm:text-[15.5px] text-slate-600">
                <a href="tel:+9242111786786" className="flex items-start gap-3.5 hover:text-[#2563eb] transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#2563eb] flex items-center justify-center shrink-0">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="font-bold text-[#0f2b48]">Phone / UAN</p>
                    <p>+92 42 111 786 786</p>
                  </div>
                </a>

                <a href="mailto:info@roysroys.com" className="flex items-start gap-3.5 hover:text-[#2563eb] transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#2563eb] flex items-center justify-center shrink-0">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="font-bold text-[#0f2b48]">Official Email</p>
                    <p>info@roysroys.com</p>
                  </div>
                </a>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#2563eb] flex items-center justify-center shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="font-bold text-[#0f2b48]">Location</p>
                    <p>Lahore, Punjab, Pakistan</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#2563eb] flex items-center justify-center shrink-0">
                    <Clock size={18} />
                  </div>
                  <div>
                    <p className="font-bold text-[#0f2b48]">Business Hours</p>
                    <p>Monday to Saturday: 9:00 AM to 6:00 PM (PKT)</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-7 rounded-2xl bg-[#091d34] text-white shadow-md space-y-2.5">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#d4af37] block">
                GLOBAL REACH
              </span>
              <h4 className="text-lg sm:text-xl font-bold text-white">Serving 30+ Nations Worldwide</h4>
              <p className="text-[14.5px] sm:text-[15px] text-slate-200 leading-relaxed">
                Direct export pipelines, registered vendor with international ministries, United Nations organizations, and global defense authorities.
              </p>
            </div>
          </div>

          {/* Right form */}
          <div className="lg:col-span-7" data-aos="fade-left" data-aos-duration="700">
            <div className="p-6 sm:p-8 rounded-2xl border border-slate-200 bg-white shadow-md">
              <h3 className="text-xl sm:text-2xl font-black text-[#0f2b48] mb-5">
                Send Us a Proposal Request
              </h3>

              {submitted ? (
                <div className="p-7 text-center rounded-xl bg-blue-50 border border-blue-200 space-y-3">
                  <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 size={28} />
                  </div>
                  <p className="text-lg font-bold text-[#0f2b48]">Inquiry Submitted Successfully!</p>
                  <p className="text-[15px] text-slate-600 max-w-md mx-auto">
                    Our healthcare engineering directorate has received your request and will contact you within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0f2b48] hover:bg-[#2563eb] text-white text-sm font-bold transition-colors cursor-pointer mt-2"
                  >
                    <RotateCcw size={15} />
                    <span>Submit Another Inquiry</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  {errorMsg && (
                    <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium">
                      <AlertCircle size={18} className="shrink-0 mt-0.5" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-[#0f2b48] mb-1.5">Full Name *</label>
                      <input
                        type="text"
                        name="fullName"
                        required
                        minLength={2}
                        value={form.fullName}
                        onChange={handleFormChange}
                        placeholder="Dr. / Engr. Full Name"
                        className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-slate-50 text-[15px] text-slate-900 placeholder-slate-400 outline-none focus:border-[#2563eb] focus:bg-white transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-[#0f2b48] mb-1.5">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={form.email}
                        onChange={handleFormChange}
                        placeholder="official@organization.com"
                        className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-slate-50 text-[15px] text-slate-900 placeholder-slate-400 outline-none focus:border-[#2563eb] focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-[#0f2b48] mb-1.5">Phone / WhatsApp</label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleFormChange}
                        placeholder="+92 300 0000000"
                        className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-slate-50 text-[15px] text-slate-900 placeholder-slate-400 outline-none focus:border-[#2563eb] focus:bg-white transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-[#0f2b48] mb-1.5">Organization / Hospital</label>
                      <input
                        type="text"
                        name="company"
                        value={form.company}
                        onChange={handleFormChange}
                        placeholder="Ministry / Healthcare Facility"
                        className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-slate-50 text-[15px] text-slate-900 placeholder-slate-400 outline-none focus:border-[#2563eb] focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-[#0f2b48] mb-1.5">Inquiry Scope</label>
                    <select
                      name="inquiryType"
                      value={form.inquiryType}
                      onChange={handleFormChange}
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-slate-50 text-[15px] text-slate-900 outline-none focus:border-[#2563eb] focus:bg-white transition-colors"
                    >
                      <option value="Turnkey Hospital Infrastructure">Turnkey Hospital Infrastructure</option>
                      <option value="Modular OT & ICU Solutions">Modular OT &amp; ICU Solutions</option>
                      <option value="Medical Gas Pipeline (MGPS) & HVAC">Medical Gas Pipeline (MGPS) &amp; HVAC</option>
                      <option value="Medical Devices & Imaging Systems">Medical Devices &amp; Imaging Systems</option>
                      <option value="Biomedical Facility Maintenance">Biomedical Facility Maintenance</option>
                      <option value="Institutional Contracting & Global Trade">Institutional Contracting &amp; Global Trade</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-[#0f2b48] mb-1.5">Detailed Requirements *</label>
                    <textarea
                      rows={4}
                      name="message"
                      required
                      minLength={5}
                      value={form.message}
                      onChange={handleFormChange}
                      placeholder="Specify project scope, technical parameters, quantities, or site location..."
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-slate-50 text-[15px] text-slate-900 placeholder-slate-400 outline-none focus:border-[#2563eb] focus:bg-white transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 rounded-lg bg-[#0f2b48] hover:bg-[#2563eb] disabled:opacity-60 text-white text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors duration-200 shadow-sm cursor-pointer"
                  >
                    <span>{submitting ? "Submitting Request..." : "Submit Proposal Request"}</span>
                    <Send size={15} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <RoysFooter />
    </main>
  );
}
