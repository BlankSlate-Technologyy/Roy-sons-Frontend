"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  ClipboardList,
  Loader2,
  Send,
  ShieldCheck,
  Snowflake,
  Stethoscope,
  Truck,
} from "lucide-react";
import { MW_BASE_PATH } from "../data/site-config";
import {
  MontewestNavbar,
  MontewestFooter,
  PageHeroBanner,
} from "./MontewestShared";

const PORTAL_TABS = [
  {
    id: "distributor",
    label: "B2B Dealer & Distributor Portal",
    shortLabel: "Become a Distributor",
    icon: Truck,
    description:
      "Apply for authorized regional distribution or sub-dealership across Punjab, Sindh, KP, Balochistan, Islamabad, and Gilgit-Baltistan with cold-chain compliance.",
  },
  {
    id: "vet-doctor",
    label: "Veterinary Doctor (RVMP) Portal",
    shortLabel: "DVM Registration",
    icon: Stethoscope,
    description:
      "Register as a licensed veterinary doctor to access clinical product monographs, local strain surveillance bulletins, CME workshops, and pharmacovigilance priority support.",
  },
  {
    id: "quote",
    label: "Wholesale Quotation Request (RFQ)",
    shortLabel: "Wholesale Quote",
    icon: ClipboardList,
    description:
      "Request formal wholesale pricing and refrigerated farm delivery schedules for corporate dairy farms, poultry integrators, veterinary hospitals, and institutional tenders.",
  },
];

export default function DistributorsClient() {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState("distributor");
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    organization: "",
    region: "Punjab (Lahore / Okara / Sahiwal / Multan)",
    rvmpNumber: "",
    drugLicenseNumber: "",
    coldChainCapacity: "Validated 2°C–8°C Cold Room + Refrigerated Delivery Van",
    speciesFocus: "Dairy Cattle & Buffaloes",
    requestedProducts: "",
    estimatedVolume: "",
    notes: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const tabParam = searchParams.get("tab");
    const prodParam = searchParams.get("product");
    if (tabParam && ["distributor", "vet-doctor", "quote"].includes(tabParam)) {
      setActiveTab(tabParam);
    }
    if (prodParam) {
      setForm((prev) => ({ ...prev, requestedProducts: prodParam }));
    }
  }, [searchParams]);

  const currentTabMeta = PORTAL_TABS.find((t) => t.id === activeTab) || PORTAL_TABS[0];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setResult(null);
    const portalType = activeTab === "quote" ? "wholesale-quote" : activeTab;

    try {
      const res = await fetch(`${MW_BASE_PATH}/api/distributor`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, portalType }),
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
          rvmpNumber: "",
          drugLicenseNumber: "",
          requestedProducts: "",
          estimatedVolume: "",
          notes: "",
        }));
      }
    } catch {
      setResult({
        ok: false,
        message: "Connection error. Please try again or reach our commercial desk via WhatsApp.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-white text-[#103B65] overflow-x-hidden">
      <MontewestNavbar />

      <PageHeroBanner
        badge="B2B Dealer · RVMP Veterinary Doctor · Wholesale RFQ"
        title="Distributor, Veterinary Doctor & Wholesale Portal"
        titleUr="ڈسٹریبیوٹر، ویٹرنری ڈاکٹر اور ہول سیل کوٹیشن پورٹل"
        subtitle="Join MONTEWEST DAIRY PHARMA’s nationwide Pakistan distribution network, register as a licensed DVM for clinical technical access, or request bulk cold-chain quotations."
        breadcrumbs={[{ label: "Become a Distributor & Portals" }]}
      />

      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Benefits Column */}
          <div className="lg:col-span-4 space-y-5">
            <div className="rounded-3xl bg-[#103B65] text-white p-6 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/12 text-xs font-bold text-[#70B544]">
                <Building2 size={13} />
                <span>Pakistan Commercial Network</span>
              </span>
              <h2 className="mw-heading text-xl font-extrabold">
                Why Partner With MONTEWEST DAIRY PHARMA
              </h2>
              <ul className="space-y-3 text-sm text-[#EAF4F8]/90">
                {[
                  "Strict 2°C–8°C verified cold-chain dispatch with thermal logging",
                  "Anti-counterfeit QR serialization protecting your clinic & dealer reputation",
                  "DRAP-aligned regulatory dossiers & CoA documentation per batch",
                  "Bilingual English & Urdu technical training for field teams & farmers",
                  "Dedicated technical veterinary support for commercial herds & poultry",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-xs sm:text-sm">
                    <CheckCircle2 size={16} className="text-[#70B544] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-[#EAF4F8] border border-[#D5E5EE] p-5 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#008D80]">
                <Snowflake size={14} />
                <span>Cold-Chain Qualification</span>
              </div>
              <p className="text-xs text-[#334E68] leading-relaxed">
                Authorized vaccine distributors must maintain calibrated 2°C–8°C refrigeration with
                backup power, valid provincial veterinary drug sale licensing, and temperature-logged
                delivery boxes.
              </p>
            </div>
          </div>

          {/* Right Interactive 3-Tab Portal */}
          <div className="lg:col-span-8 space-y-6">
            {/* Tab Switcher */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {PORTAL_TABS.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(tab.id);
                      setResult(null);
                    }}
                    className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-center gap-3 ${
                      active
                        ? "bg-[#103B65] text-white border-[#103B65] shadow-md"
                        : "bg-[#EAF4F8]/70 text-[#103B65] border-[#D5E5EE] hover:bg-[#EAF4F8]"
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                        active ? "bg-[#008D80] text-white" : "bg-white text-[#008D80]"
                      }`}
                    >
                      <Icon size={18} />
                    </div>
                    <span className="text-xs sm:text-sm font-extrabold leading-tight">
                      {tab.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Portal Form Card */}
            <div className="rounded-3xl bg-white border border-[#D5E5EE] p-6 sm:p-8 shadow-sm space-y-6">
              <div className="space-y-1 pb-4 border-b border-[#D5E5EE]">
                <h3 className="mw-heading text-xl sm:text-2xl font-extrabold text-[#103B65]">
                  {currentTabMeta.label}
                </h3>
                <p className="text-sm text-[#526A80]">{currentTabMeta.description}</p>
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
                      {activeTab === "vet-doctor" ? "Doctor Full Name (Dr.) *" : "Full Name *"}
                    </label>
                    <input
                      required
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder={
                        activeTab === "vet-doctor"
                          ? "Dr. Muhammad Usman (DVM)"
                          : "Muhammad Bilal Khan"
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#EAF4F8]/40 border border-[#C7DCE8] text-sm text-[#103B65]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#103B65] mb-1.5">
                      {activeTab === "vet-doctor"
                        ? "Clinic / Hospital / Farm Affiliation *"
                        : "Company / Distribution / Farm Name *"}
                    </label>
                    <input
                      required
                      type="text"
                      value={form.organization}
                      onChange={(e) => setForm({ ...form, organization: e.target.value })}
                      placeholder="e.g. Al-Noor Dairy Complex / Punjab Vet Traders"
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
                      placeholder="name@company.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#EAF4F8]/40 border border-[#C7DCE8] text-sm text-[#103B65]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#103B65] mb-1.5">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      required
                      type="text"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+92-300-XXXXXXX"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#EAF4F8]/40 border border-[#C7DCE8] text-sm text-[#103B65]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#103B65] mb-1.5">
                      Target Territory / Region in Pakistan
                    </label>
                    <select
                      value={form.region}
                      onChange={(e) => setForm({ ...form, region: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#EAF4F8]/40 border border-[#C7DCE8] text-sm text-[#103B65]"
                    >
                      <option>Punjab (Lahore / Okara / Sahiwal / Multan)</option>
                      <option>Central &amp; Northern Punjab (Faisalabad / Sargodha / Gujranwala)</option>
                      <option>Islamabad / Rawalpindi / Potohar</option>
                      <option>Sindh (Karachi Dairy Colonies / Hyderabad / Sukkur)</option>
                      <option>Khyber Pakhtunkhwa (Peshawar / Hazara / Mardan)</option>
                      <option>Balochistan (Quetta / Lasbela / Pastoral Belt)</option>
                      <option>AJK &amp; Gilgit-Baltistan</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#103B65] mb-1.5">
                      Primary Animal Sector Focus
                    </label>
                    <select
                      value={form.speciesFocus}
                      onChange={(e) => setForm({ ...form, speciesFocus: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#EAF4F8]/40 border border-[#C7DCE8] text-sm text-[#103B65]"
                    >
                      <option>Dairy Cattle &amp; Buffaloes</option>
                      <option>Commercial Poultry (Broilers / Layers / Breeders)</option>
                      <option>Sheep &amp; Goats (Small Ruminants)</option>
                      <option>Companion Pets (Veterinary Clinics)</option>
                      <option>Equine, Camels, Aquaculture &amp; Multi-Species</option>
                    </select>
                  </div>

                  {activeTab === "vet-doctor" && (
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-[#103B65] mb-1.5">
                        RVMP Registration Number &amp; Qualification *
                      </label>
                      <input
                        required
                        type="text"
                        value={form.rvmpNumber}
                        onChange={(e) => setForm({ ...form, rvmpNumber: e.target.value })}
                        placeholder="e.g. RVMP #12345 — DVM (UVAS Lahore)"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#EAF4F8]/40 border border-[#C7DCE8] text-sm text-[#103B65]"
                      />
                    </div>
                  )}

                  {activeTab === "distributor" && (
                    <>
                      <div>
                        <label className="block text-xs font-bold text-[#103B65] mb-1.5">
                          Veterinary Drug Sale License Number
                        </label>
                        <input
                          type="text"
                          value={form.drugLicenseNumber}
                          onChange={(e) => setForm({ ...form, drugLicenseNumber: e.target.value })}
                          placeholder="Provincial Pharmacy / Wholesale License #"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#EAF4F8]/40 border border-[#C7DCE8] text-sm text-[#103B65]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#103B65] mb-1.5">
                          Cold-Chain Infrastructure Status
                        </label>
                        <select
                          value={form.coldChainCapacity}
                          onChange={(e) => setForm({ ...form, coldChainCapacity: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#EAF4F8]/40 border border-[#C7DCE8] text-sm text-[#103B65]"
                        >
                          <option>Validated 2°C–8°C Cold Room + Refrigerated Delivery Van</option>
                          <option>Medical Refrigerators with Backup Generator / UPS</option>
                          <option>Dry Veterinary Pharmaceuticals Only (No Vaccines)</option>
                          <option>Upgrading Cold-Chain Facility for Onboarding</option>
                        </select>
                      </div>
                    </>
                  )}

                  {activeTab === "quote" && (
                    <>
                      <div>
                        <label className="block text-xs font-bold text-[#103B65] mb-1.5">
                          Requested Products / Vaccine Categories *
                        </label>
                        <input
                          required
                          type="text"
                          value={form.requestedProducts}
                          onChange={(e) => setForm({ ...form, requestedProducts: e.target.value })}
                          placeholder="e.g. FMD Vaccine, LSD Vaccine, Mastitis Tubes, Mineral Premix"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#EAF4F8]/40 border border-[#C7DCE8] text-sm text-[#103B65]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#103B65] mb-1.5">
                          Estimated Herd Size / Order Volume
                        </label>
                        <input
                          type="text"
                          value={form.estimatedVolume}
                          onChange={(e) => setForm({ ...form, estimatedVolume: e.target.value })}
                          placeholder="e.g. 500 Dairy Cows / 5,000 Doses Monthly"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#EAF4F8]/40 border border-[#C7DCE8] text-sm text-[#103B65]"
                        />
                      </div>
                    </>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#103B65] mb-1.5">
                    Additional Details &amp; Commercial Requirements
                  </label>
                  <textarea
                    rows={4}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Share your distribution network reach, clinic specialties, delivery timelines, or cold-chain preferences..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#EAF4F8]/40 border border-[#C7DCE8] text-sm text-[#103B65]"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#526A80]">
                    <ShieldCheck size={15} className="text-[#008D80]" />
                    Reviewed directly by MONTEWEST Commercial &amp; QA Desk
                  </span>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#008D80] hover:bg-[#006D63] disabled:opacity-60 text-white text-sm font-extrabold cursor-pointer"
                  >
                    {submitting ? (
                      <Loader2 size={16} className="animate-spin" />
                    ) : (
                      <Send size={16} />
                    )}
                    <span>
                      {submitting
                        ? "Submitting..."
                        : activeTab === "distributor"
                        ? "Submit Distributor Application"
                        : activeTab === "vet-doctor"
                        ? "Register Veterinary Doctor Account"
                        : "Request Formal Wholesale Quote"}
                    </span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <MontewestFooter />
    </main>
  );
}
