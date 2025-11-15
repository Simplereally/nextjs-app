import type { ReactNode } from 'react';
import {
  HeroSection,
  ProductsSection,
  BenefitsSection,
  TestimonialsSection,
  CTASection,
  Footer
} from '@/app/components';

/**
 * Home page component - Skincare product landing page
 * Server Component by default for optimal performance
 * 
 * Refactored to use composable components for better maintainability
 */
export default function Home(): ReactNode {
  return (
    <div className="page">
      {/* Skip to main content link for keyboard navigation accessibility */}
      <a href="#main-content" className="skip-to-main">
        Skip to main content
      </a>
      <HeroSection />
      {/* Main landmark for screen reader navigation */}
      <main id="main-content">
        <ProductsSection />
        <BenefitsSection />
        <TestimonialsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
