import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProductById, getAllProductIds } from '@/app/lib/products';
import { AddToCartButton } from './add-to-cart-button';
import './product-detail.css';

/**
 * Generate static params for all product pages
 * Enables static generation at build time for optimal performance
 */
export function generateStaticParams() {
  const productIds = getAllProductIds();
  return productIds.map((id) => ({
    id,
  }));
}

/**
 * Generate metadata for product pages (SEO optimization)
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    return {
      title: 'Product Not Found',
    };
  }

  return {
    title: `${product.name} | Premium Skincare`,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      type: 'website',
    },
  };
}

/**
 * Product Detail Page Component
 * Server Component for optimal performance and SEO
 */
export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProductById(id);

  // Handle product not found
  if (!product) {
    notFound();
  }

  return (
    <div className="product-detail-page">
      {/* Navigation - Accessibility: Proper nav landmark with aria-label */}
      <nav className="product-nav" aria-label="Product navigation">
        <div className="container">
          <Link 
            href="/" 
            className="back-link"
            aria-label="Go back to all products"
          >
            ← Back to Products
          </Link>
        </div>
      </nav>

      {/* Main content landmark for accessibility */}
      <main>
      {/* Product Hero Section */}
      <section className="product-hero" aria-labelledby="product-title">
        <div className="container">
          <div className="product-hero-content">
            <div className="product-hero-icon" aria-hidden="true">
              {product.icon}
            </div>
            <div className="product-hero-info">
              {/* Accessibility: ID for aria-labelledby reference */}
              <h1 id="product-title" className="product-title">{product.name}</h1>
              <p className="product-subtitle">{product.description}</p>
              <div className="product-meta">
                <span className="product-price-large">{product.price}</span>
                <span className="product-size">{product.size}</span>
              </div>
              <AddToCartButton productName={product.name} />
            </div>
          </div>
        </div>
      </section>

      {/* Product Details Grid */}
      <section className="product-details-section">
        <div className="container">
          <div className="product-details-grid">
            {/* Description */}
            <div className="detail-card">
              <h2 className="detail-title">About This Product</h2>
              <p className="detail-text">{product.longDescription}</p>
            </div>

            {/* Benefits */}
            <div className="detail-card">
              <h2 id="benefits-heading" className="detail-title">Key Benefits</h2>
              <ul className="benefit-list" aria-labelledby="benefits-heading">
                {product.benefits.map((benefit, index) => (
                  <li key={index} className="benefit-item">
                    <span className="benefit-icon">✓</span>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>

            {/* Ingredients */}
            <div className="detail-card">
              <h2 id="ingredients-heading" className="detail-title">Key Ingredients</h2>
              <ul className="ingredient-list" aria-labelledby="ingredients-heading">
                {product.ingredients.map((ingredient, index) => (
                  <li key={index} className="ingredient-item">
                    {ingredient}
                  </li>
                ))}
              </ul>
            </div>

            {/* How to Use */}
            <div className="detail-card">
              <h2 className="detail-title">How to Use</h2>
              <p className="detail-text">{product.howToUse}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="product-cta-section" aria-label="Purchase section">
        <div className="container">
          <div className="product-cta-content">
            <div className="product-cta-info">
              <h2 className="product-cta-title">{product.name}</h2>
              <p className="product-cta-price" aria-label={`Price: ${product.price}`}>
                {product.price}
              </p>
            </div>
            <AddToCartButton productName={product.name} />
          </div>
        </div>
      </section>
      </main>

      {/* Footer - Accessibility: Proper contentinfo landmark */}
      <footer className="product-footer" role="contentinfo">
        <div className="container">
          <p className="footer-text">
            © {new Date().getFullYear()} Premium Skincare. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
