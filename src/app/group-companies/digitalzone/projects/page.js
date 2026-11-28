"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Brain,
  MapPin,
  CheckCircle2,
  ArrowRight,
  Phone,
  Search,
  ShieldCheck,
  Layers,
  Cloud,
  Lock,
  Building2,
} from "lucide-react";
import {
  DigitalZoneNavbar,
  DigitalZoneFooter,
  SectionLabel,
} from "../components/DigitalZoneShared";

const CATEGORIES = [
  "All",
  "Digital Transformation",
  "AI Implementation",
  "ERP Implementation",
  "Cloud Migration",
  "Cybersecurity",
];

const FLAGSHIP_PROJECTS = [
  {
    name: "Enterprise Digital Transformation & Architecture Modernization",
    category: "Digital Transformation",
    location: "National Corporate Conglomerate, Lahore & Karachi",
    status: "Completed – Connected Multi-Department Ecosystem",
    desc: "Comprehensive digital transformation replacing legacy software silos with connected microservices, automated executive reporting dashboards, and real-time business telemetry.",
    specs: [
      "Scope: 8 Core Departments Unified via Event-Driven Architecture",
      "Impact: 42% Reduction in Manual Processing & Cycle Latency",
      "Architecture: Next.js Frontend, Go Microservices, Kafka & PostgreSQL",
      "Governance: Bi-Weekly Agile Sprints with Full Telemetry Auditing",
    ],
    image: "/images/digitalzone/project_digital_transformation.jpg",
    tag: "Digital Transformation",
    icon: Building2,
  },
  {
    name: "Intelligent AI & Automated Cognitive Agent Implementation",
    category: "AI Implementation",
    location: "Commercial Enterprise Group, Islamabad",
    status: "Live in Production – 150K Daily Inferences",
    desc: "Deployed enterprise-grade machine learning models and fine-tuned private large language models (LLMs) to automate multi-lingual document extraction and customer query triage.",
    specs: [
      "Model: Fine-Tuned LLaMA-3 with Private RAG Knowledge Base",
      "Latency: Sub-180ms Token Generation on On-Premises GPU Cluster",
      "Security: Air-Gapped Deployment with Guaranteed Zero Data Leakage",
      "Impact: 86% Automated First-Contact Customer Resolution Rate",
    ],
    image: "/images/digitalzone/project_ai_implementation.jpg",
    tag: "Enterprise AI",
    icon: Brain,
  },
  {
    name: "Multi-Plant Manufacturing Enterprise ERP Implementation",
    category: "ERP Implementation",
    location: "Industrial Manufacturing Corridor, Sheikhupura & Karachi",
    status: "Operational – 6 Industrial Plants Synchronized",
    desc: "Engineered and deployed an integrated ERP platform orchestrating production schedules, bills of materials (BOM), multi-warehouse barcoded inventory, and automated general ledger accounts.",
    specs: [
      "Scale: 6 Manufacturing Facilities & 18 Regional Distribution Centers",
      "Modules: Financial Ledger, Multi-Warehouse Inventory, HRMS, Procurement",
      "Telemetry: Real-Time Machine Floor IoT Integration & Scrap Tracking",
      "Financials: Automated Multicurrency Tax Invoicing & Bank Reconciliation",
    ],
    image: "/images/digitalzone/project_erp_implementation.jpg",
    tag: "Manufacturing ERP",
    icon: Layers,
  },
  {
    name: "Mission-Critical Multi-Cloud Infrastructure Migration",
    category: "Cloud Migration",
    location: "Financial Services & Payment Grid, Karachi",
    status: "Completed – Zero-Downtime Migration (99.995% SLA)",
    desc: "Migrated legacy on-premises servers into auto-scaling Kubernetes multi-cloud infrastructure across AWS and Microsoft Azure with automated GitOps CI/CD pipelines.",
    specs: [
      "Workloads: 240+ Microservices Migrated to Managed Kubernetes (EKS)",
      "Reliability: Multi-Region Active-Active Disaster Recovery Architecture",
      "DevOps: Automated GitHub Actions CI/CD with Container Security Scanning",
      "Efficiency: 34% Reduction in Monthly Cloud Compute & Storage Spend",
    ],
    image: "/images/digitalzone/project_cloud_migration.jpg",
    tag: "Cloud Migration",
    icon: Cloud,
  },
  {
    name: "Zero-Trust Cybersecurity Modernization & SOC Deployment",
    category: "Cybersecurity",
    location: "Sovereign Public Sector Body, Islamabad",
    status: "Live 24/7 – Zero Security Breaches Recorded",
    desc: "Designed and implemented an enterprise zero-trust security architecture featuring mutual TLS micro-segmentation, biometric IAM authentication, and 24/7 SIEM monitoring.",
    specs: [
      "Compliance: Full Alignment with SOC-2 Type II & ISO 27001 Security Controls",
      "Monitoring: 24/7 Security Operations Center with Automated Telemetry",
      "Authentication: Mutual TLS 1.3, Hardware Security Keys, and RBAC",
      "Penetration: Comprehensive VAPT Audits with Zero High-Severity Residuals",
    ],
    image: "/images/digitalzone/project_cybersecurity.jpg",
    tag: "Zero-Trust Security",
    icon: Lock,
  },
];

export default function DigitalZoneProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const q = searchQuery.trim().toLowerCase();
  const filtered = FLAGSHIP_PROJECTS.filter((p) => {
    const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
    const matchesSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q) ||
      p.location.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-white text-slate-700 font-sans antialiased overflow-x-hidden">
      <DigitalZoneNavbar />

      {/* ─── EDITORIAL HERO BANNER ─────────────────────────────────────────── */}
      <section className="relative min-h-[340px] lg:h-[380px] flex items-center overflow-hidden bg-slate-950">
        <Image
          src="/images/digitalzone/projects_hero.jpg"
          alt="Digital Zoning Enterprise AI and Transformation Command Center"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#061A30]/95 via-[#0A2540]/85 to-[#061A30]/45 z-10" />

        <div className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 lg:py-12 w-full">
          <div className="max-w-2xl lg:max-w-3xl">
            <SectionLabel light>Case Studies &amp; Client Deployments</SectionLabel>
            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-white tracking-tight leading-tight mb-3.5">
              Engineering Digital Transformation
            </h1>
            <p className="text-base sm:text-lg text-slate-100 font-normal leading-relaxed mb-5 max-w-2xl">
              Explore how intelligent software, AI and enterprise technology turn complex operational challenges into scalable digital solutions.
            </p>
            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-200 font-semibold">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={16} className="text-[#00A8E8]" />
                <span>500+ Deployments</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck size={16} className="text-[#00A8E8]" />
                <span>Zero-Downtime Releases</span>
              </span>
              <span>•</span>
              <span>99.99% Uptime SLAs</span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SEARCH & FILTER CONTROLS ──────────────────────────────────────── */}
      <section className="py-7 sm:py-8 px-4 sm:px-6 lg:px-8 border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-5">
            <div className="relative w-full md:w-96">
              <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search case studies by keyword, city, or sector..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm sm:text-[15px] font-medium focus:outline-none focus:border-[#00A8E8] focus:ring-2 focus:ring-[#00A8E8]/20 bg-white transition-colors"
              />
            </div>

            <span className="text-sm font-semibold text-slate-600">
              Showing {filtered.length} of {FLAGSHIP_PROJECTS.length} Landmark Deployments
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                    active
                      ? "bg-[#061A30] text-white shadow-xs"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-900"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── 5 FLAGSHIP PROJECTS GRID ──────────────────────────────────────── */}
      <section className="py-10 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8 border-b border-slate-200 bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl">
          {filtered.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 max-w-lg mx-auto">
              <p className="text-base font-bold text-[#061A30] mb-2">
                No case studies match your search
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All");
                }}
                className="text-sm font-bold text-[#00A8E8] hover:underline cursor-pointer"
              >
                Show all flagship deployments
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
              {filtered.map((proj) => (
                <div
                  key={proj.name}
                  className="digitalzone-card-hover rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs flex flex-col justify-between group"
                >
                  <div>
                    <div className="relative w-full h-48 bg-slate-100 overflow-hidden">
                      <Image
                        src={proj.image}
                        alt={proj.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                      <div className="absolute top-3 left-3">
                        <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-md bg-[#061A30]/90 text-white backdrop-blur-xs">
                          {proj.tag}
                        </span>
                      </div>
                    </div>

                    <div className="p-5 sm:p-6">
                      <h3 className="text-lg sm:text-[19px] font-bold text-[#061A30] mb-2 leading-snug">
                        {proj.name}
                      </h3>

                      <div className="flex items-start gap-1.5 text-sm text-slate-600 mb-3">
                        <MapPin size={15} className="text-[#00A8E8] flex-shrink-0 mt-0.5" />
                        <span>{proj.location}</span>
                      </div>

                      <div className="mb-3.5">
                        <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-cyan-50 text-[#0086BA] border border-cyan-100 inline-block">
                          {proj.status}
                        </span>
                      </div>

                      <p className="text-[15px] text-slate-600 leading-relaxed mb-4 font-normal">
                        {proj.desc}
                      </p>

                      <div className="space-y-2 pt-3.5 border-t border-slate-100">
                        <p className="text-xs font-bold uppercase tracking-wider text-[#061A30]">
                          Architecture Scope &amp; Deliverables:
                        </p>
                        {proj.specs.map((s) => (
                          <div key={s} className="flex items-start gap-2">
                            <CheckCircle2 size={15} className="flex-shrink-0 mt-0.5 text-[#00A8E8]" />
                            <span className="text-sm text-slate-700 leading-snug">{s}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 pt-0">
                    <Link
                      href="/group-companies/digitalzone/contact"
                      className="w-full py-2.5 rounded-xl bg-slate-50 hover:bg-cyan-50 border border-slate-200 hover:border-[#00A8E8] text-sm font-bold text-[#061A30] hover:text-[#0086BA] flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <span>Request Technical Case Study</span>
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ─── CALL TO ACTION ────────────────────────────────────────────────── */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-2xl p-6 sm:p-10 bg-gradient-to-r from-[#061A30] to-[#0A2540] text-white flex flex-col lg:flex-row items-center justify-between gap-6 shadow-lg">
            <div className="max-w-xl">
              <span className="text-xs sm:text-[13px] font-bold uppercase tracking-widest text-[#00A8E8] block mb-1.5">
                Proven Technology Execution
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
                Ready To Engineer Your Enterprise Solution?
              </h2>
              <p className="text-[15px] sm:text-base text-slate-200 leading-relaxed">
                Connect with our software architects to review architecture diagrams, integration roadmaps, security compliance, and sprint timelines.
              </p>
            </div>

            <div className="flex flex-wrap gap-3.5 w-full lg:w-auto">
              <Link
                href="/group-companies/digitalzone/contact"
                className="flex-1 lg:flex-none justify-center px-6 py-3.5 rounded-xl bg-[#00A8E8] hover:bg-[#0086BA] text-white text-sm sm:text-[15px] font-bold tracking-wide transition-all text-center cursor-pointer shadow-md"
              >
                Inquire With Senior Architects
              </Link>
              <a
                href="tel:00924238924737"
                className="flex-1 lg:flex-none justify-center px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white text-sm sm:text-[15px] font-bold tracking-wide transition-all flex items-center gap-2 cursor-pointer"
              >
                <Phone size={16} />
                <span>042-38924737</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <DigitalZoneFooter />
    </main>
  );
}
