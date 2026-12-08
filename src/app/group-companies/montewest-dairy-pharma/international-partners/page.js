import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Globe2,
  Handshake,
  ShieldCheck,
} from "lucide-react";
import { MW_BASE_PATH, REGULATORY_DISCLAIMERS } from "../data/site-config";
import { PROSPECTIVE_PARTNERS } from "../data/diseases-partners-data";
import {
  MontewestNavbar,
  MontewestFooter,
  PageHeroBanner,
  SectionBadge,
  SectionTitle,
  RegulatoryNoticeBox,
} from "../components/MontewestShared";

export const metadata = {
  title: "International Partners | Prospective Western Veterinary Manufacturers",
  description:
    "Review the 12 leading Western veterinary pharmaceutical and vaccine manufacturers evaluated by MONTEWEST DAIRY PHARMA for prospective authorized distribution, import, and DRAP-compliant commercial partnerships in Pakistan.",
};

export default function MontewestPartnersPage() {
  return (
    <main className="min-h-screen bg-white text-[#103B65] overflow-x-hidden">
      <MontewestNavbar />

      <PageHeroBanner
        badge="12 Global Benchmarks · Prospective Evaluation Roster"
        title="Prospective International Pharmaceutical Partners"
        titleUr="مجوزہ عالمی فارماسیوٹیکل اور ویکسین شراکت دار"
        subtitle="Leading United States and European animal health manufacturers targeted for prospective authorized distribution, DRAP-registered import, and commercial partnership evaluation in Pakistan."
        breadcrumbs={[{ label: "International Partners" }]}
        actions={
          <Link
            href={`${MW_BASE_PATH}/contact?dept=International%20Manufacturer%20Partnership`}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#008D80] hover:bg-[#007368] text-white text-sm font-bold"
          >
            <Handshake size={16} />
            <span>Manufacturer &amp; Principal Inquiry</span>
          </Link>
        }
      />

      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto space-y-10">
          {/* Mandatory Non-Affiliation Disclosure */}
          <RegulatoryNoticeBox
            variant="warning"
            title="Prospective Partner Disclosure (Not Confirmed Affiliations)"
            text={REGULATORY_DISCLAIMERS.partners}
          />

          <div className="space-y-3">
            <SectionBadge iconName="globe">Western GMP Sourcing Targets</SectionBadge>
            <SectionTitle>12 Evaluated International Animal Health Leaders</SectionTitle>
            <p className="text-sm sm:text-base text-[#526A80] max-w-3xl">
              Each prospective manufacturer is benchmarked on FDA / EMA / VMD GMP inspection status,
              regional viral strain suitability, cold-chain documentation, pharmacovigilance
              cooperation, and DRAP dossier readiness for Pakistan.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROSPECTIVE_PARTNERS.map((partner, idx) => (
              <div
                key={partner.name}
                className="mw-card rounded-3xl bg-white border border-[#D5E5EE] p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#103B65] text-white text-xs font-extrabold">
                      <span>{String(idx + 1).padStart(2, "0")}</span>
                      <span className="text-[#70B544]">·</span>
                      <span>{partner.country}</span>
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-[10px] font-extrabold uppercase tracking-wider">
                      {partner.status}
                    </span>
                  </div>

                  <h3 className="mw-heading text-xl font-extrabold text-[#103B65]">
                    {partner.name}
                  </h3>

                  <p className="text-xs font-bold text-[#008D80] flex items-center gap-1.5">
                    <Award size={13} />
                    <span>{partner.regulatoryStandards}</span>
                  </p>

                  <p className="text-sm text-[#526A80] leading-relaxed">{partner.focus}</p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-[#334E68]">
                  <span className="font-semibold">Evaluation Track: Import &amp; Distribution</span>
                  <ShieldCheck size={15} className="text-[#008D80]" />
                </div>
              </div>
            ))}
          </div>

          {/* Supplier Selection Criteria */}
          <div className="rounded-3xl bg-[#EAF4F8] border border-[#D5E5EE] p-7 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <SectionBadge iconName="shield">Supplier Qualification Criteria</SectionBadge>
              <h2 className="mw-heading text-2xl sm:text-3xl font-extrabold text-[#103B65]">
                Why Western Principals Choose Pakistan-Ready Cold-Chain Partners
              </h2>
              <p className="text-sm text-[#334E68] leading-relaxed">
                Entering Pakistan’s vast dairy, buffalo, small-ruminant, and poultry markets
                demands local DRAP regulatory mastery, uninterrupted 2°C–8°C refrigeration,
                anti-counterfeit QR batch integrity, and technical DVM field stewardship.
              </p>
            </div>
            <div className="lg:col-span-5 space-y-2.5">
              {[
                "Full DRAP product registration & import dossier management",
                "Verified 2°C–8°C port clearance & regional cold-chain hubs",
                "Active pharmacovigilance & field strain feedback loop",
                "Bilingual DVM & farmer technical education nationwide",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl bg-white border border-[#D5E5EE] p-3 text-xs sm:text-sm font-semibold text-[#103B65]"
                >
                  <CheckCircle2 size={16} className="text-[#70B544] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
              <Link
                href={`${MW_BASE_PATH}/contact?dept=International%20Manufacturer%20Partnership`}
                className="mt-2 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#103B65] hover:bg-[#092440] text-white text-sm font-extrabold"
              >
                <span>Initiate Supplier &amp; Principal Dialogue</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <MontewestFooter />
    </main>
  );
}
