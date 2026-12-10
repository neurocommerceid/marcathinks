import React from 'react';
import { ArrowDownRight, ArrowUp } from 'lucide-react';
import { TransitionLink } from '../context/TransitionContext';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="footer_main" className="w-full overflow-x-clip bg-black text-white pt-16 sm:pt-24">
      {/* Top Info Row */}
      <div className="yp-container pb-16 sm:pb-20">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-12">
          {/* Left: Giant Email CTA + Studio Locations */}
          <div className="space-y-9">
            <a
              href="mailto:hello@marcathinks.com"
              className="group inline-flex items-center gap-4 text-[26px] sm:text-[36px] md:text-[42px] font-semibold tracking-tight text-white transition-colors duration-200 hover:text-[#0475FC]"
            >
              <span>hello@marcathinks.com</span>
              <ArrowDownRight className="h-7 w-7 sm:h-9 sm:w-9 text-white/80 transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-1.5 group-hover:translate-y-1.5 group-hover:text-[#EB2B37]" />
            </a>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-xl">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2">
                  {/* Indonesia Minimal Flag Pill */}
                  <span className="inline-flex flex-col h-3.5 w-5 overflow-hidden rounded-[2px] border border-white/15">
                    <span className="h-1/2 w-full bg-[#EB2B37]" />
                    <span className="h-1/2 w-full bg-white" />
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-white/50">
                    Jakarta HQ
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-white/80">
                  SCBD District 8, Senopati<br />
                  South Jakarta, 12190<br />
                  Indonesia
                </p>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center gap-2">
                  {/* Global Digital Badge */}
                  <span className="inline-flex h-3.5 w-5 items-center justify-center rounded-[2px] bg-[#0475FC] text-[8px] font-bold text-white">
                    GL
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-white/50">
                    Global Desk
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-white/80">
                  Singapore &amp; London Partners<br />
                  Remote-First Brand &amp; Web Studio<br />
                  Worldwide Delivery
                </p>
              </div>
            </div>
          </div>

          {/* Right: Social Icons + Company / Work Columns */}
          <div className="flex flex-col lg:items-end gap-10">
            {/* Social Row */}
            <div className="flex items-center gap-3">
              {[
                { label: 'LinkedIn', short: 'in', href: 'https://linkedin.com' },
                { label: 'Instagram', short: 'ig', href: 'https://instagram.com' },
                { label: 'Behance', short: 'Bē', href: 'https://behance.net' },
                { label: 'X', short: '𝕏', href: 'https://x.com' },
              ].map((soc, idx) => (
                <a
                  key={soc.label}
                  href={soc.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={soc.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-sm font-semibold text-white transition-all duration-200 hover:scale-105"
                  style={{
                    ['--hover-c' as string]: idx % 2 === 0 ? '#0475FC' : '#EB2B37',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = idx % 2 === 0 ? '#0475FC' : '#EB2B37';
                    e.currentTarget.style.backgroundColor = idx % 2 === 0 ? '#0475FC' : '#EB2B37';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }}
                >
                  {soc.short}
                </a>
              ))}
            </div>

            {/* Link Columns */}
            <div className="grid grid-cols-2 gap-14 sm:gap-20">
              <div>
                <h4 className="mb-4 text-sm font-normal text-white/45">Company</h4>
                <ul className="space-y-3 text-[15px] text-white/90">
                  <li>
                    <TransitionLink to="/about" className="hover:text-[#0475FC] transition-colors">
                      About Us
                    </TransitionLink>
                  </li>
                  <li>
                    <TransitionLink to="/services" className="hover:text-[#0475FC] transition-colors">
                      Services
                    </TransitionLink>
                  </li>
                  <li>
                    <TransitionLink to="/store" className="hover:text-[#0475FC] transition-colors">
                      Template Store
                    </TransitionLink>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="mb-4 text-sm font-normal text-white/45">Work</h4>
                <ul className="space-y-3 text-[15px] text-white/90">
                  <li>
                    <TransitionLink to="/portfolio" className="hover:text-[#EB2B37] transition-colors">
                      Our Portfolio
                    </TransitionLink>
                  </li>
                  <li>
                    <TransitionLink to="/blogs" className="hover:text-[#EB2B37] transition-colors">
                      Blogs &amp; Insights
                    </TransitionLink>
                  </li>
                  <li>
                    <TransitionLink to="/contact" className="hover:text-[#EB2B37] transition-colors">
                      Contact Us
                    </TransitionLink>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Massive Full-Bleed Footer Ticker Band (exact Yellow Panther WILD CREATIVITY X BOUNDLESS TECHNOLOGY X band) */}
      <div className="marquee-wrap overflow-hidden border-y border-white/25 py-3 sm:py-5 select-none">
        <div className="animate-footer-ticker">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center shrink-0">
              <span className="font-display text-[72px] sm:text-[116px] lg:text-[152px] 2xl:text-[180px] leading-[0.9] font-bold uppercase tracking-tight text-white px-4">
                SHARP BRANDING
              </span>
              <span className="font-display text-[68px] sm:text-[110px] lg:text-[144px] leading-none font-bold text-[#0475FC] px-4">
                X
              </span>
              <span className="font-display text-[72px] sm:text-[116px] lg:text-[152px] 2xl:text-[180px] leading-[0.9] font-bold uppercase tracking-tight text-white px-4">
                BOLD WEBSITES
              </span>
              <span className="font-display text-[68px] sm:text-[110px] lg:text-[144px] leading-none font-bold text-[#EB2B37] px-4">
                X
              </span>
              <span className="font-display text-[72px] sm:text-[116px] lg:text-[152px] 2xl:text-[180px] leading-[0.9] font-bold uppercase tracking-tight text-white px-4">
                BOUNDLESS GROWTH
              </span>
              <span className="font-display text-[68px] sm:text-[110px] lg:text-[144px] leading-none font-bold text-[#0475FC] px-4">
                X
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Legal & Back To Top Bar */}
      <div className="yp-container py-7 flex flex-col sm:flex-row items-center justify-between gap-5 text-sm text-white/80">
        <div>
          © {new Date().getFullYear()}{' '}
          <span className="font-semibold text-[#0475FC]">Marca</span>
          <span className="font-semibold text-[#EB2B37]">thinks</span>. All Rights Reserved
        </div>

        <div className="flex items-center gap-6">
          <TransitionLink to="/privacy-policy" className="hover:text-white transition-colors">
            Privacy Policy
          </TransitionLink>
          <TransitionLink to="/terms" className="hover:text-white transition-colors">
            Terms And Conditions
          </TransitionLink>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="group inline-flex items-center gap-3 text-white hover:text-[#0475FC] transition-colors cursor-pointer"
        >
          <span>Back To Top</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-black transition-transform duration-200 group-hover:-translate-y-1">
            <ArrowUp className="h-4 w-4 stroke-[2.5]" />
          </span>
        </button>
      </div>
    </footer>
  );
};
