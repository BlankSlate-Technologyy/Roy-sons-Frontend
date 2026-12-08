"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  MapPin,
  Microscope,
  Search,
  ShieldAlert,
  Syringe,
} from "lucide-react";
import { MW_BASE_PATH, REGULATORY_DISCLAIMERS } from "../data/site-config";
import { PAKISTAN_PRIORITY_DISEASES } from "../data/diseases-partners-data";
import {
  MontewestNavbar,
  MontewestFooter,
  PageHeroBanner,
  SectionBadge,
  SectionTitle,
  RegulatoryNoticeBox,
} from "./MontewestShared";

const SEASONAL_CALENDAR = [
  {
    season: "Pre-Monsoon & Monsoon (Jun – Sep)",
    badge: "Peak Bacterial & Vector Surge",
    alerts: [
      "Hemorrhagic Septicemia (HS) in Nili-Ravi & Kundi buffaloes",
      "Lumpy Skin Disease (LSD) & Bovine Ephemeral Fever (BEF)",
      "Tick-borne Theileriosis, Babesiosis & Anaplasmosis",
      "Clinical/Subclinical Mastitis & Feed Aflatoxin Spikes",
    ],
  },
  {
    season: "Autumn & Winter (Oct – Feb)",
    badge: "Peak Respiratory & Viral Spread",
    alerts: [
      "Foot and Mouth Disease (FMD) livestock transit clusters",
      "Peste des Petits Ruminants (PPR) & CCPP in goats/sheep",
      "Newcastle Disease (ND), Avian Influenza & Infectious Bronchitis (IB)",
      "Bovine respiratory pneumonia (IBR, BRSV, Pasteurella)",
    ],
  },
  {
    season: "Spring & Pre-Eid Transit (Mar – May)",
    badge: "Movement & Quarantine Risk",
    alerts: [
      "Inter-district FMD serotype mixing (O, A, Asia-1 & SAT1 vigilance)",
      "Enterotoxemia (ET) in concentrate-fed Qurbani sheep & goats",
      "Early tick emergence and seasonal ectoparasite buildup",
      "Pre-summer heat-stress & electrolyte preparation",
    ],
  },
];

export default function DiseaseSolutionsClient() {
  const [speciesFilter, setSpeciesFilter] = useState("all");
  const [search, setSearch] = useState("");

  const q = search.trim().toLowerCase();
  const filtered = PAKISTAN_PRIORITY_DISEASES.filter((d) => {
    const matchSpecies =
      speciesFilter === "all" || d.speciesSlugs.includes(speciesFilter);
    const matchQ =
      !q ||
      d.name.toLowerCase().includes(q) ||
      d.recommendedFocus.toLowerCase().includes(q) ||
      d.surveillanceInsight.toLowerCase().includes(q) ||
      d.species.some((s) => s.toLowerCase().includes(q));
    return matchSpecies && matchQ;
  });

  return (
    <main className="min-h-screen bg-white text-[#103B65] overflow-x-hidden">
      <MontewestNavbar />

      <PageHeroBanner
        badge="Competitive Differentiator · Outbreak Awareness Center"
        title="Pakistan-Specific Disease Protection Division"
        titleUr="پاکستان کی مقامی بیماریوں اور وبائی نگرانی کا مرکز"
        subtitle="MONTEWEST DAIRY PHARMA evaluates imported Western vaccines and therapeutics against local Pakistani disease surveillance data—never assuming generic imports automatically protect against regional viral strains and bacterial variants."
        breadcrumbs={[{ label: "Pakistan Disease Solutions" }]}
        actions={
          <>
            <Link
              href={`${MW_BASE_PATH}/vaccines`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#008D80] hover:bg-[#007368] text-white text-sm font-bold"
            >
              <Syringe size={16} />
              <span>Matched Vaccine Portfolio</span>
            </Link>
            <Link
              href={`${MW_BASE_PATH}/quality-assurance#pharmacovigilance`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/12 hover:bg-white/22 border border-white/25 text-white text-sm font-bold"
            >
              <span>Report Field Outbreak / Lack of Efficacy</span>
            </Link>
          </>
        }
      />

      {/* Flagship FMD SAT1 2026 Surveillance Spotlight */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-[#EAF4F8] border-b border-[#D5E5EE]">
        <div className="max-w-7xl mx-auto rounded-3xl bg-[#103B65] text-white p-6 sm:p-8 lg:p-10 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-3.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-200 text-xs font-extrabold uppercase tracking-wider">
              <AlertTriangle size={14} />
              <span>FAO 2026 Regional Risk Spotlight · Why Surveillance Matters</span>
            </span>
            <h2 className="mw-heading text-2xl sm:text-3xl font-extrabold text-white">
              FMD Serotypes O, A, Asia-1 &amp; Emerging SAT1 Introduction Threat
            </h2>
            <p className="text-sm sm:text-base text-[#EAF4F8]/90 leading-relaxed">
              Pakistan has historically used trivalent FMD vaccines targeting serotypes O, A, and
              Asia-1. However, FAO’s 2026 risk assessment also highlights the threat of{" "}
              <strong className="text-[#70B544]">SAT1 introduction</strong> into the region—proving
              why static product selection fails and why continuous surveillance, field strain
              isolation, and antigenic r1 vaccine matching sit at the heart of MONTEWEST DAIRY PHARMA.
            </p>
          </div>
          <div className="lg:col-span-4 rounded-2xl bg-white/10 border border-white/15 p-5 space-y-3 text-sm">
            <p className="mw-heading font-extrabold text-[#70B544] text-xs uppercase tracking-wider">
              MONTEWEST Scientific Protocol
            </p>
            {[
              "Track provincial & national disease surveillance bulletins",
              "Verify antigenic match (r1-value) of candidate Western strains",
              "Enforce unbroken 2°C–8°C cold-chain to protect vaccine titer",
              "Train DVMs & farms on outbreak sampling & quarantine",
            ].map((step) => (
              <div key={step} className="flex items-start gap-2 text-xs text-[#EAF4F8]/90">
                <CheckCircle2 size={14} className="text-[#70B544] shrink-0 mt-0.5" />
                <span>{step}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filterable 12 Priority Diseases Grid */}
      <section className="py-14 sm:py-18 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <SectionBadge icon={Microscope}>12 Priority Endemic &amp; Transboundary Diseases</SectionBadge>
              <SectionTitle>Surveillance Focus &amp; Veterinary Solutions Matrix</SectionTitle>
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                { id: "all", label: "All Diseases (12)" },
                { id: "dairy-cattle", label: "Dairy Cattle" },
                { id: "buffaloes", label: "Buffaloes" },
                { id: "goats", label: "Goats & Sheep" },
                { id: "poultry", label: "Poultry" },
              ].map((btn) => (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setSpeciesFilter(btn.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                    speciesFilter === btn.id
                      ? "bg-[#103B65] text-white"
                      : "bg-[#EAF4F8] text-[#103B65] hover:bg-[#d7ebf3]"
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          <div className="relative max-w-xl">
            <Search
              size={17}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#526A80]"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search FMD, SAT1, Lumpy Skin, PPR, HS, Newcastle, Mastitis, Theileriosis, CCPP..."
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#EAF4F8]/70 border border-[#C7DCE8] text-sm text-[#103B65] focus:outline-none focus:ring-2 focus:ring-[#008D80]"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filtered.map((d) => (
              <article
                key={d.id}
                id={d.id}
                className="mw-card rounded-3xl bg-white border border-[#D5E5EE] p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-extrabold">
                      <ShieldAlert size={13} />
                      {d.riskLevel}
                    </span>
                    <span className="text-xs font-bold text-[#008D80]">{d.severity}</span>
                  </div>

                  <div>
                    <h3 className="mw-heading text-xl font-extrabold text-[#103B65]">{d.name}</h3>
                    <p className="mw-urdu text-sm font-bold text-[#008D80] mt-0.5">{d.nameUr}</p>
                  </div>

                  <div className="rounded-xl bg-[#EAF4F8] border border-[#008D80]/20 p-3.5">
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#008D80]">
                      Recommended Scientific Focus
                    </p>
                    <p className="text-sm font-bold text-[#103B65] mt-0.5">{d.recommendedFocus}</p>
                  </div>

                  <p className="text-sm text-[#334E68] leading-relaxed">{d.surveillanceInsight}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                    <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                      <span className="inline-flex items-center gap-1 font-bold text-[#103B65]">
                        <Calendar size={12} className="text-[#008D80]" /> Peak Risk Window
                      </span>
                      <p className="text-[#526A80] mt-1">{d.peakSeason}</p>
                    </div>
                    <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                      <span className="inline-flex items-center gap-1 font-bold text-[#103B65]">
                        <MapPin size={12} className="text-[#008D80]" /> Priority Regions
                      </span>
                      <p className="text-[#526A80] mt-1">{d.regions.join(" · ")}</p>
                    </div>
                  </div>

                  <ul className="space-y-1.5 pt-1">
                    {d.keyActions.map((act) => (
                      <li key={act} className="flex items-start gap-2 text-xs text-[#334E68]">
                        <CheckCircle2 size={14} className="text-[#70B544] shrink-0 mt-0.5" />
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {d.species.map((sp) => (
                      <span
                        key={sp}
                        className="px-2.5 py-1 rounded-lg bg-[#EAF4F8] text-[#103B65] text-[11px] font-bold"
                      >
                        {sp}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`${MW_BASE_PATH}/vaccines`}
                    className="inline-flex items-center gap-1 text-xs font-extrabold text-[#008D80] hover:text-[#103B65]"
                  >
                    <span>Related Vaccines &amp; Care</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Seasonal Outbreak Awareness Calendar */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 mw-molecular-bg border-t border-[#D5E5EE]">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="space-y-2">
            <SectionBadge icon={Activity}>Outbreak Awareness Calendar</SectionBadge>
            <SectionTitle>Seasonal Livestock &amp; Poultry Risk Windows in Pakistan</SectionTitle>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SEASONAL_CALENDAR.map((slot) => (
              <div
                key={slot.season}
                className="rounded-3xl bg-white border border-[#D5E5EE] p-6 shadow-xs space-y-4"
              >
                <span className="inline-block px-3 py-1 rounded-lg bg-[#008D80]/12 text-[#008D80] text-xs font-extrabold">
                  {slot.badge}
                </span>
                <h3 className="mw-heading text-lg font-extrabold text-[#103B65]">{slot.season}</h3>
                <ul className="space-y-2.5">
                  {slot.alerts.map((al) => (
                    <li key={al} className="flex items-start gap-2 text-sm text-[#334E68]">
                      <CheckCircle2 size={15} className="text-[#70B544] shrink-0 mt-0.5" />
                      <span>{al}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <RegulatoryNoticeBox text={REGULATORY_DISCLAIMERS.vaccines} />
        </div>
      </section>

      <MontewestFooter />
    </main>
  );
}
