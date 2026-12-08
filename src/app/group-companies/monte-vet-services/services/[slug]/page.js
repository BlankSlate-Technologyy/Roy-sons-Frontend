import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ChevronRight,
  Clock,
  HelpCircle,
  MessageCircle,
  PawPrint,
  Phone,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import {
  CLINIC_BASE_PATH,
  CLINIC_CONFIG,
  getWhatsAppLink,
} from "../../data/clinic-config";
import { VETERINARY_SERVICES, getServiceBySlug } from "../../data/services-data";
import {
  MonteVetNavbar,
  MonteVetFooter,
  ServiceIcon,
} from "../../components/MonteVetShared";

export function generateStaticParams() {
  return VETERINARY_SERVICES.map((svc) => ({ slug: svc.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service Not Found" };
  }
  return {
    title: service.title,
    description: service.summary,
    openGraph: {
      title: `${service.title} | MONTE VET SERVICES`,
      description: service.summary,
      images: [{ url: service.image, width: 1200, height: 675, alt: service.title }],
    },
  };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedServices = VETERINARY_SERVICES.filter(
    (s) => s.slug !== service.slug && s.category === service.category
  ).slice(0, 3);

  const whatsappDirect = getWhatsAppLink(
    `Hello MONTE VET SERVICES, I would like to book or ask about "${service.title}".`
  );

  return (
    <main className="min-h-screen bg-white text-[#0F172A] overflow-x-hidden">
      <MonteVetNavbar />

      {/* ─── Breadcrumb ─── */}
      <div className="bg-slate-50 border-b border-slate-200 py-3 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center gap-2 text-sm text-slate-600 font-medium">
          <Link href={CLINIC_BASE_PATH} className="hover:text-[#0B5D51]">
            Home
          </Link>
          <ChevronRight size={14} />
          <Link href={`${CLINIC_BASE_PATH}/services`} className="hover:text-[#0B5D51]">
            Our Services
          </Link>
          <ChevronRight size={14} />
          <span className="font-bold text-[#0B5D51]">{service.title}</span>
        </div>
      </div>

      {/* ─── Hero Section ─── */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 bg-[#073B34] text-white border-b border-emerald-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5 mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-extrabold uppercase tracking-wider text-emerald-100">
                  <ServiceIcon name={service.icon} size={14} className="text-amber-300" />
                  <span>Service #{String(service.number).padStart(2, "0")} · {service.category}</span>
                </span>
                <span className="px-3 py-1 rounded-full bg-[#D97706] text-white text-xs font-extrabold">
                  {service.badge}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight mb-4 text-white">
                {service.title}
              </h1>

              <p className="text-base sm:text-lg text-emerald-100 font-medium leading-relaxed mb-6">
                {service.summary}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-7">
                <div className="rounded-2xl bg-white/10 border border-white/15 p-3.5">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-200 block">
                    Animals Covered
                  </span>
                  <span className="text-sm font-extrabold text-white">{service.species}</span>
                </div>
                <div className="rounded-2xl bg-white/10 border border-white/15 p-3.5">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-200 block">
                    Typical Duration
                  </span>
                  <span className="text-sm font-extrabold text-white">{service.duration}</span>
                </div>
                <div className="rounded-2xl bg-white/10 border border-white/15 p-3.5">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-200 block">
                    Estimated Fee
                  </span>
                  <span className="text-sm font-extrabold text-amber-300">{service.feeEstimate}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href={`${CLINIC_BASE_PATH}/book-appointment?service=${encodeURIComponent(service.title)}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white text-sm sm:text-[15px] font-extrabold shadow-lg transition-colors"
                >
                  <CalendarCheck size={18} />
                  <span>Book This Treatment</span>
                </Link>
                <a
                  href={whatsappDirect}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm sm:text-[15px] font-extrabold shadow-lg transition-colors"
                >
                  <MessageCircle size={18} />
                  <span>Ask on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative w-full h-[300px] sm:h-[360px] rounded-3xl overflow-hidden border border-white/20 shadow-2xl">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Detailed Clinical Content + Booking Sidebar ─── */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-200">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Main Left Details */}
          <div className="lg:col-span-8 space-y-8">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
              <h2 className="text-2xl font-black text-slate-900 mb-3">
                Clinical Overview
              </h2>
              <p className="text-base text-slate-700 leading-relaxed">{service.overview}</p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8">
              <h2 className="text-2xl font-black text-slate-900 mb-4">
                What Happens During Your Visit
              </h2>
              <div className="space-y-3.5">
                {service.procedures.map((step, i) => (
                  <div
                    key={step}
                    className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-slate-200"
                  >
                    <span className="w-8 h-8 rounded-xl bg-[#0B5D51] text-white text-sm font-black flex items-center justify-center flex-shrink-0">
                      {i + 1}
                    </span>
                    <p className="text-sm sm:text-base font-medium text-slate-800 pt-0.5">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-3xl border border-emerald-200 bg-emerald-50/50 p-6">
                <h3 className="text-xl font-black text-[#073B34] mb-4 flex items-center gap-2">
                  <Sparkles size={20} className="text-[#0B5D51]" />
                  <span>Key Care Benefits</span>
                </h3>
                <ul className="space-y-3">
                  {service.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-sm sm:text-[15px] text-slate-800 font-medium">
                      <CheckCircle2 size={17} className="text-[#0B5D51] flex-shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-amber-200 bg-amber-50/50 p-6">
                <h3 className="text-xl font-black text-slate-900 mb-4 flex items-center gap-2">
                  <PawPrint size={20} className="text-amber-600" />
                  <span>How to Prepare</span>
                </h3>
                <ul className="space-y-3">
                  {service.preparation.map((tip) => (
                    <li key={tip} className="flex items-start gap-2.5 text-sm sm:text-[15px] text-slate-800 font-medium">
                      <CheckCircle2 size={17} className="text-amber-600 flex-shrink-0 mt-0.5" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Service FAQs */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
              <h2 className="text-2xl font-black text-slate-900 mb-5 flex items-center gap-2">
                <HelpCircle size={22} className="text-[#0B5D51]" />
                <span>Common Questions About This Treatment</span>
              </h2>
              <div className="space-y-4">
                {service.faqs.map((faq) => (
                  <div
                    key={faq.q}
                    className="rounded-2xl border border-slate-200 bg-slate-50/50 p-5"
                  >
                    <h3 className="text-base sm:text-lg font-extrabold text-slate-900 mb-1.5">
                      {faq.q}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sticky Right Sidebar */}
          <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-[96px]">
            <div className="rounded-3xl border border-emerald-200 bg-emerald-50/60 p-6 shadow-sm space-y-4">
              <h3 className="text-xl font-black text-slate-900">
                Book {service.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Reserve a clinic visit in Lahore or Islamabad, request a mobile home vet, or start with an online video consultation.
              </p>

              <div className="space-y-2 text-sm font-semibold text-slate-700 py-3 border-y border-emerald-200">
                <div className="flex items-center justify-between">
                  <span>Fee Estimate:</span>
                  <span className="font-black text-[#0B5D51]">{service.feeEstimate}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Duration:</span>
                  <span className="font-bold text-slate-900">{service.duration}</span>
                </div>
              </div>

              <Link
                href={`${CLINIC_BASE_PATH}/book-appointment?service=${encodeURIComponent(service.title)}`}
                className="w-full py-3.5 px-5 rounded-xl bg-[#0B5D51] hover:bg-[#073B34] text-white text-sm font-extrabold flex items-center justify-center gap-2 shadow-md transition-colors"
              >
                <CalendarCheck size={17} />
                <span>Schedule Online Now</span>
              </Link>

              <a
                href={whatsappDirect}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-extrabold flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle size={17} />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            <div className="rounded-3xl border border-red-200 bg-red-50/70 p-6 space-y-3">
              <div className="flex items-center gap-2 text-red-700 font-black text-sm uppercase tracking-wider">
                <ShieldAlert size={18} />
                <span>24/7 Emergency Hotline</span>
              </div>
              <p className="text-sm text-slate-700">
                Facing a sudden pet emergency? Call our triage desk immediately before arriving.
              </p>
              <a
                href={CLINIC_CONFIG.emergencyPhoneHref}
                className="w-full py-3 px-4 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-extrabold flex items-center justify-center gap-2 transition-colors"
              >
                <Phone size={16} />
                <span>{CLINIC_CONFIG.emergencyPhoneDisplay}</span>
              </a>
            </div>

            <Link
              href={`${CLINIC_BASE_PATH}/services`}
              className="w-full py-3 px-4 rounded-xl border border-slate-200 hover:border-[#0B5D51] text-slate-700 hover:text-[#0B5D51] text-sm font-bold flex items-center justify-center gap-2 transition-colors"
            >
              <ArrowLeft size={15} />
              <span>Back to All 25 Services</span>
            </Link>
          </aside>
        </div>
      </section>

      {/* ─── Related Veterinary Services ─── */}
      {relatedServices.length > 0 && (
        <section className="py-12 px-4 sm:px-6 lg:px-8 bg-slate-50/60">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl font-black text-slate-900 mb-6">
              Related Treatments in {service.category}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`${CLINIC_BASE_PATH}/services/${rel.slug}`}
                  className="mv-card-hover rounded-3xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between group"
                >
                  <div>
                    <div className="relative w-full h-44 bg-slate-100 overflow-hidden">
                      <Image
                        src={rel.image}
                        alt={rel.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="text-base sm:text-lg font-black text-slate-900 mb-2 group-hover:text-[#0B5D51] transition-colors">
                        {rel.title}
                      </h3>
                      <p className="text-sm text-slate-600 line-clamp-2">{rel.summary}</p>
                    </div>
                  </div>
                  <div className="px-5 pb-5 flex items-center justify-between text-sm font-extrabold text-[#0B5D51]">
                    <span className="inline-flex items-center gap-1 text-xs text-slate-500 font-bold">
                      <Clock size={13} />
                      {rel.duration}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      View <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <MonteVetFooter />
    </main>
  );
}
