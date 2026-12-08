"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  Pill,
  Search,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { MW_BASE_PATH, REGULATORY_DISCLAIMERS } from "../data/site-config";
import { ANIMAL_CATEGORIES } from "../data/animals-data";
import {
  PRIMARY_PHARMA_CATEGORIES,
  ADDITIONAL_PHARMA_DIVISIONS,
} from "../data/pharma-data";
import {
  MontewestNavbar,
  MontewestFooter,
  PageHeroBanner,
  SectionBadge,
  SectionTitle,
  RegulatoryNoticeBox,
  DatasheetModal,
} from "./MontewestShared";

export default function PharmaceuticalsClient() {
  const [search, setSearch] = useState("");
  const [speciesFilter, setSpeciesFilter] = useState("all");
  const [rxFilter, setRxFilter] = useState("all"); // all | rx | support
  const [datasheet, setDatasheet] = useState(null);

  const q = search.trim().toLowerCase();

  const filteredPrimary = PRIMARY_PHARMA_CATEGORIES.filter((cat) => {
    const matchSpecies =
      speciesFilter === "all" || cat.speciesSlugs.includes(speciesFilter);
    const matchRx =
      rxFilter === "all" ||
      (rxFilter === "rx" && cat.rxRequired) ||
      (rxFilter === "support" && !cat.rxRequired);
    const matchQ =
      !q ||
      cat.name.toLowerCase().includes(q) ||
      cat.actives.toLowerCase().includes(q) ||
      cat.summary.toLowerCase().includes(q) ||
      cat.diseaseTargets.some((d) => d.toLowerCase().includes(q));
    return matchSpecies && matchRx && matchQ;
  });

  const filteredAdditional = ADDITIONAL_PHARMA_DIVISIONS.filter((div) => {
    const matchSpecies =
      speciesFilter === "all" ||
      div.species.some(
        (s) =>
          s.toLowerCase().replace(/\s+/g, "-") === speciesFilter ||
          (speciesFilter === "dairy-cattle" && s === "Dairy Cattle")
      );
    const matchRx =
      rxFilter === "all" ||
      (rxFilter === "rx" && div.rxRequired) ||
      (rxFilter === "support" && !div.rxRequired);
    const matchQ =
      !q ||
      div.name.toLowerCase().includes(q) ||
      div.category.toLowerCase().includes(q) ||
      div.focus.toLowerCase().includes(q);
    return matchSpecies && matchRx && matchQ;
  });

  return (
    <main className="min-h-screen bg-white text-[#103B65] overflow-x-hidden">
      <MontewestNavbar />

      <PageHeroBanner
        badge="30 Therapeutic Divisions · Western GMP Standards"
        title="Veterinary Pharmaceuticals & Therapeutic Medicines"
        titleUr="ویٹرنری ادویات اور علاجی مصنوعات کا مکمل کیٹلاگ"
        subtitle="Categorized by clinical therapeutic use across 10 core veterinary pharmaceutical pillars and 20 specialized divisions—supplied with antimicrobial stewardship and clear milk, meat, and egg withdrawal guidance."
        breadcrumbs={[{ label: "Veterinary Pharmaceuticals" }]}
        actions={
          <>
            <Link
              href={`${MW_BASE_PATH}/animal-nutrition`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#008D80] hover:bg-[#007368] text-white text-sm font-bold"
            >
              <span>Animal Nutrition &amp; Supplements</span>
              <ArrowRight size={15} />
            </Link>
            <Link
              href={`${MW_BASE_PATH}/distributors?tab=quote`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/12 hover:bg-white/22 border border-white/25 text-white text-sm font-bold"
            >
              <span>Request Wholesale Quote</span>
            </Link>
          </>
        }
      />

      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-10">
          {/* Mandatory Veterinary Supervision & Withdrawal Stewardship Notice */}
          <RegulatoryNoticeBox
            variant="warning"
            title="Veterinary Prescription, Antimicrobial Stewardship & Withdrawal Compliance"
            text={REGULATORY_DISCLAIMERS.pharmaceuticals}
          />

          {/* Multi-Facet Filter Bar */}
          <div className="rounded-2xl bg-[#EAF4F8] border border-[#D5E5EE] p-4 grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-5 relative">
              <Search
                size={17}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#526A80]"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search amoxicillin, ivermectin, meloxicam, mastitis, GnRH, mycotoxin..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#C7DCE8] text-sm text-[#103B65] focus:outline-none focus:ring-2 focus:ring-[#008D80]"
              />
            </div>

            <div className="md:col-span-4">
              <select
                aria-label="Filter by Animal Species"
                value={speciesFilter}
                onChange={(e) => setSpeciesFilter(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#C7DCE8] text-sm font-semibold text-[#103B65] focus:outline-none focus:ring-2 focus:ring-[#008D80]"
              >
                <option value="all">All Target Species</option>
                {ANIMAL_CATEGORIES.map((a) => (
                  <option key={a.slug} value={a.slug}>
                    {a.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3 flex gap-1.5">
              {[
                { id: "all", label: "All (30)" },
                { id: "rx", label: "Rx Vet Only" },
                { id: "support", label: "Care & Biosecurity" },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setRxFilter(opt.id)}
                  className={`flex-1 px-2 py-2 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                    rxFilter === opt.id
                      ? "bg-[#103B65] text-white"
                      : "bg-white text-[#103B65] border border-[#C7DCE8] hover:bg-[#d8ebf3]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* ─── 10 Primary Veterinary Pharmaceutical Categories ─── */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div className="space-y-2">
                <SectionBadge icon={Pill}>Core Therapeutic Lines</SectionBadge>
                <SectionTitle>10 Primary Pharmaceutical Product Categories</SectionTitle>
              </div>
              <span className="text-xs font-extrabold text-[#008D80]">
                Showing {filteredPrimary.length} of {PRIMARY_PHARMA_CATEGORIES.length} core lines
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredPrimary.map((cat) => (
                <div
                  key={cat.id}
                  id={cat.id}
                  className="mw-card rounded-3xl bg-white border border-[#D5E5EE] overflow-hidden flex flex-col sm:flex-row"
                >
                  <div className="relative sm:w-48 h-48 sm:h-auto shrink-0 bg-[#103B65]">
                    <Image
                      src={cat.image}
                      alt={cat.name}
                      fill
                      sizes="(max-width: 640px) 100vw, 200px"
                      className="object-cover"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#103B65]/90 text-white text-xs font-extrabold">
                      #{String(cat.number).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[11px] font-bold ${
                            cat.rxRequired
                              ? "bg-amber-50 text-amber-800 border border-amber-200"
                              : "bg-[#70B544]/15 text-[#3F731D]"
                          }`}
                        >
                          {cat.rxRequired ? <ShieldAlert size={11} /> : <ShieldCheck size={11} />}
                          {cat.rxRequired ? "Veterinary Rx Supervision" : "Supportive / Biosecurity"}
                        </span>
                      </div>

                      <h3 className="mw-heading text-lg font-extrabold text-[#103B65]">
                        {cat.name}
                      </h3>
                      <p className="text-xs font-bold text-[#008D80] leading-relaxed">
                        {cat.actives}
                      </p>
                      <p className="text-xs sm:text-sm text-[#526A80] leading-relaxed">
                        {cat.summary}
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {cat.dosageForms.map((f) => (
                          <span
                            key={f}
                            className="px-2 py-0.5 rounded-md bg-[#EAF4F8] text-[11px] font-semibold text-[#103B65]"
                          >
                            {f}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setDatasheet({
                            title: cat.name,
                            category: "Primary Veterinary Pharmaceutical Division",
                            summary: cat.summary,
                            actives: cat.actives,
                            species: cat.species,
                            coldChain: "Store below 25°C protected from direct sunlight (verify label)",
                            presentation: cat.dosageForms.join(" · "),
                            pakistanRelevance: `Clinical Focus: ${cat.diseaseTargets.join(", ")}`,
                            withdrawalNotice: cat.withdrawalNotice,
                          })
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#EAF4F8] hover:bg-[#d7ebf3] text-[#103B65] text-xs font-bold cursor-pointer"
                      >
                        <FileText size={13} className="text-[#008D80]" />
                        <span>Technical Datasheet</span>
                      </button>
                      <Link
                        href={`${MW_BASE_PATH}/distributors?tab=quote&product=${encodeURIComponent(
                          cat.name
                        )}`}
                        className="inline-flex items-center gap-1 text-xs font-extrabold text-[#008D80] hover:text-[#103B65]"
                      >
                        <span>Wholesale Quote</span>
                        <ArrowRight size={13} />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ─── 20 Additional Specialized Pharmaceutical Divisions ─── */}
          <div className="pt-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b-2 border-[#103B65]/15">
              <div className="space-y-2">
                <SectionBadge icon={CheckCircle2}>Extended Specialist Portfolio</SectionBadge>
                <SectionTitle>20 Additional Pharmaceutical Divisions</SectionTitle>
              </div>
              <span className="text-xs font-extrabold text-[#008D80]">
                Showing {filteredAdditional.length} of {ADDITIONAL_PHARMA_DIVISIONS.length} divisions
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {filteredAdditional.map((div) => (
                <div
                  key={div.id}
                  className="mw-card rounded-2xl bg-[#EAF4F8]/45 border border-[#D5E5EE] p-5 flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="w-7 h-7 rounded-lg bg-[#103B65] text-white text-xs font-extrabold flex items-center justify-center">
                        {String(div.number).padStart(2, "0")}
                      </span>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#008D80]">
                        {div.category}
                      </span>
                    </div>
                    <h3 className="mw-heading text-base font-extrabold text-[#103B65]">
                      {div.name}
                    </h3>
                    <p className="text-xs text-[#526A80] leading-relaxed">{div.focus}</p>
                  </div>

                  <div className="pt-3 border-t border-[#D5E5EE] flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setDatasheet({
                          title: div.name,
                          category: `Specialized Pharmaceutical Division · ${div.category}`,
                          summary: div.focus,
                          actives: "Authorized Western veterinary active formulations per DRAP registration",
                          species: div.species,
                          coldChain: "Store as directed on registered label",
                          presentation: "Clinical & commercial veterinary packaging",
                          pakistanRelevance: div.focus,
                          withdrawalNotice: div.rxRequired
                            ? REGULATORY_DISCLAIMERS.pharmaceuticals
                            : "Follow label usage directions and veterinary guidance.",
                        })
                      }
                      className="text-xs font-bold text-[#103B65] hover:text-[#008D80] inline-flex items-center gap-1 cursor-pointer"
                    >
                      <FileText size={12} />
                      <span>Datasheet</span>
                    </button>
                    <span className="text-[10px] font-bold text-[#526A80]">
                      {div.rxRequired ? "Rx DVM" : "Care / Nutrition"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <MontewestFooter />
      <DatasheetModal item={datasheet} onClose={() => setDatasheet(null)} />
    </main>
  );
}
