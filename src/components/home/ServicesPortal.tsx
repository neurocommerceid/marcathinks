import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const ServicesPortal: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const leftPillRef = useRef<HTMLDivElement | null>(null);
  const rightPillRef = useRef<HTMLDivElement | null>(null);
  const portalFrameRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=850',
          scrub: 0.65,
          pin: true,
          anticipatePin: 1,
        },
      });

      if (portalFrameRef.current) {
        tl.fromTo(
          portalFrameRef.current,
          { scale: 0.88, borderRadius: '40px' },
          { scale: 1, borderRadius: '0px', duration: 0.45, ease: 'power2.out' },
          0
        );
      }

      if (titleRef.current) {
        tl.fromTo(
          titleRef.current,
          { scale: 0.86, yPercent: 8 },
          { scale: 1.14, yPercent: -8, duration: 1, ease: 'none' },
          0
        );
      }

      if (leftPillRef.current) {
        tl.fromTo(
          leftPillRef.current,
          { xPercent: 14, yPercent: 16, rotate: -4 },
          { xPercent: -26, yPercent: -10, rotate: 2, duration: 1, ease: 'none' },
          0.1
        );
      }

      if (rightPillRef.current) {
        tl.fromTo(
          rightPillRef.current,
          { xPercent: -14, yPercent: 20, rotate: 4 },
          { xPercent: 26, yPercent: -8, rotate: -2, duration: 1, ease: 'none' },
          0.1
        );
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-[100svh] min-h-[640px] max-h-[980px] w-full bg-black overflow-hidden"
    >
      {/* White Expanding Portal Container (exact Yellow Panther white contrast interlude) */}
      <div
        ref={portalFrameRef}
        className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-white text-[#141418]"
      >
        {/* Subtle Corner Brand Tags */}
        <div className="pointer-events-none absolute top-24 left-6 sm:left-12 flex items-center gap-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-black/45">
          <span className="h-2 w-2 rounded-full bg-[#0475FC]" />
          <span>STRATEGY • DESIGN • GROWTH</span>
        </div>
        <div className="pointer-events-none absolute top-24 right-6 sm:right-12 hidden sm:flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-black/45">
          <span>CUSTOM WEB &amp; TEMPLATES</span>
          <span className="h-2 w-2 rounded-full bg-[#EB2B37]" />
        </div>

        {/* Massive Condensed Dark Heading */}
        <h2
          ref={titleRef}
          className="relative z-10 px-4 text-center font-display text-[54px] sm:text-[132px] lg:text-[188px] xl:text-[220px] leading-[0.88] font-bold uppercase tracking-tight text-[#1A1A1D] select-none"
        >
          OUR SERVICES
        </h2>

        {/* Two Floating Ink-Brush Feline Capsule Artworks (Electric Blue Left & Crimson Red Right) */}
        <div className="pointer-events-none relative z-20 mt-8 sm:mt-12 flex w-full max-w-[1160px] items-center justify-between px-4 sm:px-14 gap-3 sm:gap-6">
          <div
            ref={leftPillRef}
            className="h-[74px] w-[146px] sm:h-[132px] sm:w-[270px] lg:h-[164px] lg:w-[340px] overflow-hidden rounded-full shadow-[0_24px_60px_rgba(4,117,252,0.3)] ring-2 ring-[#0475FC]/30"
          >
            <img
              src="/images/portal-pill-blue.jpg"
              alt="Marcathinks Electric Blue Creative Feline"
              className="h-full w-full object-cover object-center"
            />
          </div>

          <div
            ref={rightPillRef}
            className="h-[74px] w-[146px] sm:h-[132px] sm:w-[270px] lg:h-[164px] lg:w-[340px] overflow-hidden rounded-full shadow-[0_24px_60px_rgba(235,43,55,0.3)] ring-2 ring-[#EB2B37]/30"
          >
            <img
              src="/images/portal-pill-red.jpg"
              alt="Marcathinks Crimson Red Creative Feline"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>

        {/* Bottom Scroll Cue */}
        <div className="pointer-events-none absolute bottom-10 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-black/45">
          <span className="h-[1px] w-8 bg-black/25" />
          <span>FIVE CORE CAPABILITIES</span>
          <span className="h-[1px] w-8 bg-black/25" />
        </div>
      </div>
    </section>
  );
};
