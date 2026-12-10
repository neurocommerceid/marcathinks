import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../../data/brandData';
import { TransitionLink } from '../../context/TransitionContext';
import { ProductIcon } from '../ProductIcon';

export const ProductsSection: React.FC = () => {
  return (
    <section id="products" className="relative bg-black py-16 sm:py-24 overflow-hidden">
      <div className="yp-container">
        {/* Stacked Left-Aligned Mega Heading (exact Yellow Panther OUR / PRODUCTS) */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-14">
          <h2 className="fluid-section-heading text-white">
            <span className="block">OUR</span>
            <span className="block">PRODUCTS</span>
          </h2>
          <p className="max-w-md text-sm sm:text-base text-white/65 leading-relaxed">
            Whether you want to launch fast from our{' '}
            <span className="text-[#0475FC] font-medium">Website Template Store</span> or commission a{' '}
            <span className="text-[#EB2B37] font-medium">Custom Digital Flagship</span>, every system is engineered to convert.
          </p>
        </div>

        {/* 4-Column Desktop Grid / Horizontal Snap Carousel on Mobile */}
        <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 lg:pb-0 lg:grid lg:grid-cols-4 lg:overflow-visible">
          {PRODUCTS.map((product) => {
            const isBlue = product.accent === 'blue';
            const cardClass = isBlue ? 'product-card-blue' : 'product-card-red';
            const hoverBg = isBlue
              ? 'linear-gradient(155deg, rgba(20,20,24,0.95) 0%, rgba(4,117,252,0.22) 100%)'
              : 'linear-gradient(155deg, rgba(20,20,24,0.95) 0%, rgba(235,43,55,0.22) 100%)';
            const accentHex = isBlue ? '#0475FC' : '#EB2B37';

            return (
              <TransitionLink
                key={product.slug}
                to={product.href}
                className={`${cardClass} group relative flex min-h-[450px] sm:min-h-[485px] w-[82vw] sm:w-[340px] lg:w-auto shrink-0 snap-center flex-col justify-between overflow-hidden rounded-[30px] p-6 sm:p-7`}
              >
                {/* Hover Colored Atmospheric Wash */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{ background: hoverBg }}
                />

                <div className="relative z-10">
                  <div className="flex items-start justify-between">
                    <ProductIcon slug={product.slug} size="lg" />
                    {product.slug === 'kits' && (
                      <span className="rounded-full border border-[#0475FC]/60 bg-[#0475FC]/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#66B0FF]">
                        LIVE STORE
                      </span>
                    )}
                    {product.slug === 'forge' && (
                      <span className="rounded-full border border-[#EB2B37]/60 bg-[#EB2B37]/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#FF7882]">
                        BESPOKE
                      </span>
                    )}
                  </div>

                  <h3 className="mt-7 font-display text-[36px] sm:text-[40px] leading-none font-bold uppercase text-white">
                    {product.name}
                  </h3>
                  <h4
                    className="mt-2 font-display text-[15px] sm:text-[16px] leading-snug font-semibold uppercase tracking-wide"
                    style={{ color: isBlue ? '#7CC0FF' : '#FF828A' }}
                  >
                    {product.subtitle}
                  </h4>

                  <p className="mt-4 text-[14.5px] leading-[1.6] text-white/80">
                    {product.description}
                  </p>
                </div>

                {/* Hover-Revealed Brand-Colored Pill CTA */}
                <div className="relative z-10 mt-7 pt-2">
                  <span
                    className="inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.08em] text-white transition-all duration-250 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-1"
                    style={{ backgroundColor: accentHex }}
                  >
                    <span>{product.slug === 'kits' ? 'OPEN STORE' : 'KNOW MORE'}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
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
