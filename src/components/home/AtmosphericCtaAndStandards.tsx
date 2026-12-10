import React, { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { TransitionLink } from '../../context/TransitionContext';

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
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimes({
        jakarta: formatZoneTime('Asia/Jakarta'),
        london: formatZoneTime('Europe/London'),
      });
    }, 15000);
    return () => window.clearInterval(timer);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setOffset({ x: nx * 28, y: ny * 20 });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden bg-black"
    >
      {/* Shared Atmospheric Animated Dual-Blob Glow (Electric Blue Left + Crimson Red Right) + Film Grain */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="animate-blob-blue absolute left-[8%] top-[10%] h-[420px] w-[480px] sm:h-[580px] sm:w-[680px] rounded-full blur-[130px] opacity-55"
          style={{
            background: 'radial-gradient(circle, #0475FC 0%, #032E6B 55%, transparent 78%)',
            transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
          }}
        />
        <div
          className="animate-blob-red absolute right-[6%] top-[16%] h-[420px] w-[480px] sm:h-[580px] sm:w-[680px] rounded-full blur-[130px] opacity-55"
          style={{
            background: 'radial-gradient(circle, #EB2B37 0%, #5B0C14 55%, transparent 78%)',
            transform: `translate3d(${-offset.x}px, ${-offset.y}px, 0)`,
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.22] noise-overlay mix-blend-overlay"
        />
        {/* Clean vertical fades into #000 top and bottom */}
        <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-black to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black to-transparent" />
      </div>

      {/* SECTION 7: ATMOSPHERIC CTA ("LET'S MAKE YOUR MARK" + Live Timezones + Rotating Stamp) */}
      <section className="relative z-10 pt-24 sm:pt-32 pb-16 sm:pb-24">
        <div className="yp-container text-center">
          <p className="text-[16px] sm:text-[22px] font-normal text-white/90">
            On the prowl for a sharper brand or high-converting website?
          </p>

          <TransitionLink
            to="/contact"
            className="group mt-5 inline-block focus:outline-none"
          >
            <h2 className="font-display text-[56px] sm:text-[96px] lg:text-[134px] 2xl:text-[154px] leading-[0.95] font-bold uppercase tracking-tight text-white transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.02]">
              LET&apos;S MAKE YOUR MARK
            </h2>
          </TransitionLink>
        </div>

        {/* Full-Width Divider & Live Timezone Pills (exact Yellow Panther INDIA / UK pill layout) */}
        <div className="mt-10 sm:mt-14 border-t border-white/25 pt-8">
          <div className="yp-container flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/45 bg-black/35 backdrop-blur-md px-6 py-2.5 text-sm font-medium tracking-wide text-white">
              <span className="h-2 w-2 rounded-full bg-[#0475FC] animate-pulse" />
              <span className="font-bold">JAKARTA:</span>
              <span>{times.jakarta}</span>
            </div>

            {/* Rotating Circular Stamp Contact CTA */}
            <TransitionLink
              to="/contact"
              aria-label="Click to contact Marcathinks"
              className="group relative flex h-28 w-28 sm:h-32 sm:w-32 items-center justify-center rounded-full border border-white/25 bg-black/45 backdrop-blur-md transition-transform duration-300 hover:scale-105"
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
                  fill="#FFFFFF"
                  fontSize="9.5"
                  fontWeight="600"
                  letterSpacing="2.4"
                >
                  <textPath href="#stampCirclePath">
                    CLICK TO CONTACT US • MARCATHINKS •
                  </textPath>
                </text>
              </svg>
              <span className="absolute flex h-10 w-10 items-center justify-center rounded-full bg-white text-black transition-colors duration-200 group-hover:bg-[#0475FC] group-hover:text-white">
                <ArrowUpRight className="h-5 w-5 stroke-[2.2]" />
              </span>
            </TransitionLink>

            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/45 bg-black/35 backdrop-blur-md px-6 py-2.5 text-sm font-medium tracking-wide text-white">
              <span className="h-2 w-2 rounded-full bg-[#EB2B37] animate-pulse" />
              <span className="font-bold">LONDON:</span>
              <span>{times.london}</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: BUILT TO MEET THE HIGHEST STANDARDS (Exact Yellow Panther 2-Row Badge Architecture) */}
      <section className="relative z-10 py-16 sm:py-24">
        <div className="yp-container text-center">
          <h2 className="font-display text-[28px] sm:text-[42px] lg:text-[56px] leading-tight font-bold uppercase tracking-tight text-white">
            BUILT TO MEET THE HIGHEST STANDARDS
          </h2>

          {/* Row 1: 3 Monochrome Circular Seals */}
          <div className="mt-10 sm:mt-12 flex flex-wrap items-center justify-center gap-6 sm:gap-10">
            {[
              { top: 'VERIFIED', main: '99+', sub: 'LIGHTHOUSE', bottom: 'PERFORMANCE' },
              { top: 'DEPLOYED', main: 'EDGE', sub: 'CLOUDFLARE', bottom: 'GLOBAL CDN' },
              { top: 'STUDIO', main: 'CRO', sub: 'CONVERSION', bottom: 'ENGINEERED' },
            ].map((seal, idx) => (
              <div
                key={seal.sub}
                className="flex h-[108px] w-[108px] sm:h-[124px] sm:w-[124px] flex-col items-center justify-center rounded-full border-2 border-white/80 bg-black/55 backdrop-blur-sm p-2 text-center shadow-lg transition-transform duration-250 hover:scale-105"
                style={{
                  boxShadow:
                    idx === 1
                      ? '0 0 30px rgba(4,117,252,0.22)'
                      : idx === 2
                        ? '0 0 30px rgba(235,43,55,0.22)'
                        : undefined,
                }}
              >
                <span className="text-[8px] font-bold tracking-[0.2em] uppercase text-white/75">
                  {seal.top}
                </span>
                <span className="mt-0.5 font-display text-[24px] sm:text-[28px] leading-none font-bold text-white">
                  {seal.main}
                </span>
                <span className="mt-0.5 text-[8.5px] font-semibold tracking-[0.14em] uppercase text-white/90">
                  {seal.sub}
                </span>
                <span className="text-[7px] tracking-[0.16em] uppercase text-white/60">
                  {seal.bottom}
                </span>
              </div>
            ))}
          </div>

          {/* Thin Horizontal Divider */}
          <div className="mx-auto my-10 sm:my-12 h-[1px] w-full max-w-[460px] bg-white/30" />

          {/* Row 2: 6 Platform & Engineering Partner Badges */}
          <div className="mx-auto grid max-w-[880px] grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 items-center">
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
                className="flex flex-col items-center justify-center rounded-xl border border-white/20 bg-black/55 px-3 py-4 backdrop-blur-sm transition-colors duration-200 hover:border-white/50"
              >
                <span
                  className="mb-1.5 h-1.5 w-6 rounded-full"
                  style={{ backgroundColor: i % 2 === 0 ? '#0475FC' : '#EB2B37' }}
                />
                <span className="font-display text-base font-bold uppercase tracking-wider text-white">
                  {badge.name}
                </span>
                <span className="mt-0.5 text-[10px] uppercase tracking-wider text-white/60">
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
