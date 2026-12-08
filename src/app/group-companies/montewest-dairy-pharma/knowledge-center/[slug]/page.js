import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, MessageCircle } from "lucide-react";
import { MW_BASE_PATH, REGULATORY_DISCLAIMERS, getMWWhatsAppLink } from "../../data/site-config";
import { KNOWLEDGE_ARTICLES, getArticleBySlug } from "../../data/knowledge-batches-data";
import {
  MontewestNavbar,
  MontewestFooter,
  PageHeroBanner,
  RegulatoryNoticeBox,
} from "../../components/MontewestShared";

export function generateStaticParams() {
  return KNOWLEDGE_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: article.title,
    description: article.summary,
  };
}

export default async function KnowledgeArticleDetailPage({ params }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const related = KNOWLEDGE_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <main className="min-h-screen bg-white text-[#103B65] overflow-x-hidden">
      <MontewestNavbar />

      <PageHeroBanner
        badge={`${article.category} · ${article.species}`}
        title={article.title}
        titleUr={article.titleUr}
        subtitle={article.summary}
        breadcrumbs={[
          { label: "Knowledge Center", href: `${MW_BASE_PATH}/knowledge-center` },
          { label: article.category },
        ]}
      />

      <article className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-bold text-[#526A80] pb-4 border-b border-[#D5E5EE]">
            <span>Published: {article.date} · MONTEWEST Technical Veterinary Team</span>
            <span className="inline-flex items-center gap-1 text-[#008D80]">
              <Clock size={13} />
              {article.readTime}
            </span>
          </div>

          <div className="relative aspect-[16/9] rounded-3xl overflow-hidden border border-[#D5E5EE] shadow-md">
            <Image
              src={article.image}
              alt={article.title}
              fill
              sizes="(max-width: 1024px) 100vw, 900px"
              className="object-cover"
            />
          </div>

          <div className="rounded-2xl bg-[#EAF4F8] border border-[#008D80]/25 p-6 space-y-3">
            <h2 className="mw-heading text-base font-extrabold uppercase tracking-wider text-[#008D80]">
              Key Clinical &amp; Farm Takeaways
            </h2>
            <ul className="space-y-2">
              {article.keyTakeaways.map((kt) => (
                <li key={kt} className="flex items-start gap-2.5 text-sm font-semibold text-[#103B65]">
                  <CheckCircle2 size={17} className="text-[#70B544] shrink-0 mt-0.5" />
                  <span>{kt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            {article.sections.map((sec) => (
              <section key={sec.heading} className="space-y-2.5">
                <h2 className="mw-heading text-xl sm:text-2xl font-extrabold text-[#103B65]">
                  {sec.heading}
                </h2>
                <p className="text-base text-[#334E68] leading-relaxed">{sec.body}</p>
              </section>
            ))}
          </div>

          <div className="rounded-3xl bg-[#103B65] text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#70B544]">
                Need Herd-Specific Guidance?
              </p>
              <p className="mw-heading text-lg font-extrabold mt-0.5">
                Discuss this protocol with our technical veterinary desk
              </p>
            </div>
            <a
              href={getMWWhatsAppLink(
                `Hello MONTEWEST DAIRY PHARMA, I read "${article.title}" and would like technical guidance.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#008D80] hover:bg-[#007368] text-white text-sm font-bold"
            >
              <MessageCircle size={16} />
              <span>WhatsApp Technical Vet</span>
            </a>
          </div>

          <RegulatoryNoticeBox text={REGULATORY_DISCLAIMERS.vaccines} />

          <div className="pt-4 border-t border-[#D5E5EE] space-y-4">
            <h3 className="mw-heading text-lg font-extrabold text-[#103B65]">
              More Technical Briefs
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`${MW_BASE_PATH}/knowledge-center/${r.slug}`}
                  className="rounded-2xl bg-[#EAF4F8]/55 border border-[#D5E5EE] p-4 hover:border-[#008D80] transition-colors flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[11px] font-bold text-[#008D80]">{r.category}</span>
                    <h4 className="mw-heading text-sm font-extrabold text-[#103B65] mt-1">
                      {r.title}
                    </h4>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#008D80]">
                    Read Brief <ArrowRight size={12} />
                  </span>
                </Link>
              ))}
            </div>

            <Link
              href={`${MW_BASE_PATH}/knowledge-center`}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#103B65] hover:text-[#008D80] pt-2"
            >
              <ArrowLeft size={15} />
              <span>Back to Veterinary Knowledge Center</span>
            </Link>
          </div>
        </div>
      </article>

      <MontewestFooter />
    </main>
  );
}
