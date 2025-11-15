import { describe, it, expect, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import Home from '@/app/page';
import { products } from '@/app/lib/products';

// Mock Next.js Link component
vi.mock('next/link', () => ({
  default: ({ children, href, className }: { children: React.ReactNode; href: string; className?: string }) => (
    <a href={href} className={className}>
      {children}
    </a>
  ),
}));

describe('Home Page', () => {
  describe('Hero Section', () => {
    it('renders the main hero title', () => {
      render(<Home />);
      const heading = screen.getByRole('heading', { name: /discover your natural glow/i, level: 1 });
      expect(heading).toBeInTheDocument();
    });

    it('renders the hero subtitle with correct text', () => {
      render(<Home />);
      expect(
        screen.getByText(/premium skincare formulated with nature's finest ingredients/i)
      ).toBeInTheDocument();
    });

    it('renders Shop Now and Learn More CTAs', () => {
      render(<Home />);
      // Accessibility improvement: Links have descriptive ARIA labels, test visible text
      const shopNowBtn = screen.getByText(/shop now/i);
      const learnMoreBtn = screen.getByText(/learn more/i);
      
      expect(shopNowBtn).toBeInTheDocument();
      expect(shopNowBtn).toHaveAttribute('href', '#products');
      expect(learnMoreBtn).toBeInTheDocument();
      expect(learnMoreBtn).toHaveAttribute('href', '#benefits');
    });

    it('applies correct CSS classes to hero elements', () => {
      render(<Home />);
      const heroSection = screen.getByRole('heading', { level: 1 }).closest('section');
      expect(heroSection).toHaveClass('hero-main');
    });
  });

  describe('Products Section', () => {
    it('renders the products section heading', () => {
      render(<Home />);
      expect(screen.getByRole('heading', { name: /our bestsellers/i, level: 2 })).toBeInTheDocument();
    });

    it('renders section description', () => {
      render(<Home />);
      expect(
        screen.getByText(/carefully crafted formulas designed to nourish/i)
      ).toBeInTheDocument();
    });

    it('renders all products from the products data', () => {
      render(<Home />);
      
      products.forEach((product) => {
        expect(screen.getByRole('heading', { name: product.name, level: 3 })).toBeInTheDocument();
      });
    });

    it('displays product details correctly', () => {
      render(<Home />);
      
      const hydratingSerum = products.find(p => p.id === '1');
      if (!hydratingSerum) throw new Error('Product not found');

      expect(screen.getByText(hydratingSerum.description)).toBeInTheDocument();
      expect(screen.getByText(hydratingSerum.price)).toBeInTheDocument();
      expect(screen.getByText(hydratingSerum.icon)).toBeInTheDocument();
    });

    it('renders product links with correct href attributes', () => {
      render(<Home />);
      
      products.forEach((product) => {
        const productLink = screen.getByRole('link', { name: new RegExp(product.name, 'i') });
        expect(productLink).toHaveAttribute('href', `/products/${product.id}`);
      });
    });

    it('renders View Details text for each product', () => {
      render(<Home />);
      // Accessibility improvement: Changed from buttons to text spans to avoid nested interactive elements
      const viewDetailsTexts = screen.getAllByText(/view details/i);
      expect(viewDetailsTexts).toHaveLength(products.length);
    });

    it('product cards have descriptive aria-labels', () => {
      render(<Home />);
      const firstProduct = products[0];
      // Accessibility: Link's accessible name is computed from its content
      // This includes product name, description, and price - providing full context
      const productLink = screen.getByRole('link', {
        name: new RegExp(`${firstProduct.name}.*\\${firstProduct.price}`, 'i')
      });
      expect(productLink).toBeInTheDocument();
      expect(productLink).toHaveAttribute('href', `/products/${firstProduct.id}`);
    });

    it('renders products as articles for semantic HTML', () => {
      render(<Home />);
      const productArticles = screen.getAllByRole('article').filter(
        article => article.className.includes('product-card')
      );
      expect(productArticles.length).toBeGreaterThan(0);
    });

    it('uses proper section id for anchor navigation', () => {
      const { container } = render(<Home />);
      const productsSection = container.querySelector('#products');
      expect(productsSection).toBeInTheDocument();
    });
  });

  describe('Benefits Section', () => {
    it('renders the Why Choose Us heading', () => {
      render(<Home />);
      expect(screen.getByRole('heading', { name: /why choose us/i, level: 2 })).toBeInTheDocument();
    });

    it('renders section description', () => {
      render(<Home />);
      expect(
        screen.getByText(/committed to quality, sustainability, and your skin's health/i)
      ).toBeInTheDocument();
    });

    it('renders all four benefit cards', () => {
      render(<Home />);
      
      expect(screen.getByRole('heading', { name: /natural ingredients/i, level: 3 })).toBeInTheDocument();
      expect(screen.getByRole('heading', { name: /dermatologist tested/i, level: 3 })).toBeInTheDocument();
      expect(screen.getByRole('heading', { name: /cruelty free/i, level: 3 })).toBeInTheDocument();
      expect(screen.getByRole('heading', { name: /sustainable packaging/i, level: 3 })).toBeInTheDocument();
    });

    it('displays benefit icons with aria-hidden attribute', () => {
      const { container } = render(<Home />);
      const benefitIcons = container.querySelectorAll('.benefit-icon[aria-hidden="true"]');
      expect(benefitIcons.length).toBe(4);
    });

    it('renders benefit descriptions correctly', () => {
      render(<Home />);
      
      expect(
        screen.getByText(/formulated with plant-based extracts and organic compounds/i)
      ).toBeInTheDocument();
      expect(
        screen.getByText(/clinically proven formulas tested by leading dermatologists/i)
      ).toBeInTheDocument();
      expect(
        screen.getByText(/never tested on animals/i)
      ).toBeInTheDocument();
      expect(
        screen.getByText(/eco-conscious packaging made from recyclable materials/i)
      ).toBeInTheDocument();
    });

    it('uses proper section id for anchor navigation', () => {
      const { container } = render(<Home />);
      const benefitsSection = container.querySelector('#benefits');
      expect(benefitsSection).toBeInTheDocument();
    });
  });

  describe('Testimonials Section', () => {
    it('renders the testimonials section heading', () => {
      render(<Home />);
      expect(screen.getByRole('heading', { name: /what our customers say/i, level: 2 })).toBeInTheDocument();
    });

    it('renders section description', () => {
      render(<Home />);
      expect(
        screen.getByText(/join thousands of satisfied customers experiencing transformative results/i)
      ).toBeInTheDocument();
    });

    it('renders all three testimonials', () => {
      render(<Home />);
      
      expect(screen.getByText(/sarah mitchell/i)).toBeInTheDocument();
      expect(screen.getByText(/emily chen/i)).toBeInTheDocument();
      expect(screen.getByText(/jessica palmer/i)).toBeInTheDocument();
    });

    it('displays testimonial content correctly', () => {
      render(<Home />);
      
      expect(
        screen.getByText(/this skincare line completely transformed my skin/i)
      ).toBeInTheDocument();
      expect(
        screen.getByText(/finally found products that work for my sensitive skin/i)
      ).toBeInTheDocument();
      expect(
        screen.getByText(/the vitamin c cream gave me visible results in just two weeks/i)
      ).toBeInTheDocument();
    });

    it('displays customer roles', () => {
      render(<Home />);
      
      const verifiedCustomers = screen.getAllByText(/verified customer/i);
      expect(verifiedCustomers).toHaveLength(1);
      expect(screen.getByText(/beauty enthusiast/i)).toBeInTheDocument();
      expect(screen.getByText(/skincare blogger/i)).toBeInTheDocument();
    });

    it('renders testimonials as articles with blockquotes', () => {
      render(<Home />);
      const testimonialArticles = screen.getAllByRole('article').filter(
        article => article.className.includes('testimonial-card')
      );
      expect(testimonialArticles.length).toBe(3);
      
      // Check that each has a blockquote
      testimonialArticles.forEach((article) => {
        const blockquote = within(article).getByRole('blockquote');
        expect(blockquote).toBeInTheDocument();
      });
    });

    it('renders star ratings with correct aria-labels', () => {
      render(<Home />);
      const ratings = screen.getAllByLabelText(/rating: 5 out of 5 stars/i);
      expect(ratings).toHaveLength(3);
    });

    it('renders 5 stars for each testimonial', () => {
      const { container } = render(<Home />);
      const starRatings = container.querySelectorAll('.star-rating');
      
      starRatings.forEach((rating) => {
        const filledStars = rating.querySelectorAll('.star-filled');
        expect(filledStars).toHaveLength(5);
      });
    });

    it('uses cite element for testimonial names', () => {
      const { container } = render(<Home />);
      const citeElements = container.querySelectorAll('cite.testimonial-name');
      expect(citeElements).toHaveLength(3);
    });
  });

  describe('Call to Action Section', () => {
    it('renders the CTA heading', () => {
      render(<Home />);
      expect(screen.getByRole('heading', { name: /ready to transform your skin/i, level: 2 })).toBeInTheDocument();
    });

    it('renders CTA description', () => {
      render(<Home />);
      expect(
        screen.getByText(/start your journey to healthier, more radiant skin today/i)
      ).toBeInTheDocument();
    });

    it('renders Shop Our Collection button with correct link', () => {
      render(<Home />);
      // Accessibility improvement: Using descriptive ARIA label
      const ctaButton = screen.getByRole('link', { 
        name: /shop our full collection of premium skincare products/i 
      });
      expect(ctaButton).toBeInTheDocument();
      expect(ctaButton).toHaveAttribute('href', '#products');
    });
  });

  describe('Footer', () => {
    it('renders copyright text', () => {
      render(<Home />);
      // Accessibility improvement: Dynamic year instead of hardcoded
      const currentYear = new Date().getFullYear();
      expect(screen.getByText(new RegExp(`© ${currentYear} premium skincare. all rights reserved.`, 'i'))).toBeInTheDocument();
    });

    it('uses semantic footer element', () => {
      const { container } = render(<Home />);
      const mainFooter = container.querySelector('footer.footer');
      expect(mainFooter).toBeInTheDocument();
      expect(mainFooter?.tagName).toBe('FOOTER');
    });
  });

  describe('Accessibility', () => {
    it('has proper heading hierarchy (h1 -> h2 -> h3)', () => {
      const { container } = render(<Home />);
      
      const h1 = container.querySelector('h1');
      const h2s = container.querySelectorAll('h2');
      const h3s = container.querySelectorAll('h3');
      
      expect(h1).toBeInTheDocument();
      expect(h2s.length).toBeGreaterThan(0);
      expect(h3s.length).toBeGreaterThan(0);
    });

    it('uses semantic HTML5 elements', () => {
      const { container } = render(<Home />);
      
      expect(container.querySelectorAll('section').length).toBeGreaterThan(0);
      expect(container.querySelectorAll('article').length).toBeGreaterThan(0);
      expect(container.querySelector('footer')).toBeInTheDocument();
    });

    it('decorative icons have aria-hidden attribute', () => {
      const { container } = render(<Home />);
      
      const decorativeIcons = container.querySelectorAll('[aria-hidden="true"]');
      expect(decorativeIcons.length).toBeGreaterThan(0);
    });

    it('star ratings have descriptive aria-labels', () => {
      render(<Home />);
      
      const ratings = screen.getAllByLabelText(/rating:/i);
      ratings.forEach((rating) => {
        expect(rating).toHaveAttribute('aria-label');
      });
    });

    it('all links are accessible and have href attributes', () => {
      render(<Home />);
      
      const links = screen.getAllByRole('link');
      links.forEach((link) => {
        expect(link).toHaveAttribute('href');
        expect(link.getAttribute('href')).toBeTruthy();
      });
    });
  });

  describe('Page Structure', () => {
    it('renders all major sections in correct order', () => {
      const { container } = render(<Home />);
      const sections = container.querySelectorAll('section');
      
      expect(sections[0]).toHaveClass('hero-main');
      expect(sections[1]).toHaveClass('section-products');
      expect(sections[2]).toHaveClass('section-benefits');
      expect(sections[3]).toHaveClass('section-testimonials');
      expect(sections[4]).toHaveClass('section-cta');
    });

    it('wraps content in main page div', () => {
      const { container } = render(<Home />);
      const pageDiv = container.querySelector('.page');
      expect(pageDiv).toBeInTheDocument();
    });

    it('uses container class for content width control', () => {
      const { container } = render(<Home />);
      const containers = container.querySelectorAll('.container');
      expect(containers.length).toBeGreaterThan(0);
    });
  });
});
