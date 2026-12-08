import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CalendarCheck,
  CheckCircle2,
  Heart,
  Microscope,
  Phone,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import {
  CLINIC_BASE_PATH,
  CLINIC_CONFIG,
  CLINIC_STATS,
  ABOUT_MEDIA,
} from "../data/clinic-config";
import {
  MonteVetNavbar,
  MonteVetFooter,
  SectionLabel,
  SectionHeading,
  AnimatedCounter,
  ServiceIcon,
} from "../components/MonteVetShared";
import MonteVetTeamSection from "../components/MonteVetTeamSection";

export const metadata = {
  title: "About Us | Veterinary Team, Mission & Hospital Profile",
  description:
    "Learn about MONTE VET SERVICES, our licensed DVM veterinarians, clinical mission, diagnostic excellence, and compassionate pet and livestock hospitals in Lahore and Islamabad.",
};

const CORE_PILLARS = [
  {
    icon: Heart,
    title: "Fear Free Compassion",
    desc: "Gentle low stress handling, separated dog and cat recovery bays, and calm communication so every animal feels safe and respected.",
  },
  {
    icon: Microscope,
    title: "Evidence Based Diagnostics",
    desc: "In house digital radiography, Doppler ultrasound, and automated hematology eliminate guesswork and speed up accurate recovery.",
  },
  {
    icon: ShieldCheck,
    title: "Hospital Grade Sterility",
    desc: "Strict infection control, 2 to 8°C cold chain vaccine monitoring, and sterile positive pressure surgical theaters.",
  },
  {
    icon: Sparkles,
    title: "Pets & Livestock Together",
    desc: "Dedicated clinical specialists serving both beloved family pets and commercial dairy, goat, equine, and poultry farms.",
  },
];

export default function MonteVetAboutPage() {
  return (
    <main className="min-h-screen bg-white text-[#0F172A] overflow-x-hidden">
      <MonteVetNavbar />

      {/* ─── About Hero ─── */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-200 bg-gradient-to-b from-emerald-50/50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <SectionLabel>About MONTE VET SERVICES</SectionLabel>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-slate-900 mb-4">
                {CLINIC_CONFIG.tagline.split(",")[0]},{" "}
                <span className="text-[#0B5D51]">Every Time.</span>
              </h1>
              <p className="text-base sm:text-lg text-slate-600 font-medium leading-relaxed mb-6">
                {CLINIC_CONFIG.description} Since {CLINIC_CONFIG.establishedYear}, our hospitals in Lahore and Islamabad have united modern diagnostic technology, surgical excellence, and mobile field outreach to elevate animal healthcare standards across Pakistan.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7 text-sm font-bold text-slate-800">
                {[
                  "RVMP Registered DVM Doctors & Surgeons",
                  "24/7 Emergency ICU & Trauma Stabilization",
                  "25 Specialized Pet & Livestock Services",
                  "Strict 2 to 8°C Cold Chain Pharmacy",
                ].map((pt) => (
                  <div key={pt} className="flex items-center gap-2">
                    <CheckCircle2 size={17} className="text-[#0B5D51] flex-shrink-0" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3.5">
                <Link
                  href={`${CLINIC_BASE_PATH}/book-appointment`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0B5D51] hover:bg-[#073B34] text-white text-sm sm:text-[15px] font-extrabold shadow-md transition-colors"
                >
                  <CalendarCheck size={17} />
                  <span>Book Consultation</span>
                </Link>
                <Link
                  href={`${CLINIC_BASE_PATH}/services`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-slate-300 bg-white hover:border-[#0B5D51] text-slate-800 hover:text-[#0B5D51] text-sm sm:text-[15px] font-extrabold transition-colors"
                >
                  <span>Explore All 25 Services</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative w-full h-[340px] sm:h-[400px] rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-slate-100">
                <Image
                  src={ABOUT_MEDIA.hospitalExterior}
                  alt="MONTE VET SERVICES Modern Veterinary Hospital Exterior"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#073B34]/90 via-transparent to-transparent flex items-end p-5">
                  <div className="bg-white/95 backdrop-blur-md rounded-2xl p-4 w-full border border-slate-200 shadow-lg">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#0B5D51] mb-1">
                      Modern Veterinary Medical Centers
                    </p>
                    <p className="text-sm sm:text-base font-bold text-slate-900">
                      Lahore Flagship Hospital &amp; Islamabad Referral Center
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Stats Row ─── */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
          {CLINIC_STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-200 p-5 text-center flex flex-col items-center justify-center bg-slate-50/50"
            >
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-[#0B5D51] flex items-center justify-center mb-3">
                <ServiceIcon name={stat.icon} size={22} />
              </div>
              <div className="text-[#0B5D51] mb-1">
                <AnimatedCounter targetValue={stat.value} duration={1300 + idx * 100} />
              </div>
              <p className="text-xs sm:text-[13px] font-bold text-slate-600 whitespace-pre-line">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Mission & Vision ─── */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="relative w-full h-[340px] sm:h-[390px] rounded-3xl overflow-hidden border border-slate-200 shadow-lg bg-slate-100">
              <Image
                src={ABOUT_MEDIA.clinicalTeam}
                alt="MONTE VET SERVICES Veterinary Clinical Diagnostics & Herd Health"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#073B34]/90 via-transparent to-transparent flex items-end p-6">
                <div className="text-white">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300 block mb-1">
                    Integrated Veterinary Science
                  </span>
                  <p className="text-lg font-black text-white">
                    Combining Companion Care &amp; Modern Livestock Medicine
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <SectionLabel>Our Clinical Purpose</SectionLabel>
                <SectionHeading className="mb-3">Our Mission</SectionHeading>
                <p className="text-base text-slate-600 font-medium leading-relaxed">
                  To promote lifelong animal health and welfare by delivering ethical, evidence based veterinary medicine, preventive wellness programs, advanced diagnostics, and responsive emergency care with warmth and transparency for every family and farm we serve.
                </p>
              </div>

              <div className="pt-6 border-t border-slate-200">
                <SectionLabel>Looking Ahead</SectionLabel>
                <SectionHeading className="mb-3">Our Vision</SectionHeading>
                <p className="text-base text-slate-600 font-medium leading-relaxed">
                  To set the gold standard for integrated veterinary healthcare in Pakistan, bridging compassionate small animal specialty medicine, nationwide digital telemedicine, and high impact dairy and livestock productivity support.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Veterinary Doctor Profiles ─── */}
      <MonteVetTeamSection variant="about" bgClass="bg-slate-50" />

      {/* ─── Core Values ─── */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <SectionLabel center>Clinical Standards</SectionLabel>
            <SectionHeading center className="mb-3">
              Why Families &amp; Farms Choose <span className="text-[#0B5D51]">MONTE VET</span>
            </SectionHeading>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="mv-card-hover p-6 rounded-3xl border border-slate-200 bg-white shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <div className="w-13 h-13 rounded-2xl bg-emerald-50 text-[#0B5D51] flex items-center justify-center mb-4">
                      <Icon size={25} />
                    </div>
                    <h3 className="text-lg font-black text-slate-900 mb-2">{pillar.title}</h3>
                    <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                  <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0B5D51]">
                    <Award size={15} />
                    <span>Certified Protocol</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Bottom CTA ─── */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-3xl bg-emerald-50 border border-emerald-200 p-7 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#0B5D51] block mb-1.5">
                Ready to Meet Our Doctors?
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-2">
                Schedule Your Pet or Farm Wellness Checkup
              </h2>
              <p className="text-sm sm:text-base text-slate-600 max-w-xl">
                Visit our Lahore or Islamabad hospital, request a mobile home vet, or connect via online telemedicine today.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 w-full lg:w-auto">
              <Link
                href={`${CLINIC_BASE_PATH}/book-appointment`}
                className="flex-1 lg:flex-none inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0B5D51] hover:bg-[#073B34] text-white text-sm font-extrabold transition-colors"
              >
                <Stethoscope size={16} />
                <span>Book Appointment</span>
              </Link>
              <a
                href={CLINIC_CONFIG.emergencyPhoneHref}
                className="flex-1 lg:flex-none inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border-2 border-[#0B5D51] text-[#0B5D51] hover:bg-white text-sm font-extrabold transition-colors"
              >
                <Phone size={16} />
                <span>{CLINIC_CONFIG.emergencyPhoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <MonteVetFooter />
    </main>
  );
}
