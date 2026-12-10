import React, { useState } from 'react';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import { SERVICES } from '../../data/brandData';
import { TransitionLink } from '../../context/TransitionContext';

export const ServicesAccordion: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(SERVICES[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="relative bg-black py-16 sm:py-24">
      <div className="yp-container space-y-5">
        {SERVICES.map((service) => {
          const isOpen = openId === service.id;
          const isBlue = service.accent === 'blue';
          const accentHex = isBlue ? '#0475FC' : '#EB2B37';

          return (
            <div key={service.id} className="group relative">
              {/* Signature Yellow Panther Asymmetrical Stepped Folder-Tab Card */}
              <div className="relative">
                {/* Top Stepped Notch Bar (Desktop/Tablet) */}
                <div className="relative flex items-end">
                  {/* Left Elevated Folder Tab */}
                  <button
                    type="button"
                    onClick={() => toggle(service.id)}
                    aria-expanded={isOpen}
                    className="relative z-10 flex w-[68%] sm:w-[48%] lg:w-[44%] items-center justify-between rounded-tl-[20px] rounded-tr-[24px] border-l border-t border-r bg-[#050507] px-6 sm:px-9 pt-6 pb-4 text-left transition-colors duration-250 cursor-pointer"
                    style={{
                      borderColor: isOpen ? accentHex : '#38383E',
                      borderBottomColor: 'transparent',
                    }}
                  >
                    <span
                      className={`font-display text-[22px] sm:text-[32px] lg:text-[40px] leading-none font-semibold uppercase tracking-wide transition-colors duration-200 ${
                        isOpen ? 'text-white' : 'text-white/60 group-hover:text-white'
                      }`}
                    >
                      {service.title}
                    </span>
                  </button>

                  {/* Right Lower Shoulder with Concave Corner Transition & Toggle */}
                  <button
                    type="button"
                    onClick={() => toggle(service.id)}
                    aria-label={`${isOpen ? 'Collapse' : 'Expand'} ${service.title}`}
                    className="relative -ml-[1px] flex h-[48px] sm:h-[56px] flex-1 items-center justify-end rounded-tr-[20px] border-t border-r bg-[#050507] pr-5 sm:pr-8 transition-colors duration-250 cursor-pointer"
                    style={{
                      borderColor: isOpen ? accentHex : '#38383E',
                    }}
                  >
                    {/* Smooth concave connector bridge */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -left-[1px] bottom-0 h-3 w-3 bg-[#050507]"
                    />
                    <span
                      className="flex h-8 w-8 items-center justify-center rounded-full transition-colors duration-200"
                      style={{ color: isOpen ? accentHex : '#FFFFFF' }}
                    >
                      {isOpen ? (
                        <Minus className="h-6 w-6 stroke-[2]" />
                      ) : (
                        <Plus className="h-6 w-6 stroke-[2]" />
                      )}
                    </span>
                  </button>
                </div>

                {/* Main Lower Body Container seamlessly connected to the Folder Tab */}
                <div
                  className="relative -mt-[1px] rounded-b-[20px] border-x border-b bg-[#050507] transition-colors duration-250"
                  style={{
                    borderColor: isOpen ? accentHex : '#38383E',
                  }}
                >
                  {/* Subtle top-left line mask so tab fuses cleanly with body */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-[2px] left-[1px] h-[4px] w-[calc(68%-2px)] sm:w-[calc(48%-2px)] lg:w-[calc(44%-2px)] bg-[#050507]"
                  />

                  {/* Expandable 2-Column Content (exact Yellow Panther expanded service anatomy) */}
                  <div className="accordion-panel" data-open={isOpen}>
                    <div>
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 px-6 sm:px-9 pt-4 pb-8 sm:pb-10 items-center">
                        {/* Left Column: Description + Deliverables + VIEW WORK CTA */}
                        <div className="lg:col-span-5 flex flex-col justify-between gap-7">
                          <div>
                            <p className="text-[16px] sm:text-[18px] leading-[1.6] font-light text-white/85">
                              {service.shortDesc}
                            </p>
                            <div className="mt-5 flex flex-wrap gap-2">
                              {service.deliverables.slice(0, 3).map((d) => (
                                <span
                                  key={d}
                                  className="rounded-full border border-white/15 bg-white/[0.03] px-3 py-1 text-[11px] font-medium text-white/70"
                                >
                                  {d}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div>
                            <TransitionLink
                              to={service.ctaHref}
                              className="yp-pill-btn !py-3 !px-7"
                            >
                              <span>{service.ctaLabel}</span>
                              <ArrowRight className="h-4 w-4 yp-arrow" />
                            </TransitionLink>
                          </div>
                        </div>

                        {/* Right Column: 3-Column Bento Collage matching Yellow Panther screenshot collage */}
                        <div className="lg:col-span-7">
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 rounded-[18px] border border-white/10 bg-[#0D0D11] p-2.5">
                            {service.bentoCards.map((card, i) => {
                              const cardHex = card.accent === 'blue' ? '#0475FC' : '#EB2B37';
                              return (
                                <div
                                  key={`${service.id}-${i}`}
                                  className="relative h-[108px] sm:h-[124px] overflow-hidden rounded-[12px] border border-white/10 bg-[#141419] p-3 flex flex-col justify-between"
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
                                      className="pointer-events-none absolute -right-5 -top-5 h-20 w-20 rounded-full blur-2xl opacity-35"
                                      style={{ backgroundColor: cardHex }}
                                    />
                                  )}

                                  <span
                                    className="relative z-10 inline-flex w-fit rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white"
                                    style={{ backgroundColor: `${cardHex}CC` }}
                                  >
                                    {card.tag}
                                  </span>

                                  <div className="relative z-10">
                                    <div className="font-display text-[20px] sm:text-[22px] leading-none font-bold uppercase text-white">
                                      {card.metric}
                                    </div>
                                    <div className="mt-1 text-[10px] font-medium uppercase tracking-wider text-white/65 truncate">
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

                  {/* Subtle bottom spacing when collapsed */}
                  {!isOpen && <div className="h-3.5" />}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
