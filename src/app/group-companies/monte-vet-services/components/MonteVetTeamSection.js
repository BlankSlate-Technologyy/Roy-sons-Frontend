"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Award, CalendarCheck, Clock, MapPin, Stethoscope } from "lucide-react";
import { CLINIC_BASE_PATH, VET_DOCTORS } from "../data/clinic-config";
import { SectionLabel, SectionHeading } from "./MonteVetShared";

export default function MonteVetTeamSection({ variant = "home", bgClass = "bg-slate-50" }) {
  return (
    <section className={`py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-200 ${bgClass}`}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <SectionLabel center>Licensed Veterinary Specialists</SectionLabel>
          <SectionHeading center className="mb-3">
            Meet Our <span className="text-[#0B5D51]">Veterinary Medical Team</span>
          </SectionHeading>
          <p className="text-base text-slate-600 font-medium leading-relaxed">
            {variant === "about"
              ? "Every consultation, diagnostic scan, surgery, and farm visit is overseen by experienced DVM doctors registered with the Pakistan Veterinary Medical Council."
              : "Dedicated DVM surgeons, companion animal physicians, cardiologists, and livestock specialists delivering compassionate care every single day."}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {VET_DOCTORS.map((doc) => (
            <article
              key={doc.id}
              className="mv-card-hover rounded-3xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between shadow-xs"
            >
              <div>
                <div className="relative w-full aspect-[4/3] bg-slate-100 overflow-hidden">
                  <Image
                    src={doc.image}
                    alt={`${doc.name}, ${doc.role}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-top transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute bottom-3 left-3 right-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#073B34]/90 backdrop-blur-xs text-white text-xs font-bold">
                      <Award size={13} className="text-amber-300" />
                      <span>{doc.experience}</span>
                    </span>
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="text-lg font-black text-slate-900 mb-0.5">{doc.name}</h3>
                  <p className="text-sm font-bold text-[#0B5D51] mb-1">{doc.role}</p>
                  <p className="text-xs font-semibold text-slate-500 mb-3">{doc.credentials}</p>

                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {doc.bio}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {doc.specialties.map((spec) => (
                      <span
                        key={spec}
                        className="px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200/80 text-[#0B5D51] text-xs font-bold"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>

                  <div className="space-y-1.5 text-xs font-semibold text-slate-600 pt-3 border-t border-slate-100">
                    <div className="flex items-center gap-1.5">
                      <MapPin size={14} className="text-[#0B5D51] flex-shrink-0" />
                      <span>{doc.branch}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock size={14} className="text-amber-600 flex-shrink-0" />
                      <span>{doc.availability}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-5 pb-5">
                <Link
                  href={`${CLINIC_BASE_PATH}/book-appointment?doctor=${encodeURIComponent(doc.name)}`}
                  className="w-full py-2.5 px-4 rounded-xl bg-emerald-50 hover:bg-[#0B5D51] text-[#0B5D51] hover:text-white border border-emerald-200 hover:border-[#0B5D51] text-sm font-extrabold flex items-center justify-center gap-2 transition-colors"
                >
                  <CalendarCheck size={15} />
                  <span>Book Consultation</span>
                </Link>
              </div>
            </article>
          ))}
        </div>

        {variant === "home" && (
          <div className="mt-8 text-center">
            <Link
              href={`${CLINIC_BASE_PATH}/about`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[#0B5D51] text-[#0B5D51] hover:bg-[#0B5D51] hover:text-white text-sm font-extrabold transition-colors"
            >
              <Stethoscope size={16} />
              <span>Learn More About Our Veterinary Team &amp; Mission</span>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
