import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Exact Yellow Panther SVG `evenodd` Cutout Portal Zoom Animation —
 * Inverted for Bright White Canvas:
 * Bright White (#FFFFFF) foreground SVG mask with a rounded window zooms (`scale: 1 -> 9.5`)
 * smoothly on scroll via GSAP ScrollTrigger, flying straight into a high-contrast Obsidian Dark
 * `OUR SERVICES` universe where twin Electric Blue & Crimson Red ink-brush feline pills glide outward.
 */
export const ServicesPortal: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const maskSvgRef = useRef<SVGSVGElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const leftPillRef = useRef<HTMLDivElement | null>(null);
  const rightPillRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=1350',
          scrub: 0.65,
          pin: true,
          anticipatePin: 1,
        },
      });

      // 1. Scale the white SVG evenodd cutout window so camera flies right through the portal
      if (maskSvgRef.current) {
        tl.fromTo(
          maskSvgRef.current,
          { scale: 1, opacity: 1 },
          { scale: 9.5, opacity: 0, duration: 0.62, ease: 'power2.inOut' },
          0
        );
      }

      // 2. Massive OUR SERVICES typography zooms forward smoothly
      if (titleRef.current) {
        tl.fromTo(
          titleRef.current,
          { scale: 0.62, yPercent: 10, opacity: 0.85 },
          { scale: 1.15, yPercent: -6, opacity: 1, duration: 1, ease: 'none' },
          0
        );
      }

      // 3. Left Blue & Right Red feline pills glide dynamically outward
      if (leftPillRef.current) {
        tl.fromTo(
          leftPillRef.current,
          { xPercent: 26, yPercent: 22, rotate: -6, scale: 0.86 },
          { xPercent: -30, yPercent: -12, rotate: 3, scale: 1.04, duration: 1, ease: 'none' },
          0.08
        );
      }

      if (rightPillRef.current) {
        tl.fromTo(
          rightPillRef.current,
          { xPercent: -26, yPercent: 26, rotate: 6, scale: 0.86 },
          { xPercent: 30, yPercent: -10, rotate: -3, scale: 1.04, duration: 1, ease: 'none' },
          0.08
        );
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-[620px] lg:h-[100svh] lg:min-h-[680px] lg:max-h-[980px] w-full bg-[#07070B] overflow-hidden"
    >
      {/* Inner High-Contrast Obsidian Dark Stage */}
      <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#07070B] text-white">
        {/* Subtle Electric Blue & Crimson Ambient Depth inside dark stage */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-1/4 h-[340px] w-[340px] rounded-full bg-[#0475FC]/24 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 bottom-1/4 h-[340px] w-[340px] rounded-full bg-[#EB2B37]/24 blur-[120px]"
        />

        {/* Corner Labels */}
        <div className="pointer-events-none absolute top-24 left-6 sm:left-12 z-10 flex items-center gap-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-white/55">
          <span className="h-2 w-2 rounded-full bg-[#0475FC]" />
          <span>STRATEGY • DESIGN • GROWTH</span>
        </div>
        <div className="pointer-events-none absolute top-24 right-6 sm:right-12 z-10 hidden sm:flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/55">
          <span>CUSTOM WEB &amp; TEMPLATES</span>
          <span className="h-2 w-2 rounded-full bg-[#EB2B37]" />
        </div>

        {/* Massive Condensed White Heading */}
        <h2
          ref={titleRef}
          className="relative z-10 px-4 text-center font-display text-[58px] sm:text-[132px] lg:text-[188px] xl:text-[225px] leading-[0.86] font-bold uppercase tracking-tight text-white select-none"
        >
          OUR SERVICES
        </h2>

        {/* Twin Floating Ink-Brush Feline Capsule Artworks */}
        <div className="pointer-events-none relative z-20 mt-8 sm:mt-12 flex w-full max-w-[1160px] items-center justify-between px-4 sm:px-14 gap-3 sm:gap-6">
          <div
            ref={leftPillRef}
            className="h-[76px] w-[150px] sm:h-[132px] sm:w-[270px] lg:h-[164px] lg:w-[340px] overflow-hidden rounded-full shadow-[0_24px_65px_rgba(4,117,252,0.45)] ring-2 ring-[#0475FC]/55"
          >
            <img
              src="/images/portal-pill-blue.jpg"
              alt="Marcathinks Electric Blue Creative Feline"
              className="h-full w-full object-cover object-center"
            />
          </div>

          <div
            ref={rightPillRef}
            className="h-[76px] w-[150px] sm:h-[132px] sm:w-[270px] lg:h-[164px] lg:w-[340px] overflow-hidden rounded-full shadow-[0_24px_65px_rgba(235,43,55,0.45)] ring-2 ring-[#EB2B37]/55"
          >
            <img
              src="/images/portal-pill-red.jpg"
              alt="Marcathinks Crimson Red Creative Feline"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-10 z-10 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-white/50">
          <span className="h-[1px] w-8 bg-white/30" />
          <span>FIVE CORE CAPABILITIES</span>
          <span className="h-[1px] w-8 bg-white/30" />
        </div>
      </div>

      {/* Desktop Signature White SVG `evenodd` Cutout Portal Overlay (scales 1 -> 9.5 on scroll!) */}
      <svg
        ref={maskSvgRef}
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-0 z-30 h-full w-full origin-center will-change-transform"
      >
        <path
          fill="#FFFFFF"
          fillRule="evenodd"
          d="M 0,0 H 1440 V 900 H 0 Z M 370,210 H 1070 A 70,70 0 0 1 1140,280 V 620 A 70,70 0 0 1 1070,690 H 370 A 70,70 0 0 1 300,620 V 280 A 70,70 0 0 1 370,210 Z"
        />
      </svg>
    </section>
  );
};
