import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { MW_BASE_PATH } from "../data/site-config";
import { ANIMAL_CATEGORIES } from "../data/animals-data";
import {
  MontewestNavbar,
  MontewestFooter,
  PageHeroBanner,
} from "../components/MontewestShared";

export const metadata = {
  title: "Browse by Animal | All 12 Target Animal Categories",
  description:
    "Browse MONTEWEST DAIRY PHARMA’s species-specific veterinary product portfolio across all 12 animal categories: Dairy Cattle, Buffaloes, Sheep, Goats, Poultry, Horses, Camels, Pets, Aquatic Animals, Rabbits, Exotic Birds, and Wildlife.",
};

export default function MontewestAnimalsPage() {
  return (
    <main className="min-h-screen bg-white text-[#103B65] overflow-x-hidden">
      <MontewestNavbar />

      <PageHeroBanner
        badge="12 Target Animal Categories · Species-Specific Care"
        title="Browse Veterinary Solutions by Animal Category"
        titleUr="جانور کی قسم کے مطابق ویٹرنری مصنوعات اور ویکسینز"
        subtitle="From commercial Holstein dairy cattle and Nili-Ravi buffaloes to Kajli sheep, Beetal goats, poultry, horses, Cholistan camels, companion pets, aquaculture, rabbits, exotic birds, and wildlife conservation."
        breadcrumbs={[{ label: "Browse by Animal" }]}
      />

      <section className="py-14 sm:py-18 px-4 sm:px-6 lg:px-8 mw-molecular-bg">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ANIMAL_CATEGORIES.map((animal) => (
            <Link
              key={animal.slug}
              href={`${MW_BASE_PATH}/animals/${animal.slug}`}
              className="mw-card group rounded-3xl bg-white border border-[#D5E5EE] overflow-hidden flex flex-col"
            >
              <div className="relative h-52 bg-[#103B65] overflow-hidden">
                <Image
                  src={animal.image}
                  alt={`${animal.name} — ${animal.subtitle}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#092440]/85 via-transparent to-transparent" />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-lg bg-[#103B65]/90 text-white text-xs font-extrabold">
                    #{String(animal.number).padStart(2, "0")}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-[#008D80]/90 text-white text-[11px] font-bold">
                    {animal.nameUr}
                  </span>
                </div>
                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <h2 className="mw-heading text-xl font-extrabold">{animal.name}</h2>
                  <p className="text-xs text-[#EAF4F8]/85 line-clamp-1">{animal.subtitle}</p>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <p className="text-sm text-[#526A80] leading-relaxed line-clamp-3">
                    {animal.economicRole}
                  </p>
                  <div className="space-y-1.5">
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#008D80]">
                      Key Pakistan Priority Diseases:
                    </p>
                    {animal.priorityDiseases.slice(0, 3).map((d) => (
                      <div key={d} className="flex items-start gap-1.5 text-xs text-[#334E68]">
                        <CheckCircle2 size={13} className="text-[#70B544] shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{d}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-extrabold text-[#103B65] group-hover:text-[#008D80]">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck size={14} className="text-[#008D80]" />
                    Open Species Portfolio
                  </span>
                  <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <MontewestFooter />
    </main>
  );
}
