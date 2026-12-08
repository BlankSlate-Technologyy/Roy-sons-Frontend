"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock, Search } from "lucide-react";
import { MW_BASE_PATH } from "../data/site-config";
import { KNOWLEDGE_ARTICLES } from "../data/knowledge-batches-data";
import { useMWLanguage } from "./MontewestThemeShell";
import { MontewestNavbar, MontewestFooter, PageHeroBanner } from "./MontewestShared";

const CATEGORIES = [
  "All Topics",
  ...Array.from(new Set(KNOWLEDGE_ARTICLES.map((a) => a.category))),
];

export default function KnowledgeClient() {
  const { isUrdu } = useMWLanguage();
  const [cat, setCat] = useState("All Topics");
  const [search, setSearch] = useState("");

  const q = search.trim().toLowerCase();
  const filtered = KNOWLEDGE_ARTICLES.filter((art) => {
    const matchCat = cat === "All Topics" || art.category === cat;
    const matchQ =
      !q ||
      art.title.toLowerCase().includes(q) ||
      art.summary.toLowerCase().includes(q) ||
      art.species.toLowerCase().includes(q) ||
      art.category.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  return (
    <main className="min-h-screen bg-white text-[#103B65] overflow-x-hidden">
      <MontewestNavbar />

      <PageHeroBanner
        badge="DVM & Farmer Education · Bilingual Technical Guides"
        title="Veterinary Knowledge Center"
        titleUr="ویٹرنری علمی مرکز اور تکنیکی رہنمائی"
        subtitle="Evidence-based educational resources written for Pakistani veterinarians, commercial dairy managers, poultry consultants, and livestock farmers covering vaccine cold-chain SOPs, strain matching, AMR stewardship, and heat stress."
        breadcrumbs={[{ label: "Veterinary Knowledge Center" }]}
      />

      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="rounded-2xl bg-[#EAF4F8] border border-[#D5E5EE] p-4 flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCat(c)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                    cat === c
                      ? "bg-[#103B65] text-white"
                      : "bg-white text-[#103B65] border border-[#C7DCE8] hover:bg-[#d8ebf3]"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="relative lg:w-72">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#526A80]"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search technical articles..."
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-white border border-[#C7DCE8] text-sm text-[#103B65]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((art) => (
              <Link
                key={art.slug}
                href={`${MW_BASE_PATH}/knowledge-center/${art.slug}`}
                className="mw-card group rounded-3xl bg-white border border-[#D5E5EE] overflow-hidden flex flex-col"
              >
                <div className="relative h-48 bg-[#103B65]">
                  <Image
                    src={art.image}
                    alt={art.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#103B65]/90 text-white text-[11px] font-bold">
                    {art.category}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-bold text-[#008D80]">
                      <span>{art.species}</span>
                      <span className="inline-flex items-center gap-1 text-[#526A80]">
                        <Clock size={12} />
                        {art.readTime}
                      </span>
                    </div>
                    <h2 className="mw-heading text-lg font-extrabold text-[#103B65] group-hover:text-[#008D80] leading-snug">
                      {isUrdu ? art.titleUr : art.title}
                    </h2>
                    {!isUrdu && (
                      <p className="mw-urdu text-xs font-semibold text-[#008D80]" dir="rtl">
                        {art.titleUr}
                      </p>
                    )}
                    <p className="text-sm text-[#526A80] leading-relaxed line-clamp-3">
                      {art.summary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-extrabold text-[#008D80]">
                    <span className="inline-flex items-center gap-1.5">
                      <BookOpen size={14} />
                      Read Full Technical Brief
                    </span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <MontewestFooter />
    </main>
  );
}
