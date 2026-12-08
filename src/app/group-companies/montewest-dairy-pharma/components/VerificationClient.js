"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Loader2,
  QrCode,
  Search,
  ShieldAlert,
  ShieldCheck,
  Snowflake,
  XCircle,
} from "lucide-react";
import { MW_BASE_PATH } from "../data/site-config";
import { VERIFIABLE_BATCHES } from "../data/knowledge-batches-data";
import { MontewestNavbar, MontewestFooter, PageHeroBanner } from "./MontewestShared";

export default function VerificationClient() {
  const searchParams = useSearchParams();
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const runVerification = useCallback(async (inputCode) => {
    const cleaned = String(inputCode || "").trim();
    if (!cleaned) return;
    setLoading(true);
    try {
      const res = await fetch(
        `${MW_BASE_PATH}/api/verify?code=${encodeURIComponent(cleaned)}`
      );
      const data = await res.json();
      setResult(data);
    } catch {
      setResult({
        success: false,
        found: false,
        status: "ERROR",
        message: "Unable to connect to verification server. Please retry.",
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const queryCode = searchParams.get("code");
    if (queryCode) {
      setCode(queryCode);
      runVerification(queryCode);
    }
  }, [searchParams, runVerification]);

  const handleSubmit = (e) => {
    e.preventDefault();
    runVerification(code);
  };

  const triggerSample = (sampleCode) => {
    setCode(sampleCode);
    runVerification(sampleCode);
  };

  return (
    <main className="min-h-screen bg-white text-[#103B65] overflow-x-hidden">
      <MontewestNavbar />

      <PageHeroBanner
        badge="QR Serialization · Batch Number & Expiry Verification"
        title="Product Authenticity & Cold-Chain Verification"
        titleUr="مصنوعات کی اصلیت، بیچ نمبر اور میعاد کی تصدیق"
        subtitle="Protect your dairy herd, poultry flock, and veterinary patients against counterfeit or expired medicines. Enter a MONTEWEST batch number or QR serial code to verify authenticity, expiry date, and 2°C–8°C cold-chain logs."
        breadcrumbs={[{ label: "Product Verification" }]}
      />

      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 mw-molecular-bg">
        <div className="max-w-5xl mx-auto space-y-8">
          {/* Primary Lookup Card */}
          <div className="rounded-3xl bg-white border border-[#D5E5EE] p-6 sm:p-8 shadow-lg space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#103B65] text-white flex items-center justify-center">
                  <QrCode size={24} className="text-[#70B544]" />
                </div>
                <div>
                  <h2 className="mw-heading text-xl font-extrabold text-[#103B65]">
                    Instant Batch &amp; QR Code Lookup
                  </h2>
                  <p className="text-xs text-[#526A80]">
                    Supports printed Vial Batch Numbers (e.g. MW-FMD-2604A) &amp; QR Serial Strings
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAF4F8] text-[#008D80] text-xs font-bold">
                <ShieldCheck size={14} /> Live Registry Check
              </span>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#526A80]"
                />
                <input
                  type="text"
                  required
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="Enter Batch Number or QR Serial (e.g. MW-FMD-2604A)..."
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-[#EAF4F8]/55 border border-[#C7DCE8] text-sm font-mono font-bold text-[#103B65] focus:outline-none focus:ring-2 focus:ring-[#008D80]"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#008D80] hover:bg-[#006D63] disabled:opacity-60 text-white text-sm font-extrabold cursor-pointer shrink-0"
              >
                {loading ? <Loader2 size={17} className="animate-spin" /> : <QrCode size={17} />}
                <span>{loading ? "Verifying..." : "Verify Product"}</span>
              </button>
            </form>

            {/* Verification Result Panel */}
            {result && (
              <div className="pt-2">
                {result.found && result.batch ? (
                  <div
                    className={`rounded-2xl border-2 p-6 space-y-5 ${
                      result.status === "VERIFIED_AUTHENTIC"
                        ? "bg-emerald-50/70 border-[#70B544]"
                        : result.status === "EXPIRING_SOON"
                        ? "bg-amber-50/80 border-amber-400"
                        : "bg-red-50/80 border-red-400"
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        {result.status === "VERIFIED_AUTHENTIC" ? (
                          <CheckCircle2 size={28} className="text-[#54922E] shrink-0 mt-0.5" />
                        ) : result.status === "EXPIRING_SOON" ? (
                          <Clock size={28} className="text-amber-600 shrink-0 mt-0.5" />
                        ) : (
                          <XCircle size={28} className="text-red-600 shrink-0 mt-0.5" />
                        )}
                        <div>
                          <span
                            className={`inline-block px-2.5 py-0.5 rounded-md text-xs font-extrabold uppercase tracking-wider mb-1 ${
                              result.status === "VERIFIED_AUTHENTIC"
                                ? "bg-[#70B544] text-white"
                                : result.status === "EXPIRING_SOON"
                                ? "bg-amber-500 text-white"
                                : "bg-red-600 text-white"
                            }`}
                          >
                            {result.status === "VERIFIED_AUTHENTIC"
                              ? "Authentic Verified Batch"
                              : result.status === "EXPIRING_SOON"
                              ? "Authentic — Approaching Expiry"
                              : "EXPIRED BATCH — DO NOT ADMINISTER"}
                          </span>
                          <h3 className="mw-heading text-lg sm:text-xl font-extrabold text-[#103B65]">
                            {result.batch.productName}
                          </h3>
                          <p className="text-xs font-mono font-bold text-[#008D80] mt-0.5">
                            Batch: {result.batch.batchNumber} · QR: {result.batch.qrCode}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                      <div className="rounded-xl bg-white border border-slate-200 p-3.5">
                        <p className="font-bold uppercase tracking-wider text-[#526A80]">
                          Manufacturing &amp; Expiry
                        </p>
                        <p className="font-extrabold text-[#103B65] mt-1">
                          MFG: {result.batch.mfgDate}
                        </p>
                        <p className="font-extrabold text-[#008D80]">
                          EXP: {result.batch.expiryDate}
                        </p>
                      </div>
                      <div className="rounded-xl bg-white border border-slate-200 p-3.5">
                        <p className="font-bold uppercase tracking-wider text-[#526A80] flex items-center gap-1">
                          <Snowflake size={12} className="text-[#008D80]" />
                          Cold-Chain Status
                        </p>
                        <p className="font-bold text-[#103B65] mt-1">
                          {result.batch.coldChainStatus}
                        </p>
                      </div>
                      <div className="rounded-xl bg-white border border-slate-200 p-3.5">
                        <p className="font-bold uppercase tracking-wider text-[#526A80]">
                          Target Species &amp; Hub
                        </p>
                        <p className="font-bold text-[#103B65] mt-1">{result.batch.targetSpecies}</p>
                        <p className="text-[#526A80] mt-0.5">{result.batch.hub}</p>
                      </div>
                      <div className="rounded-xl bg-white border border-slate-200 p-3.5 sm:col-span-2">
                        <p className="font-bold uppercase tracking-wider text-[#526A80]">
                          Origin &amp; DRAP Reference Format
                        </p>
                        <p className="font-bold text-[#103B65] mt-1">{result.batch.origin}</p>
                        <p className="text-[#526A80] font-mono mt-0.5">{result.batch.drapRef}</p>
                      </div>
                      <div className="rounded-xl bg-white border border-slate-200 p-3.5">
                        <p className="font-bold uppercase tracking-wider text-[#526A80]">
                          Withdrawal Guidance
                        </p>
                        <p className="font-bold text-[#103B65] mt-1">
                          {result.batch.withdrawalPeriod}
                        </p>
                      </div>
                    </div>

                    <div className="rounded-xl bg-white/90 border border-slate-200 p-3.5 text-xs text-[#334E68] font-medium">
                      <strong className="text-[#103B65]">Veterinary Stewardship Note:</strong>{" "}
                      {result.batch.stewardshipNote}
                    </div>
                  </div>
                ) : (
                  <div className="rounded-2xl bg-red-50 border-2 border-red-400 p-6 space-y-3">
                    <div className="flex items-start gap-3">
                      <ShieldAlert size={28} className="text-red-600 shrink-0 mt-0.5" />
                      <div>
                        <span className="inline-block px-2.5 py-0.5 rounded-md bg-red-600 text-white text-xs font-extrabold uppercase">
                          Unverified / Potential Counterfeit Alert
                        </span>
                        <h3 className="mw-heading text-lg font-extrabold text-red-950 mt-1">
                          Code &ldquo;{result.queriedCode}&rdquo; Not Found in Registry
                        </h3>
                        <p className="text-sm text-red-900 mt-1 leading-relaxed">{result.message}</p>
                      </div>
                    </div>
                    <div className="pt-1">
                      <Link
                        href={`${MW_BASE_PATH}/quality-assurance#pharmacovigilance`}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold"
                      >
                        <AlertTriangle size={14} />
                        <span>Report Suspected Counterfeit Stock to Quality Assurance</span>
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Clickable Interactive QR & Demo Test Samples */}
          <div className="rounded-3xl bg-white border border-[#D5E5EE] p-6 sm:p-8 space-y-5">
            <div>
              <h3 className="mw-heading text-lg font-extrabold text-[#103B65]">
                Interactive Verification Demo (Test Live Batch &amp; QR Outcomes)
              </h3>
              <p className="text-xs sm:text-sm text-[#526A80] mt-1">
                Click any illustrative QR/batch card below to test how MONTEWEST DAIRY PHARMA
                validates authentic active stock, expiring batches, expired vials, and unrecognized
                codes.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {VERIFIABLE_BATCHES.map((b) => (
                <button
                  key={b.batchNumber}
                  type="button"
                  onClick={() => triggerSample(b.batchNumber)}
                  className="text-left rounded-2xl bg-[#EAF4F8]/60 hover:bg-[#EAF4F8] border border-[#D5E5EE] hover:border-[#008D80] p-4 transition-all cursor-pointer space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-extrabold text-[#103B65]">
                      {b.batchNumber}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold ${
                        b.status === "VERIFIED_AUTHENTIC"
                          ? "bg-[#70B544]/20 text-[#3F731D]"
                          : b.status === "EXPIRING_SOON"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {b.status === "VERIFIED_AUTHENTIC"
                        ? "Valid"
                        : b.status === "EXPIRING_SOON"
                        ? "Expiring"
                        : "Expired"}
                    </span>
                  </div>
                  <p className="text-xs font-bold text-[#334E68] line-clamp-2">{b.productName}</p>
                  <p className="text-[11px] font-mono text-[#008D80]">{b.qrCode}</p>
                </button>
              ))}

              <button
                type="button"
                onClick={() => triggerSample("FAKE-999-UNAUTH")}
                className="text-left rounded-2xl bg-red-50/60 hover:bg-red-50 border border-red-200 p-4 transition-all cursor-pointer space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-extrabold text-red-800">
                    FAKE-999-UNAUTH
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-red-100 text-red-700 text-[10px] font-extrabold">
                    Test Alert
                  </span>
                </div>
                <p className="text-xs font-bold text-red-900">
                  Test Unregistered / Counterfeit Warning Flow
                </p>
                <p className="text-[11px] text-red-700">Demonstrates safety escalation</p>
              </button>
            </div>
          </div>
        </div>
      </section>

      <MontewestFooter />
    </main>
  );
}
