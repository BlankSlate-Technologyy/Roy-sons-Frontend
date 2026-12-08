"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Droplets,
  FileText,
  Flame,
  HeartPulse,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { MW_BASE_PATH } from "../data/site-config";
import { ANIMAL_NUTRITION_LINEUP } from "../data/pharma-data";
import {
  MontewestNavbar,
  MontewestFooter,
  PageHeroBanner,
  SectionBadge,
  SectionTitle,
  DatasheetModal,
} from "./MontewestShared";

const SPECIES_NUTRITION_GUIDES = [
  {
    id: "dairy",
    label: "Dairy Cattle & Buffaloes",
    focus: "Peak Milk Yield, Butterfat & Transition Immunity",
    highlights: [
      "Chelated Zinc, Selenium, Phosphorus & Vitamin AD3E for silent-estrus correction in Nili-Ravi buffaloes",
      "Oral calcium boluses & DCAD salts to eliminate post-calving milk fever and ketosis",
      "Live Saccharomyces yeast & multi-stage rumen buffers combating SARA on high-concentrate rations",
      "Mycotoxin binders preventing aflatoxin M1 carryover into consumer milk supply",
    ],
  },
  {
    id: "poultry",
    label: "Commercial Poultry",
    focus: "FCR Efficiency, Shell Strength & Summer Survival",
    highlights: [
      "Betaine, Vitamin C & balanced electrolyte packs engineered for 45°C+ summer shed stress",
      "Multi-enzyme & probiotic gut conditioners improving broiler feed conversion ratio",
      "Hepatoprotective silymarin & kidney-support tonics countering feed mycotoxins and IB stress",
      "Calcium-D3-phosphorus liquid boosters preserving layer eggshell quality at peak lay",
    ],
  },
  {
    id: "small-ruminants",
    label: "Sheep & Goats",
    focus: "Rapid Fattening, Kid Survival & Fertility",
    highlights: [
      "Standardized colostrum & kid milk replacers minimizing early-life lamb/kid losses",
      "Copper-safe ovine and high-mineral caprine blocks supporting wool, coat, and twin-bearing does",
      "Rumen probiotics & toxin binders supporting safe concentrate transition ahead of Qurbani markets",
    ],
  },
  {
    id: "equine-other",
    label: "Equine, Camels & Aquaculture",
    focus: "Endurance Recovery, Arid Minerals & Pond Vitality",
    highlights: [
      "Equine performance electrolytes, Vitamin E/Selenium, and hindgut digestive stabilizers",
      "Arid-zone salt and trace-mineral blocks tailored for Cholistan and Thal pastoral camel herds",
      "Stabilized aquaculture Vitamin C and pond probiotics strengthening fish immune resilience",
    ],
  },
];

export default function NutritionClient() {
  const [selectedSpeciesTab, setSelectedSpeciesTab] = useState("dairy");
  const [datasheet, setDatasheet] = useState(null);

  const activeGuide =
    SPECIES_NUTRITION_GUIDES.find((g) => g.id === selectedSpeciesTab) ||
    SPECIES_NUTRITION_GUIDES[0];

  return (
    <main className="min-h-screen bg-white text-[#103B65] overflow-x-hidden">
      <MontewestNavbar />

      <PageHeroBanner
        badge="Precision Animal Nutrition · Pakistan Climate Adapted"
        title="Animal Nutrition, Metabolic & Performance Supplements"
        titleUr="جانوروں کی متوازن غذائیت، وٹامنز، منرلز اور گرمی سے تحفظ"
        subtitle="Scientifically formulated vitamins, chelated trace minerals, rumen buffers, probiotics, colostrum and milk replacers, mycotoxin binders, and 45°C+ summer heat-stress management systems boosting livestock productivity."
        breadcrumbs={[{ label: "Animal Nutrition" }]}
        actions={
          <Link
            href={`${MW_BASE_PATH}/distributors?tab=quote&product=Animal%20Nutrition%20Portfolio`}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#70B544] hover:bg-[#5E9E35] text-white text-sm font-bold"
          >
            <span>Request Commercial Farm Ration Quote</span>
            <ArrowRight size={15} />
          </Link>
        }
      />

      {/* Core Nutritional Pillars */}
      <section className="py-14 sm:py-18 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <SectionBadge icon={Sparkles}>Nutritional Pharmacology</SectionBadge>
              <SectionTitle>
                Closing Pakistan’s Hidden Mineral, Heat-Stress &amp; Transition Gaps
              </SectionTitle>
              <p className="text-sm sm:text-base text-[#334E68] leading-relaxed">
                Even well-vaccinated herds underperform when subclinical trace-mineral deficiencies,
                monsoon feed mycotoxins, sub-acute ruminal acidosis (SARA), or extreme summer
                heat-humidity depress dry-matter intake and immune function.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                {[
                  { icon: Flame, label: "45°C+ Heat Stress", sub: "Betaine & Electrolytes" },
                  { icon: Droplets, label: "Milk Solids & SCC", sub: "Rumen & Mineral Balance" },
                  { icon: HeartPulse, label: "Zero Withdrawal", sub: "Safe Oral Supplements" },
                ].map((c) => {
                  const Icon = c.icon;
                  return (
                    <div
                      key={c.label}
                      className="rounded-2xl bg-[#EAF4F8] border border-[#D5E5EE] p-3.5"
                    >
                      <Icon size={18} className="text-[#008D80] mb-1.5" />
                      <p className="text-xs font-extrabold text-[#103B65]">{c.label}</p>
                      <p className="text-[11px] text-[#526A80]">{c.sub}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] rounded-3xl overflow-hidden border border-[#D5E5EE] shadow-lg bg-[#EAF4F8]">
                <Image
                  src="/montewest/pharma-nutrition.jpg"
                  alt="MONTEWEST Animal Nutrition Minerals, Probiotics & Supplements"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* 6 Complete Nutrition Lines */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ANIMAL_NUTRITION_LINEUP.map((line) => (
              <div
                key={line.id}
                className="mw-card rounded-2xl bg-white border border-[#D5E5EE] p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <span className="inline-block px-2.5 py-1 rounded-lg bg-[#70B544]/15 text-[#3F731D] text-[11px] font-extrabold uppercase tracking-wider">
                    {line.badge}
                  </span>
                  <h3 className="mw-heading text-lg font-extrabold text-[#103B65]">{line.title}</h3>
                  <p className="text-xs font-bold text-[#008D80]">{line.actives}</p>
                  <p className="text-sm text-[#526A80] leading-relaxed">{line.pakistanNeed}</p>

                  <div className="pt-2 space-y-1.5">
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#103B65]">
                      Available Presentation Formats:
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {line.formats.map((f) => (
                        <span
                          key={f}
                          className="px-2.5 py-1 rounded-lg bg-[#EAF4F8] text-[11px] font-semibold text-[#103B65]"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setDatasheet({
                        title: line.title,
                        category: `Animal Nutrition · ${line.badge}`,
                        summary: line.pakistanNeed,
                        actives: line.actives,
                        species: line.targetSpecies,
                        coldChain: "Store sealed in a cool, dry place below 25°C away from moisture.",
                        presentation: line.formats.join(" · "),
                        pakistanRelevance: line.pakistanNeed,
                        withdrawalNotice:
                          "Zero milk, meat, or egg withdrawal period for standard oral nutritional supplements (verify injectable vitamin labels).",
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#EAF4F8] hover:bg-[#d7ebf3] text-[#103B65] text-xs font-bold cursor-pointer"
                  >
                    <FileText size={13} className="text-[#008D80]" />
                    <span>Datasheet</span>
                  </button>
                  <Link
                    href={`${MW_BASE_PATH}/distributors?tab=quote&product=${encodeURIComponent(
                      line.title
                    )}`}
                    className="inline-flex items-center gap-1 text-xs font-extrabold text-[#008D80] hover:text-[#103B65]"
                  >
                    <span>Request Quote</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Species Nutrition Program Selector */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 mw-molecular-bg border-t border-[#D5E5EE]">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="space-y-2.5">
            <SectionBadge icon={ShieldCheck}>Tailored Species Programs</SectionBadge>
            <SectionTitle>Nutrition Focus by Livestock Sector</SectionTitle>
          </div>

          <div className="flex flex-wrap gap-2">
            {SPECIES_NUTRITION_GUIDES.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setSelectedSpeciesTab(g.id)}
                className={`px-4 py-2.5 rounded-xl text-sm font-bold cursor-pointer transition-colors ${
                  selectedSpeciesTab === g.id
                    ? "bg-[#103B65] text-white shadow-sm"
                    : "bg-white text-[#103B65] border border-[#D5E5EE] hover:bg-[#EAF4F8]"
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>

          <div className="rounded-3xl bg-white border border-[#D5E5EE] p-6 sm:p-8 shadow-sm space-y-5">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#008D80]">
                {activeGuide.label}
              </p>
              <h3 className="mw-heading text-2xl font-extrabold text-[#103B65] mt-1">
                {activeGuide.focus}
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeGuide.highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-2xl bg-[#EAF4F8]/70 border border-[#D5E5EE] p-4 text-sm text-[#103B65] font-medium"
                >
                  <CheckCircle2 size={18} className="text-[#70B544] shrink-0 mt-0.5" />
                  <span>{item}</span>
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
