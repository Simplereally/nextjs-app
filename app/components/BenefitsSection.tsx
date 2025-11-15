import type { ReactNode } from 'react';
import { benefits } from '@/app/data/benefits';

/**
 * Benefits section component displaying why customers should choose us
 * Server Component - static content rendered on server
 */
export function BenefitsSection(): ReactNode {
  return (
    <section id="benefits" className="section-benefits">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Why Choose Us</h2>
          <p className="section-description">
            Committed to quality, sustainability, and your skin&apos;s health
          </p>
        </div>
        <div className="benefits-grid">
          {benefits.map((benefit) => (
            <div key={benefit.id} className="benefit-card">
              <div className="benefit-icon" aria-hidden="true">{benefit.icon}</div>
              <h3 className="benefit-title">{benefit.title}</h3>
              <p className="benefit-description">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
