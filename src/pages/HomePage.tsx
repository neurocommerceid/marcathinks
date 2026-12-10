import React from 'react';
import { HeroShowcase } from '../components/home/HeroShowcase';
import { ProductsSection } from '../components/home/ProductsSection';
import { ServicesPortal } from '../components/home/ServicesPortal';
import { ServicesAccordion } from '../components/home/ServicesAccordion';
import { PartnersAndFaq } from '../components/home/PartnersAndFaq';
import { AtmosphericCtaAndStandards } from '../components/home/AtmosphericCtaAndStandards';

export const HomePage: React.FC = () => {
  return (
    <main className="bg-white text-[#0A0A0E]">
      <HeroShowcase />
      <ProductsSection />
      <ServicesPortal />
      <ServicesAccordion />
      <PartnersAndFaq />
      <AtmosphericCtaAndStandards />
    </main>
  );
};
