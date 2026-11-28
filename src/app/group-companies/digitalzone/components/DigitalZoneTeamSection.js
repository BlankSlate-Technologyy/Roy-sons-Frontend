"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, MapPin } from "lucide-react";
import { SectionLabel, SectionHeading } from "./DigitalZoneShared";

export const DIGITALZONE_LEADERSHIP = [
  {
    name: "Ijaz Naseer",
    role: "Chairman & Chief Executive Officer",
    badge: "Founder · ROYSONS Group",
    location: "Lahore Headquarters",
    image: "/images/digitalzone/team_ijaz_naseer.jpg",
    bio: "Founder of ROYSONS Pvt. Ltd., directing sovereign enterprise strategy, national digital transformation alliances, and multi-sector technology governance across Pakistan and MENA.",
    specialties: ["Enterprise Vision", "GovTech Alliances", "Board Governance"],
  },
  {
    name: "Zeba Ijaz",
    role: "Chairperson, ROYSONS Trust & ESG Patron",
    badge: "Digital Inclusion & ESG",
    location: "Lahore & Nationwide",
    image: "/images/digitalzone/team_zeba_ijaz.jpg",
    bio: "Championing ethical artificial intelligence governance, digital skills empowerment, youth tech mentorship, and sustainable green-computing commitments across communities.",
    specialties: ["Ethical AI", "Tech Empowerment", "Green IT ESG"],
  },
  {
    name: "Hesham Sultan Ijaz",
    role: "Executive Director, Technology & Growth",
    badge: "Board of Directors",
    location: "Lahore · Islamabad · GCC",
    image: "/images/digitalzone/team_hesham_sultan.jpg",
    bio: "Leading Digital Zoning Corporation's AI R&D roadmap, enterprise ERP product strategy, cloud modernization partnerships, and international SaaS expansion across global markets.",
    specialties: ["AI & SaaS Growth", "Cloud Architecture", "Global Expansion"],
  },
  {
    name: "Dr. Ahsan Sardar",
    role: "Executive Director, Enterprise Partnerships",
    badge: "Board Director · LCCI Member",
    location: "Lahore & Karachi Hubs",
    image: "/images/digitalzone/team_ahsan_sardar.jpg",
    bio: "Executive Member of LCCI and senior corporate leader driving institutional technology partnerships, healthcare & FinTech digital systems, and ISO 27001 / SOC-2 quality standards.",
    specialties: ["Strategic Alliances", "HealthTech & FinTech", "ISO Compliance"],
  },
];

export function DigitalZoneTeamSection({ variant = "home", bgClass = "bg-[#F8FAFC]" }) {
  return (
    <section
      id="leadership-team"
      className={`py-10 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8 border-b border-slate-200 ${bgClass}`}
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <SectionLabel>Executive &amp; Engineering Council</SectionLabel>
            <SectionHeading className="mb-2.5">
              Meet Our Technology Leadership Team
            </SectionHeading>
            <p className="text-[15px] sm:text-base text-slate-600 leading-relaxed">
              Guided by ROYSONS Group executives and digital strategy leaders steering AI engineering, enterprise ERP innovation, and zero-trust cybersecurity across Pakistan and global markets.
            </p>
          </div>

          {variant === "home" && (
            <Link
              href="/group-companies/digitalzone/about#leadership-team"
              className="inline-flex items-center gap-2 text-[15px] font-bold text-[#00A8E8] hover:text-[#0086BA] transition-colors shrink-0 cursor-pointer"
            >
              <span>Meet full executive council</span>
              <ArrowRight size={16} />
            </Link>
          )}
        </div>

        {/* Team Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {DIGITALZONE_LEADERSHIP.map((member) => (
            <div
              key={member.name}
              className="digitalzone-card-hover group rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs flex flex-col justify-between"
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
                  <div className="absolute inset-0 bg-gradient-to-t from-[#061A30]/85 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide px-3 py-1 rounded-full bg-[#061A30]/90 text-white border border-white/15 backdrop-blur-xs">
                      <Award size={12} className="text-[#00A8E8]" />
                      {member.badge}
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center gap-1.5 text-white text-xs font-semibold">
                    <MapPin size={13} className="text-[#00A8E8] shrink-0" />
                    <span>{member.location}</span>
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="text-lg sm:text-[19px] font-bold text-[#061A30] group-hover:text-[#0086BA] transition-colors leading-snug mb-1">
                    {member.name}
                  </h3>
                  <p className="text-sm font-bold text-[#0086BA] leading-snug mb-3">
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
                    className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-50 border border-slate-200 text-[#061A30]"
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
