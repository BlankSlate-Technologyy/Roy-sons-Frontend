"use client";

import React, { useState, useMemo, useEffect, Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  ArrowRight,
  Search,
  Eye,
  X,
  MapPin,
  PackageCheck,
} from "lucide-react";
import {
  theme,
  MaxPakNavbar,
  MaxPakFooter,
  MaxPakCTABanner,
  SectionLabel,
} from "../components/MaxPakShared";
import {
  FULL_CATALOG_LISTINGS,
  INDUSTRIAL_CATEGORIES,
} from "../maxpak-data";

function SolutionsCatalogContent() {
  const searchParams = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeItem, setActiveItem] = useState(null);

  // Sync URL query params (?category=... & ?q=...)
  useEffect(() => {
    const catParam = searchParams.get("category");
    const qParam = searchParams.get("q");
    if (catParam && INDUSTRIAL_CATEGORIES.includes(catParam)) {
      setSelectedCategory(catParam);
    }
    if (qParam) {
      setSearchQuery(qParam);
    }
  }, [searchParams]);

  const filtered = useMemo(() => {
    return FULL_CATALOG_LISTINGS.filter((item) => {
      const matchCat =
        selectedCategory === "All" || item.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      if (!q) return matchCat;

      const specsText = item.specs
        ? Object.entries(item.specs)
            .map(([k, v]) => `${k} ${v}`)
            .join(" ")
            .toLowerCase()
        : "";

      const featuresText = Array.isArray(item.features)
        ? item.features.join(" ").toLowerCase()
        : "";

      const matchSearch =
        (item.title && item.title.toLowerCase().includes(q)) ||
        (item.category && item.category.toLowerCase().includes(q)) ||
        (item.sku && item.sku.toLowerCase().includes(q)) ||
        (item.origin && item.origin.toLowerCase().includes(q)) ||
        (item.compliance && item.compliance.toLowerCase().includes(q)) ||
        (item.description && item.description.toLowerCase().includes(q)) ||
        featuresText.includes(q) ||
        specsText.includes(q);

      return matchCat && matchSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <>
      {/* Hero Section */}
      <section
        className="relative py-10 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8 border-b bg-gradient-to-b from-[#F8FAFC] to-white"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="text-center max-w-3xl mx-auto">
            <SectionLabel center>
              Commercial Products &amp; Equipment Catalog
            </SectionLabel>

            <h1
              className="text-[32px] sm:text-[42px] lg:text-[48px] font-black tracking-tight leading-[1.12] uppercase mb-4"
              style={{ color: theme.navyDark }}
            >
              Industrial Equipment &amp;{" "}
              <span className="text-[#16A34A]">Commercial Supplies</span>
            </h1>

            <p
              className="text-[16px] sm:text-[18px] font-medium leading-relaxed mb-7"
              style={{ color: theme.textMuted }}
            >
              Explore our complete industrial portfolio: heavy 5-axis CNC centers, ASTM Grade 60 rebar, 50-ton excavators, 500-ton cranes, API pipeline valves, 11kV/132kV switchgear, and turnkey EPC packages.
            </p>

            {/* Live Search */}
            <div className="flex justify-center">
              <div className="relative w-full max-w-xl">
                <Search
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  placeholder="Search products by title, SKU, ASTM/API standard, or category..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-20 py-3.5 rounded-xl border text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#16A34A] transition-all bg-white shadow-xs"
                  style={{ borderColor: theme.border }}
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center gap-1 text-[13.5px] font-bold text-slate-500 hover:text-slate-800 px-2 py-1 cursor-pointer"
                  >
                    <X size={15} />
                    <span>Clear</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Category Pills Bar */}
      <section
        className="py-4 px-4 sm:px-6 lg:px-8 border-b bg-[#F8FAFC]/95 sticky top-[68px] sm:top-[74px] z-20 backdrop-blur-md"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="flex items-center gap-2.5 overflow-x-auto pb-1 scrollbar-none">
            {INDUSTRIAL_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`mp-filter-pill px-4 py-2 rounded-xl text-[13.5px] font-extrabold uppercase tracking-wide whitespace-nowrap transition-all duration-200 cursor-pointer ${
                    active
                      ? "bg-[#1B365D] text-white shadow-sm"
                      : "bg-white border text-slate-700 hover:border-[#16A34A] hover:bg-slate-50"
                  }`}
                  style={{ borderColor: active ? theme.navy : theme.border }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Catalog Grid */}
      <section
        className="py-10 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8 border-b bg-white"
        style={{ borderColor: theme.border }}
      >
        <div className="mx-auto max-w-screen-xl">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pb-4 border-b border-slate-200">
            <div>
              <h2
                className="text-[24px] sm:text-[28px] font-black uppercase tracking-tight"
                style={{ color: theme.navyDark }}
              >
                {selectedCategory === "All"
                  ? "All Industrial Supplies"
                  : selectedCategory}
              </h2>
              <p className="text-[15px] font-medium text-slate-600 mt-1">
                Showing {filtered.length} verified industrial packages backed by Mill Test Certificates and OEM warranties.
              </p>
            </div>
            <div className="text-[14px] font-extrabold text-[#1B365D] bg-[#F8FAFC] px-4 py-2 rounded-xl border border-slate-200">
              Total Catalog: {FULL_CATALOG_LISTINGS.length} Verified Items
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-14 px-6 bg-[#F8FAFC] rounded-3xl border border-slate-200">
              <PackageCheck size={48} className="mx-auto text-slate-400 mb-3" />
              <h3 className="text-[20px] font-black text-slate-900 mb-2">
                No Industrial Products Found
              </h3>
              <p className="text-[15.5px] text-slate-600 max-w-md mx-auto mb-6">
                We could not find any items matching &ldquo;{searchQuery}&rdquo; in the selected category. Try a broader search term or reset filters.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="mp-btn px-6 py-3 rounded-xl text-[14.5px] font-extrabold uppercase tracking-wide bg-[#1B365D] text-white shadow-sm cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((item) => (
                <div
                  key={item.id}
                  className="mp-card-hover rounded-2xl border overflow-hidden flex flex-col justify-between bg-white shadow-xs group"
                  style={{ borderColor: theme.border }}
                >
                  <div>
                    <div className="relative w-full h-56 bg-slate-100 overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover mp-img-zoom"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-black/20" />

                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                        <span className="text-[12.5px] font-extrabold uppercase tracking-wide px-2.5 py-1 rounded-full bg-white/95 text-[#1B365D] shadow-xs">
                          {item.compliance.split(",")[0]}
                        </span>
                        <span className="text-[12.5px] font-extrabold uppercase tracking-wide px-2.5 py-1 rounded-lg bg-[#1B365D] text-white shadow-xs">
                          {item.sku}
                        </span>
                      </div>

                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 text-white text-[13px] font-semibold">
                        <span className="flex items-center gap-1 truncate">
                          <MapPin size={14} className="text-[#4ADE80] shrink-0" />
                          <span className="truncate">{item.origin.split("(")[0]}</span>
                        </span>
                        <span className="px-2.5 py-0.5 rounded bg-black/65 text-[12.5px] font-bold shrink-0">
                          {item.leadTime.split("/")[0]}
                        </span>
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="text-[13px] font-extrabold uppercase tracking-wider text-[#16A34A] mb-1.5">
                        {item.category}
                      </div>

                      <h3
                        className="text-[18.5px] sm:text-[19.5px] font-black leading-snug mb-2.5 line-clamp-2 uppercase"
                        style={{ color: theme.navyDark }}
                      >
                        {item.title}
                      </h3>

                      <p
                        className="text-[14.5px] sm:text-[15px] font-medium leading-relaxed mb-4 line-clamp-2"
                        style={{ color: theme.textMuted }}
                      >
                        {item.description}
                      </p>

                      <div className="space-y-2 pt-3.5 border-t border-slate-100">
                        {(item.features || []).slice(0, 3).map((feat, i) => (
                          <div key={i} className="flex items-start gap-2">
                            <CheckCircle2
                              size={15}
                              className="shrink-0 text-[#16A34A] mt-0.5"
                            />
                            <span className="text-[14px] font-medium text-slate-700 line-clamp-1">
                              {feat}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-0 flex gap-2.5">
                    <button
                      onClick={() => setActiveItem(item)}
                      className="mp-btn flex-1 py-2.5 rounded-xl border text-[14px] font-extrabold uppercase tracking-wide flex items-center justify-center gap-1.5 hover:bg-slate-50 transition-colors cursor-pointer"
                      style={{ borderColor: theme.border, color: theme.navyDark }}
                    >
                      <Eye size={15} />
                      <span>Specifications</span>
                    </button>
                    <Link
                      href={`/group-companies/max-pak-corrpration/contact?sku=${encodeURIComponent(
                        item.sku
                      )}&item=${encodeURIComponent(item.title)}`}
                      className="mp-btn px-4 py-2.5 rounded-xl text-[14px] font-extrabold uppercase tracking-wide text-white flex items-center justify-center gap-1.5 transition-all shadow-xs hover:opacity-95 cursor-pointer"
                      style={{ backgroundColor: theme.navy }}
                    >
                      <span>Quote</span>
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Quick View Specification Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full h-64 bg-slate-900">
              <Image
                src={activeItem.image}
                alt={activeItem.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/20" />

              <button
                onClick={() => setActiveItem(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/85 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>

              <div className="absolute bottom-5 left-6 right-6 text-white">
                <span className="text-[13px] font-extrabold uppercase tracking-wide px-3 py-1 rounded-md bg-emerald-600 text-white inline-block mb-2">
                  {activeItem.sku} &bull; {activeItem.compliance.split(",")[0]}
                </span>
                <h3 className="text-[20px] sm:text-[24px] font-black leading-tight">
                  {activeItem.title}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-7 space-y-5">
              <div>
                <span className="text-[13.5px] font-extrabold uppercase tracking-wider text-[#16A34A] block mb-1">
                  Category: {activeItem.category}
                </span>
                <p className="text-[15.5px] font-medium text-slate-600 leading-relaxed">
                  {activeItem.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <div>
                  <span className="text-[12.5px] font-extrabold uppercase text-slate-500 block">
                    Origin / Brand
                  </span>
                  <span className="text-[14.5px] font-bold text-slate-900">
                    {activeItem.origin}
                  </span>
                </div>
                <div>
                  <span className="text-[12.5px] font-extrabold uppercase text-slate-500 block">
                    Lead Time
                  </span>
                  <span className="text-[14.5px] font-bold text-slate-900">
                    {activeItem.leadTime}
                  </span>
                </div>
                <div>
                  <span className="text-[12.5px] font-extrabold uppercase text-slate-500 block">
                    Warranty / Assurance
                  </span>
                  <span className="text-[14.5px] font-bold text-emerald-700">
                    {activeItem.warranty}
                  </span>
                </div>
              </div>

              {activeItem.specs && (
                <div>
                  <h4
                    className="text-[14px] font-black uppercase tracking-wider mb-2.5"
                    style={{ color: theme.navyDark }}
                  >
                    Technical Specifications &amp; Quality Metrics
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200">
                    {Object.entries(activeItem.specs).map(([k, v]) => (
                      <div key={k}>
                        <span className="text-slate-500 block text-[12.5px] font-bold uppercase tracking-wide">
                          {k}
                        </span>
                        <span className="text-[14.5px] font-bold text-slate-900">
                          {v}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeItem.features && (
                <div>
                  <h4
                    className="text-[14px] font-black uppercase tracking-wider mb-2.5"
                    style={{ color: theme.navyDark }}
                  >
                    Key Engineering Deliverables
                  </h4>
                  <div className="space-y-2">
                    {activeItem.features.map((f, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <CheckCircle2
                          size={16}
                          className="text-[#16A34A] shrink-0 mt-0.5"
                        />
                        <span className="text-[14.5px] font-medium text-slate-700">
                          {f}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row gap-3">
                <Link
                  href={`/group-companies/max-pak-corrpration/contact?sku=${encodeURIComponent(
                    activeItem.sku
                  )}&item=${encodeURIComponent(activeItem.title)}`}
                  className="mp-btn flex-1 py-3.5 rounded-xl text-[14.5px] font-extrabold uppercase tracking-wide text-white flex items-center justify-center gap-2 transition-all shadow-md hover:opacity-95 cursor-pointer"
                  style={{ backgroundColor: theme.navy }}
                >
                  <span>Request Landed-Cost Quotation</span>
                  <ArrowRight size={16} />
                </Link>
                <button
                  onClick={() => setActiveItem(null)}
                  className="mp-btn px-6 py-3.5 rounded-xl text-[14.5px] font-extrabold uppercase tracking-wide border text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                  style={{ borderColor: theme.border }}
                >
                  Close Window
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default function MaxPakSolutionsPage() {
  return (
    <main className="min-h-screen bg-white text-[#334155] font-sans antialiased overflow-x-hidden">
      <MaxPakNavbar />
      <Suspense
        fallback={
          <div className="py-16 text-center text-[16px] font-bold text-slate-500">
            Loading Max Pak Industrial Catalog...
          </div>
        }
      >
        <SolutionsCatalogContent />
      </Suspense>
      <MaxPakCTABanner
        eyebrow="NEED CUSTOM EQUIPMENT SPECIFICATIONS OR BULK PRICING?"
        title="Request Itemized Landed-Cost BOQ Pricing"
        description="Send us your technical datasheets or Bill of Quantities to receive direct factory quotes, EN 10204 3.1 certificates, and port-to-site logistics plans."
      />
      <MaxPakFooter />
    </main>
  );
}
