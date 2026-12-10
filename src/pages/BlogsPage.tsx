import React, { useMemo, useState } from 'react';
import { ArrowRight, Clock, X } from 'lucide-react';
import { BLOG_ARTICLES, type BlogArticle } from '../data/brandData';
import { TransitionLink } from '../context/TransitionContext';

const BLOG_CATS = ['All', 'Templates', 'Branding', 'Web Strategy', 'Growth & Ads'] as const;

export const BlogsPage: React.FC = () => {
  const [cat, setCat] = useState<string>('All');
  const [reading, setReading] = useState<BlogArticle | null>(null);

  const list = useMemo(() => {
    if (cat === 'All') return BLOG_ARTICLES;
    return BLOG_ARTICLES.filter((a) => a.category === cat);
  }, [cat]);

  return (
    <main className="min-h-screen bg-black text-white pt-32 sm:pt-40 pb-24">
      <section className="yp-container">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#EB2B37]">
          MARCATHINKS JOURNAL
        </span>
        <h1 className="fluid-heading mt-3 text-white">BLOGS &amp; ARTICLES</h1>
        <p className="mt-4 max-w-2xl text-base sm:text-lg text-white/75 leading-relaxed">
          Sharp thinking on website architecture, conversion templates, brand positioning, and
          profitable customer acquisition.
        </p>

        <div className="mt-10 mb-10 flex flex-wrap gap-2.5">
          {BLOG_CATS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`rounded-full px-5 py-2 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                cat === c
                  ? 'bg-white text-black'
                  : 'border border-white/20 text-white/75 hover:border-white/50 hover:text-white'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {list.map((article) => {
            const accentHex = article.accent === 'blue' ? '#0475FC' : '#EB2B37';
            return (
              <article
                key={article.slug}
                onClick={() => setReading(article)}
                className="group flex cursor-pointer flex-col justify-between rounded-[26px] border border-white/18 bg-[#0C0C0E] p-7 sm:p-9 transition-all duration-300 hover:border-white/45 hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span
                      className="rounded-full px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white"
                      style={{ backgroundColor: accentHex }}
                    >
                      {article.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-white/55">
                      <Clock className="h-3.5 w-3.5" />
                      {article.readTime} • {article.date}
                    </span>
                  </div>

                  <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase leading-[1.05] text-white group-hover:text-white">
                    {article.title}
                  </h2>
                  <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/70">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                  <span className="text-xs text-white/50">{article.author}</span>
                  <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white group-hover:translate-x-1 transition-transform">
                    <span>Read Article</span>
                    <ArrowRight className="h-4 w-4" style={{ color: accentHex }} />
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Readable Full Article Modal */}
      {reading && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/84 backdrop-blur-md p-4 overflow-y-auto"
          onClick={() => setReading(null)}
        >
          <div
            className="relative my-auto w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-[28px] border border-white/25 bg-[#0B0B0F] p-7 sm:p-10 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 mb-6">
              <span
                className="rounded-full px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white"
                style={{
                  backgroundColor: reading.accent === 'blue' ? '#0475FC' : '#EB2B37',
                }}
              >
                {reading.category} • {reading.readTime}
              </span>
              <button
                type="button"
                onClick={() => setReading(null)}
                aria-label="Close article"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white hover:bg-white hover:text-black cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase leading-[0.98] text-white">
              {reading.title}
            </h2>
            <p className="mt-3 text-sm text-white/55">
              By {reading.author} • {reading.date}
            </p>
            <p className="mt-6 text-lg leading-relaxed text-white/85 border-l-2 border-[#0475FC] pl-4">
              {reading.excerpt}
            </p>

            <div className="mt-8 space-y-6">
              {reading.sections.map((sec) => (
                <div key={sec.heading}>
                  <h3 className="font-display text-2xl font-bold uppercase text-white">
                    {sec.heading}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-white/75">{sec.body}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 pt-6 border-t border-white/15 flex flex-wrap gap-3">
              <TransitionLink
                to="/store"
                onClick={() => setReading(null)}
                className="yp-pill-btn !bg-[#0475FC] !border-[#0475FC] hover:!bg-white hover:!text-black"
              >
                <span>BROWSE TEMPLATE STORE</span>
                <ArrowRight className="h-4 w-4 yp-arrow" />
              </TransitionLink>
              <TransitionLink
                to="/contact"
                onClick={() => setReading(null)}
                className="yp-pill-btn"
              >
                <span>START A PROJECT</span>
              </TransitionLink>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
