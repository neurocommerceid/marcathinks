import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowRight, ChevronDown, X } from 'lucide-react';
import { PRODUCTS } from '../data/brandData';
import { TransitionLink } from '../context/TransitionContext';
import { ProductIcon } from './ProductIcon';

const NAV_LINKS = [
  { label: 'Portfolio', href: '/portfolio', accent: '#0475FC' },
  { label: 'Services', href: '/services', accent: '#EB2B37' },
  { label: 'Products', href: '/store', isDropdown: true, accent: '#0475FC' },
  { label: 'Store', href: '/store', accent: '#EB2B37' },
  { label: 'About', href: '/about', accent: '#0475FC' },
  { label: 'Blogs', href: '/blogs', accent: '#EB2B37' },
  { label: 'Contact', href: '/contact', accent: '#0475FC' },
];

export const Navbar: React.FC = () => {
  const location = useLocation();
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimeout = useRef<number | null>(null);

  useEffect(() => {
    setProductsOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openDropdown = () => {
    if (closeTimeout.current) window.clearTimeout(closeTimeout.current);
    setProductsOpen(true);
  };

  const scheduleCloseDropdown = () => {
    closeTimeout.current = window.setTimeout(() => setProductsOpen(false), 160);
  };

  return (
    <header id="header_main" className="fixed inset-x-0 top-0 z-50 w-full max-w-[100vw] px-3 sm:px-5 pt-3.5 sm:pt-4 pointer-events-none">
      {/* Desktop & Tablet Floating Glass Pill (exact Yellow Panther sticky glass capsule) */}
      <nav
        aria-label="Primary Navigation"
        className={`pointer-events-auto mx-auto w-full flex items-center justify-between rounded-full border transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
          scrolled
            ? 'max-w-[1260px] border-white/30 bg-[#121216]/82 shadow-[0_14px_45px_rgba(0,0,0,0.65)]'
            : 'max-w-[1360px] border-white/25 bg-[#26262B]/65'
        } backdrop-blur-xl px-3.5 sm:px-5 py-2.5`}
      >
        {/* Left: Circular Emblem + Stacked Wordmark */}
        <TransitionLink
          to="/"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Marcathinks Home"
        >
          <div className="relative flex h-11 w-11 items-center justify-center rounded-full bg-white p-1.5 shadow-[0_0_20px_rgba(4,117,252,0.22)] ring-1 ring-white/40 transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105">
            <img
              src="/images/logo-mark.png"
              alt="Marcathinks emblem"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="flex flex-col leading-[1.02] tracking-[0.06em] uppercase select-none">
            <span className="text-[13px] font-light text-white/85">MARCA</span>
            <span className="text-[14px] font-bold text-white">THINKS</span>
          </div>
        </TransitionLink>

        {/* Center: 7 Links with Vertical Roll Hover */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-8">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === location.pathname ||
              (item.isDropdown && location.pathname.startsWith('/products'));

            if (item.isDropdown) {
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={openDropdown}
                  onMouseLeave={scheduleCloseDropdown}
                >
                  <button
                    type="button"
                    onClick={() => setProductsOpen((v) => !v)}
                    aria-expanded={productsOpen}
                    className="group flex items-center gap-1.5 text-[15px] xl:text-[16px] font-normal text-white cursor-pointer py-1"
                  >
                    <span className="menu-link-roll">
                      <span className={isActive ? 'text-[#0475FC]' : 'text-white'}>{item.label}</span>
                      <span style={{ color: item.accent }}>{item.label}</span>
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        productsOpen ? 'rotate-180 text-[#0475FC]' : 'text-[#EB2B37]'
                      }`}
                    />
                  </button>

                  {/* Floating Glassmorphic Caret Dropdown (exact Yellow Panther Products dropdown) */}
                  <div
                    className={`absolute left-1/2 top-[calc(100%+20px)] w-[310px] -translate-x-1/2 rounded-[22px] border border-white/28 bg-[#0B0B0F]/95 p-3.5 backdrop-blur-2xl shadow-[0_24px_70px_rgba(0,0,0,0.88)] transition-all duration-200 origin-top ${
                      productsOpen
                        ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
                        : 'opacity-0 scale-95 -translate-y-2 pointer-events-none'
                    }`}
                  >
                    {/* Top Pointer Caret */}
                    <div className="absolute -top-[7px] left-1/2 h-3.5 w-3.5 -translate-x-1/2 rotate-45 border-l border-t border-white/28 bg-[#0B0B0F]" />
                    <div className="relative space-y-1">
                      {PRODUCTS.map((prod) => (
                        <TransitionLink
                          key={prod.slug}
                          to={prod.href}
                          onClick={() => setProductsOpen(false)}
                          className="group/item flex items-center gap-3.5 rounded-xl p-2.5 transition-colors duration-200 hover:bg-white/[0.07]"
                        >
                          <ProductIcon slug={prod.slug} size="sm" />
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="font-display text-[17px] font-bold uppercase tracking-wide text-white">
                                {prod.name}
                              </span>
                              {prod.slug === 'kits' && (
                                <span className="rounded-full bg-[#0475FC]/20 border border-[#0475FC]/50 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-[#5AA8FF]">
                                  STORE
                                </span>
                              )}
                            </div>
                            <p className="text-[12px] text-white/60 leading-snug group-hover/item:text-white/85 transition-colors">
                              {prod.shortSubtitle}
                            </p>
                          </div>
                        </TransitionLink>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <TransitionLink
                key={item.label}
                to={item.href}
                className="group text-[15px] xl:text-[16px] font-normal py-1"
              >
                <span className="menu-link-roll">
                  <span style={{ color: isActive ? item.accent : '#FFFFFF' }}>{item.label}</span>
                  <span style={{ color: item.accent }}>{item.label}</span>
                </span>
              </TransitionLink>
            );
          })}
        </div>

        {/* Right: Desktop Outlined Pill CTA */}
        <div className="hidden lg:block">
          <TransitionLink
            to="/contact"
            className="yp-pill-btn !py-2.5 !px-5 !text-[13px] !border-white/65"
          >
            <span>START A PROJECT?</span>
            <ArrowRight className="h-4 w-4 yp-arrow" />
          </TransitionLink>
        </div>

        {/* Mobile White Pill Hamburger (exact Yellow Panther mobile toggle) */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="lg:hidden flex h-11 w-16 items-center justify-center rounded-full bg-white text-black transition-transform active:scale-95 cursor-pointer"
        >
          {mobileOpen ? (
            <X className="h-5 w-5 stroke-[2.5]" />
          ) : (
            <div className="flex flex-col gap-1.5 w-6">
              <span className="block h-[2px] w-full bg-black rounded-full" />
              <span className="block h-[2px] w-full bg-black rounded-full" />
            </div>
          )}
        </button>
      </nav>

      {/* Mobile Floating Dark Rounded Drawer with Dual Blue/Red Border */}
      <div
        className={`lg:hidden pointer-events-auto mx-auto mt-3 max-w-[94vw] rounded-[22px] p-[1.5px] transition-all duration-250 origin-top ${
          mobileOpen
            ? 'opacity-100 scale-100 translate-y-0'
            : 'opacity-0 scale-95 -translate-y-3 pointer-events-none'
        }`}
        style={{
          background: 'linear-gradient(135deg, #0475FC 0%, rgba(255,255,255,0.25) 50%, #EB2B37 100%)',
        }}
      >
        <div className="rounded-[20.5px] bg-[#07070A]/96 backdrop-blur-2xl p-5 shadow-2xl">
          <div className="space-y-1">
            {NAV_LINKS.map((item) => {
              if (item.isDropdown) {
                return (
                  <div key={item.label} className="border-b border-white/10 pb-2">
                    <button
                      type="button"
                      onClick={() => setMobileProductsOpen((v) => !v)}
                      className="flex w-full items-center justify-between py-2.5 text-lg font-medium text-white"
                    >
                      <span>Products</span>
                      <ChevronDown
                        className={`h-5 w-5 transition-transform duration-200 ${
                          mobileProductsOpen ? 'rotate-180 text-[#0475FC]' : 'text-[#EB2B37]'
                        }`}
                      />
                    </button>
                    {mobileProductsOpen && (
                      <div className="mt-1 space-y-2 pl-1 pb-2">
                        {PRODUCTS.map((prod) => (
                          <TransitionLink
                            key={prod.slug}
                            to={prod.href}
                            onClick={() => setMobileOpen(false)}
                            className="flex items-center gap-3 rounded-xl bg-white/[0.04] p-2.5"
                          >
                            <ProductIcon slug={prod.slug} size="sm" />
                            <div>
                              <div className="font-display text-base font-bold uppercase text-white">
                                {prod.name}
                              </div>
                              <div className="text-xs text-white/60">{prod.shortSubtitle}</div>
                            </div>
                          </TransitionLink>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <TransitionLink
                  key={item.label}
                  to={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block border-b border-white/10 py-2.5 text-lg font-medium text-white/90 hover:text-white"
                >
                  {item.label}
                </TransitionLink>
              );
            })}
          </div>
          <div className="mt-5">
            <TransitionLink
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="yp-pill-btn w-full justify-center"
            >
              <span>START A PROJECT?</span>
              <ArrowRight className="h-4 w-4 yp-arrow" />
            </TransitionLink>
          </div>
        </div>
      </div>
    </header>
  );
};
