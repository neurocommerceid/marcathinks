import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import { SHOWCASE_ITEMS } from '../../data/brandData';
import { TransitionLink } from '../../context/TransitionContext';
import { DeviceMockup } from '../DeviceMockup';
import { Magnetic } from '../Magnetic';

export const HeroShowcase: React.FC = () => {
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !heroRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.fromTo(
        '.hero-reveal-word',
        { yPercent: 115, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.85, stagger: 0.08 }
      )
        .fromTo(
          '.hero-pill-pop',
          { scale: 0.72, opacity: 0, rotate: -6 },
          { scale: 1, opacity: 1, rotate: 0, duration: 0.75, ease: 'back.out(1.6)' },
          '-=0.55'
        )
        .fromTo(
          '.hero-fade-up',
          { y: 26, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.1 },
          '-=0.45'
        )
        .fromTo(
          '.hero-carousel-wrap',
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.85, ease: 'power3.out' },
          '-=0.45'
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative bg-white text-[#0A0A0E] pt-32 sm:pt-40 lg:pt-44 pb-16 sm:pb-24 overflow-hidden"
    >
      {/* Soft Bright Dual Watercolor Aura (Electric Blue Left + Crimson Red Right) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-[10%] h-[380px] w-[380px] rounded-full bg-[#0475FC]/12 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-[10%] h-[380px] w-[380px] rounded-full bg-[#EB2B37]/11 blur-[120px]"
      />

      {/* Centered Hero Copy Block */}
      <div className="yp-container relative z-10 text-center">
        <h1 className="fluid-heading mx-auto max-w-[1240px] text-[#0A0A0E]">
          <span className="inline-flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-5 gap-y-2">
            <span className="inline-block overflow-hidden py-1">
              <span className="hero-reveal-word inline-block">BRANDING</span>
            </span>

            {/* Signature Inline Rounded Mascot Pill */}
            <span
              className="hero-pill-pop animate-float-pill group relative inline-flex h-[48px] w-[112px] sm:h-[68px] sm:w-[162px] lg:h-[84px] lg:w-[202px] items-center justify-center overflow-hidden rounded-full align-middle shadow-[0_14px_38px_-6px_rgba(4,117,252,0.38)] ring-2 ring-black/8"
              style={{
                background:
                  'linear-gradient(108deg, #0475FC 0%, #1B3B82 46%, #8C1928 56%, #EB2B37 100%)',
              }}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-40"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 22% 50%, rgba(255,255,255,0.6), transparent 52%), radial-gradient(circle at 78% 50%, rgba(255,255,255,0.45), transparent 52%)',
                }}
              />
              <span className="relative z-10 flex h-[38px] w-[38px] sm:h-[56px] sm:w-[56px] lg:h-[68px] lg:w-[68px] items-center justify-center rounded-full bg-white p-1.5 shadow-[0_8px_22px_rgba(0,0,0,0.28)] transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-112 group-hover:rotate-6">
                <img
                  src="/images/logo-mark.png"
                  alt="Marcathinks Cat Helmet Mascot"
                  className="h-full w-full object-contain"
                />
              </span>
            </span>

            <span className="inline-block overflow-hidden py-1">
              <span className="hero-reveal-word inline-block">WEBSITES</span>
            </span>
          </span>

          <span className="mt-1 sm:mt-1.5 block overflow-hidden py-1">
            <span className="hero-reveal-word inline-block">BUILT TO OUTTHINK THE MARKET</span>
          </span>
        </h1>

        <p className="hero-fade-up mx-auto mt-5 sm:mt-7 max-w-[760px] text-[15px] sm:text-[20px] lg:text-[24px] leading-[1.45] font-normal text-[#0A0A0E]/75">
          Strategy, custom websites, ready-to-launch templates, and growth marketing for
          ambitious brands built to dominate.
        </p>

        {/* Magnetic Pill CTAs */}
        <div className="hero-fade-up mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <Magnetic strength={0.22}>
            <TransitionLink
              to="/contact"
              className="yp-pill-btn !px-6 sm:!px-8 !text-xs sm:!text-sm"
            >
              <span>SPEAK TO US</span>
              <ArrowRight className="h-4 w-4 yp-arrow" />
            </TransitionLink>
          </Magnetic>
          <Magnetic strength={0.22}>
            <TransitionLink
              to="/store"
              className="yp-pill-btn !px-6 sm:!px-8 !text-xs sm:!text-sm !border-[#0475FC] !bg-[#0475FC] !text-white hover:!bg-[#0A0A0E] hover:!border-[#0A0A0E]"
            >
              <span>TEMPLATE STORE</span>
              <ArrowRight className="h-4 w-4 yp-arrow" />
            </TransitionLink>
          </Magnetic>
        </div>
      </div>

      {/* Continuous Silky Gliding Showcase Strip (Pause on Hover, 60fps GPU Marquee) */}
      <div className="hero-carousel-wrap showcase-glide-wrap relative mt-14 sm:mt-20 w-full overflow-hidden py-3">
        {/* Crisp White Left & Right Edge Fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-8 sm:w-20 bg-gradient-to-r from-white to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-8 sm:w-20 bg-gradient-to-l from-white to-transparent"
        />

        <div className="animate-showcase-glide">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 gap-4 sm:gap-5 pr-4 sm:pr-5">
              {SHOWCASE_ITEMS.map((item) => (
                <TransitionLink
                  key={`${dup}-${item.id}`}
                  to={item.linkTo}
                  className="group relative flex h-[400px] sm:h-[460px] w-[300px] sm:w-[350px] lg:w-[375px] shrink-0 flex-col justify-between overflow-hidden rounded-[26px] border border-black/10 bg-[#0B0B0E] shadow-[0_24px_55px_-22px_rgba(10,12,28,0.28)] transition-all duration-350 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-2 hover:shadow-[0_32px_68px_-18px_rgba(4,117,252,0.28)]"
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

                  {/* Top Row: Brand Mark + Domain */}
                  <div className="relative z-10 flex items-start justify-between p-5 sm:p-6">
                    <div className="flex items-center gap-2">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-black/55 backdrop-blur-md text-[10px] font-bold tracking-tighter text-white">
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

                  {/* Bottom Row: Category Pill + Title + Mini Arrow */}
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
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Centered Bottom Carousel CTA */}
      <div className="yp-container mt-10 sm:mt-14 text-center">
        <Magnetic strength={0.2}>
          <TransitionLink to="/portfolio" className="yp-pill-btn">
            <span>VIEW ALL CASE STUDIES</span>
            <ArrowRight className="h-4 w-4 yp-arrow" />
          </TransitionLink>
        </Magnetic>
      </div>
    </section>
  );
};
