import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { TransitionProvider } from './context/TransitionContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';

const StorePage = lazy(() => import('./pages/StorePage').then((m) => ({ default: m.StorePage })));
const PortfolioPage = lazy(() => import('./pages/PortfolioPage').then((m) => ({ default: m.PortfolioPage })));
const ServicesPage = lazy(() => import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage })));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage').then((m) => ({ default: m.ProductDetailPage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const BlogsPage = lazy(() => import('./pages/BlogsPage').then((m) => ({ default: m.BlogsPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const LegalPage = lazy(() => import('./pages/LegalPage').then((m) => ({ default: m.LegalPage })));

const RouteFallback = () => (
  <div className="min-h-screen bg-white flex items-center justify-center">
    <div className="h-8 w-8 rounded-full border-2 border-black/15 border-t-[#0475FC] animate-spin" />
  </div>
);

export function App() {
  return (
    <BrowserRouter>
      <TransitionProvider>
        <div className="min-h-screen w-full max-w-[100vw] overflow-x-clip bg-white text-[#0A0A0E] flex flex-col">
          <Navbar />
          <div className="flex-1">
            <Suspense fallback={<RouteFallback />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/store" element={<StorePage />} />
                <Route path="/products/kits" element={<StorePage />} />
                <Route path="/products/:slug" element={<ProductDetailPage />} />
                <Route path="/portfolio" element={<PortfolioPage />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/blogs" element={<BlogsPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/privacy-policy" element={<LegalPage mode="privacy" />} />
                <Route path="/terms" element={<LegalPage mode="terms" />} />
                <Route path="*" element={<HomePage />} />
              </Routes>
            </Suspense>
          </div>
          <Footer />
        </div>
      </TransitionProvider>
    </BrowserRouter>
  );
}

export default App;
