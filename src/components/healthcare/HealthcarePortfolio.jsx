"use client";

import React, { useState, useMemo } from "react";
import {
  HEALTHCARE_CATEGORIES,
  HEALTHCARE_EQUIPMENT,
} from "@/lib/healthcare-portfolio-data";
import EquipmentCard from "./EquipmentCard";
import PortfolioFilterBar from "./PortfolioFilterBar";
import CategoryShowcase from "./CategoryShowcase";
import HealthcareTrustCTA from "./HealthcareTrustCTA";
import { ArrowDown, Stethoscope, SearchX } from "lucide-react";

export default function HealthcarePortfolio() {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");

  const filteredEquipment = useMemo(() => {
    let list = [...HEALTHCARE_EQUIPMENT];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.categoryTitle.toLowerCase().includes(q) ||
          item.shortDescription.toLowerCase().includes(q) ||
          item.overview.toLowerCase().includes(q) ||
          (item.applications &&
            item.applications.some((app) => app.toLowerCase().includes(q))) ||
          (item.features &&
            item.features.some((f) => f.toLowerCase().includes(q))) ||
          (item.healthcareEnvironment &&
            item.healthcareEnvironment.some((env) =>
              env.toLowerCase().includes(q)
            ))
      );
    }

    if (sortBy === "name-asc") {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "name-desc") {
      list.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortBy === "category") {
      list.sort((a, b) => a.categoryTitle.localeCompare(b.categoryTitle));
    }

    return list;
  }, [searchQuery, sortBy]);

  const handleResetFilters = () => {
    setSearchQuery("");
    setSortBy("featured");
  };

  const isDefaultBrowseMode =
    searchQuery.trim() === "" && sortBy === "featured";

  const handleScrollToEquipment = () => {
    const el = document.getElementById("portfolio-catalog");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleScrollToConsultation = () => {
    const el = document.getElementById("cta-consultation");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div id="healthcare-portfolio" className="relative w-full bg-[#FAFCFD] text-slate-900">
      {/* Portfolio Header / Hero Section */}
      <section className="relative pt-10 pb-8 sm:pt-12 sm:pb-10 border-b border-slate-200/80 bg-gradient-to-b from-white via-slate-50 to-[#FAFCFD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs sm:text-[13px] font-bold uppercase tracking-wider bg-[#0a7a8c]/10 text-[#0a7a8c] border border-[#0a7a8c]/20 mb-3">
              <Stethoscope className="w-4 h-4" />
              <span>Healthcare &amp; Medical Equipment Portfolio</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-black text-[#0f2b48] tracking-tight leading-tight">
              Hospital Infrastructure &amp; Clinical Equipment Supply
            </h2>

            <p className="mt-3 text-[15.5px] sm:text-[17px] text-slate-600 leading-relaxed">
              Explore Roys &amp; Roys verified portfolio of hospital technology, advanced diagnostic modalities, intensive-care systems, and surgical infrastructure designed for modern healthcare institutions.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                onClick={handleScrollToEquipment}
                className="roys-quote-btn inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0a7a8c] text-white text-sm sm:text-[15px] font-bold hover:bg-[#005f6e] transition-all shadow-sm hover:shadow-md cursor-pointer"
              >
                <span>Explore Equipment Catalog</span>
                <ArrowDown className="w-4 h-4" />
              </button>

              <button
                onClick={handleScrollToConsultation}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-slate-800 text-sm sm:text-[15px] font-bold border border-slate-300 hover:border-slate-400 hover:bg-slate-50 transition-all cursor-pointer"
              >
                <span>Request Consultation</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Catalog & Filter Container */}
      <div id="portfolio-catalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-8">
        <div className="sticky top-20 z-20 bg-[#FAFCFD]/95 backdrop-blur-md pt-2 pb-3.5 mb-4 border-b border-slate-200/60">
          <PortfolioFilterBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            sortBy={sortBy}
            onSortChange={setSortBy}
            totalResults={filteredEquipment.length}
            onResetFilters={handleResetFilters}
          />
        </div>

        {isDefaultBrowseMode ? (
          <div className="space-y-2">
            {HEALTHCARE_CATEGORIES.map((category, idx) => {
              const categoryItems = HEALTHCARE_EQUIPMENT.filter(
                (item) => item.categoryId === category.id
              );
              return (
                <CategoryShowcase
                  key={category.id}
                  category={category}
                  index={idx}
                  equipmentList={categoryItems}
                />
              );
            })}
          </div>
        ) : (
          <div className="py-5">
            <div className="flex items-center justify-between mb-6 pb-3.5 border-b border-slate-200">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                  Search &amp; Filter Results
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  {searchQuery
                    ? `Showing ${filteredEquipment.length} matching systems for "${searchQuery}"`
                    : `Showing ${filteredEquipment.length} systems`}
                </p>
              </div>

              <button
                onClick={handleResetFilters}
                className="text-sm font-bold text-[#0a7a8c] hover:underline cursor-pointer"
              >
                Clear Filters
              </button>
            </div>

            {filteredEquipment.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                {filteredEquipment.map((item) => (
                  <EquipmentCard key={item.id} equipment={item} />
                ))}
              </div>
            ) : (
              <div className="text-center py-14 px-4 bg-white rounded-3xl border border-slate-200 shadow-sm max-w-xl mx-auto">
                <SearchX className="w-12 h-12 text-slate-300 mx-auto mb-3.5" />
                <h4 className="text-lg font-bold text-slate-900">
                  No medical equipment found
                </h4>
                <p className="text-[15px] text-slate-600 mt-2 max-w-md mx-auto">
                  We couldn&apos;t find any equipment matching your search criteria. Try adjusting your keywords or clearing the search filter.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="roys-quote-btn mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0a7a8c] text-white text-sm font-semibold hover:bg-[#005f6e] transition-colors cursor-pointer"
                >
                  <span>Reset All Filters</span>
                </button>
              </div>
            )}
          </div>
        )}

        <HealthcareTrustCTA />
      </div>
    </div>
  );
}
