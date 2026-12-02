"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, Users2 } from "lucide-react";
import { theme, SectionLabel, SectionHeading } from "./MaxPakShared";
import { MAXPAK_TEAM } from "../team-data";

export function MaxPakTeamSection({
  variant = "home",
  bgClass = "bg-[#F8FAFC]",
  title = "Executive Leadership & Procurement Specialists",
  subtitle = "Led by chartered mechanical engineers, certified global procurement directors, maritime logistics experts, and ASME quality assurance inspectors delivering zero-defect industrial supply nationwide.",
}) {
  return (
    <section
      id="leadership-team"
      className={`py-10 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8 border-b ${bgClass}`}
      style={{ borderColor: theme.border }}
    >
      <div className="mx-auto max-w-screen-xl">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 lg:mb-10">
          <div className="max-w-3xl">
            <SectionLabel>Executive Leadership &amp; Experts</SectionLabel>
            <SectionHeading className="mb-2.5">{title}</SectionHeading>
            <p
              className="text-[15.5px] sm:text-[17px] font-medium leading-relaxed"
              style={{ color: theme.textMuted }}
            >
              {subtitle}
            </p>
          </div>

          {variant === "home" && (
            <Link
              href="/group-companies/max-pak-corrpration/about#leadership-team"
              className="inline-flex items-center gap-2 text-[15px] font-extrabold uppercase tracking-wide shrink-0 transition-all hover:gap-3 cursor-pointer"
              style={{ color: theme.navy }}
            >
              <span>Meet Full Leadership</span>
              <ArrowRight size={17} />
            </Link>
          )}
        </div>

        {/* 4 Executive Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MAXPAK_TEAM.map((member) => {
            const Icon = member.icon;
            return (
              <div
                key={member.id}
                className="mp-card-hover group rounded-2xl border bg-white overflow-hidden flex flex-col justify-between shadow-xs"
                style={{ borderColor: theme.border }}
              >
                <div>
                  {/* Portrait */}
                  <div className="relative w-full h-72 bg-slate-100 overflow-hidden">
                    <Image
                      src={member.image}
                      alt={`${member.name} — ${member.role}`}
                      fill
                      className="object-cover object-top mp-img-zoom"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/85 via-[#0F172A]/20 to-transparent" />

                    <span
                      className="absolute top-3 right-3 text-[12.5px] font-extrabold uppercase tracking-wide px-3 py-1 rounded-full text-white shadow-sm"
                      style={{ backgroundColor: theme.navy }}
                    >
                      {member.experience}
                    </span>

                    <div className="absolute bottom-3 left-3.5 right-3.5">
                      <span className="text-[12.5px] font-extrabold uppercase tracking-wider text-[#4ADE80] block mb-0.5">
                        {member.specialty}
                      </span>
                      <div className="flex items-center gap-1.5 text-white/95 text-[13px] font-medium">
                        <MapPin size={13} className="text-[#4ADE80] shrink-0" />
                        <span className="truncate">{member.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <h3
                        className="text-[19px] sm:text-[20px] font-black leading-snug group-hover:text-[#1B365D] transition-colors"
                        style={{ color: theme.navyDark }}
                      >
                        {member.name}
                      </h3>
                      <div
                        className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                        style={{ backgroundColor: `${theme.navy}12` }}
                      >
                        <Icon size={18} style={{ color: theme.navy }} />
                      </div>
                    </div>

                    <p
                      className="text-[14.5px] font-bold leading-snug mb-2.5"
                      style={{ color: theme.green }}
                    >
                      {member.role}
                    </p>

                    <div
                      className="inline-block px-3 py-1 rounded-lg bg-slate-50 border text-[13px] font-semibold mb-3"
                      style={{ borderColor: theme.border, color: theme.navyDark }}
                    >
                      {member.credentials}
                    </div>

                    <p
                      className="text-[14.5px] sm:text-[15px] font-medium leading-relaxed mb-4"
                      style={{ color: theme.textMuted }}
                    >
                      {member.bio}
                    </p>

                    <div
                      className="space-y-2 pt-3 border-t"
                      style={{ borderColor: theme.border }}
                    >
                      {member.achievements.map((ach) => (
                        <div
                          key={ach}
                          className="flex items-start gap-2 text-[13.5px] font-semibold text-slate-700"
                        >
                          <CheckCircle2
                            size={15}
                            className="shrink-0 mt-0.5 text-[#16A34A]"
                          />
                          <span className="leading-snug">{ach}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Direct Consultation Link */}
                <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-0">
                  <Link
                    href={`/group-companies/max-pak-corrpration/contact?division=${encodeURIComponent(
                      member.divisionParam
                    )}&topic=${encodeURIComponent(`Procurement Desk Consultation with ${member.name}`)}`}
                    className="mp-btn w-full py-2.5 px-4 rounded-xl border text-[14px] font-bold uppercase tracking-wide flex items-center justify-center gap-2 hover:bg-[#1B365D] hover:text-white hover:border-[#1B365D] transition-all cursor-pointer"
                    style={{ borderColor: theme.border, color: theme.navyDark }}
                  >
                    <span>Consult Directly</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Extended Organization Banner on About Page */}
        {variant === "about" && (
          <div
            className="mt-8 p-6 sm:p-7 rounded-2xl border bg-white shadow-xs flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left"
            style={{ borderColor: theme.border }}
          >
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                style={{ backgroundColor: `${theme.navy}12` }}
              >
                <Users2 size={24} style={{ color: theme.navy }} />
              </div>
              <div>
                <h4
                  className="text-[18px] sm:text-[19px] font-black uppercase"
                  style={{ color: theme.navyDark }}
                >
                  Backed by 120+ Field Engineers, QA/QC Inspectors &amp; Port Logistics Staff
                </h4>
                <p
                  className="text-[15px] font-medium mt-0.5"
                  style={{ color: theme.textMuted }}
                >
                  Dedicated procurement and commissioning specialists operating across Lahore, Karachi Port Qasim, Gwadar, and Islamabad.
                </p>
              </div>
            </div>

            <Link
              href="/group-companies/max-pak-corrpration/contact"
              className="mp-btn px-6 py-3 rounded-xl text-[14.5px] font-bold uppercase tracking-wide text-white shadow-md hover:opacity-95 transition-all shrink-0 inline-flex items-center gap-2 cursor-pointer"
              style={{ backgroundColor: theme.navy }}
            >
              <span>Engage Procurement Desk</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
