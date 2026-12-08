"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Calendar, Clock, Search, User } from "lucide-react";
import { CLINIC_BASE_PATH } from "../data/clinic-config";
import { BLOG_CATEGORIES, BLOG_POSTS } from "../data/gallery-blog-data";
import {
  MonteVetNavbar,
  MonteVetFooter,
  SectionLabel,
} from "./MonteVetShared";

export default function BlogClient() {
  const [selectedCategory, setSelectedCategory] = useState("All Articles");
  const [searchQuery, setSearchQuery] = useState("");

  const q = searchQuery.trim().toLowerCase();
  const filtered = BLOG_POSTS.filter((post) => {
    const matchCat =
      selectedCategory === "All Articles" || post.category === selectedCategory;
    const matchSearch =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.category.toLowerCase().includes(q) ||
      post.author.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  return (
    <main className="min-h-screen bg-white text-[#0F172A] overflow-x-hidden">
      <MonteVetNavbar />

      {/* ─── Header ─── */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 border-b border-slate-200 bg-gradient-to-b from-emerald-50/60 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <SectionLabel center>Veterinary Knowledge Hub</SectionLabel>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900 mb-3">
            Blog &amp; <span className="text-[#0B5D51]">Pet Care Tips</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 font-medium leading-relaxed mb-7">
            Doctor written educational articles on vaccination schedules, summer heat safety, preventive blood testing, dairy herd fertility, biosecurity, and international pet relocation.
          </p>

          <div className="relative max-w-lg mx-auto mb-6">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles (e.g. vaccination, heatstroke, dairy, travel)..."
              className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-slate-300 bg-white text-sm sm:text-base font-medium focus:outline-none focus:ring-2 focus:ring-[#0B5D51]"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {BLOG_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-colors cursor-pointer ${
                    active
                      ? "bg-[#0B5D51] text-white shadow-sm"
                      : "bg-white border border-slate-200 text-slate-700 hover:border-[#0B5D51]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Articles Grid ─── */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 bg-slate-50/50">
        <div className="max-w-7xl mx-auto">
          {filtered.length === 0 ? (
            <div className="rounded-3xl bg-white border border-slate-200 py-14 px-6 text-center">
              <BookOpen size={44} className="mx-auto text-slate-300 mb-3" />
              <h2 className="text-xl font-bold text-slate-800 mb-2">No matching articles found</h2>
              <p className="text-base text-slate-600 mb-5">
                Clear your search filter to explore all veterinary guides.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All Articles");
                }}
                className="px-6 py-3 rounded-xl bg-[#0B5D51] text-white text-sm font-extrabold cursor-pointer"
              >
                Show All Articles
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((post) => (
                <article
                  key={post.slug}
                  className="mv-card-hover rounded-3xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between shadow-xs group"
                >
                  <div>
                    <div className="relative w-full h-52 bg-slate-100 overflow-hidden">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white/95 text-[#0B5D51] text-xs font-extrabold shadow-xs">
                        {post.category}
                      </span>
                    </div>

                    <div className="p-6">
                      <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-500 mb-2.5">
                        <span className="inline-flex items-center gap-1">
                          <Calendar size={13} className="text-[#0B5D51]" />
                          {post.date}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock size={13} className="text-amber-600" />
                          {post.readTime}
                        </span>
                      </div>

                      <h2 className="text-lg sm:text-xl font-black text-slate-900 leading-snug mb-2.5 group-hover:text-[#0B5D51] transition-colors">
                        {post.title}
                      </h2>

                      <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed mb-4">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700">
                      <User size={14} className="text-[#0B5D51]" />
                      {post.author}
                    </span>
                    <Link
                      href={`${CLINIC_BASE_PATH}/blog/${post.slug}`}
                      className="inline-flex items-center gap-1 text-sm font-extrabold text-[#0B5D51] hover:underline"
                    >
                      <span>Read Full Guide</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <MonteVetFooter />
    </main>
  );
}
