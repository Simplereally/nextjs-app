import type { ReactNode } from 'react';
import { testimonials } from '@/app/data/testimonials';
import { StarRating } from '@/app/components';

/**
 * Testimonials section component displaying customer reviews
 * Server Component - static testimonials pre-rendered
 */
export function TestimonialsSection(): ReactNode {
  return (
    <section className="section-testimonials">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">What Our Customers Say</h2>
          <p className="section-description">
            Join thousands of satisfied customers experiencing transformative results
          </p>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <article key={testimonial.id} className="testimonial-card">
              <StarRating rating={testimonial.rating} />
              <blockquote className="testimonial-content">
                &ldquo;{testimonial.content}&rdquo;
              </blockquote>
              <footer className="testimonial-footer">
                <cite className="testimonial-name">{testimonial.name}</cite>
                <span className="testimonial-role">{testimonial.role}</span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
