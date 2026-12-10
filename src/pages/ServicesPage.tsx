import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { SERVICES } from '../data/brandData';
import { TransitionLink } from '../context/TransitionContext';

export const ServicesPage: React.FC = () => {
  return (
    <main className="min-h-screen bg-black text-white pt-32 sm:pt-40 pb-24">
      <section className="yp-container">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#EB2B37]">
          CAPABILITIES &amp; STUDIO ENGINE
        </span>
        <h1 className="fluid-heading mt-3 text-white max-w-4xl">OUR SERVICES</h1>
        <p className="mt-5 max-w-2xl text-base sm:text-xl text-white/75 leading-relaxed">
          From ready-to-launch Website Templates and bespoke Custom Websites to Brand Systems and
          Performance Ads—every discipline under one sharp roof.
        </p>

        {/* Numbered Editorial Service Blocks (mirroring Yellow Panther /our-services/ 01..05) */}
        <div className="mt-16 divide-y divide-white/15 border-t border-white/15">
          {SERVICES.map((srv) => {
            const accentHex = srv.accent === 'blue' ? '#0475FC' : '#EB2B37';
            return (
              <div
                key={srv.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-12 sm:py-16 items-start"
              >
                <div className="lg:col-span-5">
                  <span
                    className="font-display text-3xl sm:text-4xl font-bold"
                    style={{ color: accentHex }}
                  >
                    {srv.number}
                  </span>
                  <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold uppercase text-white leading-none">
                    {srv.title}
                  </h2>
                  <div className="mt-6">
                    <TransitionLink to={srv.ctaHref} className="yp-pill-btn">
                      <span>{srv.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4 yp-arrow" />
                    </TransitionLink>
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-6">
                  <p className="text-lg sm:text-xl font-light leading-relaxed text-white/85">
                    {srv.fullDesc}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {srv.deliverables.map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-3 rounded-2xl border border-white/12 bg-[#0C0C0E] p-4"
                      >
                        <Check className="h-4 w-4 shrink-0 mt-0.5" style={{ color: accentHex }} />
                        <span className="text-sm text-white/80">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 4-Step Studio Process */}
        <div className="mt-20 rounded-[30px] border border-white/15 bg-[#0A0A0D] p-8 sm:p-12">
          <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase text-white">
            HOW WE SHIP FAST &amp; WIN
          </h2>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'DECODE', desc: 'Audit your offer, audience, competitors, and fastest revenue levers.', color: '#0475FC' },
              { step: '02', title: 'ARCHITECT', desc: 'Craft sharp brand visuals, wireframes, or pick your base template kit.', color: '#EB2B37' },
              { step: '03', title: 'ENGINEER', desc: 'Build clean React + Tailwind + GSAP experiences on Cloudflare Workers.', color: '#0475FC' },
              { step: '04', title: 'COMPOUND', desc: 'Launch paid acquisition, creative testing, and CRO iterations weekly.', color: '#EB2B37' },
            ].map((p) => (
              <div key={p.step} className="rounded-2xl border border-white/10 bg-black/60 p-6">
                <span className="font-display text-2xl font-bold" style={{ color: p.color }}>
                  {p.step}
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold uppercase text-white">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};
