import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import { SERVICES } from '../../data/brandData';
import { TransitionLink } from '../../context/TransitionContext';
import { Magnetic } from '../Magnetic';

gsap.registerPlugin(ScrollTrigger);

/**
 * Exact Yellow Panther Continuous Asymmetrical S-Curve Folder-Tab Silhouette!
 * Zero flat vertical seam — single smooth cubic-bezier stepped top contour drawn in SVG.
 */
const NotchedTabShell: React.FC<{
  isOpen: boolean;
  accentHex: string;
  header: React.ReactNode;
  children: React.ReactNode;
}> = ({ isOpen, accentHex, header, children }) => {
  const strokeColor = isOpen ? accentHex : '#CDD3E2';
  const fillColor = isOpen ? '#FFFFFF' : '#F6F7FB';

  return (
    <div
      className="relative w-full transition-shadow duration-300 rounded-[22px]"
      style={{
        boxShadow: isOpen
          ? `0 24px 60px -24px ${accentHex}38`
          : '0 4px 16px -8px rgba(10,12,28,0.06)',
      }}
    >
      {/* Top S-Curve Notched Silhouette Header (100% Unbroken Vector S-Curve!) */}
      <div className="relative h-[74px] sm:h-[84px] w-full">
        <svg
          viewBox="0 0 1200 84"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full overflow-visible"
        >
          {/* Filled stepped folder-tab top shape */}
          <path
            d="M 1,84 L 1,22 Q 1,1 22,1 L 468,1 C 516,1 524,36 574,36 L 1178,36 Q 1199,36 1199,57 L 1199,84 Z"
            fill={fillColor}
            className="transition-colors duration-300"
          />
          {/* Crisp unbroken S-curve border contour */}
          <path
            d="M 1,84 L 1,22 Q 1,1 22,1 L 468,1 C 516,1 524,36 574,36 L 1178,36 Q 1199,36 1199,57 L 1199,84"
            fill="none"
            stroke={strokeColor}
            strokeWidth={isOpen ? '2' : '1.4'}
            vectorEffect="non-scaling-stroke"
            className="transition-colors duration-300"
          />
        </svg>
        <div className="relative z-20 h-full w-full">{header}</div>
      </div>

      {/* Main Lower Card Body fused cleanly beneath the S-Curve Header */}
      <div
        className="relative z-10 -mt-[1px] rounded-b-[22px] border-x border-b transition-colors duration-300"
        style={{
          backgroundColor: fillColor,
          borderColor: strokeColor,
          borderWidth: isOpen ? '1.8px' : '1.2px',
          borderTopWidth: 0,
        }}
      >
        {children}
      </div>
    </div>
  );
};

export const ServicesAccordion: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(SERVICES[0].id);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.service-tab-row', {
        y: 30,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 92%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      ref={sectionRef}
      className="relative bg-white text-[#0A0A0E] py-16 sm:py-24 overflow-hidden"
    >
      <div className="yp-container space-y-5">
        {SERVICES.map((service) => {
          const isOpen = openId === service.id;
          const isBlue = service.accent === 'blue';
          const accentHex = isBlue ? '#0475FC' : '#EB2B37';

          return (
            <div key={service.id} className="service-tab-row group relative">
              <NotchedTabShell
                isOpen={isOpen}
                accentHex={accentHex}
                header={
                  <button
                    type="button"
                    onClick={() => toggle(service.id)}
                    aria-expanded={isOpen}
                    className="flex h-full w-full items-center justify-between bg-transparent px-6 sm:px-9 text-left cursor-pointer"
                  >
                    <span
                      className={`font-display text-[22px] sm:text-[32px] lg:text-[40px] leading-none font-bold uppercase tracking-wide transition-colors duration-200 -mt-1 ${
                        isOpen
                          ? 'text-[#0A0A0E]'
                          : 'text-[#0A0A0E]/55 group-hover:text-[#0A0A0E]'
                      }`}
                    >
                      {service.title}
                    </span>

                    <span
                      className="mt-7 sm:mt-8 flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full transition-all duration-250"
                      style={{
                        color: isOpen ? '#FFFFFF' : '#0A0A0E',
                        backgroundColor: isOpen ? accentHex : 'transparent',
                      }}
                    >
                      {isOpen ? (
                        <Minus className="h-5 w-5 stroke-[2.2]" />
                      ) : (
                        <Plus className="h-6 w-6 stroke-[2]" />
                      )}
                    </span>
                  </button>
                }
              >
                {/* Expandable 2-Column Content */}
                <div className="accordion-panel" data-open={isOpen}>
                  <div>
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 px-6 sm:px-9 pt-3 pb-8 sm:pb-10 items-center">
                      {/* Left Column: Description + Deliverables + CTA */}
                      <div className="lg:col-span-5 flex flex-col justify-between gap-7">
                        <div>
                          <p className="text-[16px] sm:text-[18px] leading-[1.6] font-normal text-[#0A0A0E]/80">
                            {service.shortDesc}
                          </p>
                          <div className="mt-5 flex flex-wrap gap-2">
                            {service.deliverables.slice(0, 3).map((d) => (
                              <span
                                key={d}
                                className="rounded-full border border-black/12 bg-[#F4F6FB] px-3 py-1 text-[11px] font-medium text-[#0A0A0E]/75"
                              >
                                {d}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div>
                          <Magnetic strength={0.2}>
                            <TransitionLink
                              to={service.ctaHref}
                              className="yp-pill-btn !py-3 !px-7"
                            >
                              <span>{service.ctaLabel}</span>
                              <ArrowRight className="h-4 w-4 yp-arrow" />
                            </TransitionLink>
                          </Magnetic>
                        </div>
                      </div>

                      {/* Right Column: High-Contrast Dark Bento Showcase Collage */}
                      <div className="lg:col-span-7">
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 rounded-[20px] border border-black/10 bg-[#0D0E12] p-2.5 shadow-[0_20px_45px_-18px_rgba(10,12,28,0.28)]">
                          {service.bentoCards.map((card, i) => {
                            const cardHex = card.accent === 'blue' ? '#0475FC' : '#EB2B37';
                            return (
                              <div
                                key={`${service.id}-${i}`}
                                style={{
                                  transitionDelay: isOpen ? `${i * 45}ms` : '0ms',
                                }}
                                className={`relative h-[108px] sm:h-[124px] overflow-hidden rounded-[12px] border border-white/10 bg-[#15161C] p-3 flex flex-col justify-between transition-all duration-400 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                                  isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
                                }`}
                              >
                                {card.image ? (
                                  <>
                                    <img
                                      src={card.image}
                                      alt={card.label}
                                      loading="lazy"
                                      className="absolute inset-0 h-full w-full object-cover opacity-55"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/25" />
                                  </>
                                ) : (
                                  <div
                                    aria-hidden="true"
                                    className="pointer-events-none absolute -right-5 -top-5 h-20 w-20 rounded-full blur-2xl opacity-45"
                                    style={{ backgroundColor: cardHex }}
                                  />
                                )}

                                <span
                                  className="relative z-10 inline-flex w-fit rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white"
                                  style={{ backgroundColor: `${cardHex}DD` }}
                                >
                                  {card.tag}
                                </span>

                                <div className="relative z-10">
                                  <div className="font-display text-[20px] sm:text-[22px] leading-none font-bold uppercase text-white">
                                    {card.metric}
                                  </div>
                                  <div className="mt-1 text-[10px] font-medium uppercase tracking-wider text-white/70 truncate">
                                    {card.label}
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {!isOpen && <div className="h-2" />}
              </NotchedTabShell>
            </div>
          );
        })}
      </div>
    </section>
  );
};
