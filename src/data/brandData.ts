export type AccentSide = 'blue' | 'red';

export interface ShowcaseItem {
  id: string;
  title: string;
  domain: string;
  category: 'TEMPLATE' | 'CUSTOM WEB' | 'E-COMMERCE' | 'BRAND & ADS';
  accent: AccentSide;
  image?: string;
  mockupType: 'photo' | 'laptop-ui' | 'phones-ui' | 'duo-ui';
  uiTheme: {
    brandMark: string;
    headline: string;
    subline: string;
    cta: string;
    stat1: string;
    stat2: string;
    accentHex: string;
  };
  linkTo: string;
  price?: number;
  summary: string;
  metrics: { label: string; value: string }[];
  deliverables: string[];
}

export interface ProductItem {
  slug: 'kits' | 'forge' | 'mark' | 'pulse';
  name: string;
  subtitle: string;
  shortSubtitle: string;
  accent: AccentSide;
  description: string;
  href: string;
  tagline: string;
  heroCopy: string;
  features: { title: string; detail: string }[];
  integrations: string[];
  faqs: { q: string; a: string }[];
}

export interface TemplateProduct {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  category: 'E-Commerce' | 'SaaS & AI' | 'Agency & Portfolio' | 'Landing Page';
  accent: AccentSide;
  pricePersonal: number;
  priceCommercial: number;
  priceCustomSetup: number;
  stack: string[];
  pagesCount: number;
  lighthouseScore: number;
  image?: string;
  mockupType: 'photo' | 'laptop-ui' | 'phones-ui' | 'duo-ui';
  badge?: string;
  demoDomain: string;
  description: string;
  highlights: string[];
  includedPages: string[];
  uiPreview: {
    brandMark: string;
    headline: string;
    subline: string;
    cta: string;
    stat1: string;
    stat2: string;
    accentHex: string;
  };
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  accent: AccentSide;
  ctaLabel: string;
  ctaHref: string;
  deliverables: string[];
  bentoCards: {
    label: string;
    metric: string;
    tag: string;
    accent: AccentSide;
    image?: string;
  }[];
}

export interface BlogArticle {
  slug: string;
  category: 'Web Strategy' | 'Templates' | 'Branding' | 'Growth & Ads';
  accent: AccentSide;
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  author: string;
  sections: { heading: string; body: string }[];
}

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'velora',
    title: 'VELORA ARCHIVE',
    domain: 'velora-archive.com',
    category: 'E-COMMERCE',
    accent: 'blue',
    image: '/images/showcase/velora.jpg',
    mockupType: 'photo',
    uiTheme: {
      brandMark: 'VELORA',
      headline: 'ARCHIVE 04 DROP',
      subline: 'Monochrome Techwear Capsule',
      cta: 'SHOP COLLECTION',
      stat1: '+184% AOV',
      stat2: '0.6s LCP',
      accentHex: '#0475FC',
    },
    linkTo: '/store?template=velora-store',
    price: 149,
    summary:
      'Headless streetwear flagship built on our Velora commerce architecture with sub-second page transitions, lookbook drawers, and full-funnel Meta retargeting.',
    metrics: [
      { label: 'Conversion Lift', value: '+64%' },
      { label: 'Load Speed', value: '0.6s' },
      { label: 'ROAS Scale', value: '5.4x' },
    ],
    deliverables: ['Custom E-Commerce Build', 'Art Direction', 'Meta & TikTok Ads', 'Cloudflare Edge Deploy'],
  },
  {
    id: 'kinetix',
    title: 'KINETIX LABS',
    domain: 'kinetixlabs.co',
    category: 'TEMPLATE',
    accent: 'red',
    mockupType: 'phones-ui',
    uiTheme: {
      brandMark: 'KINETIX',
      headline: 'FUEL PEAK OUTPUT',
      subline: 'Mobile-First D2C Supplement Store',
      cta: 'SUBSCRIBE & SAVE',
      stat1: '4.9% CVR',
      stat2: '99 Mobile',
      accentHex: '#EB2B37',
    },
    linkTo: '/store?template=kinetix-d2c',
    price: 129,
    summary:
      'High-velocity mobile-first D2C commerce template engineered for subscription bundles, one-tap upsells, and paid social landing traffic.',
    metrics: [
      { label: 'Mobile CVR', value: '4.9%' },
      { label: 'Bundle Attach', value: '42%' },
      { label: 'Lighthouse', value: '99/100' },
    ],
    deliverables: ['D2C Website Template', 'Bundle Cart Drawer', 'Ad Landing Pages', 'Figma Design Kit'],
  },
  {
    id: 'aether',
    title: 'AETHER AI',
    domain: 'aether.systems',
    category: 'TEMPLATE',
    accent: 'blue',
    image: '/images/showcase/aether.jpg',
    mockupType: 'photo',
    uiTheme: {
      brandMark: 'AETHER AI',
      headline: 'INTELLIGENT TELEMETRY',
      subline: 'B2B AI SaaS Flagship Kit',
      cta: 'LAUNCH DEMO',
      stat1: '3.2x Trials',
      stat2: '100 SEO',
      accentHex: '#0475FC',
    },
    linkTo: '/store?template=aether-saas',
    price: 119,
    summary:
      'Dark obsidian AI SaaS template with glassmorphic bento charts, interactive pricing calculators, changelog, and documentation layouts.',
    metrics: [
      { label: 'Trial Signups', value: '+210%' },
      { label: 'SEO Score', value: '100/100' },
      { label: 'Setup Time', value: '< 2 hrs' },
    ],
    deliverables: ['SaaS Website Template', 'Interactive Pricing UI', 'Docs & Blog System', 'Cloudflare Ready'],
  },
  {
    id: 'novabrand',
    title: 'NOVABRAND STUDIO',
    domain: 'novabrand.studio',
    category: 'CUSTOM WEB',
    accent: 'red',
    mockupType: 'duo-ui',
    uiTheme: {
      brandMark: 'NOVABRAND',
      headline: 'UNMISTAKABLE IDENTITIES',
      subline: 'Editorial Agency Showcase',
      cta: 'VIEW CASE STUDIES',
      stat1: '+310% Leads',
      stat2: 'Awwwards Nom',
      accentHex: '#EB2B37',
    },
    linkTo: '/portfolio',
    summary:
      'Bespoke kinetic portfolio website for a Jakarta & Singapore creative direction studio, complete with custom WebGL-style transitions and inquiry routing.',
    metrics: [
      { label: 'Inbound Leads', value: '+310%' },
      { label: 'Avg. Time On Site', value: '4m 18s' },
      { label: 'Core Web Vitals', value: 'All Green' },
    ],
    deliverables: ['Brand Positioning', 'Custom Website', 'Motion System', 'CMS Architecture'],
  },
  {
    id: 'solaris',
    title: 'SOLARIS ROASTERS',
    domain: 'solariscoffee.id',
    category: 'E-COMMERCE',
    accent: 'blue',
    mockupType: 'laptop-ui',
    uiTheme: {
      brandMark: 'SOLARIS',
      headline: 'SINGLE ORIGIN CRAFT',
      subline: 'Specialty Coffee Flagship Store',
      cta: 'BUILD YOUR BOX',
      stat1: 'Rp 1.8B/mo',
      stat2: '68% Repeat',
      accentHex: '#0475FC',
    },
    linkTo: '/portfolio',
    summary:
      'Complete rebrand, packaging system, custom subscription store, and TikTok/Meta creative performance engine scaling a specialty coffee brand nationwide.',
    metrics: [
      { label: 'Repeat Rate', value: '68%' },
      { label: 'CPA Reduction', value: '-41%' },
      { label: 'Checkout Speed', value: '1.1s' },
    ],
    deliverables: ['Rebranding & Packaging', 'Custom E-Commerce', 'Performance Ads', 'Retention Flows'],
  },
  {
    id: 'vortex',
    title: 'VORTEX GROWTH',
    domain: 'vortexgrowth.io',
    category: 'BRAND & ADS',
    accent: 'red',
    mockupType: 'laptop-ui',
    uiTheme: {
      brandMark: 'VORTEX',
      headline: 'SCALE PAID ACQUISITION',
      subline: 'High-Velocity Ad Funnel Engine',
      cta: 'AUDIT MY FUNNEL',
      stat1: '6.2x ROAS',
      stat2: '$2.4M Spend',
      accentHex: '#EB2B37',
    },
    linkTo: '/store?template=vortex-agency',
    price: 139,
    summary:
      'Conversion-obsessed agency & performance marketing website template paired with VSL funnel layouts, case study proof blocks, and audit booking.',
    metrics: [
      { label: 'Booked Calls', value: '+145%' },
      { label: 'Landing CVR', value: '11.4%' },
      { label: 'Page Weight', value: '180 KB' },
    ],
    deliverables: ['Agency Template', 'Audit Funnel Flow', 'Ad Creative Kit', 'Analytics Tracking'],
  },
  {
    id: 'monolith',
    title: 'MONOLITH ARCH',
    domain: 'monolith-spaces.com',
    category: 'TEMPLATE',
    accent: 'blue',
    mockupType: 'duo-ui',
    uiTheme: {
      brandMark: 'MONOLITH',
      headline: 'ARCHITECTURAL FORM',
      subline: 'Luxury Studio & Real Estate Kit',
      cta: 'EXPLORE SPACES',
      stat1: '99 Perf',
      stat2: '14 Pages',
      accentHex: '#0475FC',
    },
    linkTo: '/store?template=monolith-studio',
    price: 129,
    summary:
      'Minimalist brutalist architecture and interior studio template with full-bleed project galleries, inquiry drawers, and editorial typography.',
    metrics: [
      { label: 'Templates Sold', value: '340+' },
      { label: 'Lighthouse', value: '99/100' },
      { label: 'Responsive', value: '100%' },
    ],
    deliverables: ['14 Page Layouts', 'CMS Collection Ready', 'GSAP Scroll Motion', 'Lifetime Updates'],
  },
  {
    id: 'kronos',
    title: 'KRONOS WEAR',
    domain: 'kronoswear.co',
    category: 'CUSTOM WEB',
    accent: 'red',
    mockupType: 'phones-ui',
    uiTheme: {
      brandMark: 'KRONOS',
      headline: 'PRECISION TIMEPIECES',
      subline: 'Direct-To-Collector Drop Engine',
      cta: 'RESERVE EDITION',
      stat1: 'Sold Out 14m',
      stat2: '48K Waitlist',
      accentHex: '#EB2B37',
    },
    linkTo: '/portfolio',
    summary:
      'Custom limited-edition drop platform engineered on Cloudflare Workers to absorb 50,000+ concurrent launch visitors with zero downtime.',
    metrics: [
      { label: 'Drop Sellout', value: '14 min' },
      { label: 'Edge Uptime', value: '100%' },
      { label: 'Waitlist Growth', value: '48,000+' },
    ],
    deliverables: ['Edge Drop Engine', 'Brand Film & Ads', 'Custom UI/UX', 'Zero-Latency Queue'],
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    slug: 'kits',
    name: 'KITS',
    subtitle: 'WEBSITE TEMPLATE STORE',
    shortSubtitle: 'Ready-to-Launch Website Templates',
    accent: 'blue',
    description:
      'Conversion-engineered website templates crafted for ambitious e-commerce stores, SaaS founders, and creative studios. Buy once, customize effortlessly, and deploy globally on Cloudflare in hours.',
    href: '/store',
    tagline: 'Launch an agency-grade website this week—not next quarter.',
    heroCopy:
      'Marcathinks KITS is our flagship storefront of production-grade website templates built with React, Tailwind, GSAP motion, and Cloudflare Workers speed—plus optional done-for-you customization.',
    features: [
      {
        title: 'Agency Craft, Instant Speed',
        detail: 'Every template mirrors our $15k+ custom studio builds with crisp typography, responsive layouts, and micro-interactions baked in.',
      },
      {
        title: 'Conversion Architecture Included',
        detail: 'Structured around proven CRO hierarchy—clear hooks, proof modules, frictionless CTAs, and mobile-first checkout/lead flows.',
      },
      {
        title: 'Clean Code & Cloudflare Native',
        detail: 'Ships with clean TypeScript + Tailwind source code, zero bloat, SEO metadata, and 1-click GitHub + Cloudflare Workers deployment.',
      },
      {
        title: 'Optional Setup & Branding Add-On',
        detail: 'Want us to plug in your logo, colors, copy, and domain? Add our 72-hour Express Customization package right at checkout.',
      },
    ],
    integrations: ['Cloudflare Workers', 'GitHub Actions', 'Stripe', 'Midtrans', 'Shopify Storefront', 'GA4 & Meta Pixel'],
    faqs: [
      {
        q: 'What do I receive after purchasing a Marcathinks template?',
        a: 'You receive immediate access to the complete TypeScript/React + Tailwind source repository, Figma design tokens, setup documentation, and Cloudflare Workers deployment config.',
      },
      {
        q: 'Can Marcathinks customize a template for my brand?',
        a: 'Yes! Select the Commercial + Express Setup tier on any template and our team will rebrand, populate your content, connect your domain, and launch it within 72 hours.',
      },
    ],
  },
  {
    slug: 'forge',
    name: 'FORGE',
    subtitle: 'CUSTOM WEBSITE STUDIO',
    shortSubtitle: 'Bespoke High-Converting Websites',
    accent: 'red',
    description:
      'Tailor-made websites designed and engineered from zero for category-defining brands. From cinematic brand flagships to headless e-commerce platforms built on Cloudflare edge infrastructure.',
    href: '/products/forge',
    tagline: 'Bespoke digital flagships engineered to outclass every competitor.',
    heroCopy:
      'When off-the-shelf isn’t enough, FORGE pairs senior art direction, interactive motion design, and full-stack edge engineering to build a custom website that turns visitors into loyal buyers.',
    features: [
      {
        title: 'Bespoke UX & Art Direction',
        detail: 'Custom wireframes, bold condensed typographic systems, and signature interactive motion designed specifically around your brand DNA.',
      },
      {
        title: 'Headless E-Commerce & Custom Flows',
        detail: 'Custom carts, bundle builders, product configurators, booking systems, and payment integrations engineered for maximum AOV.',
      },
      {
        title: 'Edge-First Performance',
        detail: 'Built on Cloudflare Workers and modern React/Astro stacks so pages load instantaneously worldwide with 95+ Lighthouse scores.',
      },
      {
        title: 'Full Ownership & Scalability',
        detail: 'Clean GitHub repository, modular component library, CMS integration, and zero vendor lock-in.',
      },
    ],
    integrations: ['Cloudflare Workers', 'Shopify', 'Sanity CMS', 'Stripe', 'HubSpot', 'Klaviyo'],
    faqs: [
      {
        q: 'How long does a FORGE custom website take?',
        a: 'Flagship marketing websites typically ship in 3–5 weeks. Full custom e-commerce or interactive web platforms take 5–8 weeks from strategy kick-off to launch.',
      },
      {
        q: 'Should I choose a KITS template or a FORGE custom build?',
        a: 'Choose KITS if you want to launch fast on a lean budget with proven layouts. Choose FORGE when you need unique interactive storytelling, custom integrations, or a distinct flagship brand presence.',
      },
    ],
  },
  {
    slug: 'mark',
    name: 'MARK',
    subtitle: 'BRANDING & VISUAL IDENTITY',
    shortSubtitle: 'Positioning, Logo & Brand Systems',
    accent: 'blue',
    description:
      'Sharp brand strategy, unforgettable logos, typography systems, packaging, and art direction crafted to command instant authority and stand out in crowded digital feeds.',
    href: '/products/mark',
    tagline: 'Build a brand people recognize in half a second.',
    heroCopy:
      'A forgettable brand pays a tax on every ad click. MARK builds sharp strategic positioning and bold visual identity systems designed for digital velocity, packaging, and long-term brand equity.',
    features: [
      {
        title: 'Brand Strategy & Positioning',
        detail: 'ICP research, competitive whitespace mapping, messaging pillars, and tone of voice that make your offer unmistakable.',
      },
      {
        title: 'Iconic Logo & Mark Systems',
        detail: 'Distinctive primary marks, wordmarks, favicons, and dark/light lockups engineered to scale from billboards to 16px tabs.',
      },
      {
        title: 'Complete Brand Guidelines',
        detail: 'Color tokens, typography hierarchy, layout grids, photography art direction, and social templates your whole team can use.',
      },
      {
        title: 'Packaging & Digital Collateral',
        detail: 'Unboxing-ready physical packaging, pitch decks, launch graphics, and ad-ready visual toolkits.',
      },
    ],
    integrations: ['Figma Design Systems', 'Adobe Creative Suite', 'Notion Brand Hub', 'Web Design Tokens'],
    faqs: [
      {
        q: 'Can you bundle MARK branding with a custom website?',
        a: 'Yes—our Brand + Flagship Web bundle is our most popular package for launching or rebranding high-growth businesses seamlessly.',
      },
    ],
  },
  {
    slug: 'pulse',
    name: 'PULSE',
    subtitle: 'PERFORMANCE ADS & GROWTH',
    shortSubtitle: 'Paid Media, Content & CRO Systems',
    accent: 'red',
    description:
      'Full-funnel Meta, Google, and TikTok paid acquisition paired with scroll-stopping creative production, landing page experimentation, and conversion tracking built for compounding ROAS.',
    href: '/products/pulse',
    tagline: 'Turn creative attention into predictable, profitable revenue.',
    heroCopy:
      'Great websites deserve relentless qualified traffic. PULSE unites high-tempo creative testing, disciplined media buying, and landing page CRO so every dollar spent works harder.',
    features: [
      {
        title: 'Multi-Channel Paid Media',
        detail: 'Structured Meta, TikTok, and Google Search/Shopping campaigns managed around real contribution margin and MER—not vanity clicks.',
      },
      {
        title: 'Weekly Ad Creative Sprints',
        detail: 'Thumb-stopping static ads, UGC hooks, motion reels, and modular angles tested every week to beat creative fatigue.',
      },
      {
        title: 'Server-Side Attribution & Tracking',
        detail: 'Clean Meta CAPI, GA4, and UTM pipelines so your ad platforms optimize on accurate purchase and lead signals.',
      },
      {
        title: 'Landing Page & Funnel CRO',
        detail: 'Continuous A/B testing on headlines, offers, product pages, and checkout steps to multiply conversion rates.',
      },
    ],
    integrations: ['Meta Ads & CAPI', 'Google Ads', 'TikTok Ads', 'GA4', 'Klaviyo', 'PostHog'],
    faqs: [
      {
        q: 'What ad spend level is PULSE designed for?',
        a: 'We partner with ambitious brands scaling from $3,000/mo up to $150,000+/mo in paid media, tailoring creative velocity and testing structure to your stage.',
      },
    ],
  },
];

export const TEMPLATE_CATALOG: TemplateProduct[] = [
  {
    id: 'velora-store',
    slug: 'velora-store',
    name: 'VELORA COMMERCE',
    tagline: 'Luxury Dark-Mode E-Commerce & Drop Storefront',
    category: 'E-Commerce',
    accent: 'blue',
    pricePersonal: 89,
    priceCommercial: 149,
    priceCustomSetup: 499,
    stack: ['React 19', 'Tailwind CSS', 'Cloudflare Workers', 'Stripe / Shopify'],
    pagesCount: 12,
    lighthouseScore: 99,
    image: '/images/showcase/velora.jpg',
    mockupType: 'photo',
    badge: 'BESTSELLER',
    demoDomain: 'velora.marcathinks.com',
    description:
      'Built for fashion, streetwear, and modern D2C flagships. Includes interactive lookbooks, slide-out smart cart drawer, drop countdown mode, and mobile-first product pages.',
    highlights: [
      '12 conversion-tuned pages including PLP, PDP, Lookbook & Drop Waitlist',
      'Slide-over cart drawer with free-shipping progress & cross-sell upsells',
      'Built-in SEO structured data (Product + Breadcrumb JSON-LD)',
      'Instant GitHub + Cloudflare Workers edge deployment config',
    ],
    includedPages: ['Home', 'Shop All', 'Product Detail', 'Lookbook', 'Drop Waitlist', 'Cart Drawer', 'About', 'Journal', 'FAQ', 'Contact'],
    uiPreview: {
      brandMark: 'VELORA',
      headline: 'ARCHIVE 04 DROP',
      subline: 'Monochrome Streetwear Flagship',
      cta: 'SHOP COLLECTION',
      stat1: '+184% AOV',
      stat2: '0.6s LCP',
      accentHex: '#0475FC',
    },
  },
  {
    id: 'kinetix-d2c',
    slug: 'kinetix-d2c',
    name: 'KINETIX D2C',
    tagline: 'High-Converting Mobile-First Subscription & Funnel Store',
    category: 'E-Commerce',
    accent: 'red',
    pricePersonal: 79,
    priceCommercial: 129,
    priceCustomSetup: 449,
    stack: ['React 19', 'Tailwind CSS', 'GSAP', 'Cloudflare Workers'],
    pagesCount: 10,
    lighthouseScore: 99,
    mockupType: 'phones-ui',
    badge: 'HIGH CVR',
    demoDomain: 'kinetix.marcathinks.com',
    description:
      'Engineered specifically for paid-social traffic from Meta and TikTok Ads. Features sticky mobile buy bars, bundle selectors, before/after proof modules, and UGC review reels.',
    highlights: [
      'Tiered bundle selector (1x, 2x, 3x + Subscribe & Save toggle)',
      'Dedicated advertorial & paid-traffic landing page variants',
      'Interactive ingredient/feature breakdown & verified review wall',
      'Sub-second mobile load speed to slash ad bounce rate',
    ],
    includedPages: ['Home', 'Bundle Builder', 'Ad Landing Page', 'Reviews', 'Science / Proof', 'Subscriptions', 'FAQ', 'Contact'],
    uiPreview: {
      brandMark: 'KINETIX',
      headline: 'FUEL PEAK OUTPUT',
      subline: 'D2C Performance Bundle Store',
      cta: 'SUBSCRIBE & SAVE',
      stat1: '4.9% CVR',
      stat2: '99 Mobile',
      accentHex: '#EB2B37',
    },
  },
  {
    id: 'aether-saas',
    slug: 'aether-saas',
    name: 'AETHER AI SAAS',
    tagline: 'Obsidian Glass Bento Template for AI & Software Startups',
    category: 'SaaS & AI',
    accent: 'blue',
    pricePersonal: 69,
    priceCommercial: 119,
    priceCustomSetup: 399,
    stack: ['React 19', 'TypeScript', 'Tailwind CSS', 'Cloudflare Workers'],
    pagesCount: 14,
    lighthouseScore: 100,
    image: '/images/showcase/aether.jpg',
    mockupType: 'photo',
    badge: 'NEW RELEASE',
    demoDomain: 'aether.marcathinks.com',
    description:
      'Designed for AI startups, developer platforms, and modern SaaS teams. Features live bento metric visualizations, annual/monthly pricing switches, docs, and changelog.',
    highlights: [
      '14 full pages: Features, Interactive Pricing, Docs, Changelog, Careers',
      'Interactive ROI / seat calculator & tier comparison table',
      'Dark-first obsidian palette with crisp electric blue accents',
      'Zero external bloat — 100/100 SEO & Accessibility scores',
    ],
    includedPages: ['Home', 'Features', 'Pricing', 'Integrations', 'Docs', 'Changelog', 'Blog', 'Waitlist', 'Contact'],
    uiPreview: {
      brandMark: 'AETHER AI',
      headline: 'INTELLIGENT TELEMETRY',
      subline: 'Autonomous AI Analytics Platform',
      cta: 'START FREE TRIAL',
      stat1: '3.2x Trials',
      stat2: '100 SEO',
      accentHex: '#0475FC',
    },
  },
  {
    id: 'vortex-agency',
    slug: 'vortex-agency',
    name: 'VORTEX AGENCY',
    tagline: 'Bold Creative & Performance Marketing Studio Template',
    category: 'Agency & Portfolio',
    accent: 'red',
    pricePersonal: 85,
    priceCommercial: 139,
    priceCustomSetup: 479,
    stack: ['React 19', 'GSAP ScrollTrigger', 'Tailwind CSS', 'Cloudflare Workers'],
    pagesCount: 11,
    lighthouseScore: 98,
    mockupType: 'laptop-ui',
    badge: 'POPULAR',
    demoDomain: 'vortex.marcathinks.com',
    description:
      'Built for creative studios, growth agencies, and consultants closing $5k–$50k retainers. Packed with dramatic editorial typography, case study proof decks, and multi-step lead capture.',
    highlights: [
      'Cinematic condensed typography + smooth scroll reveal choreography',
      'Filterable portfolio grid with full metrics-driven case study layouts',
      'Interactive Growth Audit & discovery call booking flow',
      'Worker API contact endpoint included out of the box',
    ],
    includedPages: ['Home', 'Portfolio', 'Case Study', 'Services', 'Pricing', 'About', 'Insights', 'Book Audit'],
    uiPreview: {
      brandMark: 'VORTEX',
      headline: 'SCALE PAID ACQUISITION',
      subline: 'Growth & Performance Agency Kit',
      cta: 'GET FREE AUDIT',
      stat1: '6.2x ROAS',
      stat2: '11.4% CVR',
      accentHex: '#EB2B37',
    },
  },
  {
    id: 'monolith-studio',
    slug: 'monolith-studio',
    name: 'MONOLITH STUDIO',
    tagline: 'Editorial Portfolio & Architecture Showcase System',
    category: 'Agency & Portfolio',
    accent: 'blue',
    pricePersonal: 75,
    priceCommercial: 129,
    priceCustomSetup: 429,
    stack: ['React 19', 'GSAP', 'Tailwind CSS', 'Cloudflare Workers'],
    pagesCount: 14,
    lighthouseScore: 99,
    mockupType: 'duo-ui',
    demoDomain: 'monolith.marcathinks.com',
    description:
      'Minimalist brutalist layout crafted for design studios, architects, photographers, and luxury consultants who want their visual work to command the entire screen.',
    highlights: [
      'Asymmetrical magazine grids & horizontal project showcase strips',
      'High-contrast dark/light alternating narrative chapters',
      'Ultra-fluid responsive breakpoints across 4K, laptop, and mobile',
      'Complete brand color & font token file for 5-minute rebranding',
    ],
    includedPages: ['Home', 'Selected Work', 'Project Detail', 'Studio', 'Process', 'Journal', 'Contact'],
    uiPreview: {
      brandMark: 'MONOLITH',
      headline: 'ARCHITECTURAL FORM',
      subline: 'Editorial Studio Showcase',
      cta: 'EXPLORE SPACES',
      stat1: '99 Perf',
      stat2: '14 Pages',
      accentHex: '#0475FC',
    },
  },
  {
    id: 'pulse-launch',
    slug: 'pulse-launch',
    name: 'PULSE LAUNCH LP',
    tagline: 'Ultra-Fast Waitlist, Product Drop & VSL Landing Page',
    category: 'Landing Page',
    accent: 'red',
    pricePersonal: 49,
    priceCommercial: 89,
    priceCustomSetup: 299,
    stack: ['React 19', 'Tailwind CSS', 'Cloudflare Workers'],
    pagesCount: 5,
    lighthouseScore: 100,
    mockupType: 'laptop-ui',
    demoDomain: 'pulse.marcathinks.com',
    description:
      'A razor-sharp, single-goal conversion weapon for product launches, digital courses, SaaS waitlists, and paid ad campaigns where every millisecond and scroll counts.',
    highlights: [
      '3 proven hero variations: VSL video, interactive product preview, and waitlist',
      'Built-in urgency countdown, social proof tickers & offer stack',
      'Cloudflare Worker form handler for instant lead capture',
      'Under 140 KB total page weight for instant ad-click rendering',
    ],
    includedPages: ['Launch Home', 'Offer Breakdown', 'Checkout / Inquiry', 'Thank You', 'Legal'],
    uiPreview: {
      brandMark: 'PULSE LP',
      headline: 'LAUNCH WITH VELOCITY',
      subline: 'High-Converting Drop & Offer Funnel',
      cta: 'CLAIM EARLY ACCESS',
      stat1: '18.2% Opt-in',
      stat2: '100 Speed',
      accentHex: '#EB2B37',
    },
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'custom-websites',
    number: '01.',
    title: 'CUSTOM WEBSITES',
    shortDesc:
      'Bespoke websites engineered to turn heads and drive measurable revenue—every pixel designed with strategic intent and deployed on ultra-fast Cloudflare edge infrastructure.',
    fullDesc:
      'From bold agency flagships to custom headless e-commerce storefronts, we architect, design, animate, and engineer websites from scratch so your brand feels unmistakably category-leading on desktop and mobile.',
    accent: 'blue',
    ctaLabel: 'VIEW WORK',
    ctaHref: '/portfolio',
    deliverables: [
      'Conversion UX Architecture & Wireframing',
      'Bespoke UI & Kinetic Motion Design (GSAP)',
      'React / TypeScript / Cloudflare Workers Engineering',
      'Headless E-Commerce, CMS & Payment Integrations',
      'Technical SEO, Core Web Vitals & Analytics Setup',
    ],
    bentoCards: [
      { label: 'VELORA FLAGSHIP', metric: '+64% CVR', tag: 'E-COMMERCE', accent: 'blue', image: '/images/showcase/velora.jpg' },
      { label: 'EDGE SPEED', metric: '0.6s LCP', tag: 'CLOUDFLARE', accent: 'red' },
      { label: 'NOVABRAND WEB', metric: '+310% LEADS', tag: 'CUSTOM BUILD', accent: 'blue' },
      { label: 'AETHER PORTAL', metric: '100 SEO', tag: 'SAAS UI', accent: 'blue', image: '/images/showcase/aether.jpg' },
      { label: 'KRONOS DROP', metric: '50K USERS', tag: 'ZERO LATENCY', accent: 'red' },
      { label: 'CONVERSION UX', metric: '99 MOBILE', tag: 'LIGHTHOUSE', accent: 'blue' },
    ],
  },
  {
    id: 'website-templates',
    number: '02.',
    title: 'WEBSITE TEMPLATES',
    shortDesc:
      'Production-ready website templates built with the exact same design engineering as our custom studio work. Purchase from our store, customize fast, or let our team set it up in 72 hours.',
    fullDesc:
      'Our Marcathinks KITS store gives founders, stores, and studios instant access to conversion-ready, blazing-fast website templates with clean code, Figma tokens, and optional done-for-you brand customization.',
    accent: 'red',
    ctaLabel: 'BROWSE STORE',
    ctaHref: '/store',
    deliverables: [
      'Instant Full Source Code (React + Tailwind + TS)',
      'Commercial & Agency Multi-Project Licenses',
      'Optional 72-Hour Express Brand Customization',
      '1-Click GitHub + Cloudflare Workers Deploy Setup',
      'Lifetime Compatibility Updates & Support',
    ],
    bentoCards: [
      { label: 'VELORA KIT', metric: '$149', tag: 'E-COMMERCE', accent: 'blue', image: '/images/showcase/velora.jpg' },
      { label: 'KINETIX D2C', metric: '$129', tag: 'MOBILE FIRST', accent: 'red' },
      { label: 'AETHER SAAS', metric: '$119', tag: 'AI / TECH', accent: 'blue', image: '/images/showcase/aether.jpg' },
      { label: 'VORTEX AGENCY', metric: '$139', tag: 'PORTFOLIO', accent: 'red' },
      { label: 'EXPRESS SETUP', metric: '72 HOURS', tag: 'DONE FOR YOU', accent: 'blue' },
      { label: 'PULSE LAUNCH', metric: '$89', tag: 'LANDING PAGE', accent: 'red' },
    ],
  },
  {
    id: 'branding-identity',
    number: '03.',
    title: 'BRANDING & IDENTITY',
    shortDesc:
      'Unmistakable brand positioning, iconic marks, visual systems, and art direction designed to command instant authority across web, social, packaging, and paid campaigns.',
    fullDesc:
      'Great marketing starts with a sharp point of view. We craft cohesive brand worlds—logos, typography, dual-tone color systems, voice, and packaging—that make customers choose you before comparing price.',
    accent: 'blue',
    ctaLabel: 'EXPLORE MARK',
    ctaHref: '/products/mark',
    deliverables: [
      'Brand Positioning & Competitive Strategy',
      'Logo Marks, Wordmarks & Icon Systems',
      'Typography, Color & Art Direction Guidelines',
      'Packaging Design & Social Identity Kits',
      'Pitch Decks & Launch Brand Collateral',
    ],
    bentoCards: [
      { label: 'VISUAL DNA', metric: '100% BESPOKE', tag: 'IDENTITY', accent: 'blue' },
      { label: 'SOLARIS REBRAND', metric: '68% REPEAT', tag: 'PACKAGING', accent: 'red' },
      { label: 'TYPE SYSTEMS', metric: 'EDITORIAL', tag: 'ART DIRECTION', accent: 'blue' },
      { label: 'BRAND GUIDELINES', metric: 'FIGMA HUB', tag: 'DESIGN OPS', accent: 'red' },
      { label: 'SOCIAL TOOLKIT', metric: '40+ ASSETS', tag: 'TEMPLATES', accent: 'blue' },
      { label: 'RECALL LIFT', metric: '+2.8x', tag: 'BRAND EQUITY', accent: 'red' },
    ],
  },
  {
    id: 'performance-ads',
    number: '04.',
    title: 'PERFORMANCE ADS',
    shortDesc:
      'Full-funnel Meta, Google, and TikTok paid acquisition backed by relentless creative testing, clean server-side tracking, and conversion landing pages engineered for profitable scale.',
    fullDesc:
      'We don’t boost posts—we build disciplined customer acquisition engines. Every campaign connects sharp ad creative, server-side attribution, and high-converting landing pages tuned for real contribution margin.',
    accent: 'red',
    ctaLabel: 'EXPLORE PULSE',
    ctaHref: '/products/pulse',
    deliverables: [
      'Meta, TikTok & Google Ads Full-Funnel Management',
      'Weekly Ad Creative & Hook Testing Sprints',
      'Server-Side Meta CAPI & GA4 Conversion Tracking',
      'Dedicated High-Converting Paid Traffic Landing Pages',
      'Live Weekly ROAS, MER & CPA Reporting',
    ],
    bentoCards: [
      { label: 'META + TIKTOK', metric: '5.4x ROAS', tag: 'PAID SOCIAL', accent: 'red' },
      { label: 'CPA REDUCTION', metric: '-41% CAC', tag: 'OPTIMIZATION', accent: 'blue' },
      { label: 'CREATIVE VELOCITY', metric: '12 ADS/WK', tag: 'TESTING', accent: 'red' },
      { label: 'SERVER CAPI', metric: '98% MATCH', tag: 'ATTRIBUTION', accent: 'blue' },
      { label: 'LANDING CRO', metric: '11.4% CVR', tag: 'FUNNELS', accent: 'red' },
      { label: 'MANAGED SPEND', metric: '$4.2M+', tag: 'SCALE', accent: 'blue' },
    ],
  },
  {
    id: 'content-growth',
    number: '05.',
    title: 'CONTENT & GROWTH',
    shortDesc:
      'Scroll-stopping creative production, conversion copywriting, email retention flows, and CRO experimentation that turn first-time clicks into repeat brand evangelists.',
    fullDesc:
      'Acquisition only scales when your content, messaging, and lifecycle flows convert and retain. We engineer creative content systems, high-converting copy, and automated lifecycle loops that compound revenue month after month.',
    accent: 'blue',
    ctaLabel: 'START GROWING',
    ctaHref: '/contact',
    deliverables: [
      'Conversion Copywriting & Offer Positioning',
      'Short-Form Video, UGC & Product Art Direction',
      'Email & WhatsApp Lifecycle / Retention Flows',
      'A/B Testing & Funnel Conversion Rate Optimization',
      'Organic Content & Launch Campaign Playbooks',
    ],
    bentoCards: [
      { label: 'HOOK RETENTION', metric: '46% 3-SEC', tag: 'SHORT FORM', accent: 'blue' },
      { label: 'EMAIL FLOWS', metric: '34% REV', tag: 'RETENTION', accent: 'red' },
      { label: 'A/B VELOCITY', metric: '4 TESTS/MO', tag: 'CRO LAB', accent: 'blue' },
      { label: 'LAUNCH HYPE', metric: '48K LEADS', tag: 'WAITLIST', accent: 'red' },
      { label: 'OFFER COPY', metric: '+72% CTR', tag: 'MESSAGING', accent: 'blue' },
      { label: 'LTV GROWTH', metric: '+1.9x', tag: 'LIFECYCLE', accent: 'red' },
    ],
  },
];

export const PARTNER_LOGOS_ROW_1 = [
  'VELORA',
  'KINETIX',
  'AETHER AI',
  'SOLARIS',
  'NOVABRAND',
  'VORTEX',
  'MONOLITH',
];

export const PARTNER_LOGOS_ROW_2 = [
  'KRONOS',
  'NEUROCOMMERCE',
  'LYRA LABS',
  'STRATA CO.',
  'OBSIDIAN',
  'HYPERION',
  'PULSE MEDIA',
];

export const HOME_FAQS = [
  {
    q: 'What is the difference between your Template Store and Custom Website builds?',
    a: 'Our Template Store (KITS) gives you immediate access to pre-engineered, agency-grade website templates you can buy, customize, and launch in days at a fraction of custom cost. Our Custom Website Studio (FORGE) designs and engineers a 100% bespoke website from scratch tailored to your exact brand story, unique interactions, and custom integrations.',
  },
  {
    q: 'Can Marcathinks customize a template I buy from your store?',
    a: 'Absolutely! Every template includes an optional 72-Hour Express Customization tier where our team plugs in your brand logo, colors, typography, copy, product catalog, custom domain, and deploys it directly to your Cloudflare + GitHub account.',
  },
  {
    q: 'How do I request a custom website, branding, or performance ads quote?',
    a: 'Click "Start a Project" in the navigation bar or visit our Contact page to share your goals, timeline, and budget range. You will receive a confirmation reference immediately, and our strategy lead will reply within 24 hours to schedule a free 30-minute discovery session.',
  },
  {
    q: 'Why do you build and deploy websites on Cloudflare Workers?',
    a: 'Cloudflare Workers runs your website across 300+ global edge locations with zero cold-start bottlenecks, built-in DDoS protection, automatic GitHub CI/CD deployments, and sub-second page loads—giving your SEO and paid-ad landing pages an immediate conversion advantage.',
  },
  {
    q: 'Do you handle both Branding and Marketing after the website goes live?',
    a: 'Yes! Marcathinks is built as an end-to-end growth partner. We can build your brand identity (MARK), launch your custom website or customized template (FORGE / KITS), and immediately scale qualified traffic through Meta, TikTok, and Google Ads (PULSE).',
  },
  {
    q: 'How will we stay updated on project progress?',
    a: 'Every client gets a dedicated Slack/WhatsApp channel, live Cloudflare preview links updated continuously via GitHub, weekly Loom walkthroughs, and transparent milestone tracking so you are never left guessing.',
  },
  {
    q: 'Can you integrate e-commerce checkouts, WhatsApp, CRM, or payment gateways?',
    a: 'Yes. We seamlessly integrate Shopify Storefront, Stripe, Midtrans, Xendit, Meta Conversions API, Google Analytics 4, HubSpot, Klaviyo, and custom Cloudflare Worker API endpoints.',
  },
  {
    q: 'What technologies power Marcathinks websites and templates?',
    a: 'We specialize in React 19, TypeScript, Tailwind CSS, Astro, Next.js, GSAP ScrollTrigger for silky 60fps motion, and Cloudflare Workers + GitHub for modern edge hosting.',
  },
  {
    q: 'Do you offer ongoing support, CRO testing, and retainers?',
    a: 'Yes! After launch we offer flexible growth retainers covering continuous A/B conversion testing, new landing page drops, ad creative production, and priority technical support.',
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'template-vs-custom-website-when-to-pick-which',
    category: 'Templates',
    accent: 'blue',
    title: 'TEMPLATE VS. CUSTOM WEBSITE: HOW SMART BRANDS DECIDE IN 2026',
    excerpt:
      'Why launching fast on a conversion-engineered template can beat a 4-month custom build—and the exact inflection point when custom architecture pays 10x.',
    readTime: '5 min read',
    date: 'Dec 2026',
    author: 'Marcathinks Strategy Desk',
    sections: [
      {
        heading: 'Speed Is an Unfair Advantage Early On',
        body: 'Most early-stage stores and SaaS startups lose months debating wireframes before validating their offer with real paid traffic. Starting with an agency-grade template gets you live in 72 hours with proven hierarchy, crisp mobile UX, and zero technical debt.',
      },
      {
        heading: 'When Custom Engineering Multiplies Brand Equity',
        body: 'Once you have product-market fit, steady ad spend, or complex commerce flows—like bundle builders, high-concurrency product drops, or interactive storytelling—a custom FORGE build turns your website into a defensible moat competitors cannot copy.',
      },
      {
        heading: 'The Hybrid Playbook We Use at Marcathinks',
        body: 'Start lean with a customized KITS template to prove offer economics and creative hooks via PULSE paid ads, then reinvest winning profits into bespoke visual systems and custom interactive architecture.',
      },
    ],
  },
  {
    slug: 'dual-brain-branding-logic-meets-instinct',
    category: 'Branding',
    accent: 'red',
    title: 'LEFT EYE LOGIC, RIGHT EYE INSTINCT: THE MARCATHINKS BRAND FORMULA',
    excerpt:
      'Pretty design without conversion logic burns ad budget. Pure performance hacks without brand craft hit a ceiling. Here is how both eyes work together.',
    readTime: '6 min read',
    date: 'Nov 2026',
    author: 'Marcathinks Creative Lab',
    sections: [
      {
        heading: 'Why Aesthetics Alone Fail Paid Acquisition',
        body: 'When a visitor clicks a Meta or TikTok ad, you have under three seconds to confirm relevance, communicate differentiation, and reduce risk. Clear value hierarchy always beats cryptic minimalism.',
      },
      {
        heading: 'Why Pure Direct-Response Looks Cheap Over Time',
        body: 'Aggressive popups and generic templates erode pricing power. Iconic typography, disciplined negative space, and unforgettable brand symbols let you charge premium margins while keeping conversion rates sky-high.',
      },
    ],
  },
  {
    slug: 'why-edge-speed-wins-paid-ads-roas',
    category: 'Growth & Ads',
    accent: 'blue',
    title: 'EVERY 500MS OF LATENCY KILLS YOUR META ADS ROAS—HERE IS THE FIX',
    excerpt:
      'Why deploying landing pages and storefronts on Cloudflare Workers cuts mobile bounce rates by up to 32% before you touch a single ad bid.',
    readTime: '4 min read',
    date: 'Nov 2026',
    author: 'Marcathinks Engineering',
    sections: [
      {
        heading: 'The Hidden Tax Inside Ad Clicks',
        body: 'You pay the exact same CPM whether your landing page renders in 0.5 seconds or 4.2 seconds. Yet nearly a third of mobile ad clickers abandon before a bloated page finishes painting.',
      },
      {
        heading: 'Cloudflare Edge + Lean React Architecture',
        body: 'By pairing lightweight static edge assets on Cloudflare Workers with crisp server-side CAPI tracking, both human shoppers and ad algorithms get faster, cleaner conversion signals.',
      },
    ],
  },
  {
    slug: 'high-converting-ecommerce-anatomy',
    category: 'Web Strategy',
    accent: 'red',
    title: 'ANATOMY OF A 5% CONVERSION RATE E-COMMERCE STOREFRONT',
    excerpt:
      'The 7 structural details we audit on every D2C store—from above-the-fold clarity to slide-out cart upsells and frictionless mobile checkout.',
    readTime: '7 min read',
    date: 'Oct 2026',
    author: 'Marcathinks CRO Team',
    sections: [
      {
        heading: 'Make the Value Proposition Scannable in 2 Seconds',
        body: 'Pair an unambiguous headline with tactile product photography, clear social proof, and an immediately visible primary CTA on every mobile viewport.',
      },
      {
        heading: 'Engineer the Slide-Out Cart for Higher AOV',
        body: 'Free-shipping threshold meters, one-tap complementary upsells, and clear delivery estimates inside the cart drawer consistently lift average order value by 18–30%.',
      },
    ],
  },
];
