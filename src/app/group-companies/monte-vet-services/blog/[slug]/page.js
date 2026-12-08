import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CalendarCheck,
  CheckCircle2,
  ChevronRight,
  Clock,
  MessageCircle,
  User,
} from "lucide-react";
import { CLINIC_BASE_PATH, getWhatsAppLink } from "../../data/clinic-config";
import { BLOG_POSTS, getBlogBySlug } from "../../data/gallery-blog-data";
import { MonteVetNavbar, MonteVetFooter } from "../../components/MonteVetShared";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) {
    return { title: "Article Not Found" };
  }
  return {
    title: post.title,
    description: post.excerpt,
    keywords: post.keywords,
    openGraph: {
      type: "article",
      title: `${post.title} | MONTE VET SERVICES`,
      description: post.excerpt,
      images: [{ url: post.image, width: 1200, height: 675, alt: post.title }],
    },
  };
}

export default async function BlogArticlePage({ params }) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: post.image,
    author: {
      "@type": "Person",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: "MONTE VET SERVICES",
    },
  };

  return (
    <main className="min-h-screen bg-white text-[#0F172A] overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <MonteVetNavbar />

      {/* ─── Breadcrumb ─── */}
      <div className="bg-slate-50 border-b border-slate-200 py-3 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center gap-2 text-sm text-slate-600 font-medium">
          <Link href={CLINIC_BASE_PATH} className="hover:text-[#0B5D51]">
            Home
          </Link>
          <ChevronRight size={14} />
          <Link href={`${CLINIC_BASE_PATH}/blog`} className="hover:text-[#0B5D51]">
            Blog &amp; Pet Care Tips
          </Link>
          <ChevronRight size={14} />
          <span className="font-bold text-[#0B5D51] truncate">{post.title}</span>
        </div>
      </div>

      {/* ─── Article Body ─── */}
      <article className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 border-b border-slate-200">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6">
            <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[#0B5D51] text-xs font-extrabold uppercase tracking-wider mb-3">
              {post.category}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-black tracking-tight leading-tight text-slate-900 mb-4">
              {post.title}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 font-medium leading-relaxed mb-5">
              {post.excerpt}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-sm font-semibold text-slate-600 pb-5 border-b border-slate-200">
              <span className="inline-flex items-center gap-1.5 text-slate-900 font-bold">
                <User size={16} className="text-[#0B5D51]" />
                {post.author}
              </span>
              <span className="text-slate-400">·</span>
              <span>{post.authorRole}</span>
              <span className="text-slate-400">·</span>
              <span className="inline-flex items-center gap-1">
                <Calendar size={15} className="text-[#0B5D51]" />
                {post.date}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock size={15} className="text-amber-600" />
                {post.readTime}
              </span>
            </div>
          </div>

          <div className="relative w-full h-[280px] sm:h-[420px] rounded-3xl overflow-hidden border border-slate-200 shadow-lg mb-8 bg-slate-100">
            <Image
              src={post.image}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
            />
          </div>

          {/* Key Takeaways Box */}
          <div className="rounded-3xl bg-emerald-50/70 border border-emerald-200 p-6 sm:p-7 mb-9">
            <h2 className="text-lg font-black text-[#073B34] uppercase tracking-wider mb-3">
              Key Veterinary Takeaways
            </h2>
            <ul className="space-y-2.5">
              {post.keyTakeaways.map((tip) => (
                <li key={tip} className="flex items-start gap-2.5 text-sm sm:text-base font-semibold text-slate-800">
                  <CheckCircle2 size={18} className="text-[#0B5D51] flex-shrink-0 mt-0.5" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Sections */}
          <div className="space-y-8">
            {post.sections.map((sec) => (
              <section key={sec.heading}>
                <h2 className="text-2xl font-black text-slate-900 mb-3">{sec.heading}</h2>
                <p className="text-base sm:text-[17px] text-slate-700 leading-relaxed">
                  {sec.body}
                </p>
              </section>
            ))}
          </div>

          {/* Author & Appointment Callout */}
          <div className="mt-10 rounded-3xl bg-[#073B34] text-white p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-amber-300 mb-1">
                Have a Specific Question About Your Pet or Herd?
              </p>
              <h3 className="text-xl sm:text-2xl font-black text-white mb-1.5">
                Consult Directly With {post.author}
              </h3>
              <p className="text-sm sm:text-base text-emerald-100">
                Book an in clinic exam, home visit, or quick online video consultation with our veterinary team.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 flex-shrink-0">
              <Link
                href={`${CLINIC_BASE_PATH}/book-appointment?doctor=${encodeURIComponent(post.author)}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white text-sm font-extrabold transition-colors"
              >
                <CalendarCheck size={16} />
                <span>Book Consultation</span>
              </Link>
              <a
                href={getWhatsAppLink(`Hello MONTE VET SERVICES, I read "${post.title}" and have a question.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-extrabold transition-colors"
              >
                <MessageCircle size={16} />
                <span>Ask on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="mt-6">
            <Link
              href={`${CLINIC_BASE_PATH}/blog`}
              className="inline-flex items-center gap-2 text-sm font-extrabold text-[#0B5D51] hover:underline"
            >
              <ArrowLeft size={15} />
              <span>Back to All Veterinary Guides</span>
            </Link>
          </div>
        </div>
      </article>

      {/* ─── Related Articles ─── */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-slate-50/60">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-black text-slate-900 mb-6">More Pet &amp; Livestock Care Guides</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedPosts.map((rel) => (
              <Link
                key={rel.slug}
                href={`${CLINIC_BASE_PATH}/blog/${rel.slug}`}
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
                    <span className="text-xs font-extrabold text-[#0B5D51] block mb-1">
                      {rel.category}
                    </span>
                    <h3 className="text-base sm:text-lg font-black text-slate-900 mb-2 group-hover:text-[#0B5D51] transition-colors">
                      {rel.title}
                    </h3>
                    <p className="text-sm text-slate-600 line-clamp-2">{rel.excerpt}</p>
                  </div>
                </div>
                <div className="px-5 pb-5 flex items-center justify-between text-sm font-extrabold text-[#0B5D51]">
                  <span className="text-xs text-slate-500 font-bold">{rel.readTime}</span>
                  <span className="inline-flex items-center gap-1">
                    Read <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <MonteVetFooter />
    </main>
  );
}
