import type { ReactNode } from 'react';
import Link from 'next/link';
import { products } from '@/app/lib/products';

/**
 * Products section component displaying product grid
 * Server Component - data is static and pre-rendered
 */
export function ProductsSection(): ReactNode {
  return (
    <section id="products" className="section-products">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Our Bestsellers</h2>
          <p className="section-description">
            Carefully crafted formulas designed to nourish, protect, and rejuvenate your skin
          </p>
        </div>
        <div className="products-grid">
          {products.map((product) => (
            /* 
             * Accessibility Fix: Removed nested button inside link - entire card is now clickable
             * The link's accessible name is computed from its content (product name + description + price)
             * which provides screen reader users with full context
             */
            <Link 
              key={product.id} 
              href={`/products/${product.id}`}
              className="product-card-link"
            >
              <article className="product-card">
                <div className="product-icon" aria-hidden="true">{product.icon}</div>
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">{product.description}</p>
                <div className="product-footer">
                  <span className="product-price" aria-label={`Price: ${product.price}`}>
                    {product.price}
                  </span>
                  {/* Visual indicator only - link handles navigation */}
                  <span className="view-details-text" aria-hidden="true">View Details →</span>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
