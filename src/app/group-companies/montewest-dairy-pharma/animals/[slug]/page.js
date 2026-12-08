import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Pill,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Syringe,
} from "lucide-react";
import { MW_BASE_PATH, REGULATORY_DISCLAIMERS, getMWWhatsAppLink } from "../../data/site-config";
import { ANIMAL_CATEGORIES, getAnimalBySlug } from "../../data/animals-data";
import { VACCINES_CATALOGUE } from "../../data/vaccines-data";
import { PRIMARY_PHARMA_CATEGORIES } from "../../data/pharma-data";
import { PAKISTAN_PRIORITY_DISEASES } from "../../data/diseases-partners-data";
import {
  MontewestNavbar,
  MontewestFooter,
  PageHeroBanner,
  RegulatoryNoticeBox,
} from "../../components/MontewestShared";

export function generateStaticParams() {
  return ANIMAL_CATEGORIES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const animal = getAnimalBySlug(slug);
  if (!animal) return { title: "Animal Category Not Found" };
  return {
    title: `${animal.name} Healthcare | Vaccines, Medicines & Nutrition`,
    description: `${animal.name} (${animal.subtitle}): ${animal.economicRole}`,
  };
}

export default async function AnimalDetailPage({ params }) {
  const { slug } = await params;
  const animal = getAnimalBySlug(slug);

  if (!animal) {
    notFound();
  }

  const matchedVaccines = VACCINES_CATALOGUE.filter((v) =>
    v.speciesSlugs.includes(animal.slug)
  );
  const matchedPharma = PRIMARY_PHARMA_CATEGORIES.filter((p) =>
    p.speciesSlugs.includes(animal.slug)
  );
  const matchedDiseases = PAKISTAN_PRIORITY_DISEASES.filter((d) =>
    d.speciesSlugs.includes(animal.slug)
  );

  return (
    <main className="min-h-screen bg-white text-[#103B65] overflow-x-hidden">
      <MontewestNavbar />

      <PageHeroBanner
        badge={`Category #${String(animal.number).padStart(2, "0")} · ${animal.nameUr}`}
        title={`${animal.name} Healthcare Portfolio`}
        subtitle={`${animal.subtitle} — ${animal.economicRole}`}
        breadcrumbs={[
          { label: "Browse by Animal", href: `${MW_BASE_PATH}/animals` },
          { label: animal.name },
        ]}
        actions={
          <>
            <Link
              href={`${MW_BASE_PATH}/distributors?tab=quote&product=${encodeURIComponent(
                `${animal.name} Portfolio`
              )}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#008D80] hover:bg-[#007368] text-white text-sm font-bold"
            >
              <span>Request {animal.name} Wholesale Quote</span>
              <ArrowRight size={15} />
            </Link>
            <a
              href={getMWWhatsAppLink(
                `Hello MONTEWEST DAIRY PHARMA, I need veterinary technical guidance for ${animal.name}.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/12 hover:bg-white/22 border border-white/25 text-white text-sm font-bold"
            >
              <span>Consult Technical Vet Desk</span>
            </a>
          </>
        }
      />

      {/* Visual & Clinical Summary */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 relative aspect-[4/3] rounded-3xl overflow-hidden border border-[#D5E5EE] shadow-lg bg-[#103B65]">
              <Image
                src={animal.image}
                alt={animal.name}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>

            <div className="lg:col-span-7 space-y-5">
              <h2 className="mw-heading text-2xl font-extrabold text-[#103B65]">
                Priority Regional Diseases &amp; Protection Targets
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {animal.priorityDiseases.map((dis) => (
                  <div
                    key={dis}
                    className="flex items-start gap-2.5 rounded-xl bg-[#EAF4F8] border border-[#D5E5EE] p-3.5 text-sm font-semibold text-[#103B65]"
                  >
                    <ShieldCheck size={16} className="text-[#008D80] shrink-0 mt-0.5" />
                    <span>{dis}</span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-2xl bg-white border border-[#D5E5EE] p-4 space-y-2">
                  <h3 className="mw-heading text-sm font-extrabold uppercase tracking-wider text-[#008D80]">
                    Nutritional Support Focus
                  </h3>
                  <ul className="space-y-1.5 text-xs text-[#334E68]">
                    {animal.nutritionFocus.map((n) => (
                      <li key={n} className="flex items-start gap-1.5">
                        <Sparkles size={12} className="text-[#70B544] shrink-0 mt-0.5" />
                        <span>{n}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-white border border-[#D5E5EE] p-4 space-y-2">
                  <h3 className="mw-heading text-sm font-extrabold uppercase tracking-wider text-[#103B65]">
                    Biosecurity &amp; Veterinary Checklist
                  </h3>
                  <ul className="space-y-1.5 text-xs text-[#334E68]">
                    {animal.biosecurityTips.map((tip) => (
                      <li key={tip} className="flex items-start gap-1.5">
                        <CheckCircle2 size={12} className="text-[#008D80] shrink-0 mt-0.5" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Matching Vaccines Section */}
          <div className="space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-2 pb-3 border-b-2 border-[#103B65]/15">
              <div>
                <h2 className="mw-heading text-2xl font-extrabold text-[#103B65] flex items-center gap-2">
                  <Syringe size={22} className="text-[#008D80]" />
                  <span>Recommended Vaccine Portfolio for {animal.name}</span>
                </h2>
                <p className="text-xs text-[#526A80] mt-1">
                  {matchedVaccines.length} proposed vaccine categories mapped to {animal.name}
                </p>
              </div>
              <Link
                href={`${MW_BASE_PATH}/vaccines?group=${animal.vaccineGroupId}`}
                className="text-xs font-extrabold text-[#008D80] hover:text-[#103B65]"
              >
                Open Full Vaccine Filter →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {matchedVaccines.map((v) => (
                <div
                  key={v.id}
                  className="rounded-2xl bg-[#EAF4F8]/55 border border-[#D5E5EE] p-4 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-[#008D80]">{v.priority}</span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#103B65] bg-white px-2 py-0.5 rounded-md">
                      <Snowflake size={10} className="text-[#008D80]" />
                      {v.coldChain.split(" (")[0]}
                    </span>
                  </div>
                  <h3 className="mw-heading text-base font-extrabold text-[#103B65]">{v.name}</h3>
                  <p className="text-xs font-semibold text-[#334E68]">{v.pathogenType}</p>
                  <p className="text-xs text-[#526A80] leading-relaxed">{v.pakistanRelevance}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Matching Pharmaceuticals */}
          {matchedPharma.length > 0 && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-end justify-between gap-2 pb-3 border-b-2 border-[#103B65]/15">
                <h2 className="mw-heading text-2xl font-extrabold text-[#103B65] flex items-center gap-2">
                  <Pill size={22} className="text-[#008D80]" />
                  <span>Veterinary Pharmaceuticals for {animal.name}</span>
                </h2>
                <Link
                  href={`${MW_BASE_PATH}/pharmaceuticals`}
                  className="text-xs font-extrabold text-[#008D80] hover:text-[#103B65]"
                >
                  View All 30 Divisions →
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {matchedPharma.map((p) => (
                  <div
                    key={p.id}
                    className="rounded-2xl bg-white border border-[#D5E5EE] p-4 space-y-2"
                  >
                    <h3 className="mw-heading text-base font-extrabold text-[#103B65]">{p.name}</h3>
                    <p className="text-xs font-bold text-[#008D80]">{p.actives}</p>
                    <p className="text-xs text-[#526A80] leading-relaxed">{p.summary}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Matching Pakistan Surveillance Alerts */}
          {matchedDiseases.length > 0 && (
            <div className="rounded-3xl bg-[#103B65] text-white p-6 sm:p-8 space-y-4">
              <h2 className="mw-heading text-xl font-extrabold">
                Pakistan Surveillance Alerts Relevant to {animal.name}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {matchedDiseases.map((d) => (
                  <div
                    key={d.id}
                    className="rounded-2xl bg-white/10 border border-white/15 p-4 space-y-1.5"
                  >
                    <p className="text-xs font-bold text-[#70B544]">{d.riskLevel}</p>
                    <h3 className="mw-heading text-base font-extrabold">{d.name}</h3>
                    <p className="text-xs text-[#EAF4F8]/85">{d.recommendedFocus}</p>
                  </div>
                ))}
              </div>
              <Link
                href={`${MW_BASE_PATH}/pakistan-disease-solutions`}
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#70B544] hover:text-white"
              >
                <span>Open Pakistan Disease Surveillance Center</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          )}

          <RegulatoryNoticeBox
            variant="warning"
            text={`${REGULATORY_DISCLAIMERS.vaccines} ${REGULATORY_DISCLAIMERS.pharmaceuticals}`}
          />

          <div className="flex items-center justify-between pt-2">
            <Link
              href={`${MW_BASE_PATH}/animals`}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#103B65] hover:text-[#008D80]"
            >
              <ArrowLeft size={15} />
              <span>Back to All 12 Animal Categories</span>
            </Link>
          </div>
        </div>
      </section>

      <MontewestFooter />
    </main>
  );
}
