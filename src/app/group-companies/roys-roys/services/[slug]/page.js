"use client";

import { use, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ChevronRight,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Building2,
  ShieldCheck,
  Award,
  Sparkles,
  ArrowLeft,
} from "lucide-react";
import { RoysNavbar, RoysFooter, SectionHeading } from "../../_shared";
import { SERVICES_LIST, getServiceBySlug } from "../../services-data";

export default function ServiceDetailPage({ params }) {
  const unwrappedParams = use(params);
  const slug = unwrappedParams?.slug;
  const service = getServiceBySlug(slug);

  const [openFaq, setOpenFaq] = useState(0);

  if (!service) {
    notFound();
  }

  const MainIcon = service.icon;

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111827] overflow-hidden">
      <RoysNavbar active="Services" />

      {/* ─── Breadcrumb ─────────────────────────────────────────────────────────── */}
      <div className="bg-[#f1f5f9] border-b border-[#e2e8f0] py-3 px-4 sm:px-6">
        <div className="mx-auto max-w-screen-xl flex items-center gap-2 text-sm text-[#475569]">
          <Link href="/group-companies/roys-roys" className="hover:text-[#113658] transition-colors font-medium">
            Home
          </Link>
          <ChevronRight size={14} />
          <Link href="/group-companies/roys-roys/services" className="hover:text-[#113658] transition-colors font-medium">
            Services
          </Link>
          <ChevronRight size={14} />
          <span className="font-bold text-[#113658] truncate">{service.title}</span>
        </div>
      </div>

      {/* ─── Hero Section ───────────────────────────────────────────────────────── */}
      <section className="relative bg-gradient-to-b from-[#051324] via-[#0b2138] to-[#071728] text-white py-10 sm:py-12 lg:py-14 px-4 sm:px-6 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-[#B49438]/12 blur-[120px]" />
          <div className="absolute top-1/2 -right-32 w-[480px] h-[480px] rounded-full bg-[#009088]/15 blur-[140px]" />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(rgba(255, 255, 255, 0.06) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-screen-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div
                data-aos="fade-down"
                data-aos-duration="600"
                className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#0d223c]/90 border border-[#b49438]/40 shadow-sm"
              >
                <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399] animate-pulse" />
                <MainIcon size={15} className="text-[#d4af37]" />
                <span className="text-[#d4af37] text-xs font-extrabold uppercase tracking-[0.18em]">
                  {service.badge || "Core Engineering Division"}
                </span>
              </div>

              <div className="space-y-2.5">
                <p
                  data-aos="fade-up"
                  data-aos-delay="50"
                  className="text-[#d4af37] text-xs sm:text-sm font-black uppercase tracking-[0.22em]"
                >
                  {service.eyebrow || "ENGINEERING SOLUTIONS & HEALTHCARE SYSTEMS"}
                </p>

                <h1
                  data-aos="fade-up"
                  data-aos-delay="100"
                  data-aos-duration="700"
                  className="text-3xl sm:text-4xl lg:text-[46px] font-black tracking-tight leading-[1.14] text-white"
                >
                  {service.title}
                </h1>
              </div>

              <p
                data-aos="fade-up"
                data-aos-delay="200"
                data-aos-duration="700"
                className="text-slate-100 text-base sm:text-lg leading-relaxed max-w-2xl font-normal"
              >
                {service.tagline}
              </p>

              <div data-aos="fade-up" data-aos-delay="250" className="flex flex-wrap items-center gap-2.5">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-white/10 border border-white/15 text-xs sm:text-sm font-semibold text-slate-100">
                  <ShieldCheck size={15} className="text-[#38bdf8]" />
                  <span>ISO 9001 &amp; ISO 13485 Certified</span>
                </div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-white/10 border border-white/15 text-xs sm:text-sm font-semibold text-slate-100">
                  <CheckCircle2 size={15} className="text-emerald-400" />
                  <span>Turnkey EPC Execution</span>
                </div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-white/10 border border-white/15 text-xs sm:text-sm font-semibold text-slate-100">
                  <Award size={15} className="text-[#d4af37]" />
                  <span>CE &amp; FDA Compliant Systems</span>
                </div>
              </div>

              <div data-aos="fade-up" data-aos-delay="300" className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  href="/group-companies/roys-roys/contact"
                  className="roys-quote-btn px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#b49438] via-[#a8832a] to-[#8c6b1f] hover:brightness-110 text-white font-black text-sm uppercase tracking-wider transition-all duration-300 flex items-center gap-2 shadow-lg shadow-black/30 hover:scale-[1.02] cursor-pointer"
                >
                  <span>Request Project Proposal</span>
                  <ArrowRight size={15} />
                </Link>
                <a
                  href="#capabilities"
                  className="roys-quote-btn px-6 py-3.5 rounded-xl border border-white/35 bg-white/10 hover:bg-white/20 text-white font-bold text-sm uppercase tracking-wider transition-all duration-300 flex items-center gap-2 cursor-pointer backdrop-blur-sm"
                >
                  <span>Explore Capabilities</span>
                  <ChevronRight size={15} />
                </a>
                <Link
                  href="/group-companies/roys-roys/services"
                  className="px-4 py-3 text-slate-200 hover:text-white text-sm font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors"
                >
                  <ArrowLeft size={15} />
                  <span>All Services</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5" data-aos="fade-left" data-aos-delay="200" data-aos-duration="800">
              <div className="relative w-full h-[320px] sm:h-[400px] rounded-2xl sm:rounded-3xl overflow-hidden border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.6)] bg-[#0c1f36] group">
                <Image
                  src={service.heroImage}
                  alt={`${service.title} Visual Showcase`}
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  priority
                  sizes="(max-width: 1024px) 100vw, 45vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061426]/95 via-[#061426]/30 to-transparent" />

                <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#061426]/90 backdrop-blur-md border border-white/20 text-xs font-bold text-white shadow-lg">
                  <Award size={14} className="text-[#d4af37]" />
                  <span>Grade A Engineering Spec</span>
                </div>

                <div className="absolute bottom-4 inset-x-4 p-4 rounded-xl sm:rounded-2xl bg-[#061426]/90 backdrop-blur-md border border-white/20 shadow-2xl">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs sm:text-sm font-black uppercase text-[#d4af37] tracking-wider flex items-center gap-1.5">
                      <Sparkles size={14} />
                      {service.title} Systems
                    </span>
                    <span className="text-xs font-bold text-emerald-400 bg-emerald-500/20 border border-emerald-500/40 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Active
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-200 font-medium leading-relaxed">
                    Turnkey Engineering &bull; Advanced Technology &bull; Regulatory Compliance &bull; 24/7 SLA
                  </p>
                </div>
              </div>
            </div>
          </div>

          {service.stats && (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 mt-8 pt-6 border-t border-white/15">
              {service.stats.map((stat, i) => (
                <div
                  key={i}
                  data-aos="fade-up"
                  data-aos-delay={300 + i * 70}
                  className="p-4 sm:p-5 rounded-xl sm:rounded-2xl bg-[#0c223c]/85 border border-white/15 backdrop-blur-md shadow-md hover:border-[#b49438]/50 transition-colors duration-300"
                >
                  <p className="text-2xl sm:text-3xl font-black text-[#d4af37] tracking-tight mb-1">
                    {stat.value}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-200 font-bold tracking-wide uppercase">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ─── Service Switcher Tabs ────────────────────────────────────────────── */}
      <section data-aos="fade-up" className="bg-white border-b border-[#e2e8f0] sticky top-[68px] z-40 shadow-xs hidden md:block">
        <div className="mx-auto max-w-screen-xl px-6">
          <div className="flex items-center gap-2 overflow-x-auto py-3 no-scrollbar">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#475569] mr-2 shrink-0">
              Other Services:
            </span>
            {SERVICES_LIST.map((item) => {
              const isActive = item.slug === service.slug;
              const TabIcon = item.icon;
              return (
                <Link
                  key={item.slug}
                  href={`/group-companies/roys-roys/services/${item.slug}`}
                  className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-bold whitespace-nowrap flex items-center gap-2 transition-all shrink-0 ${
                    isActive
                      ? "bg-[#113658] text-white shadow-sm"
                      : "bg-[#f8fafc] text-[#475569] hover:bg-[#e2e8f0] hover:text-[#113658]"
                  }`}
                >
                  <TabIcon size={14} className={isActive ? "text-[#d4af37]" : "text-[#64748b]"} />
                  <span>{item.title}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Detailed Overview Section ────────────────────────────────────────── */}
      <section id="overview" className="py-10 sm:py-12 px-6 bg-[#f8fafc]">
        <div className="mx-auto max-w-screen-xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7" data-aos="fade-right" data-aos-duration="700">
            <div className="inline-flex items-center gap-2 text-[#009088] text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] mb-2.5">
              <Sparkles size={15} />
              <span>DIVISIONAL OVERVIEW</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#113658] tracking-tight leading-snug mb-5">
              Delivering Excellence in {service.title}
            </h2>
            <div className="space-y-4 text-[#334155] leading-relaxed text-base sm:text-[17px]">
              {service.overview.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-5 pt-5 border-t border-[#e2e8f0]">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={20} className="text-[#009088]" />
                <span className="text-sm font-bold uppercase tracking-wide text-[#1e293b]">
                  ISO 9001 / 13485 Certified
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={20} className="text-[#009088]" />
                <span className="text-sm font-bold uppercase tracking-wide text-[#1e293b]">
                  CE &amp; FDA Compliant Systems
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={20} className="text-[#009088]" />
                <span className="text-sm font-bold uppercase tracking-wide text-[#1e293b]">
                  Turnkey Handover
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5" data-aos="fade-left" data-aos-duration="800">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-[#113658]">
              <div className="relative h-72 sm:h-88 w-full">
                <Image
                  src={service.aboutImage}
                  alt={service.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020f1f]/80 via-transparent to-transparent" />
              </div>
              <div className="p-6 bg-[#113658] text-white">
                <div className="flex items-center gap-3 mb-2">
                  <MainIcon size={24} className="text-[#d4af37]" />
                  <h3 className="text-lg font-black text-white">{service.title}</h3>
                </div>
                <p className="text-[15px] text-slate-200 leading-relaxed">
                  Backed by Roys &amp; Roys International&apos;s 30+ years of engineering excellence and global supply chain partnerships.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Core Pillars / Key Capabilities ──────────────────────────────────── */}
      <section id="capabilities" className="py-10 sm:py-12 px-6 bg-white scroll-mt-20">
        <div className="mx-auto max-w-screen-xl">
          <SectionHeading
            eyebrow="SPECIALIZED CAPABILITIES"
            title={`Core Pillars of ${service.title}`}
            subtitle="Tailored engineering, state of the art technologies, and international standard execution."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {service.keyPillars.map((pillar, idx) => {
              const PillarIcon = pillar.icon || CheckCircle2;
              return (
                <div
                  key={idx}
                  data-aos="fade-up"
                  data-aos-delay={idx * 70}
                  className="p-6 rounded-xl border border-[#e2e8f0] bg-white hover:border-[#113658] hover:shadow-xl transition-all duration-300 group flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-lg bg-[#113658]/10 text-[#113658] flex items-center justify-center mb-4 group-hover:bg-[#113658] group-hover:text-white transition-colors duration-300">
                      <PillarIcon size={24} />
                    </div>
                    <h3 className="text-lg sm:text-xl font-black text-[#113658] mb-2 group-hover:text-[#009088] transition-colors">
                      {pillar.title}
                    </h3>
                    <p className="text-[15px] sm:text-base text-[#475569] leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                  <div className="mt-4 pt-3.5 border-t border-[#f1f5f9] flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-[#113658] uppercase tracking-wider group-hover:text-[#009088]">
                    <span>Institutional Standard</span>
                    <CheckCircle2 size={14} className="text-[#009088]" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Technology & Equipment Catalog ───────────────────────────────────── */}
      <section className="py-10 sm:py-12 px-6 bg-[#0c233c] text-white">
        <div className="mx-auto max-w-screen-xl">
          <div data-aos="fade-up" className="text-center max-w-3xl mx-auto mb-8">
            <p className="text-[#d4af37] text-xs sm:text-sm font-extrabold uppercase tracking-[0.22em] mb-2">
              EQUIPMENT &amp; SYSTEMS PORTFOLIO
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
              Featured Technologies &amp; Systems
            </h2>
            <div className="w-14 h-1 bg-[#d4af37] mx-auto mt-3.5 rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-5xl mx-auto">
            {service.technologies.map((tech, idx) => (
              <div
                key={idx}
                data-aos="zoom-in"
                data-aos-delay={idx * 45}
                className="flex items-center gap-3.5 p-4 rounded-xl bg-white/5 border border-white/15 hover:bg-white/10 transition-colors"
              >
                <div className="w-9 h-9 rounded-full bg-[#B49438]/20 flex items-center justify-center shrink-0 text-[#d4af37]">
                  <CheckCircle2 size={18} />
                </div>
                <span className="text-[15.5px] sm:text-base font-semibold text-white leading-snug">
                  {tech}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 4-Step Delivery Workflow ─────────────────────────────────────────── */}
      <section className="py-10 sm:py-12 px-6 bg-white">
        <div className="mx-auto max-w-screen-xl">
          <SectionHeading
            eyebrow="EXECUTION METHODOLOGY"
            title="Structured 4 Step Project Delivery"
            subtitle="From initial clinical consultation and architectural planning to installation, calibration, and lifetime support."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {service.workflow.map((w, idx) => (
              <div
                key={idx}
                data-aos="fade-up"
                data-aos-delay={idx * 80}
                className="relative p-6 rounded-xl bg-[#f8fafc] border border-[#e2e8f0] hover:shadow-lg transition-all duration-300"
              >
                <div className="text-3xl font-black text-[#113658]/25 mb-2.5 font-mono">
                  {w.step}
                </div>
                <h3 className="text-lg font-black text-[#113658] mb-2">
                  {w.title}
                </h3>
                <p className="text-[15px] text-[#475569] leading-relaxed">
                  {w.desc}
                </p>
                <div className="w-8 h-1 bg-[#009088] mt-4 rounded-full" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Key Benefits & Industries Grid ───────────────────────────────────── */}
      <section className="py-10 sm:py-12 px-6 bg-[#f8fafc] border-y border-[#e2e8f0]">
        <div className="mx-auto max-w-screen-xl grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div data-aos="fade-right" data-aos-duration="700" className="p-7 sm:p-8 rounded-2xl bg-white border border-[#e2e8f0] shadow-sm">
            <div className="inline-flex items-center gap-2 text-[#009088] text-xs sm:text-sm font-extrabold uppercase tracking-widest mb-3">
              <Award size={18} />
              <span>KEY VALUE ADVANTAGES</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-[#113658] mb-5">
              Why Partner With Roys &amp; Roys
            </h3>
            <div className="space-y-4">
              {service.benefits.map((benefit, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#009088]/15 text-[#009088] flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 size={15} />
                  </div>
                  <p className="text-[15.5px] sm:text-base text-[#334155] font-medium leading-relaxed">
                    {benefit}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div data-aos="fade-left" data-aos-duration="700" className="p-7 sm:p-8 rounded-2xl bg-[#113658] text-white shadow-xl flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-[#d4af37] text-xs sm:text-sm font-extrabold uppercase tracking-widest mb-3">
                <Building2 size={18} />
                <span>SECTORS WE EMPOWER</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-white mb-5">
                Target Industries &amp; Institutions
              </h3>
              <div className="space-y-3 mb-6">
                {service.industries.map((ind, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-3.5 rounded-lg bg-white/10 border border-white/15 text-[15px] sm:text-base font-semibold text-white"
                  >
                    <Building2 size={17} className="text-[#d4af37] shrink-0" />
                    <span>{ind}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-5 border-t border-white/15 flex items-center justify-between">
              <span className="text-xs sm:text-sm text-slate-300 uppercase tracking-wider font-bold">
                International Compliance
              </span>
              <span className="text-xs sm:text-sm font-extrabold text-[#d4af37]">
                WHO / ISO / CE / FDA
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Frequently Asked Questions ───────────────────────────────────────── */}
      <section className="py-10 sm:py-12 px-6 bg-white">
        <div className="mx-auto max-w-screen-md">
          <SectionHeading
            eyebrow="FREQUENTLY ASKED"
            title="Common Questions & Inquiries"
            subtitle="Get quick answers regarding technical specs, warranties, installation, and procurement procedures."
          />

          <div className="space-y-3">
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  data-aos="fade-up"
                  data-aos-delay={idx * 60}
                  className="rounded-xl border border-[#e2e8f0] overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 bg-white hover:bg-[#f8fafc] transition-colors cursor-pointer"
                  >
                    <span className="text-base sm:text-lg font-bold text-[#113658]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      size={20}
                      className={`text-[#113658] shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="p-5 pt-3 bg-[#f8fafc] text-[15.5px] sm:text-base text-[#334155] leading-relaxed border-t border-[#f1f5f9]">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── CTA Banner ───────────────────────────────────────────────────────── */}
      <section data-aos="fade-up" data-aos-duration="700" className="py-10 sm:py-12 px-6 bg-[#020f1f] text-white">
        <div className="mx-auto max-w-screen-xl text-center">
          <p className="text-[#d4af37] text-xs sm:text-sm font-extrabold uppercase tracking-[0.25em] mb-2.5">
            GET IN TOUCH WITH OUR SPECIALISTS
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black mb-3.5 text-white">
            Ready to Discuss Your {service.title} Project?
          </h2>
          <p className="text-slate-200 max-w-2xl mx-auto text-[15.5px] sm:text-base mb-6">
            Our engineering and international procurement team is ready to assist with tender specifications, site planning, product catalogs, and customized pricing.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/group-companies/roys-roys/contact"
              className="roys-quote-btn px-7 py-3.5 rounded-lg bg-[#B49438] hover:bg-[#009088] text-white font-extrabold text-sm uppercase tracking-wider transition-all duration-300 flex items-center gap-2 shadow-xl shadow-black/40"
            >
              <span>Submit Project Inquiry</span>
              <ArrowRight size={15} />
            </Link>
            <Link
              href="/group-companies/roys-roys/services"
              className="roys-quote-btn px-6 py-3.5 rounded-lg border border-white/35 bg-white/10 hover:bg-white/20 text-white font-bold text-sm uppercase tracking-wider transition-all duration-300"
            >
              <span>Explore All Services</span>
            </Link>
          </div>
        </div>
      </section>

      <RoysFooter />
    </div>
  );
}
