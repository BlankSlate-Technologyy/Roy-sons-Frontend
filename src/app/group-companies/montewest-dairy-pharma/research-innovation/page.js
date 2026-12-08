import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Dna,
  FlaskConical,
  Microscope,
  ShieldCheck,
  TestTube2,
} from "lucide-react";
import { MW_BASE_PATH, REGULATORY_DISCLAIMERS } from "../data/site-config";
import { QA_RESEARCH_PILLARS } from "../data/diseases-partners-data";
import {
  MontewestNavbar,
  MontewestFooter,
  PageHeroBanner,
  SectionBadge,
  SectionTitle,
  RegulatoryNoticeBox,
} from "../components/MontewestShared";

export const metadata = {
  title: "Research & Innovation | Pathogen Surveillance, Strain Matching & AMR Science",
  description:
    "Explore MONTEWEST DAIRY PHARMA’s scientific collaborations, Pakistan pathogen surveillance, vaccine strain matching, antimicrobial resistance (AMR) monitoring, and diagnostic laboratory evaluation protocols.",
};

const RESEARCH_WORKSTREAMS = [
  {
    icon: Dna,
    title: "Vaccine Strain Matching & Antigenic Evaluation",
    desc: "Cross-referencing imported vaccine master seed strains against circulating Pakistani serotypes (FMD O/A/Asia-1/SAT1, velogenic NDV, variant IB coronaviruses, local P. multocida B:2) via r1-value and seroconversion reviews.",
    deliverables: [
      "Antigenic matching dossiers ahead of product selection",
      "Post-vaccination herd sero-monitoring (ELISA / HI titers)",
      "Seasonal variant surveillance briefs for field DVMs",
    ],
  },
  {
    icon: TestTube2,
    title: "Antimicrobial Resistance (AMR) & Mastitis Susceptibility",
    desc: "Collaborating with veterinary diagnostic labs to track bacterial susceptibility patterns in dairy mastitis and respiratory pathogens—guiding responsible antibiotic stewardship.",
    deliverables: [
      "Culture-and-sensitivity antibiogram support workflows",
      "Transition toward targeted dry-cow sealants and mastitis prevention",
      "Milk, meat & egg withdrawal compliance training",
    ],
  },
  {
    icon: Microscope,
    title: "Veterinary University & Reference Lab Collaborations",
    desc: "Building structured scientific links with Pakistani veterinary colleges, provincial animal disease reporting laboratories, and diagnostic pathology centers.",
    deliverables: [
      "PCR & ELISA diagnostic confirmation for CCPP, Theileria & BVD",
      "Joint field efficacy & heat-stress nutrition observations",
      "Continuing Veterinary Education (CVE) seminars for RVMP doctors",
    ],
  },
  {
    icon: FlaskConical,
    title: "Thermal Stability & Tropical Cold-Chain Science",
    desc: "Validating passive shipping boxes, phase-change gel packs, and excursion alarms under 45°C+ Pakistani summer field transit conditions.",
    deliverables: [
      "Summer lane thermal qualification testing (Karachi -> Lahore -> farms)",
      "Freeze-prevention conditioning SOPs for oil-adjuvanted vaccines",
      "QR-serialized batch traceability from import to administration",
    ],
  },
];

export default function MontewestResearchPage() {
  const researchPillars = QA_RESEARCH_PILLARS.filter(
    (p) => p.category === "Research & Epidemiology" || p.category === "Stewardship & Labs"
  );

  return (
    <main className="min-h-screen bg-white text-[#103B65] overflow-x-hidden">
      <MontewestNavbar />

      <PageHeroBanner
        badge="Scientific Collaborations & Product Evaluation"
        title="Research, Surveillance & Veterinary Innovation"
        titleUr="سائنسی تحقیق، جراثیمی نگرانی اور ویٹرنری جدت"
        subtitle="Combining international veterinary pharmacology with rigorous Pakistani field epidemiology, diagnostic laboratory collaborations, strain matching, and antimicrobial resistance monitoring."
        breadcrumbs={[{ label: "Research & Innovation" }]}
        actions={
          <Link
            href={`${MW_BASE_PATH}/pakistan-disease-solutions`}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#008D80] hover:bg-[#007368] text-white text-sm font-bold"
          >
            <span>Explore Pakistan Disease Solutions</span>
            <ArrowRight size={15} />
          </Link>
        }
      />

      {/* Visual Scientific Intro */}
      <section className="py-14 sm:py-18 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <SectionBadge iconName="microscope">Evidence-First Evaluation</SectionBadge>
            <SectionTitle>
              Evaluating Every Imported Product Against Local Pakistani Biology
            </SectionTitle>
            <p className="text-base text-[#334E68] leading-relaxed">
              Veterinary diseases in South Asia present unique antigenic drift, extreme thermal
              stress, mixed cattle-buffalo herd systems, and vector pressure. MONTEWEST DAIRY
              PHARMA’s Research &amp; Innovation division establishes scientific partnerships with
              qualified diagnostic laboratories and institutions before endorsing portfolio
              deployment.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {researchPillars.map((rp) => (
                <div
                  key={rp.number}
                  className="rounded-2xl bg-[#EAF4F8] border border-[#D5E5EE] p-4 space-y-1"
                >
                  <p className="text-xs font-extrabold text-[#008D80]">{rp.category}</p>
                  <h3 className="mw-heading text-sm font-extrabold text-[#103B65]">{rp.title}</h3>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] rounded-3xl overflow-hidden border border-[#D5E5EE] shadow-xl">
              <Image
                src="/montewest/hero-research-biosecurity.jpg"
                alt="MONTEWEST Biopharmaceutical Research & Surveillance Laboratory"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4 Research Workstreams */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 mw-molecular-bg border-y border-[#D5E5EE]">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-2.5">
            <SectionBadge iconName="flask">Scientific Workstreams</SectionBadge>
            <SectionTitle center>Core Research &amp; Evaluation Programs</SectionTitle>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {RESEARCH_WORKSTREAMS.map((ws) => {
              const Icon = ws.icon;
              return (
                <div
                  key={ws.title}
                  className="rounded-3xl bg-white border border-[#D5E5EE] p-6 sm:p-7 shadow-xs space-y-4"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#103B65] text-white flex items-center justify-center">
                    <Icon size={22} className="text-[#70B544]" />
                  </div>
                  <h3 className="mw-heading text-xl font-extrabold text-[#103B65]">{ws.title}</h3>
                  <p className="text-sm text-[#526A80] leading-relaxed">{ws.desc}</p>
                  <ul className="space-y-2 pt-1">
                    {ws.deliverables.map((del) => (
                      <li key={del} className="flex items-start gap-2 text-xs sm:text-sm text-[#334E68] font-medium">
                        <CheckCircle2 size={15} className="text-[#70B544] shrink-0 mt-0.5" />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Academic & Laboratory Partnership CTA */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="rounded-3xl bg-[#103B65] text-white p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#70B544]">
                <BookOpen size={14} />
                <span>Institutional Collaboration Desk</span>
              </span>
              <h2 className="mw-heading text-2xl sm:text-3xl font-extrabold">
                Collaborate With Our Veterinary Surveillance &amp; Research Team
              </h2>
              <p className="text-sm text-[#EAF4F8]/85">
                We welcome dialogue with veterinary universities, provincial diagnostic labs,
                commercial dairy farms, and RVMP researchers across Pakistan.
              </p>
            </div>
            <Link
              href={`${MW_BASE_PATH}/contact?dept=Research%20%26%20Laboratory%20Collaboration`}
              className="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#008D80] hover:bg-[#007368] text-white text-sm font-extrabold"
            >
              <span>Connect With Research Desk</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <RegulatoryNoticeBox text={REGULATORY_DISCLAIMERS.masterRegister} />
        </div>
      </section>

      <MontewestFooter />
    </main>
  );
}
