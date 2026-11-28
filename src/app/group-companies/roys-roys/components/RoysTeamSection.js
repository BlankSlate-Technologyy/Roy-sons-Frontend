"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, MapPin, ShieldCheck } from "lucide-react";

export const ROYS_LEADERSHIP_TEAM = [
  {
    id: "ijaz-naseer",
    name: "Ijaz Naseer",
    role: "Chairman & Chief Executive Officer",
    badge: "Founder · ROYSONS Group",
    location: "Lahore Headquarters",
    image: "/logos/chairman.jpeg",
    bio: "Founder of ROYSONS Pvt. Ltd. and Roys & Roys International, spearheading turnkey hospital infrastructure, sovereign healthcare contracting, and international OEM alliances across 30+ nations.",
    specialties: ["Healthcare Strategy", "Sovereign Tenders", "Global OEM Alliances"],
  },
  {
    id: "zeba-ijaz",
    name: "Zeba Ijaz",
    role: "Chairperson, ROYSONS Trust & Board Patron",
    badge: "Public Health & ESG",
    location: "Lahore & Nationwide",
    image: "/logos/ijaz.jpeg",
    bio: "Directing philanthropic healthcare outreach, community hospital partnerships, ethical governance, and maternal-child public health initiatives across Pakistan.",
    specialties: ["Public Health Impact", "Governance & ESG", "Trust Hospitals"],
  },
  {
    id: "hesham-sultan-ijaz",
    name: "Hesham Sultan Ijaz",
    role: "Executive Director, Operations & Global Trade",
    badge: "Board of Directors",
    location: "Lahore · Islamabad · GCC",
    image: "/Hesham Sultan Ijaz.jpg.jpeg",
    bio: "Overseeing international medical equipment procurement, turnkey hospital EPC delivery, global cold-chain logistics, and cross-border institutional expansion across MENA and South Asia.",
    specialties: ["Turnkey EPC Delivery", "Global Supply Chain", "Defense Healthcare"],
  },
  {
    id: "ahsan-sardar",
    name: "Dr. Ahsan Sardar",
    role: "Executive Director, Institutional Partnerships",
    badge: "Board Director · LCCI Member",
    location: "Lahore & Regional Hubs",
    image: "/logos/ashan sardar.jpeg",
    bio: "Executive Member of LCCI and senior corporate director advancing federal health ministry collaborations, ISO 9001 / 13485 compliance frameworks, and clinical advisory excellence.",
    specialties: ["Ministry Relations", "ISO / WHO-GMP", "Clinical Advisory"],
  },
];

export default function RoysTeamSection({
  variant = "home",
  excludeChairman = false,
  bgClass = "bg-[#f8fafc]",
}) {
  const members = excludeChairman
    ? ROYS_LEADERSHIP_TEAM.filter((m) => m.id !== "ijaz-naseer")
    : ROYS_LEADERSHIP_TEAM;

  const gridCols = excludeChairman
    ? "grid-cols-1 md:grid-cols-3"
    : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";

  return (
    <section
      id="leadership-team"
      className={`py-10 sm:py-12 px-6 border-t border-slate-200 ${bgClass}`}
    >
      <div className="mx-auto max-w-screen-xl">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#2563eb] text-xs sm:text-[13px] font-bold uppercase tracking-wider mb-3">
              <ShieldCheck size={14} />
              <span>{excludeChairman ? "EXECUTIVE BOARD OF DIRECTORS" : "EXECUTIVE LEADERSHIP & TEAM"}</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0f2b48] tracking-tight leading-tight mb-2.5">
              {excludeChairman
                ? "Executive Directors & Strategic Leadership"
                : "Meet Our Healthcare Leadership Team"}
            </h2>
            <p className="text-[15px] sm:text-base text-slate-600 leading-relaxed">
              Guided by ROYSONS Group directors and healthcare specialists overseeing hospital engineering, direct OEM procurement, and institutional contracting across 30+ countries.
            </p>
          </div>

          {variant === "home" && (
            <Link
              href="/group-companies/roys-roys/about#leadership"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0f2b48] hover:bg-[#2563eb] text-white text-sm font-bold transition-colors shrink-0 shadow-xs"
            >
              <span>View Full Leadership &amp; Teams</span>
              <ArrowRight size={15} />
            </Link>
          )}
        </div>

        {/* Executive Cards Grid */}
        <div className={`grid ${gridCols} gap-5 lg:gap-6`}>
          {members.map((member, idx) => (
            <div
              key={member.id}
              data-aos="fade-up"
              data-aos-delay={idx * 70}
              className="group rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs hover:border-[#2563eb] hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative w-full h-72 bg-slate-100 overflow-hidden">
                  <Image
                    src={member.image}
                    alt={`${member.name} - ${member.role}`}
                    fill
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07152b]/85 via-transparent to-transparent" />

                  <div className="absolute top-3 left-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide px-3 py-1 rounded-full bg-[#07152b]/90 text-white border border-[#B49438]/40 backdrop-blur-xs">
                      <Award size={12} className="text-[#d4af37]" />
                      {member.badge}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center gap-1.5 text-white text-xs font-semibold">
                    <MapPin size={13} className="text-[#38bdf8] shrink-0" />
                    <span>{member.location}</span>
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="text-lg sm:text-[19px] font-black text-[#0f2b48] group-hover:text-[#2563eb] transition-colors leading-snug mb-1">
                    {member.name}
                  </h3>
                  <p className="text-sm font-bold text-[#0a7a8c] leading-snug mb-3">
                    {member.role}
                  </p>
                  <p className="text-[14.5px] sm:text-[15px] text-slate-600 leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-slate-100 flex flex-wrap gap-1.5">
                {member.specialties.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-50 border border-slate-200 text-[#0f2b48]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
