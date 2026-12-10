import React, { useEffect, useRef } from 'react';
import Splide from '@splidejs/splide';
import { ArrowRight } from 'lucide-react';
import { SHOWCASE_ITEMS } from '../../data/brandData';
import { TransitionLink } from '../../context/TransitionContext';
import { DeviceMockup } from '../DeviceMockup';

export const HeroShowcase: React.FC = () => {
  const splideRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!splideRef.current) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const splide = new Splide(splideRef.current, {
      type: 'loop',
      drag: 'free',
      focus: 'center',
      perPage: 4,
      gap: '1.15rem',
      arrows: false,
      pagination: false,
      autoplay: !prefersReduced,
      interval: 3400,
      speed: 900,
      pauseOnHover: true,
      padding: { left: '3rem', right: '3rem' },
      breakpoints: {
        1440: { perPage: 3.5, padding: { left: '2.5rem', right: '2.5rem' } },
        1180: { perPage: 2.6, padding: { left: '1.5rem', right: '1.5rem' } },
        768: { perPage: 1.5, padding: { left: '1rem', right: '1rem' } },
        480: { perPage: 1.2, padding: { left: '0.75rem', right: '0.75rem' } },
      },
    });

    splide.mount();
    return () => {
      splide.destroy();
    };
  }, []);

  return (
    <section className="relative bg-black pt-32 sm:pt-40 lg:pt-44 pb-16 sm:pb-24 overflow-hidden">
      {/* Subtle dual top atmospheric aura echoing Marcathinks eyes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-[16%] h-[340px] w-[340px] rounded-full bg-[#0475FC]/14 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 right-[16%] h-[340px] w-[340px] rounded-full bg-[#EB2B37]/14 blur-[130px]"
      />

      {/* Centered Hero Copy Block */}
      <div className="yp-container relative z-10 text-center">
        <h1 className="fluid-heading mx-auto max-w-[1220px] text-white">
          <span className="inline-flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-5 gap-y-2">
            <span>BRANDING</span>

            {/* Signature Inline Rounded Mascot Pill (exact Yellow Panther hero pill geometry) */}
            <span
              className="group relative inline-flex h-[46px] w-[108px] sm:h-[68px] sm:w-[158px] lg:h-[82px] lg:w-[196px] items-center justify-center overflow-hidden rounded-full align-middle shadow-[0_0_45px_rgba(4,117,252,0.32)] ring-1 ring-white/25"
              style={{
                background:
                  'linear-gradient(108deg, #0475FC 0%, #0A2558 46%, #4E0D18 56%, #EB2B37 100%)',
              }}
            >
              {/* Subtle split speed streaks */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-35"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 22% 50%, rgba(255,255,255,0.45), transparent 50%), radial-gradient(circle at 78% 50%, rgba(255,255,255,0.35), transparent 50%)',
                }}
              />
              {/* Crisp White Badge Circle holding the Real Marcathinks Cat Helmet Logo */}
              <span className="relative z-10 flex h-[38px] w-[38px] sm:h-[56px] sm:w-[56px] lg:h-[68px] lg:w-[68px] items-center justify-center rounded-full bg-white p-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.45)] transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-110">
                <img
                  src="/images/logo-mark.png"
                  alt="Marcathinks Cat Helmet Mascot"
                  className="h-full w-full object-contain"
                />
              </span>
            </span>

            <span>WEBSITES</span>
          </span>
          <span className="mt-1 sm:mt-2 block">BUILT TO OUTTHINK THE MARKET</span>
        </h1>

        <p className="mx-auto mt-6 sm:mt-7 max-w-[760px] text-[15px] sm:text-[20px] lg:text-[24px] leading-[1.45] font-normal text-white/90">
          Strategy, custom websites, ready-to-launch templates, and growth marketing for
          ambitious brands built to dominate.
        </p>

        {/* Primary Hero CTA matching Yellow Panther pill spacing */}
        <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <TransitionLink to="/contact" className="yp-pill-btn !px-5 sm:!px-7 !text-xs sm:!text-sm">
            <span>SPEAK TO US</span>
            <ArrowRight className="h-4 w-4 yp-arrow" />
          </TransitionLink>
          <TransitionLink
            to="/store"
            className="yp-pill-btn !px-5 sm:!px-7 !text-xs sm:!text-sm !border-[#0475FC]/70 hover:!border-[#0475FC] hover:!bg-[#0475FC] hover:!text-white"
          >
            <span>TEMPLATE STORE</span>
            <ArrowRight className="h-4 w-4 yp-arrow" />
          </TransitionLink>
        </div>
      </div>

      {/* Full-Bleed Horizontal Splide Showcase Carousel */}
      <div className="relative mt-12 sm:mt-20 w-full overflow-hidden">
        <div ref={splideRef} className="splide" aria-label="Marcathinks Featured Projects and Templates">
          <div className="splide__track">
            <ul className="splide__list">
              {SHOWCASE_ITEMS.map((item) => (
                <li key={item.id} className="splide__slide">
                  <TransitionLink
                    to={item.linkTo}
                    className="group relative flex h-[410px] sm:h-[465px] w-full flex-col justify-between overflow-hidden rounded-[24px] border border-white/12 bg-[#0B0B0E] transition-colors duration-300 hover:border-white/35"
                  >
                    {/* Full-card Studio Device Visual */}
                    <div className="absolute inset-0">
                      <DeviceMockup
                        accent={item.accent}
                        image={item.image}
                        mockupType={item.mockupType}
                        uiTheme={item.uiTheme}
                      />
                    </div>

                    {/* Top Row: Monochrome Client Brand Mark (Left) + Domain URL (Right) */}
                    <div className="relative z-10 flex items-start justify-between p-5 sm:p-6">
                      <div className="flex items-center gap-2">
                        <span
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-black/55 backdrop-blur-md text-[10px] font-bold tracking-tighter text-white"
                        >
                          {item.uiTheme.brandMark.slice(0, 2)}
                        </span>
                        <span className="font-display text-[13px] font-bold tracking-[0.12em] uppercase text-white/95">
                          {item.uiTheme.brandMark}
                        </span>
                      </div>
                      <span className="text-[11px] font-light tracking-wide text-white/75">
                        {item.domain}
                      </span>
                    </div>

                    {/* Bottom Row: Category Pill + Bold Uppercase Client Name + Mini Arrow Pill */}
                    <div className="relative z-10 p-5 sm:p-6">
                      <div className="flex items-center gap-2 mb-2.5">
                        <span className="inline-flex items-center rounded-full border border-white/45 bg-black/50 px-3 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em] text-white backdrop-blur-sm">
                          {item.category}
                        </span>
                        {item.price && (
                          <span
                            className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white"
                            style={{
                              backgroundColor: item.accent === 'blue' ? '#0475FC' : '#EB2B37',
                            }}
                          >
                            ${item.price} KIT
                          </span>
                        )}
                      </div>

                      <div className="flex items-end justify-between gap-3">
                        <h2 className="font-display text-[28px] sm:text-[32px] leading-[0.95] font-bold uppercase text-white">
                          {item.title}
                        </h2>
                        <span className="flex h-7 w-11 shrink-0 items-center justify-center rounded-full border border-white/45 bg-black/40 text-white transition-all duration-200 group-hover:bg-white group-hover:text-black">
                          <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Centered Bottom Carousel CTA */}
      <div className="yp-container mt-12 sm:mt-14 text-center">
        <TransitionLink to="/portfolio" className="yp-pill-btn">
          <span>VIEW ALL CASE STUDIES</span>
          <ArrowRight className="h-4 w-4 yp-arrow" />
        </TransitionLink>
      </div>
    </section>
  );
};
