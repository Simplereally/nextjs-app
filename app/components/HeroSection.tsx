import type { ReactNode } from 'react';

/**
 * Hero section component for the landing page
 * Server Component - no client-side interactivity needed
 */
export function HeroSection(): ReactNode {
  return (
    <section className="hero-main">
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">
            Discover Your Natural Glow
          </h1>
          <p className="hero-subtitle">
            Premium skincare formulated with nature&apos;s finest ingredients for healthy, radiant skin
          </p>
          <div className="hero-ctas">
            {/* Accessibility: ARIA labels provide context for screen readers */}
            <a 
              href="#products" 
              className="btn btn-primary"
              aria-label="Shop our skincare products now"
            >
              Shop Now
            </a>
            <a 
              href="#benefits" 
              className="btn btn-secondary"
              aria-label="Learn more about our skincare benefits"
            >
              Learn More
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
