import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Plus } from 'lucide-react';
import { HOME_FAQS, PARTNER_LOGOS_ROW_1, PARTNER_LOGOS_ROW_2 } from '../../data/brandData';

gsap.registerPlugin(ScrollTrigger);

const PartnerBadge: React.FC<{ name: string; index: number }> = ({ name, index }) => {
  const variants = [
    'tracking-[0.22em] font-semibold text-xl sm:text-2xl',
    'font-display tracking-[0.08em] font-bold text-2xl sm:text-3xl italic',
    'tracking-[0.32em] font-light text-lg sm:text-xl',
    'font-display tracking-[0.14em] font-bold text-2xl sm:text-[28px]',
  ];
  const styleClass = variants[index % variants.length];
  const dotColor = index % 2 === 0 ? '#0475FC' : '#EB2B37';

  return (
    <div className="flex items-center gap-3.5 px-10 sm:px-14 py-4 text-[#0A0A0E]/80 transition-colors duration-200 hover:text-[#0A0A0E] select-none">
      <span
        className="h-2.5 w-2.5 rounded-full shrink-0"
        style={{ backgroundColor: dotColor }}
      />
      <span className={`uppercase whitespace-nowrap ${styleClass}`}>{name}</span>
    </div>
  );
};

export const PartnersAndFaq: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const faqRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !faqRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.faq-row-reveal', {
        y: 22,
        duration: 0.55,
        stagger: 0.05,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: faqRef.current,
          start: 'top 92%',
          once: true,
        },
      });
    }, faqRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* SECTION 5: WHO WE WORK WITH (2-Row Infinite Logo Marquee on Crisp White) */}
      <section className="relative bg-white text-[#0A0A0E] py-16 sm:py-24 overflow-hidden">
        <div className="yp-container mb-12 sm:mb-16">
          <h2 className="fluid-section-heading text-[#0A0A0E]">WHO WE WORK WITH</h2>
        </div>

        <div className="marquee-wrap relative space-y-6 sm:space-y-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-32 bg-gradient-to-r from-white to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-32 bg-gradient-to-l from-white to-transparent"
          />

          <div className="overflow-hidden">
            <div className="animate-marquee-left">
              {[0, 1].map((dup) => (
                <div key={dup} className="flex items-center shrink-0">
                  {PARTNER_LOGOS_ROW_1.map((brand, i) => (
                    <PartnerBadge key={`r1-${dup}-${brand}`} name={brand} index={i} />
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden">
            <div className="animate-marquee-right">
              {[0, 1].map((dup) => (
                <div key={dup} className="flex items-center shrink-0">
                  {PARTNER_LOGOS_ROW_2.map((brand, i) => (
                    <PartnerBadge key={`r2-${dup}-${brand}`} name={brand} index={i + 1} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: FAQs (Crisp Bordered Expandable Rows with Rotating + Icon) */}
      <section ref={faqRef} className="relative bg-white text-[#0A0A0E] py-16 sm:py-24">
        <div className="yp-container">
          <h2 className="font-display text-[48px] sm:text-[64px] lg:text-[78px] leading-none font-bold uppercase text-[#0A0A0E] mb-10 sm:mb-14">
            FAQs
          </h2>

          <div className="divide-y divide-[#D6DBE6] border-b border-[#D6DBE6]">
            {HOME_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              const accentColor = idx % 2 === 0 ? '#0475FC' : '#EB2B37';

              return (
                <div key={item.q} className="faq-row-reveal py-5 sm:py-7">
                  <button
                    type="button"
                    onClick={() => setOpenFaq((prev) => (prev === idx ? null : idx))}
                    aria-expanded={isOpen}
                    className="group flex w-full items-center justify-between gap-6 text-left cursor-pointer"
                  >
                    <span
                      className={`text-[18px] sm:text-[26px] lg:text-[32px] leading-snug font-light transition-colors duration-200 ${
                        isOpen
                          ? 'text-[#0A0A0E] font-normal'
                          : 'text-[#0A0A0E]/55 group-hover:text-[#0A0A0E]'
                      }`}
                    >
                      {item.q}
                    </span>
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]"
                      style={{
                        color: isOpen ? '#FFFFFF' : '#0A0A0E',
                        backgroundColor: isOpen ? accentColor : 'transparent',
                        transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                      }}
                    >
                      <Plus className="h-6 w-6 stroke-[1.8]" />
                    </span>
                  </button>

                  <div className="accordion-panel" data-open={isOpen}>
                    <div>
                      <p className="max-w-4xl pt-4 pb-2 text-[15px] sm:text-[18px] leading-[1.7] font-normal text-[#0A0A0E]/72">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
