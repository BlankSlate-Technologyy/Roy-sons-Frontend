"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
} from "lucide-react";
import {
  MW_BASE_PATH,
  MW_CONFIG,
  REGIONAL_HUBS,
  getMWWhatsAppLink,
} from "../data/site-config";
import { MontewestNavbar, MontewestFooter, PageHeroBanner } from "./MontewestShared";

export default function ContactClient() {
  const searchParams = useSearchParams();
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    organization: "",
    city: "Lahore",
    department: "Sales & Commercial Inquiries",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const dept = searchParams.get("dept");
    if (dept) {
      setForm((prev) => ({ ...prev, department: dept }));
    }
  }, [searchParams]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setResult(null);
    try {
      const res = await fetch(`${MW_BASE_PATH}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      setResult({ ok: res.ok && data.success, ...data });
      if (res.ok && data.success) {
        setForm((prev) => ({
          ...prev,
          fullName: "",
          email: "",
          phone: "",
          organization: "",
          message: "",
        }));
      }
    } catch {
      setResult({
        ok: false,
        message: "Connection error. Please message our WhatsApp Veterinary Desk directly.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-white text-[#103B65] overflow-x-hidden">
      <MontewestNavbar />

      <PageHeroBanner
        badge="Sales · Technical DVM Desk · DRAP Regulatory · Logistics"
        title="Contact MONTEWEST DAIRY PHARMA"
        titleUr="مونٹی ویسٹ ڈیری فارما سے رابطہ کریں"
        subtitle="Reach our veterinary technical specialists, wholesale commercial desk, cold-chain dispatch coordinators, or international supplier team across Lahore, Islamabad, and Karachi."
        breadcrumbs={[{ label: "Contact Us" }]}
      />

      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct Channels Column */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl bg-[#103B65] text-white p-6 sm:p-7 space-y-5">
              <h2 className="mw-heading text-xl font-extrabold">Direct Communication Desks</h2>
              <div className="space-y-4 text-sm text-[#EAF4F8]/90">
                <a
                  href={MW_CONFIG.phoneHref}
                  className="flex items-start gap-3 hover:text-[#70B544] transition-colors"
                >
                  <Phone size={18} className="text-[#70B544] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase font-bold text-[#EAF4F8]/65">
                      Corporate &amp; Sales Hotline
                    </p>
                    <p className="font-extrabold text-white">{MW_CONFIG.phoneDisplay}</p>
                  </div>
                </a>

                <a
                  href={getMWWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 hover:text-[#70B544] transition-colors"
                >
                  <MessageCircle size={18} className="text-[#70B544] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase font-bold text-[#EAF4F8]/65">
                      WhatsApp Technical Veterinary Desk
                    </p>
                    <p className="font-extrabold text-white">{MW_CONFIG.whatsappDisplay}</p>
                  </div>
                </a>

                <a
                  href={`mailto:${MW_CONFIG.email}`}
                  className="flex items-start gap-3 hover:text-[#70B544] transition-colors"
                >
                  <Mail size={18} className="text-[#70B544] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase font-bold text-[#EAF4F8]/65">General &amp; Sales Email</p>
                    <p className="font-bold text-white break-all">{MW_CONFIG.email}</p>
                  </div>
                </a>

                <div className="flex items-start gap-3">
                  <ShieldCheck size={18} className="text-[#70B544] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase font-bold text-[#EAF4F8]/65">
                      Pharmacovigilance &amp; DRAP Regulatory
                    </p>
                    <p className="text-xs font-semibold text-white break-all">
                      {MW_CONFIG.pvEmail}
                    </p>
                    <p className="text-xs font-semibold text-[#EAF4F8]/80 break-all">
                      {MW_CONFIG.regulatoryEmail}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock size={18} className="text-[#70B544] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase font-bold text-[#EAF4F8]/65">Operating Hours</p>
                    <p className="text-xs text-[#EAF4F8]/90">{MW_CONFIG.hours}</p>
                  </div>
                </div>
              </div>

              <a
                href={getMWWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#008D80] hover:bg-[#007368] text-white text-sm font-extrabold"
              >
                <MessageCircle size={17} />
                <span>Chat Instantly on WhatsApp</span>
              </a>
            </div>

            <div className="rounded-2xl bg-[#EAF4F8] border border-[#D5E5EE] p-5 space-y-3">
              <h3 className="mw-heading text-sm font-extrabold text-[#103B65]">
                Specialized Action Portals
              </h3>
              <div className="space-y-2 text-xs font-bold">
                <Link
                  href={`${MW_BASE_PATH}/distributors?tab=distributor`}
                  className="flex items-center justify-between p-3 rounded-xl bg-white border border-[#D5E5EE] hover:border-[#008D80]"
                >
                  <span>Apply to Become a Distributor</span>
                  <ArrowRight size={14} className="text-[#008D80]" />
                </Link>
                <Link
                  href={`${MW_BASE_PATH}/distributors?tab=vet-doctor`}
                  className="flex items-center justify-between p-3 rounded-xl bg-white border border-[#D5E5EE] hover:border-[#008D80]"
                >
                  <span>Veterinary Doctor (RVMP) Registration</span>
                  <ArrowRight size={14} className="text-[#008D80]" />
                </Link>
                <Link
                  href={`${MW_BASE_PATH}/quality-assurance#pharmacovigilance`}
                  className="flex items-center justify-between p-3 rounded-xl bg-white border border-[#D5E5EE] hover:border-[#008D80]"
                >
                  <span>Report Adverse Reaction (Pharmacovigilance)</span>
                  <ArrowRight size={14} className="text-[#008D80]" />
                </Link>
              </div>
            </div>
          </div>

          {/* Inquiry Form Column */}
          <div className="lg:col-span-7 rounded-3xl bg-white border border-[#D5E5EE] p-6 sm:p-8 shadow-sm space-y-6">
            <div>
              <h2 className="mw-heading text-2xl font-extrabold text-[#103B65]">
                Send a Technical or Commercial Inquiry
              </h2>
              <p className="text-sm text-[#526A80] mt-1">
                Our Lahore, Islamabad, and Karachi veterinary desks respond within one business day.
              </p>
            </div>

            {result && (
              <div
                className={`rounded-2xl p-4 border text-sm font-medium flex items-start gap-3 ${
                  result.ok
                    ? "bg-emerald-50 border-emerald-200 text-emerald-950"
                    : "bg-red-50 border-red-200 text-red-900"
                }`}
              >
                {result.ok ? (
                  <CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <AlertTriangle size={18} className="text-red-600 shrink-0 mt-0.5" />
                )}
                <div>
                  {result.referenceId && (
                    <p className="font-extrabold">Reference ID: {result.referenceId}</p>
                  )}
                  <p>{result.message}</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#103B65] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="Your Full Name"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#EAF4F8]/40 border border-[#C7DCE8] text-sm text-[#103B65]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#103B65] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@organization.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#EAF4F8]/40 border border-[#C7DCE8] text-sm text-[#103B65]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#103B65] mb-1.5">
                    Phone / WhatsApp Number
                  </label>
                  <input
                    type="text"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+92-3XX-XXXXXXX"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#EAF4F8]/40 border border-[#C7DCE8] text-sm text-[#103B65]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#103B65] mb-1.5">
                    Farm / Clinic / Company Name
                  </label>
                  <input
                    type="text"
                    value={form.organization}
                    onChange={(e) => setForm({ ...form, organization: e.target.value })}
                    placeholder="e.g. Chenab Dairy Farm / City Vet Clinic"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#EAF4F8]/40 border border-[#C7DCE8] text-sm text-[#103B65]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#103B65] mb-1.5">City / Region</label>
                  <input
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    placeholder="Lahore, Okara, Islamabad, Karachi..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#EAF4F8]/40 border border-[#C7DCE8] text-sm text-[#103B65]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#103B65] mb-1.5">
                    Department / Topic
                  </label>
                  <select
                    value={form.department}
                    onChange={(e) => setForm({ ...form, department: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#EAF4F8]/40 border border-[#C7DCE8] text-sm text-[#103B65]"
                  >
                    <option>Sales &amp; Commercial Inquiries</option>
                    <option>Technical Veterinary Product Support</option>
                    <option>International Manufacturer Partnership</option>
                    <option>Research &amp; Laboratory Collaboration</option>
                    <option>DRAP Regulatory &amp; Quality Assurance</option>
                    <option>Cold-Chain Logistics &amp; Dispatch</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#103B65] mb-1.5">
                  Message &amp; Inquiry Details *
                </label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us about your animal species, farm or clinic requirements, technical questions, or partnership proposal..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#EAF4F8]/40 border border-[#C7DCE8] text-sm text-[#103B65]"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#103B65] hover:bg-[#092440] disabled:opacity-60 text-white text-sm font-extrabold cursor-pointer"
              >
                {submitting ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                <span>{submitting ? "Sending Inquiry..." : "Submit Inquiry"}</span>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Regional Offices Strip */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 mw-molecular-bg border-t border-[#D5E5EE]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
          {REGIONAL_HUBS.map((hub) => (
            <div
              key={hub.id}
              className="rounded-2xl bg-white border border-[#D5E5EE] p-6 space-y-2.5 shadow-xs"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#008D80]">
                  <MapPin size={15} />
                  {hub.city}
                </span>
                <span className="text-[11px] font-bold text-[#103B65] bg-[#EAF4F8] px-2.5 py-0.5 rounded-md">
                  {hub.badge}
                </span>
              </div>
              <h3 className="mw-heading text-base font-extrabold text-[#103B65]">{hub.title}</h3>
              <p className="text-xs text-[#526A80]">{hub.address}</p>
              <p className="text-xs font-bold text-[#103B65] pt-1">
                {hub.phone} · {hub.email}
              </p>
            </div>
          ))}
        </div>
      </section>

      <MontewestFooter />
    </main>
  );
}
