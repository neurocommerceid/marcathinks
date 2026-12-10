# Marcathinks

Official website and Website Template Store for **Marcathinks** — Branding, Custom Websites, Website Templates (KITS), and Performance Growth Studio.

Built with **React 19 + TypeScript + Tailwind CSS v4 + GSAP ScrollTrigger + Splide.js**, deployed globally on **Cloudflare Workers (Static Assets + Edge API)**.

## Features
- **Full Multi-Page Architecture:** Home, Template Store (`/store`), Portfolio (`/portfolio`), Services (`/services`), Product Suite (`/products/kits`, `/products/forge`, `/products/mark`, `/products/pulse`), About (`/about`), Blogs (`/blogs`), Contact (`/contact`), and Legal pages.
- **Interactive Website Template Store:** Category filtering, search, Desktop/Mobile preview modal, tiered license selection (`Personal`, `Commercial`, `72h Express Setup`), and live order submission via Cloudflare Worker API.
- **Signature Motion & Visual System:** Pure `#000000` canvas with Marcathinks' heterochromia logo accents (**Electric Blue `#0475FC`** & **Crimson Red `#EB2B37`**), floating glassmorphic navbar, 4-column curtain page transitions, Splide horizontal showcase carousel, pinned white GSAP ScrollTrigger "Our Services" portal, notched folder-tab Services accordion, dual-row logo marquee, animated dual-blob atmospheric CTA with live Jakarta & London clocks, and full-bleed footer ticker.
- **Cloudflare Workers Edge Backend:** `/api/health` and `/api/inquiry` running directly on the edge alongside SPA Static Assets (`not_found_handling: "single-page-application"`).

## Local Development
```bash
npm install
npm run dev          # Vite frontend dev server
npm run dev:worker   # Build + local Cloudflare Worker preview (wrangler dev)
npm run build        # TypeScript check + production build to ./dist
npm run deploy       # Build + deploy to Cloudflare Workers
```

## GitHub + Cloudflare Workers Auto-Deploy
Connect this GitHub repository in the **Cloudflare Dashboard → Workers & Pages → marcathinks → Settings → Builds & Deployments** (or add `CLOUDFLARE_API_TOKEN` & `CLOUDFLARE_ACCOUNT_ID` secrets in GitHub for the included `.github/workflows/deploy.yml` workflow):
- **Build command:** `npm run build`
- **Deploy command:** `npx wrangler deploy`
