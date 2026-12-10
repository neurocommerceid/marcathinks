import React from 'react';
import { useParams } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { PRODUCTS } from '../data/brandData';
import { ProductIcon } from '../components/ProductIcon';
import { TransitionLink } from '../context/TransitionContext';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[1];
  const isBlue = product.accent === 'blue';
  const accentHex = isBlue ? '#0475FC' : '#EB2B37';

  return (
    <main className="min-h-screen bg-black text-white pt-32 sm:pt-40 pb-24">
      <section className="yp-container">
        {/* Hero */}
        <div
          className="relative overflow-hidden rounded-[32px] border border-white/20 p-8 sm:p-14"
          style={{
            background: isBlue
              ? 'radial-gradient(circle at 85% 20%, rgba(4,117,252,0.28), rgba(10,10,14,0.98) 60%)'
              : 'radial-gradient(circle at 85% 20%, rgba(235,43,55,0.28), rgba(10,10,14,0.98) 60%)',
          }}
        >
          <div className="flex flex-col lg:flex-row lg:items-center gap-10 justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-4 mb-6">
                <ProductIcon slug={product.slug} size="lg" />
                <div>
                  <span
                    className="text-xs font-bold uppercase tracking-[0.2em]"
                    style={{ color: accentHex }}
                  >
                    MARCATHINKS SUITE
                  </span>
                  <h1 className="font-display text-5xl sm:text-7xl font-bold uppercase leading-none text-white">
                    {product.name}
                  </h1>
                  <p className="mt-1 font-display text-lg uppercase tracking-wider text-white/75">
                    {product.subtitle}
                  </p>
                </div>
              </div>

              <h2 className="text-2xl sm:text-3xl font-medium text-white leading-snug">
                {product.tagline}
              </h2>
              <p className="mt-4 text-base sm:text-lg text-white/75 leading-relaxed">
                {product.heroCopy}
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                {product.slug === 'kits' ? (
                  <TransitionLink
                    to="/store"
                    className="yp-pill-btn !bg-[#0475FC] !border-[#0475FC] hover:!bg-white hover:!text-black"
                  >
                    <span>OPEN TEMPLATE STORE</span>
                    <ArrowRight className="h-4 w-4 yp-arrow" />
                  </TransitionLink>
                ) : (
                  <TransitionLink
                    to={`/contact?service=${product.slug}`}
                    className="yp-pill-btn"
                  >
                    <span>START WITH {product.name}</span>
                    <ArrowRight className="h-4 w-4 yp-arrow" />
                  </TransitionLink>
                )}
                <TransitionLink to="/portfolio" className="yp-pill-btn !border-white/35">
                  <span>SEE CLIENT WORK</span>
                </TransitionLink>
              </div>
            </div>
          </div>
        </div>

        {/* Core Capabilities */}
        <div className="mt-20">
          <h2 className="fluid-section-heading text-white mb-10">CORE FUNCTIONALITIES</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {product.features.map((feat, idx) => (
              <div
                key={feat.title}
                className="rounded-[24px] border border-white/18 bg-[#0C0C0E] p-7 sm:p-8"
              >
                <span className="font-display text-xl font-bold" style={{ color: accentHex }}>
                  0{idx + 1}.
                </span>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold uppercase text-white">
                  {feat.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-white/75">{feat.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Integrations */}
        <div className="mt-20 rounded-[26px] border border-white/15 bg-[#0A0A0D] p-8 sm:p-10">
          <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-white">
            PLATFORMS WE INTEGRATE WITH
          </h3>
          <div className="mt-6 flex flex-wrap gap-3">
            {product.integrations.map((tool) => (
              <span
                key={tool}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black px-5 py-2.5 text-sm font-medium text-white/85"
              >
                <Check className="h-4 w-4" style={{ color: accentHex }} />
                <span>{tool}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Product FAQs */}
        <div className="mt-20">
          <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase text-white mb-6">
            {product.name} FAQs
          </h3>
          <div className="divide-y divide-white/20 border-y border-white/20">
            {product.faqs.map((faq) => (
              <div key={faq.q} className="py-6">
                <h4 className="text-lg sm:text-xl font-medium text-white">{faq.q}</h4>
                <p className="mt-2.5 text-base font-light text-white/75 leading-relaxed max-w-4xl">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};
