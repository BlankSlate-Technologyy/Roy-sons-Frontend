"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Lightbulb,
  Award,
  Users,
  Target,
  Eye,
  Building2,
  Globe,
  Linkedin,
  HeartPulse,
  Stethoscope,
  Microscope,
  Settings,
  ShoppingBag,
  Cpu,
  BarChart3,
  UserCheck,
} from "lucide-react";
import { RoysNavbar, RoysFooter } from "../_shared";
import RoysTeamSection from "../components/RoysTeamSection";

const STATS = [
  { value: "30+",   label: "Years of\nExcellence",    icon: Award },
  { value: "250+",  label: "Projects\nDelivered",     icon: Building2 },
  { value: "30+",   label: "Countries\nServed",       icon: Globe },
  { value: "1000+", label: "Healthcare\nSpecialists", icon: Users },
];

const VALUES = [
  {
    icon: ShieldCheck,
    title: "Integrity & Compliance",
    desc: "Uncompromising honesty, regulatory adherence, and transparent partnerships across 30+ nations.",
  },
  {
    icon: Lightbulb,
    title: "Innovation Driven",
    desc: "Deploying high tech medical engineering, modular suites, and cleanroom air handling technologies.",
  },
  {
    icon: Award,
    title: "Excellence & Precision",
    desc: "Delivering turnkey hospital projects to the highest international quality, HTM 02 to 01, and ISO standards.",
  },
  {
    icon: Users,
    title: "Global Collaboration",
    desc: "Deep strategic relationships with top global OEMs, defense health directorates, and ministries of health.",
  },
];

const LEADERSHIP = {
  name: "Ijaz Naseer",
  title: "Chairman",
  company: "ROYSONS Group & Roys & Roys International",
  photo: "/logos/chairman.jpeg",
};

const TEAM_ROLES = [
  { role: "Healthcare Specialists",    icon: HeartPulse,  image: "/team/healthcare_specialist.jpg",   desc: "Subject matter experts in clinical and hospital healthcare solutions." },
  { role: "Medical Equipment Experts", icon: Stethoscope, image: "/team/medical_equipment.jpg",       desc: "Professionals specializing in medical device supply and integration." },
  { role: "Laboratory Professionals",  icon: Microscope,  image: "/team/laboratory_professional.jpg", desc: "Experts in laboratory systems, research equipment and analytical instruments." },
  { role: "Project Engineers",         icon: Settings,    image: "/team/project_engineer.jpg",        desc: "Engineers managing hospital infrastructure and turnkey project delivery." },
  { role: "Procurement Specialists",   icon: ShoppingBag, image: "/team/procurement_specialist.jpg",  desc: "Procurement professionals ensuring quality supply at competitive pricing." },
  { role: "Technical Support Team",    icon: Cpu,         image: "/team/technical_support.jpg",       desc: "Field technicians providing installation, calibration and AMC support." },
  { role: "Project Management",        icon: BarChart3,   image: "/team/project_management.jpg",      desc: "Project managers overseeing concept to commissioning delivery." },
  { role: "Client Services",           icon: UserCheck,   image: "/team/client_services.jpg",         desc: "Dedicated client service professionals ensuring satisfaction at every stage." },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white text-[#0f2b48] font-sans antialiased selection:bg-[#2563eb] selection:text-white overflow-hidden">
      <RoysNavbar active="About Us" />

      {/* ─── Hero Section ─────────────────────────────────────────────────── */}
      <section className="relative bg-[#07152b] text-white pt-10 pb-12 lg:pt-12 lg:pb-14 px-6 overflow-hidden">
        <div
          className="absolute inset-0 z-0 select-none pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(rgba(255, 255, 255, 0.06) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        <div className="relative z-10 mx-auto max-w-screen-xl">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              <div
                data-aos="fade-down"
                data-aos-duration="600"
                className="inline-block px-4 py-1.5 rounded-full border border-[#B49438] bg-[#B49438]/15 text-[#d4af37] text-xs sm:text-[13px] font-bold uppercase tracking-wider mb-3.5"
              >
                ABOUT ROYS &amp; ROYS INTERNATIONAL
              </div>
              <h1
                data-aos="fade-up"
                data-aos-delay="100"
                data-aos-duration="700"
                className="text-3xl sm:text-4xl lg:text-[46px] font-black leading-[1.16] tracking-tight text-white mb-4"
              >
                Building World Class
                <span className="block text-[#38bdf8] font-black text-2xl sm:text-3xl lg:text-[40px] my-1">
                  Healthcare &amp; Institutional
                </span>
                Infrastructure Worldwide
              </h1>
              <p
                data-aos="fade-up"
                data-aos-delay="200"
                data-aos-duration="700"
                className="text-[15.5px] sm:text-[17px] text-slate-200 leading-relaxed max-w-2xl mb-6 font-normal"
              >
                Roys &amp; Roys International is a diversified enterprise specializing in turnkey hospital engineering, integrated healthcare infrastructure, medical equipment procurement, and institutional contracting.
              </p>
              <div data-aos="fade-up" data-aos-delay="300" className="flex flex-wrap items-center gap-3">
                <Link
                  href="/group-companies/roys-roys/services"
                  className="roys-quote-btn px-6 py-3 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-bold text-sm uppercase tracking-wider transition-all duration-200 shadow flex items-center gap-2"
                >
                  <span>Our Capabilities</span>
                  <ArrowRight size={15} />
                </Link>
                <Link
                  href="/group-companies/roys-roys/contact"
                  className="roys-quote-btn px-6 py-3 rounded-lg border border-white/40 bg-white/10 hover:bg-white/20 text-white font-bold text-sm uppercase tracking-wider transition-all duration-200 flex items-center gap-2"
                >
                  <span>Contact Directors</span>
                  <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5" data-aos="fade-left" data-aos-delay="200" data-aos-duration="800">
              <div className="relative h-[300px] sm:h-[360px] lg:h-[400px] w-full rounded-2xl overflow-hidden border border-white/20 shadow-2xl">
                <Image
                  src="/images/pakmedical/about_hero.jpg"
                  alt="Roys & Roys International Healthcare & Institutional Infrastructure"
                  fill
                  priority
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 500px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07152b]/85 via-transparent to-transparent" />
                <div
                  data-aos="zoom-in"
                  data-aos-delay="350"
                  className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-[#0f2b48]/95 backdrop-blur-md border border-white/20 text-white flex items-center justify-between"
                >
                  <div>
                    <p className="text-xs font-extrabold uppercase text-[#d4af37]">Established Heritage</p>
                    <p className="text-[15px] font-bold text-white">30+ Years Global Presence</p>
                  </div>
                  <span className="text-xl font-black text-[#38bdf8]">ISO 9001</span>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 pt-6 mt-8 border-t border-white/15">
            {STATS.map((st, idx) => {
              const Icon = st.icon;
              return (
                <div
                  key={st.label}
                  data-aos="fade-up"
                  data-aos-delay={idx * 80}
                  className="p-4 rounded-xl bg-white/5 border border-white/15 backdrop-blur-xs flex items-center gap-3"
                >
                  <div className="w-9 h-9 rounded-lg bg-blue-500/20 text-[#38bdf8] flex items-center justify-center shrink-0">
                    <Icon size={18} />
                  </div>
                  <div>
                    <p className="text-xl sm:text-2xl font-black text-white leading-none mb-1">
                      {st.value}
                    </p>
                    <p className="text-[11px] sm:text-xs text-slate-200 font-bold uppercase tracking-wider whitespace-pre-line leading-tight">
                      {st.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Leadership (CEO / Chairman Section) ──────────────────────────── */}
      <section id="leadership" className="py-10 sm:py-12 px-4 sm:px-6 lg:px-10 bg-white w-full scroll-mt-20">
        <div className="w-full max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <span className="inline-block px-4 py-1 rounded-full border border-[#B49438] bg-[#B49438]/10 text-[#9a7d2d] text-xs sm:text-[13px] font-bold uppercase tracking-wider mb-2.5" data-aos="fade-down">
              EXECUTIVE LEADERSHIP
            </span>
            <h2
              data-aos="fade-up"
              data-aos-delay="100"
              className="text-2xl sm:text-3xl lg:text-4xl font-black uppercase tracking-wider text-[#0f2b48]"
            >
              LEADERSHIP &amp; GOVERNANCE
            </h2>
            <div className="h-1 w-16 bg-[#2563eb] mx-auto mt-3 rounded-full" />
          </div>

          {/* Chairman Showcase Card */}
          <div
            data-aos="fade-up"
            data-aos-duration="700"
            className="w-full rounded-2xl p-4 sm:p-8 lg:p-10 bg-white transition-all duration-300"
          >
            <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
              {/* Image Side (Left) */}
              <div className="flex-1 w-full flex items-center justify-center">
                <div className="relative w-full max-w-[320px] sm:max-w-[360px] aspect-[4/5] rounded-xl overflow-hidden shadow-2xl border-2 border-[#0a7a8c]/30 bg-neutral-900 group">
                  <Image
                    src={LEADERSHIP.photo}
                    alt={`${LEADERSHIP.name} - ${LEADERSHIP.title}`}
                    fill
                    sizes="(max-width: 768px) 320px, 360px"
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                    priority
                  />
                </div>
              </div>

              {/* Content Side (Right) */}
              <div className="flex-1 w-full flex flex-col justify-center text-center lg:text-left">
                <div className="inline-flex items-center bg-[#f0fdfa] border border-[#0a7a8c]/30 px-4 py-1 rounded-full w-fit mb-3.5 mx-auto lg:mx-0">
                  <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#0a7a8c]">
                    {LEADERSHIP.title}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#042E3A] leading-snug tracking-tight mb-3.5">
                  {LEADERSHIP.name}
                </h3>

                <p className="text-[15.5px] sm:text-[17px] text-[#042E3A]/85 leading-[1.8] font-normal mb-4 text-left">
                  Ijaz Naseer founded ROYSONS Pvt. Ltd. with a vision to establish a diversified organization capable of delivering world class solutions across multiple industries. Today, ROYSONS stands as a multi sector enterprise operating in healthcare, engineering, technology, defense, agriculture, mining, energy, infrastructure, and international trade. With a strong commitment to innovation, quality, and sustainable growth, the company continues to expand its capabilities and build strategic partnerships both locally and internationally.
                </p>

                <p className="text-[15.5px] sm:text-[17px] text-[#042E3A]/85 leading-[1.8] font-normal mb-6 text-left">
                  Through its diverse portfolio and professional expertise, ROYSONS aims to create lasting value for its clients, partners, and communities while contributing to economic and industrial development.
                </p>

                <div className="flex flex-wrap items-center gap-3.5 justify-center lg:justify-start">
                  <Link
                    href="/about/chairmans-message"
                    className="roys-quote-btn inline-flex items-center justify-center gap-2.5 px-6 py-3.5 border-2 border-[#0a7a8c] bg-[#042E3A] hover:bg-[#0a7a8c] text-white text-sm font-black uppercase tracking-[0.14em] rounded-lg transition-all duration-300 group/btn shadow-xs cursor-pointer"
                  >
                    <span>VIEW PROFILE</span>
                    <ArrowRight size={15} strokeWidth={2.5} className="group-hover/btn:translate-x-1 transition-transform duration-300" />
                  </Link>

                  <a
                    href="https://www.linkedin.com/company/roysonspvtltd"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${LEADERSHIP.name} LinkedIn Profile`}
                    className="inline-flex items-center justify-center w-12 h-12 border border-[#0a7a8c]/40 bg-[#f0fdfa] hover:bg-[#0a7a8c] text-[#0a7a8c] hover:text-white rounded-lg transition-all duration-300 shadow-xs cursor-pointer"
                  >
                    <Linkedin size={19} strokeWidth={1.8} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Executive Board Directors (Complements Chairman without repeating photo) ─── */}
      <RoysTeamSection variant="about" excludeChairman={true} bgClass="bg-[#f8fafc]" />

      {/* ─── Our Multidisciplinary Specialist Teams ────────────────────────── */}
      <section id="team" className="py-10 sm:py-12 px-6 bg-white border-t border-slate-200 scroll-mt-20">
        <div className="mx-auto max-w-screen-xl text-center">
          <span className="inline-block px-3.5 py-1 rounded bg-blue-50 text-[#2563eb] text-xs sm:text-[13px] font-bold uppercase tracking-wider mb-2.5" data-aos="fade-up">
            SPECIALIZED DEPARTMENTS
          </span>
          <h2
            data-aos="fade-up"
            data-aos-delay="100"
            className="text-2xl sm:text-3xl font-black uppercase tracking-wider text-[#0f2b48] mb-2.5"
          >
            OUR TEAM &amp; ORGANIZATIONAL CAPABILITIES
          </h2>
          <p data-aos="fade-up" data-aos-delay="150" className="text-[15px] sm:text-base text-slate-600 max-w-2xl mx-auto mb-8 leading-relaxed">
            A specialized multidisciplinary team of healthcare specialists, biomedical engineers, procurement strategists, and turnkey project managers.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-left">
            {TEAM_ROLES.map((member, idx) => {
              const Icon = member.icon;
              return (
                <div
                  key={member.role}
                  data-aos="fade-up"
                  data-aos-delay={(idx % 4) * 60}
                  className="p-5 rounded-2xl border border-slate-200 bg-[#f8fafc] hover:bg-white hover:border-[#2563eb] hover:shadow-lg transition-all duration-300 flex flex-col items-start group"
                >
                  {member.image ? (
                    <div className="relative w-full h-48 rounded-xl overflow-hidden mb-4 border border-slate-200 bg-slate-100 shadow-xs">
                      <Image
                        src={member.image}
                        alt={member.role}
                        fill
                        className="object-cover object-top group-hover:scale-105 transition-transform duration-300"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      />
                    </div>
                  ) : (
                    <div className="w-14 h-14 rounded-2xl bg-blue-50 text-[#2563eb] group-hover:bg-[#2563eb] group-hover:text-white transition-all duration-200 flex items-center justify-center mb-4 shadow-xs">
                      <Icon size={26} />
                    </div>
                  )}
                  <h3 className="text-base sm:text-[17px] font-bold text-[#0f2b48] group-hover:text-[#2563eb] transition-colors mb-1.5 leading-snug">
                    {member.role}
                  </h3>
                  <p className="text-sm sm:text-[14.5px] text-slate-600 leading-relaxed">{member.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Mission & Vision ──────────────────────────────────────────────── */}
      <section className="py-10 px-6 bg-[#f8fafc] border-t border-slate-200">
        <div className="mx-auto max-w-screen-xl grid md:grid-cols-2 gap-5">
          <div
            data-aos="fade-right"
            data-aos-delay="100"
            className="p-6 sm:p-7 rounded-2xl border border-slate-200 bg-white shadow-xs flex items-start gap-4 hover:shadow-md transition-shadow"
          >
            <div className="w-12 h-12 rounded-xl bg-blue-100 text-[#2563eb] flex items-center justify-center shrink-0">
              <Target size={22} />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-[#0f2b48] mb-1.5">Our Mission</h3>
              <p className="text-[15px] sm:text-base text-slate-600 leading-relaxed">
                To extend services beyond client expectations to ensure we supply the right products, at the right prices, at the right time.
              </p>
            </div>
          </div>

          <div
            data-aos="fade-left"
            data-aos-delay="200"
            className="p-6 sm:p-7 rounded-2xl border border-slate-200 bg-white shadow-xs flex items-start gap-4 hover:shadow-md transition-shadow"
          >
            <div className="w-12 h-12 rounded-xl bg-blue-100 text-[#2563eb] flex items-center justify-center shrink-0">
              <Eye size={22} />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-[#0f2b48] mb-1.5">Our Vision</h3>
              <p className="text-[15px] sm:text-base text-slate-600 leading-relaxed">
                To be a reputable and diversified healthcare company in Pakistan and international markets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Core Values ───────────────────────────────────────────────────── */}
      <section className="py-10 sm:py-12 px-6 bg-white border-t border-slate-200">
        <div className="mx-auto max-w-screen-xl text-center">
          <h2
            data-aos="fade-up"
            className="text-2xl sm:text-3xl font-black uppercase tracking-wider text-[#0f2b48] mb-7"
          >
            OUR CORE VALUES
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 text-left">
            {VALUES.map((val, idx) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  data-aos="fade-up"
                  data-aos-delay={idx * 80}
                  className="p-6 rounded-2xl border border-slate-200 bg-[#f8fafc] hover:bg-white hover:border-[#2563eb] hover:shadow-md transition-all duration-200 flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-11 h-11 rounded-xl bg-blue-50 text-[#2563eb] group-hover:bg-[#2563eb] group-hover:text-white transition-colors flex items-center justify-center mb-3.5">
                      <Icon size={22} />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-[#0f2b48] group-hover:text-[#2563eb] transition-colors mb-1.5">
                      {val.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                      {val.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <RoysFooter />
    </main>
  );
}
