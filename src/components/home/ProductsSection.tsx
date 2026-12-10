import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../../data/brandData';
import { TransitionLink } from '../../context/TransitionContext';
import { ProductIcon } from '../ProductIcon';

gsap.registerPlugin(ScrollTrigger);

export const ProductsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.products-heading-reveal',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.product-stagger-card',
        { y: 46, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.7,
          stagger: 0.09,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.products-grid',
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="products"
      ref={sectionRef}
      className="relative bg-white text-[#0A0A0E] py-16 sm:py-24 overflow-hidden"
    >
      <div className="yp-container">
        {/* Stacked Left-Aligned Mega Heading */}
        <div className="products-heading-reveal flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-14">
          <h2 className="fluid-section-heading text-[#0A0A0E]">
            <span className="block">OUR</span>
            <span className="block">PRODUCTS</span>
          </h2>
          <p className="max-w-md text-sm sm:text-base text-[#0A0A0E]/65 leading-relaxed">
            Whether you want to launch fast from our{' '}
            <span className="text-[#0475FC] font-semibold">Website Template Store</span> or commission a{' '}
            <span className="text-[#EB2B37] font-semibold">Custom Digital Flagship</span>, every system is engineered to convert.
          </p>
        </div>

        {/* 4-Column Desktop Grid / Horizontal Snap Carousel on Mobile */}
        <div className="products-grid flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 lg:pb-0 lg:grid lg:grid-cols-4 lg:overflow-visible">
          {PRODUCTS.map((product) => {
            const isBlue = product.accent === 'blue';
            const cardClass = isBlue ? 'product-card-blue' : 'product-card-red';
            const hoverBg = isBlue
              ? 'linear-gradient(155deg, rgba(255,255,255,0.92) 0%, rgba(4,117,252,0.12) 100%)'
              : 'linear-gradient(155deg, rgba(255,255,255,0.92) 0%, rgba(235,43,55,0.12) 100%)';
            const accentHex = isBlue ? '#0475FC' : '#EB2B37';

            return (
              <TransitionLink
                key={product.slug}
                to={product.href}
                className={`${cardClass} product-stagger-card group relative flex min-h-[450px] sm:min-h-[485px] w-[82vw] sm:w-[340px] lg:w-auto shrink-0 snap-center flex-col justify-between overflow-hidden rounded-[30px] p-6 sm:p-7`}
              >
                {/* Luminous Hover Sweep */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-350 group-hover:opacity-100"
                  style={{ background: hoverBg }}
                />

                <div className="relative z-10">
                  <div className="flex items-start justify-between">
                    <div className="transition-transform duration-350 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-106 group-hover:-rotate-3">
                      <ProductIcon slug={product.slug} size="lg" />
                    </div>
                    {product.slug === 'kits' && (
                      <span className="rounded-full border border-[#0475FC]/35 bg-[#0475FC]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#0475FC]">
                        LIVE STORE
                      </span>
                    )}
                    {product.slug === 'forge' && (
                      <span className="rounded-full border border-[#EB2B37]/35 bg-[#EB2B37]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#EB2B37]">
                        BESPOKE
                      </span>
                    )}
                  </div>

                  <h3 className="mt-7 font-display text-[36px] sm:text-[40px] leading-none font-bold uppercase text-[#0A0A0E]">
                    {product.name}
                  </h3>
                  <h4
                    className="mt-2 font-display text-[15px] sm:text-[16px] leading-snug font-semibold uppercase tracking-wide"
                    style={{ color: accentHex }}
                  >
                    {product.subtitle}
                  </h4>

                  <p className="mt-4 text-[14.5px] leading-[1.6] text-[#0A0A0E]/72">
                    {product.description}
                  </p>
                </div>

                {/* Hover-Kinetic Brand Pill CTA */}
                <div className="relative z-10 mt-7 pt-2">
                  <span
                    className="inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.08em] text-white shadow-sm transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:gap-4 group-hover:shadow-lg"
                    style={{ backgroundColor: accentHex }}
                  >
                    <span>{product.slug === 'kits' ? 'OPEN STORE' : 'KNOW MORE'}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </TransitionLink>
            );
          })}
        </div>
      </div>
    </section>
  );
};
