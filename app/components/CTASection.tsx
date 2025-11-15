import type { ReactNode } from 'react';

/**
 * Call to Action section component
 * Server Component - static marketing content
 */
export function CTASection(): ReactNode {
  return (
    <section className="section-cta">
      <div className="container">
        <div className="cta-content">
          <h2 className="cta-title">Ready to Transform Your Skin?</h2>
          <p className="cta-description">
            Start your journey to healthier, more radiant skin today
          </p>
          {/* Accessibility: Descriptive ARIA label for screen readers */}
          <a 
            href="#products" 
            className="btn btn-primary btn-large"
            aria-label="Shop our full collection of premium skincare products"
          >
            Shop Our Collection
          </a>
        </div>
      </div>
    </section>
  );
}
