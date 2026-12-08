"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Loader2,
  QrCode,
  Send,
  ShieldCheck,
  Snowflake,
  ThermometerSnowflake,
} from "lucide-react";
import { MW_BASE_PATH, MW_CONFIG } from "../data/site-config";
import { QA_RESEARCH_PILLARS, COLD_CHAIN_STAGES } from "../data/diseases-partners-data";
import { ANIMAL_CATEGORIES } from "../data/animals-data";
import {
  MontewestNavbar,
  MontewestFooter,
  PageHeroBanner,
  SectionBadge,
  SectionTitle,
} from "./MontewestShared";

export default function QualityAssuranceClient() {
  const [form, setForm] = useState({
    reporterName: "",
    reporterRole: "Veterinarian (RVMP Licensed DVM)",
    email: "",
    phone: "",
    productName: "",
    batchNumber: "",
    species: "Dairy Cattle",
    animalsAffected: "",
    location: "",
    reportCategory: "Suspected Adverse Drug / Vaccine Reaction",
    description: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setResult(null);
    try {
      const res = await fetch(`${MW_BASE_PATH}/api/pharmacovigilance`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      setResult({ ok: res.ok && data.success, ...data });
      if (res.ok && data.success) {
        setForm({
          reporterName: "",
          reporterRole: "Veterinarian (RVMP Licensed DVM)",
          email: "",
          phone: "",
          productName: "",
          batchNumber: "",
          species: "Dairy Cattle",
          animalsAffected: "",
          location: "",
          reportCategory: "Suspected Adverse Drug / Vaccine Reaction",
          description: "",
        });
      }
    } catch {
      setResult({
        ok: false,
        message: "Network error submitting report. Please email pharmacovigilance@montewestdairypharma.com.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-white text-[#103B65] overflow-x-hidden">
      <MontewestNavbar />

      <PageHeroBanner
        badge="DRAP Compliance · 2°C–8°C Cold Chain · Pharmacovigilance"
        title="Quality Assurance, Regulatory & Safety Governance"
        titleUr="کوالٹی اشورنس، DRAP ضوابط، کولڈ چین اور فارماکوویجیلنس"
        subtitle="Imported veterinary pharmaceutical and biological products must meet applicable DRAP registration and import requirements, backed by validated cold-chain telemetry, QR batch authentication, and transparent pharmacovigilance."
        breadcrumbs={[{ label: "Quality Assurance" }]}
        actions={
          <>
            <a
              href="#pharmacovigilance"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#008D80] hover:bg-[#007368] text-white text-sm font-bold"
            >
              <AlertTriangle size={16} />
              <span>Report Adverse Event / Defect</span>
            </a>
            <Link
              href={`${MW_BASE_PATH}/product-verification`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/12 hover:bg-white/22 border border-white/25 text-white text-sm font-bold"
            >
              <QrCode size={16} />
              <span>Verify Batch Authenticity</span>
            </Link>
          </>
        }
      />

      {/* DRAP & Cold-Chain Visual Architecture */}
      <section className="py-14 sm:py-18 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <SectionBadge icon={ThermometerSnowflake}>5-Stage Cold-Chain Management</SectionBadge>
            <SectionTitle>Unbroken 2°C–8°C Biologics Integrity Across Pakistan</SectionTitle>
            <p className="text-sm sm:text-base text-[#334E68] leading-relaxed">
              Every biological shipment—from Western GMP manufacturing release through airport
              reefer clearance, walk-in cold rooms, and last-mile insulated farm boxes—is
              digitally logged to prevent both thermal heat breakdown and accidental freezing.
            </p>
            <div className="space-y-3">
              {COLD_CHAIN_STAGES.map((st) => (
                <div
                  key={st.stage}
                  className="flex items-start gap-3 rounded-2xl bg-[#EAF4F8]/70 border border-[#D5E5EE] p-4"
                >
                  <span className="w-8 h-8 rounded-lg bg-[#103B65] text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                    {st.stage}
                  </span>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="mw-heading text-sm font-extrabold text-[#103B65]">
                        {st.title}
                      </h3>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white text-[#008D80] text-[11px] font-extrabold border border-[#D5E5EE]">
                        <Snowflake size={11} />
                        {st.temp}
                      </span>
                    </div>
                    <p className="text-xs text-[#526A80] mt-1">{st.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="relative aspect-[16/10] rounded-3xl overflow-hidden border border-[#D5E5EE] shadow-xl">
              <Image
                src="/montewest/qa-cleanroom.jpg"
                alt="GMP Cleanroom & Quality Verification Facility"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="rounded-3xl bg-[#103B65] text-white p-6 space-y-3">
              <div className="flex items-center gap-2 text-[#70B544] text-xs font-extrabold uppercase tracking-wider">
                <ShieldCheck size={16} />
                <span>DRAP Regulatory Compliance Standard</span>
              </div>
              <p className="text-sm text-[#EAF4F8]/90 leading-relaxed">
                Imported veterinary pharmaceuticals and biological products supplied by MONTEWEST
                DAIRY PHARMA must comply with applicable{" "}
                <strong className="text-white">
                  Drug Regulatory Authority of Pakistan (DRAP)
                </strong>{" "}
                enlistment, registration, import licensing, batch release, and labeling rules.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* All 12 Quality Assurance & Research Pillars */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 mw-molecular-bg border-y border-[#D5E5EE]">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="space-y-2">
            <SectionBadge icon={ClipboardCheck}>12 Quality &amp; Research Mandates</SectionBadge>
            <SectionTitle>End-to-End Quality Assurance &amp; Research Division</SectionTitle>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {QA_RESEARCH_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="rounded-2xl bg-white border border-[#D5E5EE] p-5 shadow-xs space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="w-7 h-7 rounded-lg bg-[#103B65] text-white text-xs font-extrabold flex items-center justify-center">
                    {String(pillar.number).padStart(2, "0")}
                  </span>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#008D80]">
                    {pillar.category}
                  </span>
                </div>
                <h3 className="mw-heading text-base font-extrabold text-[#103B65]">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#526A80] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Veterinary Pharmacovigilance & Adverse Reaction Reporting Form */}
      <section id="pharmacovigilance" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="text-center space-y-2.5 max-w-3xl mx-auto">
            <SectionBadge icon={AlertTriangle}>Safety Monitoring Desk</SectionBadge>
            <SectionTitle center>
              Veterinary Pharmacovigilance &amp; Adverse Reaction Reporting Form
            </SectionTitle>
            <p className="text-sm sm:text-base text-[#526A80]">
              Veterinarians, farm managers, pet owners, and distributors can report suspected
              adverse animal reactions, lack of expected efficacy, cold-chain excursions, or
              suspected counterfeit stock directly to our Quality Assurance team.
            </p>
          </div>

          <div className="rounded-3xl bg-[#EAF4F8]/65 border border-[#D5E5EE] p-6 sm:p-8 shadow-sm">
            {result && (
              <div
                className={`mb-6 rounded-2xl p-4 border text-sm font-medium flex items-start gap-3 ${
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
                  {result.caseNumber && (
                    <p className="font-extrabold">Safety Case Logged: {result.caseNumber}</p>
                  )}
                  <p>{result.message}</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#103B65] mb-1.5">
                    Reporter Full Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={form.reporterName}
                    onChange={(e) => setForm({ ...form, reporterName: e.target.value })}
                    placeholder="Dr. Ahmad Raza / Farm Manager Name"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#C7DCE8] text-sm text-[#103B65]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#103B65] mb-1.5">
                    Reporter Role
                  </label>
                  <select
                    value={form.reporterRole}
                    onChange={(e) => setForm({ ...form, reporterRole: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#C7DCE8] text-sm text-[#103B65]"
                  >
                    <option>Veterinarian (RVMP Licensed DVM)</option>
                    <option>Dairy / Livestock Farm Manager</option>
                    <option>Poultry Consultant / Farm Owner</option>
                    <option>Distributor / Veterinary Pharmacy</option>
                    <option>Pet Owner / Caretaker</option>
                  </select>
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
                    placeholder="doctor@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#C7DCE8] text-sm text-[#103B65]"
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
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#C7DCE8] text-sm text-[#103B65]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#103B65] mb-1.5">
                    Product / Vaccine Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={form.productName}
                    onChange={(e) => setForm({ ...form, productName: e.target.value })}
                    placeholder="e.g. FMD Multivalent Vaccine / Intramammary Tube"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#C7DCE8] text-sm text-[#103B65]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#103B65] mb-1.5">
                    Batch Number / QR Code (if available)
                  </label>
                  <input
                    type="text"
                    value={form.batchNumber}
                    onChange={(e) => setForm({ ...form, batchNumber: e.target.value })}
                    placeholder="e.g. MW-FMD-2604A"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#C7DCE8] text-sm text-[#103B65]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#103B65] mb-1.5">
                    Animal Species
                  </label>
                  <select
                    value={form.species}
                    onChange={(e) => setForm({ ...form, species: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#C7DCE8] text-sm text-[#103B65]"
                  >
                    {ANIMAL_CATEGORIES.map((a) => (
                      <option key={a.slug} value={a.name}>
                        {a.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#103B65] mb-1.5">
                    Report Category
                  </label>
                  <select
                    value={form.reportCategory}
                    onChange={(e) => setForm({ ...form, reportCategory: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#C7DCE8] text-sm text-[#103B65]"
                  >
                    <option>Suspected Adverse Drug / Vaccine Reaction</option>
                    <option>Suspected Lack of Expected Efficacy</option>
                    <option>Suspected Counterfeit / Unverified Batch</option>
                    <option>Cold-Chain Temperature Excursion / Packaging Defect</option>
                    <option>Human Accidental Exposure / Needle-Stick</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#103B65] mb-1.5">
                    Number of Animals Treated / Affected
                  </label>
                  <input
                    type="text"
                    value={form.animalsAffected}
                    onChange={(e) => setForm({ ...form, animalsAffected: e.target.value })}
                    placeholder="e.g. 50 treated, 2 affected"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#C7DCE8] text-sm text-[#103B65]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#103B65] mb-1.5">
                    District / City in Pakistan
                  </label>
                  <input
                    type="text"
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    placeholder="e.g. Okara, Sahiwal, Lahore, Karachi"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#C7DCE8] text-sm text-[#103B65]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#103B65] mb-1.5">
                  Clinical Signs, Onset Timing, Storage History &amp; Outcome *
                </label>
                <textarea
                  required
                  rows={4}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Describe administration date, route, clinical signs observed, concurrent treatments, and current animal condition..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#C7DCE8] text-sm text-[#103B65]"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <p className="text-xs text-[#526A80]">
                  Direct Safety Email:{" "}
                  <strong className="text-[#103B65]">{MW_CONFIG.pvEmail}</strong>
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#103B65] hover:bg-[#092440] disabled:opacity-60 text-white text-sm font-extrabold cursor-pointer"
                >
                  {submitting ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                  <span>{submitting ? "Logging Safety Case..." : "Submit Pharmacovigilance Report"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <MontewestFooter />
    </main>
  );
}
