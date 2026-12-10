import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { HOME_FAQS, PARTNER_LOGOS_ROW_1, PARTNER_LOGOS_ROW_2 } from '../../data/brandData';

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
    <div className="flex items-center gap-3.5 px-10 sm:px-14 py-4 text-white/85 transition-opacity duration-200 hover:text-white select-none">
      <span
        className="h-2.5 w-2.5 rounded-full shrink-0 opacity-85"
        style={{ backgroundColor: dotColor }}
      />
      <span className={`uppercase whitespace-nowrap ${styleClass}`}>{name}</span>
    </div>
  );
};

export const PartnersAndFaq: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* SECTION 5: WHO WE WORK WITH (2-Row Infinite Logo Marquee) */}
      <section className="relative bg-black py-16 sm:py-24 overflow-hidden">
        <div className="yp-container mb-12 sm:mb-16">
          <h2 className="fluid-section-heading text-white">WHO WE WORK WITH</h2>
        </div>

        <div className="marquee-wrap relative space-y-6 sm:space-y-8">
          {/* Edge fades */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-32 bg-gradient-to-r from-black to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-32 bg-gradient-to-l from-black to-transparent"
          />

          {/* Row 1: Scrolls Left */}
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

          {/* Row 2: Scrolls Right */}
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

      {/* SECTION 6: FAQs (Exact Yellow Panther #5E5E5E Bordered Expandable Rows) */}
      <section className="relative bg-black py-16 sm:py-24">
        <div className="yp-container">
          <h2 className="font-display text-[48px] sm:text-[64px] lg:text-[78px] leading-none font-bold uppercase text-white mb-10 sm:mb-14">
            FAQs
          </h2>

          <div className="divide-y divide-[#5E5E5E]/75 border-b border-[#5E5E5E]/75">
            {HOME_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              const accentColor = idx % 2 === 0 ? '#0475FC' : '#EB2B37';

              return (
                <div key={item.q} className="py-5 sm:py-7">
                  <button
                    type="button"
                    onClick={() => setOpenFaq((prev) => (prev === idx ? null : idx))}
                    aria-expanded={isOpen}
                    className="group flex w-full items-center justify-between gap-6 text-left cursor-pointer"
                  >
                    <span
                      className={`text-[18px] sm:text-[26px] lg:text-[32px] leading-snug font-light transition-colors duration-200 ${
                        isOpen ? 'text-white' : 'text-white/60 group-hover:text-white'
                      }`}
                    >
                      {item.q}
                    </span>
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-200"
                      style={{ color: isOpen ? accentColor : 'rgba(255,255,255,0.7)' }}
                    >
                      {isOpen ? (
                        <Minus className="h-6 w-6 stroke-[1.75]" />
                      ) : (
                        <Plus className="h-6 w-6 stroke-[1.75]" />
                      )}
                    </span>
                  </button>

                  <div className="accordion-panel" data-open={isOpen}>
                    <div>
                      <p className="max-w-4xl pt-4 pb-2 text-[15px] sm:text-[18px] leading-[1.7] font-light text-white/75">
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
