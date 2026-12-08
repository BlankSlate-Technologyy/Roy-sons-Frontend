"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, MapPin } from "lucide-react";
import { theme, SectionLabel, SectionHeading } from "./SwissHomesShared";

export const SWISS_HOMES_LEADERSHIP = [
  {
    id: "ijaz-naseer",
    name: "Ijaz Naseer",
    role: "Chairman & Chief Executive Officer",
    badge: "Founder · ROYSONS Group",
    location: "Lahore Headquarters",
    image: "/logos/chairman.jpeg",
    bio: "Founder of ROYSONS Pvt. Ltd. and Swiss Homes, guiding master planned smart communities, landmark commercial towers, and transparent LDA/CDA approved urban developments across Pakistan.",
    specialties: ["Urban Master Planning", "Land Governance", "Strategic Growth"],
  },
  {
    id: "zeba-ijaz",
    name: "Zeba Ijaz",
    role: "Chairperson, ROYSONS Trust & ESG Patron",
    badge: "Sustainable Living & ESG",
    location: "Lahore & Nationwide",
    image: "/logos/ijaz.jpeg",
    bio: "Championing eco smart residential enclaves, community mosques, botanical green belts, and family first civic infrastructure across Swiss Homes master housing developments.",
    specialties: ["Green Communities", "Civic Amenities", "Community Welfare"],
  },
  {
    id: "hesham-sultan-ijaz",
    name: "Hesham Sultan Ijaz",
    role: "Executive Director, Development & Sales",
    badge: "Board of Directors",
    location: "Lahore · Islamabad · Overseas",
    image: "/Hesham Sultan Ijaz.jpg.jpeg",
    bio: "Leading architectural innovation, smart villa engineering, turnkey EPC execution, and the Overseas Pakistani Investor Liaison Desk across Lahore, Islamabad, and GCC markets.",
    specialties: ["Smart Villas", "Overseas Investors", "Turnkey EPC"],
  },
  {
    id: "ahsan-sardar",
    name: "Dr. Ahsan Sardar",
    role: "Executive Director, Corporate & Legal Affairs",
    badge: "Board Director · LCCI Member",
    location: "Lahore & Karachi Hubs",
    image: "/logos/ashan sardar.jpeg",
    bio: "Executive Member of LCCI steering regulatory NOC approvals, institutional commercial leasing, transparent property titles, and structured installment financing partnerships.",
    specialties: ["LDA / CDA Approvals", "Commercial Leasing", "Investor Protection"],
  },
];

export default function SwissHomesTeamSection({
  variant = "home",
  bgClass = "bg-slate-50",
}) {
  return (
    <section
      id="leadership-team"
      className={`py-10 sm:py-12 px-4 sm:px-6 lg:px-8 border-b scroll-mt-20 ${bgClass}`}
      style={{ borderColor: theme.border }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <SectionLabel>Executive &amp; Development Council</SectionLabel>
            <SectionHeading className="mb-2.5">
              Meet Our Real Estate <span style={{ color: theme.red }}>Leadership Team</span>
            </SectionHeading>
            <p className="text-[15px] sm:text-base text-slate-600 leading-relaxed font-medium">
              Backed by ROYSONS Group leadership overseeing architectural precision, 100% regulatory title approvals, and sustainable master planned communities across Pakistan.
            </p>
          </div>

          {variant === "home" && (
            <Link
              href="/group-companies/swiss-homes/about#leadership-team"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white shadow-sm hover:opacity-95 transition-opacity shrink-0"
              style={{ backgroundColor: theme.red }}
            >
              <span>Meet Full Leadership</span>
              <ArrowRight size={15} />
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {SWISS_HOMES_LEADERSHIP.map((member) => (
            <div
              key={member.id}
              className="swiss-card-hover group rounded-3xl border bg-white overflow-hidden shadow-xs flex flex-col justify-between"
              style={{ borderColor: theme.border }}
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
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/85 via-transparent to-transparent" />

                  <div className="absolute top-3 left-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide px-3 py-1 rounded-full bg-[#111827]/90 text-white border border-white/15 backdrop-blur-xs">
                      <Award size={12} className="text-red-400" />
                      {member.badge}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center gap-1.5 text-white text-xs font-semibold">
                    <MapPin size={13} className="text-red-400 shrink-0" />
                    <span>{member.location}</span>
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="text-lg sm:text-[19px] font-black text-slate-900 group-hover:text-[#B01B2E] transition-colors leading-snug mb-1">
                    {member.name}
                  </h3>
                  <p className="text-sm font-bold text-[#B01B2E] leading-snug mb-2.5">
                    {member.role}
                  </p>
                  <p className="text-[14.5px] sm:text-[15px] text-slate-600 leading-relaxed font-medium">
                    {member.bio}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-slate-100 flex flex-wrap gap-1.5">
                {member.specialties.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-50 border border-slate-200 text-slate-800"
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
