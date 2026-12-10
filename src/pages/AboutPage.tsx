import React from 'react';
import { ArrowRight } from 'lucide-react';
import { TransitionLink } from '../context/TransitionContext';

export const AboutPage: React.FC = () => {
  return (
    <main className="min-h-screen bg-white text-[#0A0A0E] pt-32 sm:pt-40 pb-24">
      <section className="yp-container">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#0475FC]">
          WHO WE ARE
        </span>
        <h1 className="fluid-heading mt-3 text-[#0A0A0E]">ABOUT US</h1>

        {/* Dual-Eye Philosophy Card using the Original Crisp Marcathinks Light Wordmark! */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-[30px] border border-black/10 bg-[#F6F7FB] p-8 sm:p-12">
          <div className="lg:col-span-5 flex flex-col items-center justify-center rounded-[24px] bg-white border border-black/10 p-8 sm:p-10 shadow-sm">
            <img
              src="/images/logo-wordmark-light.png"
              alt="Marcathinks Original Wordmark"
              className="w-full max-w-[340px] object-contain"
            />
            <div className="mt-6 flex flex-wrap justify-center items-center gap-5 text-xs font-bold uppercase tracking-[0.14em]">
              <span className="flex items-center gap-2 text-[#0475FC]">
                <span className="h-2.5 w-2.5 rounded-full bg-[#0475FC]" />
                Left Eye: Strategy &amp; Logic
              </span>
              <span className="flex items-center gap-2 text-[#EB2B37]">
                <span className="h-2.5 w-2.5 rounded-full bg-[#EB2B37]" />
                Right Eye: Bold Instinct
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase leading-[0.96] text-[#0A0A0E]">
              BRANDS DON&apos;T WIN BY LOOKING POLITE. THEY WIN BY OUTTHINKING THE ROOM.
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-[#0A0A0E]/75">
              <strong className="text-[#0A0A0E]">Marcathinks</strong> combines sharp brand strategy,
              conversion-obsessed web design, ready-to-launch website templates, and performance
              marketing into a single fast-moving studio.
            </p>
            <p className="text-base sm:text-lg leading-relaxed text-[#0A0A0E]/75">
              Our two heterochromia eyes reflect how we work: the{' '}
              <span className="text-[#0475FC] font-semibold">Electric Blue eye</span> measures data,
              page speed, funnel economics, and clean Cloudflare architecture; the{' '}
              <span className="text-[#EB2B37] font-semibold">Crimson Red eye</span> drives daring art
              direction, scroll-stopping creative, and unforgettable brand identity.
            </p>
          </div>
        </div>

        {/* Studio Numbers */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { num: '50+', label: 'Websites & Templates Shipped', color: '#0475FC' },
            { num: '5.4x', label: 'Average Paid Acquisition ROAS', color: '#EB2B37' },
            { num: '99/100', label: 'Target Core Web Vitals Score', color: '#0475FC' },
            { num: '72h', label: 'Express Template Customization', color: '#EB2B37' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-[24px] border border-black/10 bg-[#F6F7FB] p-6 sm:p-8"
            >
              <div className="font-display text-4xl sm:text-5xl font-bold" style={{ color: stat.color }}>
                {stat.num}
              </div>
              <div className="mt-2 text-sm text-[#0A0A0E]/68">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Principles */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'CONVERSION OVER VANITY',
              desc: 'Every visual detail earns its place by clarifying your offer, elevating trust, and driving real sales or pipeline.',
              color: '#0475FC',
            },
            {
              title: 'SPEED AS A MOAT',
              desc: 'Whether launching a KITS template in 72 hours or shipping a FORGE flagship on Cloudflare Workers, speed compounds everything.',
              color: '#EB2B37',
            },
            {
              title: 'FULL-STACK OWNERSHIP',
              desc: 'We connect branding, websites, analytics, and paid acquisition so there is never a handoff gap between design and revenue.',
              color: '#0475FC',
            },
          ].map((item, i) => (
            <div
              key={item.title}
              className="rounded-[26px] border border-black/10 bg-[#F6F7FB] p-7"
            >
              <span className="font-display text-xl font-bold" style={{ color: item.color }}>
                0{i + 1}.
              </span>
              <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold uppercase text-[#0A0A0E]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#0A0A0E]/70">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap gap-4">
          <TransitionLink to="/contact" className="yp-pill-btn">
            <span>WORK WITH MARCATHINKS</span>
            <ArrowRight className="h-4 w-4 yp-arrow" />
          </TransitionLink>
          <TransitionLink to="/store" className="yp-pill-btn !border-black/25">
            <span>EXPLORE TEMPLATE STORE</span>
          </TransitionLink>
        </div>
      </section>
    </main>
  );
};
