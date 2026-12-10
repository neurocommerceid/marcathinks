import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { TransitionLink } from '../../context/TransitionContext';

gsap.registerPlugin(ScrollTrigger);

function formatZoneTime(timeZone: string) {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return '--:--';
  }
}

export const AtmosphericCtaAndStandards: React.FC = () => {
  const [times, setTimes] = useState({
    jakarta: formatZoneTime('Asia/Jakarta'),
    london: formatZoneTime('Europe/London'),
  });
  const [cursorVisible, setCursorVisible] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const blobBlueRef = useRef<HTMLDivElement | null>(null);
  const blobRedRef = useRef<HTMLDivElement | null>(null);
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const standardsRef = useRef<HTMLElement | null>(null);

  const quickCursorX = useRef<gsap.QuickToFunc | null>(null);
  const quickCursorY = useRef<gsap.QuickToFunc | null>(null);
  const quickBlueX = useRef<gsap.QuickToFunc | null>(null);
  const quickBlueY = useRef<gsap.QuickToFunc | null>(null);
  const quickRedX = useRef<gsap.QuickToFunc | null>(null);
  const quickRedY = useRef<gsap.QuickToFunc | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimes({
        jakarta: formatZoneTime('Asia/Jakarta'),
        london: formatZoneTime('Europe/London'),
      });
    }, 15000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (cursorRef.current) {
        quickCursorX.current = gsap.quickTo(cursorRef.current, 'x', {
          duration: 0.35,
          ease: 'power3.out',
        });
        quickCursorY.current = gsap.quickTo(cursorRef.current, 'y', {
          duration: 0.35,
          ease: 'power3.out',
        });
      }
      if (blobBlueRef.current) {
        quickBlueX.current = gsap.quickTo(blobBlueRef.current, 'x', { duration: 1.1, ease: 'power2.out' });
        quickBlueY.current = gsap.quickTo(blobBlueRef.current, 'y', { duration: 1.1, ease: 'power2.out' });
      }
      if (blobRedRef.current) {
        quickRedX.current = gsap.quickTo(blobRedRef.current, 'x', { duration: 1.1, ease: 'power2.out' });
        quickRedY.current = gsap.quickTo(blobRedRef.current, 'y', { duration: 1.1, ease: 'power2.out' });
      }

      if (standardsRef.current) {
        gsap.from('.standard-pop', {
          y: 24,
          scale: 0.95,
          duration: 0.6,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: standardsRef.current,
            start: 'top 94%',
            once: true,
          },
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    const nx = relX / rect.width - 0.5;
    const ny = relY / rect.height - 0.5;

    quickCursorX.current?.(relX - 54);
    quickCursorY.current?.(relY - 54);
    quickBlueX.current?.(nx * 55);
    quickBlueY.current?.(ny * 35);
    quickRedX.current?.(-nx * 55);
    quickRedY.current?.(-ny * 35);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setCursorVisible(true)}
      onMouseLeave={() => setCursorVisible(false)}
      className="relative overflow-hidden bg-[#F7F9FE] text-[#0A0A0E]"
    >
      {/* Yellow Panther Signature Spring Custom Cursor Follower (Desktop Hover) */}
      <div
        ref={cursorRef}
        aria-hidden="true"
        className={`pointer-events-none hidden lg:flex fixed lg:absolute left-0 top-0 z-30 h-[108px] w-[108px] flex-col items-center justify-center rounded-full bg-[#0A0A0E] text-white shadow-[0_18px_40px_rgba(4,117,252,0.35)] ring-2 ring-white/80 transition-opacity duration-200 ${
          cursorVisible ? 'opacity-95' : 'opacity-0'
        }`}
      >
        <ArrowUpRight className="h-5 w-5 text-[#0475FC]" />
        <span className="mt-0.5 font-display text-[11px] font-bold tracking-[0.14em] uppercase">
          LET&apos;S TALK
        </span>
      </div>

      {/* Bright Luminous Morphing Electric Blue & Crimson Red Aurora Blobs + Grain */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          ref={blobBlueRef}
          className="animate-blob-blue absolute left-[4%] top-[6%] h-[460px] w-[520px] sm:h-[620px] sm:w-[700px] rounded-full blur-[120px] opacity-38"
          style={{
            background: 'radial-gradient(circle, #0475FC 0%, #58A8FF 45%, transparent 76%)',
          }}
        />
        <div
          ref={blobRedRef}
          className="animate-blob-red absolute right-[4%] top-[12%] h-[460px] w-[520px] sm:h-[620px] sm:w-[700px] rounded-full blur-[120px] opacity-34"
          style={{
            background: 'radial-gradient(circle, #EB2B37 0%, #FF7882 45%, transparent 76%)',
          }}
        />
        <div className="absolute inset-0 opacity-[0.16] noise-overlay mix-blend-multiply" />
        {/* Smooth Bright White Top & Bottom Fades */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white to-transparent" />
      </div>

      {/* SECTION 7: ATMOSPHERIC CTA ("LET'S MAKE YOUR MARK" + Live Timezones + Rotating Stamp) */}
      <section className="relative z-10 pt-24 sm:pt-32 pb-16 sm:pb-24">
        <div className="yp-container text-center">
          <p className="text-[16px] sm:text-[22px] font-medium text-[#0A0A0E]/75">
            On the prowl for a sharper brand or high-converting website?
          </p>

          <TransitionLink
            to="/contact"
            className="group mt-5 inline-block focus:outline-none"
          >
            <h2 className="font-display text-[56px] sm:text-[96px] lg:text-[134px] 2xl:text-[156px] leading-[0.94] font-bold uppercase tracking-tight text-[#0A0A0E] transition-transform duration-350 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.025]">
              LET&apos;S MAKE YOUR MARK
            </h2>
          </TransitionLink>
        </div>

        {/* Full-Width Divider & Frosted Light Live Timezone Pills */}
        <div className="mt-10 sm:mt-14 border-t border-black/15 pt-8">
          <div className="yp-container flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-black/15 bg-white/80 backdrop-blur-md px-6 py-2.5 text-sm font-medium tracking-wide text-[#0A0A0E] shadow-sm">
              <span className="h-2.5 w-2.5 rounded-full bg-[#0475FC] animate-pulse" />
              <span className="font-bold">JAKARTA:</span>
              <span>{times.jakarta}</span>
            </div>

            {/* Rotating Circular Contact Stamp */}
            <TransitionLink
              to="/contact"
              aria-label="Click to contact Marcathinks"
              className="group relative flex h-28 w-28 sm:h-32 sm:w-32 items-center justify-center rounded-full border border-black/15 bg-white/88 backdrop-blur-md shadow-[0_14px_35px_rgba(10,12,28,0.12)] transition-transform duration-300 hover:scale-108"
            >
              <svg
                viewBox="0 0 120 120"
                className="h-full w-full p-1.5 animate-spin-slow"
                aria-hidden="true"
              >
                <defs>
                  <path
                    id="stampCirclePath"
                    d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                  />
                </defs>
                <text
                  fill="#0A0A0E"
                  fontSize="9.5"
                  fontWeight="700"
                  letterSpacing="2.4"
                >
                  <textPath href="#stampCirclePath">
                    CLICK TO CONTACT US • MARCATHINKS •
                  </textPath>
                </text>
              </svg>
              <span className="absolute flex h-10 w-10 items-center justify-center rounded-full bg-[#0A0A0E] text-white transition-colors duration-200 group-hover:bg-[#0475FC]">
                <ArrowUpRight className="h-5 w-5 stroke-[2.2]" />
              </span>
            </TransitionLink>

            <div className="inline-flex items-center gap-2.5 rounded-full border border-black/15 bg-white/80 backdrop-blur-md px-6 py-2.5 text-sm font-medium tracking-wide text-[#0A0A0E] shadow-sm">
              <span className="h-2.5 w-2.5 rounded-full bg-[#EB2B37] animate-pulse" />
              <span className="font-bold">LONDON:</span>
              <span>{times.london}</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: BUILT TO MEET THE HIGHEST STANDARDS */}
      <section ref={standardsRef} className="relative z-10 py-16 sm:py-24">
        <div className="yp-container text-center">
          <h2 className="font-display text-[28px] sm:text-[42px] lg:text-[56px] leading-tight font-bold uppercase tracking-tight text-[#0A0A0E]">
            BUILT TO MEET THE HIGHEST STANDARDS
          </h2>

          {/* Row 1: 3 Crisp Circular Seals */}
          <div className="mt-10 sm:mt-12 flex flex-wrap items-center justify-center gap-6 sm:gap-10">
            {[
              { top: 'VERIFIED', main: '99+', sub: 'LIGHTHOUSE', bottom: 'PERFORMANCE' },
              { top: 'DEPLOYED', main: 'EDGE', sub: 'CLOUDFLARE', bottom: 'GLOBAL CDN' },
              { top: 'STUDIO', main: 'CRO', sub: 'CONVERSION', bottom: 'ENGINEERED' },
            ].map((seal, idx) => (
              <div
                key={seal.sub}
                className="standard-pop flex h-[112px] w-[112px] sm:h-[126px] sm:w-[126px] flex-col items-center justify-center rounded-full border-2 border-[#0A0A0E] bg-white/92 backdrop-blur-sm p-2 text-center shadow-[0_14px_34px_-10px_rgba(10,12,28,0.14)] transition-transform duration-250 hover:scale-108"
                style={{
                  borderColor: idx === 1 ? '#0475FC' : idx === 2 ? '#EB2B37' : '#0A0A0E',
                }}
              >
                <span className="text-[8px] font-bold tracking-[0.2em] uppercase text-[#0A0A0E]/60">
                  {seal.top}
                </span>
                <span className="mt-0.5 font-display text-[24px] sm:text-[28px] leading-none font-bold text-[#0A0A0E]">
                  {seal.main}
                </span>
                <span className="mt-0.5 text-[8.5px] font-bold tracking-[0.14em] uppercase text-[#0A0A0E]/85">
                  {seal.sub}
                </span>
                <span className="text-[7px] tracking-[0.16em] uppercase text-[#0A0A0E]/55">
                  {seal.bottom}
                </span>
              </div>
            ))}
          </div>

          <div className="mx-auto my-10 sm:my-12 h-[1px] w-full max-w-[460px] bg-black/15" />

          {/* Row 2: 6 Platform & Engineering Partner Cards */}
          <div className="mx-auto grid max-w-[900px] grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 items-center">
            {[
              { name: 'Cloudflare', role: 'Workers Edge' },
              { name: 'GitHub', role: 'CI/CD Pipeline' },
              { name: 'Meta Ads', role: 'Growth Partner' },
              { name: 'Google Ads', role: 'Certified Pro' },
              { name: 'Shopify', role: 'Commerce Stack' },
              { name: 'Stripe', role: 'Checkout Ready' },
            ].map((badge, i) => (
              <div
                key={badge.name}
                className="standard-pop flex flex-col items-center justify-center rounded-2xl border border-black/10 bg-white/90 px-3 py-4 backdrop-blur-sm shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-black/30"
              >
                <span
                  className="mb-1.5 h-1.5 w-6 rounded-full"
                  style={{ backgroundColor: i % 2 === 0 ? '#0475FC' : '#EB2B37' }}
                />
                <span className="font-display text-base font-bold uppercase tracking-wider text-[#0A0A0E]">
                  {badge.name}
                </span>
                <span className="mt-0.5 text-[10px] uppercase tracking-wider text-[#0A0A0E]/55">
                  {badge.role}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
