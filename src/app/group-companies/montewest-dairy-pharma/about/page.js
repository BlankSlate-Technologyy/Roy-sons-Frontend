import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ExternalLink,
  FlaskConical,
  Globe2,
  HeartHandshake,
  MapPin,
  Microscope,
  ShieldCheck,
  Snowflake,
  Target,
} from "lucide-react";
import {
  MW_BASE_PATH,
  MW_CONFIG,
  REGIONAL_HUBS,
  MASTER_PROJECT_REGISTER,
  REGULATORY_DISCLAIMERS,
} from "../data/site-config";
import {
  MontewestNavbar,
  MontewestFooter,
  PageHeroBanner,
  SectionBadge,
  SectionTitle,
  RegulatoryNoticeBox,
} from "../components/MontewestShared";

export const metadata = {
  title: "About Us | Company Profile, Vision & Pakistan Livestock Mission",
  description:
    "Discover MONTEWEST DAIRY PHARMA’s mission, Western pharmaceutical quality standards, Pakistan pathogen surveillance commitment, and sister veterinary ecosystem.",
};

const CORE_PILLARS = [
  {
    icon: Globe2,
    title: "International Quality Standards",
    desc: "Sourcing focus anchored on EMA, FDA, VMD, and EU-GMP Western veterinary pharmaceutical benchmarks with traceable Certificates of Analysis.",
  },
  {
    icon: Microscope,
    title: "Local Epidemiological Relevance",
    desc: "Evaluating imported vaccines and medicines against Pakistan’s circulating viral strains, bacterial pathogens, climate stress, and farm systems.",
  },
  {
    icon: ShieldCheck,
    title: "Preventive Disease Control",
    desc: "Shifting Pakistan’s dairy and livestock economy from costly reactive outbreak losses toward systematic vaccination, biosecurity, and diagnostics.",
  },
  {
    icon: HeartHandshake,
    title: "Animal Welfare & Farmer Prosperity",
    desc: "Improving milk yields, fertility, neonatal survival, and herd welfare while curbing economic losses for smallholder and corporate Pakistani farmers.",
  },
];

export default function MontewestAboutPage() {
  return (
    <main className="min-h-screen bg-white text-[#103B65] overflow-x-hidden">
      <MontewestNavbar />

      <PageHeroBanner
        badge="About MONTEWEST DAIRY PHARMA"
        title="Western Quality. Local Expertise. Healthier Animals."
        titleUr={MW_CONFIG.taglineUr}
        subtitle="Protecting Pakistan’s precious dairy cattle, buffaloes, sheep, goats, poultry, horses, camels, pets, aquatic species, and wildlife through scientifically validated Western veterinary healthcare."
        subtitleUr={MW_CONFIG.visionUr}
        breadcrumbs={[{ label: "About Us" }]}
        actions={
          <>
            <Link
              href={`${MW_BASE_PATH}/pakistan-disease-solutions`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#008D80] hover:bg-[#007368] text-white text-sm font-bold"
            >
              <span>Pakistan Disease Solutions</span>
              <ArrowRight size={15} />
            </Link>
            <Link
              href={`${MW_BASE_PATH}/quality-assurance`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/12 hover:bg-white/20 border border-white/25 text-white text-sm font-bold"
            >
              <span>Quality &amp; DRAP Governance</span>
            </Link>
          </>
        }
      />

      {/* Company Profile & Vision */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <SectionBadge iconName="target">Company Profile &amp; Vision</SectionBadge>
            <SectionTitle>
              Advancing Pakistan’s Livestock &amp; Animal Healthcare Economy
            </SectionTitle>
            <p className="text-base text-[#334E68] leading-relaxed">{MW_CONFIG.profile}</p>
            <div className="rounded-2xl bg-[#EAF4F8] border-l-4 border-[#008D80] p-5 space-y-2">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#008D80]">
                Our Vision
              </p>
              <p className="text-sm sm:text-base font-medium text-[#103B65] leading-relaxed">
                {MW_CONFIG.vision}
              </p>
            </div>
            <p className="text-sm text-[#526A80] leading-relaxed">
              Livestock contributes heavily to Pakistan’s agricultural GDP and rural food security,
              yet recurring epidemics of Foot and Mouth Disease (FMD), Lumpy Skin Disease (LSD),
              Hemorrhagic Septicemia (HS), PPR, bovine mastitis, and poultry respiratory complexes
              impose billions of rupees in preventable economic losses every year. MONTEWEST DAIRY
              PHARMA bridges global veterinary pharmacology with on-ground Pakistani surveillance
              and cold-chain precision.
            </p>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="relative aspect-[16/10] rounded-3xl overflow-hidden shadow-xl border border-[#D5E5EE]">
              <Image
                src="/montewest/research-qc-lab.jpg"
                alt="MONTEWEST DAIRY PHARMA Quality Control & Scientific Evaluation"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "Target Market", val: "Pakistan" },
                { label: "Animal Divisions", val: "12 Species" },
                { label: "Cold-Chain", val: "2°C – 8°C" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-[#EAF4F8] border border-[#D5E5EE] p-4 text-center"
                >
                  <p className="mw-heading text-lg sm:text-xl font-black text-[#103B65]">
                    {stat.val}
                  </p>
                  <p className="text-xs font-semibold text-[#526A80] mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Four Core Positioning Pillars */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 mw-molecular-bg border-y border-[#D5E5EE]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-10 space-y-2.5">
            <SectionBadge iconName="award">Brand Positioning</SectionBadge>
            <SectionTitle center>
              Premium, Scientific, Internationally Sourced &amp; Locally Trusted
            </SectionTitle>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {CORE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl bg-white border border-[#D5E5EE] p-6 shadow-xs space-y-3"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#103B65] text-white flex items-center justify-center">
                    <Icon size={22} className="text-[#70B544]" />
                  </div>
                  <h3 className="mw-heading text-base font-extrabold text-[#103B65]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#526A80] leading-relaxed">{pillar.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pakistan Regional Infrastructure */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="space-y-2.5">
            <SectionBadge iconName="snowflake">Nationwide Footprint</SectionBadge>
            <SectionTitle>Strategic Logistics, Cold-Chain &amp; Regulatory Hubs</SectionTitle>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {REGIONAL_HUBS.map((hub) => (
              <div
                key={hub.id}
                className="rounded-2xl bg-[#EAF4F8]/55 border border-[#D5E5EE] p-6 space-y-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#008D80]">
                    <MapPin size={15} />
                    {hub.city}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-[#103B65] text-white text-[11px] font-bold">
                    {hub.badge}
                  </span>
                </div>
                <h3 className="mw-heading text-lg font-extrabold text-[#103B65]">{hub.title}</h3>
                <p className="text-xs text-[#526A80]">{hub.address}</p>
                <ul className="space-y-2 pt-1">
                  {hub.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2 text-xs font-medium text-[#334E68]">
                      <CheckCircle2 size={14} className="text-[#70B544] shrink-0 mt-0.5" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Master Website Project Ecosystem Register */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#EAF4F8] border-t border-[#D5E5EE]">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="space-y-2">
            <SectionBadge iconName="flask">Integrated Animal Healthcare Ecosystem</SectionBadge>
            <SectionTitle>Master Veterinary Project Register</SectionTitle>
            <p className="text-sm text-[#526A80] max-w-3xl">
              MONTEWEST DAIRY PHARMA operates as part of an integrated veterinary healthcare vision
              alongside clinical services partner MONTE VET SERVICES.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {MASTER_PROJECT_REGISTER.map((proj) => (
              <div
                key={proj.projectNo}
                className="rounded-2xl bg-white border border-[#D5E5EE] p-6 flex flex-col justify-between gap-4 shadow-xs"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-lg bg-[#103B65] text-white text-xs font-extrabold">
                      Project {proj.projectNo}
                    </span>
                    <span className="text-xs font-bold text-[#008D80]">{proj.badge}</span>
                  </div>
                  <h3 className="mw-heading text-xl font-extrabold text-[#103B65]">{proj.name}</h3>
                  <p className="text-sm text-[#526A80]">{proj.scope}</p>
                </div>
                <Link
                  href={proj.href}
                  className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#008D80] hover:text-[#103B65]"
                >
                  <span>Visit {proj.name}</span>
                  <ExternalLink size={14} />
                </Link>
              </div>
            ))}
          </div>

          <RegulatoryNoticeBox
            title="Portfolio & Regulatory Confirmation Statement"
            text={REGULATORY_DISCLAIMERS.masterRegister}
          />
        </div>
      </section>

      <MontewestFooter />
    </main>
  );
}
