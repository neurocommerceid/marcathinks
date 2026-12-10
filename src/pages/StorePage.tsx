import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Eye,
  Monitor,
  Search,
  ShoppingBag,
  Smartphone,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import { TEMPLATE_CATALOG, type TemplateProduct } from '../data/brandData';
import { DeviceMockup } from '../components/DeviceMockup';
import { TransitionLink } from '../context/TransitionContext';

const CATEGORIES = ['All', 'E-Commerce', 'SaaS & AI', 'Agency & Portfolio', 'Landing Page'] as const;

type LicenseTier = 'personal' | 'commercial' | 'custom';

export const StorePage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateProduct | null>(null);
  const [previewViewport, setPreviewViewport] = useState<'desktop' | 'mobile'>('desktop');
  const [license, setLicense] = useState<LicenseTier>('commercial');
  const [buyerName, setBuyerName] = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [buyerBrand, setBuyerBrand] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [orderResult, setOrderResult] = useState<{ ok: boolean; message: string } | null>(null);

  useEffect(() => {
    const slug = searchParams.get('template');
    if (slug) {
      const found = TEMPLATE_CATALOG.find((t) => t.slug === slug || t.id === slug);
      if (found) setSelectedTemplate(found);
    }
  }, [searchParams]);

  const filtered = useMemo(() => {
    return TEMPLATE_CATALOG.filter((item) => {
      const matchesCat = activeCategory === 'All' || item.category === activeCategory;
      const q = query.trim().toLowerCase();
      const matchesQ =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.tagline.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.stack.some((s) => s.toLowerCase().includes(q));
      return matchesCat && matchesQ;
    });
  }, [activeCategory, query]);

  const openModal = (tpl: TemplateProduct) => {
    setSelectedTemplate(tpl);
    setLicense('commercial');
    setPreviewViewport('desktop');
    setOrderResult(null);
    setSearchParams({ template: tpl.slug });
  };

  const closeModal = () => {
    setSelectedTemplate(null);
    setOrderResult(null);
    setSearchParams({});
  };

  const activePrice = selectedTemplate
    ? license === 'personal'
      ? selectedTemplate.pricePersonal
      : license === 'commercial'
        ? selectedTemplate.priceCommercial
        : selectedTemplate.priceCustomSetup
    : 0;

  const handleOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTemplate) return;
    setSubmitting(true);
    setOrderResult(null);
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'template-order',
          name: buyerName,
          email: buyerEmail,
          company: buyerBrand,
          templateId: selectedTemplate.id,
          templateName: selectedTemplate.name,
          license:
            license === 'personal'
              ? `Personal License ($${selectedTemplate.pricePersonal})`
              : license === 'commercial'
                ? `Commercial License ($${selectedTemplate.priceCommercial})`
                : `Commercial + 72h Express Setup ($${selectedTemplate.priceCustomSetup})`,
        }),
      });
      const data = (await res.json()) as { ok: boolean; message?: string; error?: string };
      setOrderResult({
        ok: data.ok,
        message: data.message || data.error || 'Request submitted.',
      });
      if (data.ok) {
        setBuyerName('');
        setBuyerEmail('');
        setBuyerBrand('');
      }
    } catch {
      setOrderResult({
        ok: false,
        message: 'Could not reach the checkout server. Please email hello@marcathinks.com directly.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white pt-32 sm:pt-40 pb-24">
      {/* Header Hero */}
      <section className="yp-container pb-12 sm:pb-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0475FC]/50 bg-[#0475FC]/12 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#6CB3FF] mb-5">
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>MARCATHINKS KITS • TEMPLATE STORE</span>
            </div>
            <h1 className="fluid-heading text-white">
              WEBSITE TEMPLATES<br />BUILT TO CONVERT
            </h1>
          </div>

          <p className="max-w-lg text-base sm:text-lg leading-relaxed text-white/75">
            Agency-grade React, Tailwind, and Cloudflare Workers templates crafted by our senior team.
            Launch yourself in hours—or add our{' '}
            <span className="text-[#EB2B37] font-semibold">72-hour Express Customization</span> and let us brand &amp; deploy it for you.
          </p>
        </div>

        {/* Value Props Strip */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            {
              icon: Zap,
              title: '99+ LIGHTHOUSE & EDGE READY',
              desc: 'Pre-configured for Cloudflare Workers + GitHub auto-deploys.',
              color: '#0475FC',
            },
            {
              icon: Sparkles,
              title: 'OPTIONAL 72H CUSTOM SETUP',
              desc: 'We swap in your logo, colors, copy, and live domain for you.',
              color: '#EB2B37',
            },
            {
              icon: CheckCircle2,
              title: 'CLEAN CODE & FULL OWNERSHIP',
              desc: '100% yours. Zero monthly platform lock-in or bloated builders.',
              color: '#0475FC',
            },
          ].map((perk) => (
            <div
              key={perk.title}
              className="flex items-start gap-4 rounded-[20px] border border-white/15 bg-[#0C0C0E] p-5"
            >
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white"
                style={{ backgroundColor: `${perk.color}22`, color: perk.color }}
              >
                <perk.icon className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-base font-bold uppercase tracking-wide text-white">
                  {perk.title}
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-white/65 leading-relaxed">{perk.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="yp-container mb-10">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 rounded-[22px] border border-white/15 bg-[#0A0A0D] p-3.5 sm:p-4">
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                    active
                      ? 'bg-white text-black font-semibold'
                      : 'border border-white/15 text-white/75 hover:border-white/40 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative min-w-[230px]">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/45" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search templates or stack..."
              className="w-full rounded-full border border-white/20 bg-black/70 py-2 pl-10 pr-4 text-sm text-white placeholder:text-white/40 focus:border-[#0475FC] focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Template Product Grid */}
      <section className="yp-container">
        {filtered.length === 0 ? (
          <div className="rounded-[24px] border border-white/15 bg-[#0C0C0E] p-14 text-center">
            <p className="font-display text-2xl uppercase text-white">No templates match &ldquo;{query}&rdquo;</p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setQuery('');
              }}
              className="yp-pill-btn mt-6"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((tpl) => {
              const isBlue = tpl.accent === 'blue';
              const accentHex = isBlue ? '#0475FC' : '#EB2B37';

              return (
                <article
                  key={tpl.id}
                  className="group flex flex-col overflow-hidden rounded-[26px] border border-white/20 bg-[#0C0C0E] transition-all duration-300 hover:border-white/45 hover:-translate-y-1"
                >
                  {/* Visual Studio Mockup Top */}
                  <div
                    onClick={() => openModal(tpl)}
                    className="relative h-[300px] w-full cursor-pointer overflow-hidden border-b border-white/10"
                  >
                    <DeviceMockup
                      accent={tpl.accent}
                      image={tpl.image}
                      mockupType={tpl.mockupType}
                      uiTheme={tpl.uiPreview}
                      compact
                    />

                    {/* Top badges */}
                    <div className="absolute inset-x-4 top-4 z-10 flex items-center justify-between">
                      <span className="rounded-full border border-white/30 bg-black/65 backdrop-blur-md px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white">
                        {tpl.category}
                      </span>
                      {tpl.badge && (
                        <span
                          className="rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white"
                          style={{ backgroundColor: accentHex }}
                        >
                          {tpl.badge}
                        </span>
                      )}
                    </div>

                    {/* Hover Live Preview Overlay Pill */}
                    <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/45 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      <span className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-black shadow-xl">
                        <Eye className="h-4 w-4" />
                        <span>Inspect &amp; License</span>
                      </span>
                    </div>
                  </div>

                  {/* Card Details */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-display text-[28px] leading-none font-bold uppercase text-white">
                          {tpl.name}
                        </h3>
                        <div className="text-right shrink-0">
                          <div className="font-display text-[26px] leading-none font-bold text-white">
                            ${tpl.pricePersonal}
                          </div>
                          <div className="text-[10px] uppercase tracking-wider text-white/50">
                            Starting
                          </div>
                        </div>
                      </div>

                      <p className="mt-2.5 text-sm text-white/70 leading-relaxed">{tpl.tagline}</p>

                      {/* Specs Row */}
                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-white/[0.06] px-2.5 py-1 text-[11px] font-medium text-white/80">
                          {tpl.pagesCount} Pages
                        </span>
                        <span className="rounded-md bg-white/[0.06] px-2.5 py-1 text-[11px] font-medium text-white/80">
                          {tpl.lighthouseScore}/100 Speed
                        </span>
                        {tpl.stack.slice(0, 2).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-white/10 px-2.5 py-1 text-[11px] text-white/60"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 flex items-center gap-3 pt-4 border-t border-white/10">
                      <button
                        type="button"
                        onClick={() => openModal(tpl)}
                        className="flex-1 inline-flex items-center justify-center gap-2 rounded-full py-2.5 px-4 text-xs font-bold uppercase tracking-wider text-white transition-transform active:scale-95 cursor-pointer"
                        style={{ backgroundColor: accentHex }}
                      >
                        <span>GET TEMPLATE</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => openModal(tpl)}
                        className="rounded-full border border-white/30 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
                      >
                        Details
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Bottom Upsell Banner: Custom Website Studio (FORGE) */}
      <section className="yp-container mt-20">
        <div
          className="relative overflow-hidden rounded-[30px] border border-white/25 p-8 sm:p-12 lg:p-14"
          style={{
            background:
              'linear-gradient(120deg, rgba(4,117,252,0.18) 0%, rgba(12,12,16,0.96) 50%, rgba(235,43,55,0.2) 100%)',
          }}
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full border border-[#EB2B37]/60 bg-[#EB2B37]/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF848C]">
                NEED 100% BESPOKE ENGINEERING?
              </span>
              <h2 className="mt-4 font-display text-[36px] sm:text-[52px] leading-[0.95] font-bold uppercase text-white">
                COMMISSION A CUSTOM WEBSITE WITH FORGE
              </h2>
              <p className="mt-3 text-base text-white/75 leading-relaxed">
                Need unique interactive animations, custom headless e-commerce logic, or a ground-up
                brand flagship? Our FORGE studio designs and ships custom websites tailored solely to your business.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <TransitionLink to="/contact?service=custom-website" className="yp-pill-btn">
                <span>REQUEST CUSTOM BUILD</span>
                <ArrowRight className="h-4 w-4 yp-arrow" />
              </TransitionLink>
              <TransitionLink
                to="/products/forge"
                className="yp-pill-btn !border-white/30 hover:!border-white"
              >
                <span>EXPLORE FORGE</span>
              </TransitionLink>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Live Preview & Checkout Drawer Modal */}
      {selectedTemplate && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/82 backdrop-blur-md p-3 sm:p-6 overflow-y-auto"
          onClick={closeModal}
        >
          <div
            className="relative my-auto w-full max-w-[1080px] overflow-hidden rounded-[28px] border border-white/25 bg-[#0A0A0E] shadow-[0_32px_90px_rgba(0,0,0,0.95)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-white/12 px-5 sm:px-7 py-4">
              <div className="flex items-center gap-3">
                <span
                  className="h-3 w-3 rounded-full"
                  style={{
                    backgroundColor: selectedTemplate.accent === 'blue' ? '#0475FC' : '#EB2B37',
                  }}
                />
                <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-white">
                  {selectedTemplate.name}
                </h3>
                <span className="hidden sm:inline-block rounded-full border border-white/20 px-3 py-0.5 text-[11px] text-white/70">
                  {selectedTemplate.demoDomain}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <div className="hidden sm:flex items-center rounded-full border border-white/15 bg-black p-1">
                  <button
                    type="button"
                    onClick={() => setPreviewViewport('desktop')}
                    className={`rounded-full p-1.5 cursor-pointer ${
                      previewViewport === 'desktop' ? 'bg-white text-black' : 'text-white/60'
                    }`}
                    aria-label="Desktop preview"
                  >
                    <Monitor className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewViewport('mobile')}
                    className={`rounded-full p-1.5 cursor-pointer ${
                      previewViewport === 'mobile' ? 'bg-white text-black' : 'text-white/60'
                    }`}
                    aria-label="Mobile preview"
                  >
                    <Smartphone className="h-4 w-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close template modal"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="grid grid-cols-1 lg:grid-cols-12 max-h-[82vh] overflow-y-auto">
              {/* Left: Live Visual + Included Features */}
              <div className="lg:col-span-7 border-b lg:border-b-0 lg:border-r border-white/12 p-5 sm:p-7 space-y-6">
                <div className="flex justify-center rounded-[20px] border border-white/12 bg-black p-3 overflow-hidden">
                  <div
                    className={`relative h-[280px] sm:h-[340px] overflow-hidden rounded-[14px] transition-all duration-300 ${
                      previewViewport === 'mobile' ? 'w-[220px] border border-white/25' : 'w-full'
                    }`}
                  >
                    <DeviceMockup
                      accent={selectedTemplate.accent}
                      image={selectedTemplate.image}
                      mockupType={selectedTemplate.mockupType}
                      uiTheme={selectedTemplate.uiPreview}
                    />
                  </div>
                </div>

                <div>
                  <h4 className="font-display text-xl font-bold uppercase text-white">
                    WHAT&apos;S INCLUDED
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">
                    {selectedTemplate.description}
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {selectedTemplate.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-sm text-white/85">
                        <Check
                          className="h-4 w-4 shrink-0 mt-0.5"
                          style={{
                            color: selectedTemplate.accent === 'blue' ? '#0475FC' : '#EB2B37',
                          }}
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h5 className="text-xs font-semibold uppercase tracking-[0.14em] text-white/50 mb-2.5">
                    Included Pages ({selectedTemplate.pagesCount})
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {selectedTemplate.includedPages.map((pg) => (
                      <span
                        key={pg}
                        className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-xs text-white/75"
                      >
                        {pg}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: License Selector & Instant Order Form */}
              <div className="lg:col-span-5 p-5 sm:p-7 flex flex-col justify-between bg-[#0E0E13]">
                <div>
                  <h4 className="font-display text-xl font-bold uppercase text-white">
                    SELECT LICENSE TIER
                  </h4>

                  <div className="mt-4 space-y-2.5">
                    {[
                      {
                        key: 'personal' as LicenseTier,
                        title: 'Personal License',
                        desc: '1 brand / project • Full React + Tailwind + Cloudflare code',
                        price: selectedTemplate.pricePersonal,
                      },
                      {
                        key: 'commercial' as LicenseTier,
                        title: 'Commercial / Agency License',
                        desc: 'Unlimited client sites • Figma tokens • Priority updates',
                        price: selectedTemplate.priceCommercial,
                        tag: 'MOST POPULAR',
                      },
                      {
                        key: 'custom' as LicenseTier,
                        title: 'Commercial + 72h Express Setup',
                        desc: 'We rebrand, add your copy/products & launch on Cloudflare',
                        price: selectedTemplate.priceCustomSetup,
                        tag: 'DONE FOR YOU',
                      },
                    ].map((tier) => {
                      const active = license === tier.key;
                      const accentHex = selectedTemplate.accent === 'blue' ? '#0475FC' : '#EB2B37';
                      return (
                        <button
                          key={tier.key}
                          type="button"
                          onClick={() => setLicense(tier.key)}
                          className="w-full rounded-2xl border p-3.5 text-left transition-all cursor-pointer"
                          style={{
                            borderColor: active ? accentHex : 'rgba(255,255,255,0.14)',
                            backgroundColor: active ? `${accentHex}16` : 'rgba(255,255,255,0.02)',
                          }}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-sm text-white">{tier.title}</span>
                              {tier.tag && (
                                <span
                                  className="rounded-full px-2 py-0.5 text-[9px] font-bold uppercase text-white"
                                  style={{ backgroundColor: accentHex }}
                                >
                                  {tier.tag}
                                </span>
                              )}
                            </div>
                            <span className="font-display text-xl font-bold text-white">
                              ${tier.price}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-white/60">{tier.desc}</p>
                        </button>
                      );
                    })}
                  </div>

                  {/* Checkout / Order Request Form */}
                  <form onSubmit={handleOrderSubmit} className="mt-6 space-y-3">
                    <div className="text-xs font-semibold uppercase tracking-[0.14em] text-white/55">
                      Instant License Delivery Details
                    </div>
                    <input
                      required
                      type="text"
                      value={buyerName}
                      onChange={(e) => setBuyerName(e.target.value)}
                      placeholder="Your full name *"
                      className="w-full rounded-xl border border-white/20 bg-black/70 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#0475FC] focus:outline-none"
                    />
                    <input
                      required
                      type="email"
                      value={buyerEmail}
                      onChange={(e) => setBuyerEmail(e.target.value)}
                      placeholder="Work email for repo & invoice *"
                      className="w-full rounded-xl border border-white/20 bg-black/70 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#0475FC] focus:outline-none"
                    />
                    <input
                      type="text"
                      value={buyerBrand}
                      onChange={(e) => setBuyerBrand(e.target.value)}
                      placeholder="Brand / Company name (optional)"
                      className="w-full rounded-xl border border-white/20 bg-black/70 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#0475FC] focus:outline-none"
                    />

                    {orderResult && (
                      <div
                        className={`rounded-xl border p-3 text-xs leading-relaxed ${
                          orderResult.ok
                            ? 'border-[#0475FC]/60 bg-[#0475FC]/15 text-white'
                            : 'border-[#EB2B37]/60 bg-[#EB2B37]/15 text-white'
                        }`}
                      >
                        {orderResult.message}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="mt-2 flex w-full items-center justify-center gap-2 rounded-full py-3.5 px-6 text-sm font-bold uppercase tracking-wider text-white transition-transform active:scale-98 disabled:opacity-60 cursor-pointer"
                      style={{
                        backgroundColor:
                          selectedTemplate.accent === 'blue' ? '#0475FC' : '#EB2B37',
                      }}
                    >
                      <span>
                        {submitting
                          ? 'PROCESSING...'
                          : `REQUEST LICENSE & CHECKOUT — $${activePrice}`}
                      </span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </form>
                </div>

                <p className="mt-4 text-center text-[11px] text-white/45">
                  Processed securely via Marcathinks Cloudflare Edge • Instant GitHub access upon invoice payment.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
