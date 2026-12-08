"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  Filter,
  Search,
  ShieldCheck,
  Snowflake,
  Syringe,
} from "lucide-react";
import { MW_BASE_PATH, REGULATORY_DISCLAIMERS } from "../data/site-config";
import { VACCINE_GROUPS, VACCINES_CATALOGUE } from "../data/vaccines-data";
import {
  MontewestNavbar,
  MontewestFooter,
  PageHeroBanner,
  RegulatoryNoticeBox,
  DatasheetModal,
} from "./MontewestShared";

function getPriorityStyle(priority) {
  const p = priority.toLowerCase();
  if (p.includes("very high")) return "bg-red-50 text-red-700 border-red-200";
  if (p.includes("high")) return "bg-[#008D80]/12 text-[#006D63] border-[#008D80]/30";
  if (p.includes("endemic") || p.includes("herd"))
    return "bg-amber-50 text-amber-800 border-amber-200";
  return "bg-[#EAF4F8] text-[#103B65] border-[#C7DCE8]";
}

export default function VaccinesClient() {
  const searchParams = useSearchParams();
  const initialGroup = searchParams.get("group") || "all";

  const [activeGroup, setActiveGroup] = useState(initialGroup);
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDatasheet, setSelectedDatasheet] = useState(null);

  useEffect(() => {
    const paramGroup = searchParams.get("group");
    if (paramGroup && (paramGroup === "all" || VACCINE_GROUPS.some((g) => g.id === paramGroup))) {
      setActiveGroup(paramGroup);
    }
  }, [searchParams]);

  const q = searchQuery.trim().toLowerCase();
  const filtered = VACCINES_CATALOGUE.filter((v) => {
    const matchGroup = activeGroup === "all" || v.group === activeGroup;
    const matchPriority =
      priorityFilter === "all" ||
      (priorityFilter === "very-high" && v.priority.toLowerCase().includes("very high")) ||
      (priorityFilter === "high" &&
        v.priority.toLowerCase().includes("high") &&
        !v.priority.toLowerCase().includes("very high")) ||
      (priorityFilter === "risk" &&
        (v.priority.toLowerCase().includes("risk") ||
          v.priority.toLowerCase().includes("herd") ||
          v.priority.toLowerCase().includes("endemic") ||
          v.priority.toLowerCase().includes("evaluation") ||
          v.priority.toLowerCase().includes("exposure") ||
          v.priority.toLowerCase().includes("regulatory")));
    const matchQ =
      !q ||
      v.name.toLowerCase().includes(q) ||
      v.pathogenType.toLowerCase().includes(q) ||
      v.pakistanRelevance.toLowerCase().includes(q) ||
      v.species.some((s) => s.toLowerCase().includes(q));
    return matchGroup && matchPriority && matchQ;
  });

  const groupsToDisplay =
    activeGroup === "all"
      ? VACCINE_GROUPS
      : VACCINE_GROUPS.filter((g) => g.id === activeGroup);

  const openDatasheet = (vac) => {
    const grp = VACCINE_GROUPS.find((g) => g.id === vac.group);
    setSelectedDatasheet({
      title: vac.name,
      category: `${grp?.title || "Veterinary Vaccines"} · Priority: ${vac.priority}`,
      summary: vac.pakistanRelevance,
      pathogenType: vac.pathogenType,
      species: vac.species,
      coldChain: vac.coldChain,
      presentation: `${vac.presentation} | Route: ${vac.route}`,
      pakistanRelevance: vac.pakistanRelevance,
      withdrawalNotice: REGULATORY_DISCLAIMERS.vaccines,
    });
  };

  return (
    <main className="min-h-screen bg-white text-[#103B65] overflow-x-hidden">
      <MontewestNavbar />

      <PageHeroBanner
        badge="7 Species Divisions · 78+ Proposed Vaccines"
        title="Recommended Veterinary Vaccine Portfolio for Pakistan"
        titleUr="پاکستان کے لیے مجوزہ ویٹرنری ویکسینز کا مکمل کیٹلاگ"
        subtitle="Guided by Pakistan’s livestock disease surveillance priorities (FMD, LSD, PPR, Avian Influenza, HS, Black Quarter, and endemic blood parasites) with 2°C–8°C cold-chain integrity and local strain evaluation."
        breadcrumbs={[{ label: "Our Vaccines" }]}
        actions={
          <>
            <Link
              href={`${MW_BASE_PATH}/pakistan-disease-solutions`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#008D80] hover:bg-[#007368] text-white text-sm font-bold"
            >
              <span>Pakistan Strain-Matching Division</span>
              <ArrowRight size={15} />
            </Link>
            <Link
              href={`${MW_BASE_PATH}/product-verification`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/12 hover:bg-white/22 border border-white/25 text-white text-sm font-bold"
            >
              <span>Verify Vaccine Batch / QR</span>
            </Link>
          </>
        }
      />

      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Mandatory Proposed Portfolio Notice */}
          <RegulatoryNoticeBox
            variant="warning"
            title="Important Veterinary Portfolio & Immunization Notice"
            text={REGULATORY_DISCLAIMERS.vaccines}
          />

          {/* Species Group Tabs */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveGroup("all")}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                activeGroup === "all"
                  ? "bg-[#103B65] text-white shadow-sm"
                  : "bg-[#EAF4F8] text-[#103B65] hover:bg-[#d8ebf3]"
              }`}
            >
              All 7 Divisions ({VACCINES_CATALOGUE.length})
            </button>
            {VACCINE_GROUPS.map((grp) => {
              const count = VACCINES_CATALOGUE.filter((v) => v.group === grp.id).length;
              return (
                <button
                  key={grp.id}
                  type="button"
                  onClick={() => setActiveGroup(grp.id)}
                  className={`px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                    activeGroup === grp.id
                      ? "bg-[#008D80] text-white shadow-sm"
                      : "bg-[#EAF4F8] text-[#103B65] hover:bg-[#d8ebf3]"
                  }`}
                >
                  {grp.code}. {grp.title.split(" (")[0]} ({count})
                </button>
              );
            })}
          </div>

          {/* Search & Priority Filter Bar */}
          <div className="rounded-2xl bg-[#EAF4F8] border border-[#D5E5EE] p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
            <div className="md:col-span-6 relative">
              <Search
                size={17}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#526A80]"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search FMD, LSD, HS, PPR, Newcastle, Gumboro, DHPP, FVRCP, Camelpox..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#C7DCE8] text-sm text-[#103B65] focus:outline-none focus:ring-2 focus:ring-[#008D80]"
              />
            </div>

            <div className="md:col-span-4 flex items-center gap-2">
              <Filter size={16} className="text-[#008D80] shrink-0" />
              <select
                aria-label="Filter by Priority"
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#C7DCE8] text-sm font-semibold text-[#103B65] focus:outline-none focus:ring-2 focus:ring-[#008D80]"
              >
                <option value="all">All Surveillance Priorities</option>
                <option value="very-high">Very High Priority Only</option>
                <option value="high">High Priority</option>
                <option value="risk">Risk-Based / Herd-Specific / Specialist</option>
              </select>
            </div>

            <div className="md:col-span-2 text-right text-xs font-extrabold text-[#103B65]">
              Showing {filtered.length} entries
            </div>
          </div>

          {/* Grouped Vaccine Sections */}
          <div className="space-y-12">
            {groupsToDisplay.map((grp) => {
              const items = filtered.filter((v) => v.group === grp.id);
              if (items.length === 0) return null;

              return (
                <div key={grp.id} id={grp.id} className="space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b-2 border-[#103B65]/15">
                    <div>
                      <span className="inline-block px-2.5 py-0.5 rounded-md bg-[#103B65] text-white text-xs font-extrabold mb-1.5">
                        Division {grp.code}
                      </span>
                      <h2 className="mw-heading text-2xl font-extrabold text-[#103B65]">
                        {grp.title}
                      </h2>
                      <p className="text-sm text-[#526A80] mt-1">{grp.summary}</p>
                    </div>
                    <span className="text-xs font-bold text-[#008D80] shrink-0">
                      {items.length} Vaccine Categories
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {items.map((vac) => (
                      <div
                        key={vac.id}
                        className="mw-card rounded-2xl bg-white border border-[#D5E5EE] p-5 flex flex-col justify-between"
                      >
                        <div className="space-y-3">
                          <div className="flex items-start justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#103B65]">
                              <span className="w-6 h-6 rounded-lg bg-[#EAF4F8] text-[#008D80] flex items-center justify-center">
                                {vac.number}
                              </span>
                              <Syringe size={13} className="text-[#008D80]" />
                            </span>
                            <span
                              className={`px-2.5 py-0.5 rounded-lg text-[11px] font-bold border ${getPriorityStyle(
                                vac.priority
                              )}`}
                            >
                              {vac.priority}
                            </span>
                          </div>

                          <div>
                            <h3 className="mw-heading text-base font-extrabold text-[#103B65]">
                              {vac.name}
                            </h3>
                            <p className="text-xs font-semibold text-[#008D80] mt-1">
                              {vac.pathogenType}
                            </p>
                          </div>

                          <p className="text-xs sm:text-sm text-[#526A80] leading-relaxed">
                            {vac.pakistanRelevance}
                          </p>

                          <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#103B65] bg-[#EAF4F8]/80 rounded-lg px-2.5 py-1.5">
                            <Snowflake size={12} className="text-[#008D80] shrink-0" />
                            <span>{vac.coldChain}</span>
                          </div>

                          {vac.keyBenefits?.length > 0 && (
                            <ul className="space-y-1">
                              {vac.keyBenefits.slice(0, 2).map((b) => (
                                <li
                                  key={b}
                                  className="flex items-start gap-1.5 text-xs text-[#334E68]"
                                >
                                  <CheckCircle2
                                    size={13}
                                    className="text-[#70B544] shrink-0 mt-0.5"
                                  />
                                  <span>{b}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>

                        <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => openDatasheet(vac)}
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#EAF4F8] hover:bg-[#d7ebf3] text-[#103B65] text-xs font-bold cursor-pointer"
                          >
                            <FileText size={13} className="text-[#008D80]" />
                            <span>Datasheet</span>
                          </button>
                          <Link
                            href={`${MW_BASE_PATH}/distributors?tab=quote&product=${encodeURIComponent(
                              vac.name
                            )}`}
                            className="inline-flex items-center gap-1 text-xs font-extrabold text-[#008D80] hover:text-[#103B65]"
                          >
                            <span>Wholesale Quote</span>
                            <ArrowRight size={13} />
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <MontewestFooter />
      <DatasheetModal item={selectedDatasheet} onClose={() => setSelectedDatasheet(null)} />
    </main>
  );
}
