import React, { useMemo, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { SHOWCASE_ITEMS, type ShowcaseItem } from '../data/brandData';
import { DeviceMockup } from '../components/DeviceMockup';
import { TransitionLink } from '../context/TransitionContext';

const FILTERS = ['ALL', 'CUSTOM WEB', 'E-COMMERCE', 'TEMPLATE', 'BRAND & ADS'] as const;

export const PortfolioPage: React.FC = () => {
  const [filter, setFilter] = useState<string>('ALL');
  const [selected, setSelected] = useState<ShowcaseItem | null>(null);

  const items = useMemo(() => {
    if (filter === 'ALL') return SHOWCASE_ITEMS;
    return SHOWCASE_ITEMS.filter((i) => i.category === filter);
  }, [filter]);

  return (
    <main className="min-h-screen bg-black text-white pt-32 sm:pt-40 pb-24">
      <section className="yp-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0475FC]">
              SELECTED CASE STUDIES
            </span>
            <h1 className="fluid-heading mt-3 text-white">OUR PORTFOLIO</h1>
          </div>
          <p className="max-w-lg text-base sm:text-lg text-white/75 leading-relaxed">
            Custom websites, flagship e-commerce stores, ready-to-launch templates, and paid
            acquisition engines built to deliver compounding results.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="mb-10 flex flex-wrap gap-2.5">
          {FILTERS.map((f) => {
            const active = filter === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-[0.1em] transition-all cursor-pointer ${
                  active
                    ? 'bg-white text-black'
                    : 'border border-white/20 text-white/75 hover:border-white/50 hover:text-white'
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelected(item)}
              className="group relative flex h-[440px] cursor-pointer flex-col justify-between overflow-hidden rounded-[26px] border border-white/15 bg-[#0C0C0E] transition-all duration-300 hover:border-white/40 hover:-translate-y-1"
            >
              <div className="absolute inset-0">
                <DeviceMockup
                  accent={item.accent}
                  image={item.image}
                  mockupType={item.mockupType}
                  uiTheme={item.uiTheme}
                />
              </div>

              <div className="relative z-10 flex items-center justify-between p-6">
                <span className="font-display text-sm font-bold tracking-[0.14em] uppercase text-white">
                  {item.uiTheme.brandMark}
                </span>
                <span className="text-xs text-white/70">{item.domain}</span>
              </div>

              <div className="relative z-10 p-6">
                <span className="inline-block rounded-full border border-white/45 bg-black/55 px-3 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-sm">
                  {item.category}
                </span>
                <div className="mt-2.5 flex items-end justify-between gap-3">
                  <h2 className="font-display text-3xl font-bold uppercase leading-none text-white">
                    {item.title}
                  </h2>
                  <span className="flex h-8 w-12 items-center justify-center rounded-full border border-white/45 bg-black/45 text-white group-hover:bg-white group-hover:text-black transition-colors">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Case Study Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/82 backdrop-blur-md p-4 overflow-y-auto"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative my-auto w-full max-w-3xl overflow-hidden rounded-[28px] border border-white/25 bg-[#0B0B0F] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-[280px] sm:h-[340px] w-full overflow-hidden border-b border-white/15">
              <DeviceMockup
                accent={selected.accent}
                image={selected.image}
                mockupType={selected.mockupType}
                uiTheme={selected.uiTheme}
              />
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close case study"
                className="absolute right-5 top-5 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/70 text-white hover:bg-white hover:text-black cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="absolute bottom-5 left-6 z-20">
                <span className="rounded-full border border-white/40 bg-black/60 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white">
                  {selected.category}
                </span>
                <h2 className="mt-2 font-display text-4xl font-bold uppercase text-white">
                  {selected.title}
                </h2>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <p className="text-base leading-relaxed text-white/80">{selected.summary}</p>

              <div className="grid grid-cols-3 gap-3">
                {selected.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-2xl border border-white/12 bg-white/[0.03] p-4 text-center"
                  >
                    <div
                      className="font-display text-2xl sm:text-3xl font-bold"
                      style={{ color: selected.accent === 'blue' ? '#0475FC' : '#EB2B37' }}
                    >
                      {m.value}
                    </div>
                    <div className="mt-1 text-xs uppercase tracking-wider text-white/60">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white/50 mb-3">
                  Deliverables
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selected.deliverables.map((d) => (
                    <span
                      key={d}
                      className="rounded-full border border-white/15 px-3.5 py-1.5 text-xs text-white/80"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {selected.price ? (
                  <TransitionLink
                    to={selected.linkTo}
                    onClick={() => setSelected(null)}
                    className="yp-pill-btn !bg-[#0475FC] !border-[#0475FC] hover:!bg-white hover:!text-black"
                  >
                    <span>BUY THIS TEMPLATE (${selected.price})</span>
                    <ArrowRight className="h-4 w-4 yp-arrow" />
                  </TransitionLink>
                ) : null}
                <TransitionLink
                  to="/contact"
                  onClick={() => setSelected(null)}
                  className="yp-pill-btn"
                >
                  <span>BUILD SOMETHING SIMILAR</span>
                  <ArrowRight className="h-4 w-4 yp-arrow" />
                </TransitionLink>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
