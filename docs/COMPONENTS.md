# Component Documentation

## Overview

This document provides detailed documentation for all components in the skincare e-commerce application. Components are organized by their location and purpose.

---

## Page Components

### `Home` (Landing Page)

**Location**: `app/page.tsx`

**Type**: Server Component

**Description**: Main landing page featuring hero section, product showcase, benefits, testimonials, and call-to-action sections.

**Sections**:

#### 1. Hero Section
Prominent banner with primary value proposition and CTAs.

**Elements**:
- Main heading with gradient background
- Subtitle describing product benefits
- Two CTA buttons (Shop Now, Learn More)

**Styling**: `.hero-main`, `.hero-content`, `.hero-title`

#### 2. Products Section
Grid display of all available products with links to detail pages.

**Data Source**: `products` array from `@/app/lib/products`

**Features**:
- Responsive grid layout (auto-fit)
- Interactive hover effects
- Links to product detail pages

**Structure**:
```tsx
<section id="products">
  {products.map((product) => (
    <Link href={`/products/${product.id}`}>
      <article className="product-card">
        <div className="product-icon">{product.icon}</div>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <span>{product.price}</span>
        <button>View Details</button>
      </article>
    </Link>
  ))}
</section>
```

#### 3. Benefits Section
Highlights key brand values and product features.

**Data**: Inline `benefits` array

**Type Definition**:
```typescript
interface Benefit {
  id: string;
  title: string;
  description: string;
  icon: string; // Emoji
}
```

**Benefits Displayed**:
- Natural Ingredients 🌿
- Dermatologist Tested 🔬
- Cruelty Free 🐰
- Sustainable Packaging ♻️

#### 4. Testimonials Section
Customer reviews with star ratings.

**Data**: Inline `testimonials` array

**Type Definition**:
```typescript
interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number; // 1-5
}
```

**Features**:
- Star rating visualization
- Customer name and role
- Review content in blockquote

#### 5. Call-to-Action Section
Final conversion prompt encouraging users to shop.

**Elements**:
- Compelling headline
- Supporting description
- Primary CTA button

#### 6. Footer
Simple copyright footer.

**Usage Example**:

The Home component is automatically rendered at the root route `/`. No props required.

```tsx
// Automatically rendered by Next.js App Router
// Visit: http://localhost:3000/
```

---

### `ProductPage` (Product Detail)

**Location**: `app/products/[id]/page.tsx`

**Type**: Server Component

**Description**: Dynamic product detail page with comprehensive product information, ingredients, benefits, and usage instructions.

**Props**:
```typescript
{
  params: Promise<{ id: string }>;
}
```

**Features**:

1. **Static Generation**: All product pages pre-rendered at build time
2. **SEO Optimization**: Dynamic metadata generation per product
3. **Error Handling**: Automatic 404 for invalid product IDs

**Functions**:

#### `generateStaticParams()`
Generates static paths for all products at build time.

```typescript
export function generateStaticParams() {
  const productIds = getAllProductIds();
  return productIds.map((id) => ({ id }));
}
```

**Returns**: Array of `{ id: string }` objects

**Result**: `/products/1`, `/products/2`, `/products/3`, `/products/4` pre-rendered

#### `generateMetadata()`
Generates SEO metadata for each product page.

```typescript
export async function generateMetadata({ params }): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);
  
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
```

**Sections**:

1. **Navigation**: Back link to home page
2. **Product Hero**: Name, description, price, size, Add to Cart button
3. **About This Product**: Long-form product description
4. **Key Benefits**: Bulleted list of product benefits
5. **Key Ingredients**: List of active ingredients
6. **How to Use**: Usage instructions
7. **Bottom CTA**: Sticky-style purchase prompt
8. **Footer**: Copyright footer

**Error Handling**:

```typescript
if (!product) {
  notFound(); // Renders not-found.tsx
}
```

**Usage Example**:

```tsx
// Accessed via: /products/1, /products/2, etc.
// No direct component usage - handled by App Router
```

---

### `RootLayout`

**Location**: `app/layout.tsx`

**Type**: Server Component

**Description**: Root layout providing HTML structure, fonts, and metadata.

**Props**:
```typescript
{
  children: React.ReactNode;
}
```

**Features**:
- Geist Sans font optimization
- Geist Mono font optimization  
- Global metadata (title, description)
- CSS variable injection via font classes

**Metadata**:
```typescript
title: "Premium Skincare | Natural Beauty Solutions"
description: "Discover premium skincare formulated with nature's finest ingredients..."
```

**Usage**: Automatically wraps all pages in the application.

---

## Reusable Components

### `StarRating`

**Location**: Inline in `app/page.tsx` (can be extracted)

**Type**: Server Component

**Description**: Visual star rating display component.

**Props**:
```typescript
{
  rating: number; // 1-5
}
```

**Implementation**:
```tsx
function StarRating({ rating }: { rating: number }): ReactNode {
  return (
    <div className="star-rating" aria-label={`Rating: ${rating} out of 5 stars`}>
      {[...Array(5)].map((_, index) => (
        <span key={index} className={index < rating ? 'star-filled' : 'star-empty'}>
          ★
        </span>
      ))}
    </div>
  );
}
```

**Accessibility**:
- Includes descriptive `aria-label`
- Screen reader friendly rating announcement

**Styling**:
```css
.star-filled { color: #F5A623; } /* Gold */
.star-empty { color: var(--color-border); } /* Light gray */
```

**Usage Example**:

```tsx
<StarRating rating={5} />
// Renders: ★★★★★ (all gold)

<StarRating rating={3} />
// Renders: ★★★☆☆ (3 gold, 2 gray)
```

**Extraction Suggestion**:

For reusability, consider extracting to `app/components/StarRating.tsx`:

```tsx
// app/components/StarRating.tsx
import type { ReactNode } from 'react';

interface StarRatingProps {
  rating: number;
  maxStars?: number;
}

export function StarRating({ rating, maxStars = 5 }: StarRatingProps): ReactNode {
  return (
    <div className="star-rating" aria-label={`Rating: ${rating} out of ${maxStars} stars`}>
      {[...Array(maxStars)].map((_, index) => (
        <span key={index} className={index < rating ? 'star-filled' : 'star-empty'}>
          ★
        </span>
      ))}
    </div>
  );
}
```

---

### `AddToCartButton`

**Location**: `app/products/[id]/add-to-cart-button.tsx`

**Type**: Client Component (`'use client'`)

**Description**: Interactive button for adding products to cart (placeholder functionality).

**Props**:
```typescript
{
  productName: string;
}
```

**Implementation**:
```tsx
'use client';

export function AddToCartButton({ productName }: { productName: string }) {
  return (
    <button
      className="btn-add-to-cart-large"
      onClick={() => {
        alert(`Added ${productName} to cart!`);
      }}
    >
      Add to Cart
    </button>
  );
}
```

**Why Client Component?**
- Requires `onClick` event handler
- Interactive user action
- Future: Will integrate with cart state management

**Styling**: `.btn-add-to-cart-large`

**Usage Example**:

```tsx
import { AddToCartButton } from './add-to-cart-button';

<AddToCartButton productName="Hydrating Serum" />
```

**Future Enhancement**:

```tsx
'use client';

import { useCart } from '@/app/context/CartContext';

export function AddToCartButton({ product }: { product: Product }) {
  const { addToCart } = useCart();
  
  return (
    <button
      className="btn-add-to-cart-large"
      onClick={() => addToCart(product)}
    >
      Add to Cart
    </button>
  );
}
```

---

## Component Patterns

### Server Component Pattern

**When to use**:
- Static content rendering
- Data fetching from database/API
- No client-side interactivity needed

**Example**:
```tsx
// No 'use client' directive
export default function ProductList() {
  const products = await fetchProducts(); // Server-side only
  
  return (
    <div>
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
```

### Client Component Pattern

**When to use**:
- Event handlers (`onClick`, `onChange`, etc.)
- React hooks (`useState`, `useEffect`)
- Browser APIs (`window`, `localStorage`)
- Third-party libraries requiring client-side

**Example**:
```tsx
'use client';

import { useState } from 'react';

export function InteractiveComponent() {
  const [count, setCount] = useState(0);
  
  return (
    <button onClick={() => setCount(count + 1)}>
      Clicked {count} times
    </button>
  );
}
```

### Composition Pattern

Nest Client Components inside Server Components for optimal performance:

```tsx
// Server Component
export default function Page() {
  const data = await fetchData(); // Server-side data fetching
  
  return (
    <div>
      <StaticHeader />
      <InteractiveSection data={data} /> {/* Client Component */}
      <StaticFooter />
    </div>
  );
}
```

---

## Component Styling Guide

### Class Naming Convention

Uses BEM-inspired naming:

```css
.component-name { }
.component-name__element { }
.component-name--modifier { }
```

**Examples**:
- `.product-card`
- `.product-card-link`
- `.btn-primary`
- `.btn-large`

### Common Classes

#### Layout
- `.container` - Max-width wrapper with padding
- `.page` - Full-page wrapper

#### Sections
- `.section-products`, `.section-benefits`, etc.
- `.section-header`, `.section-title`, `.section-description`

#### Buttons
- `.btn` - Base button styles
- `.btn-primary` - Primary action button
- `.btn-secondary` - Secondary button
- `.btn-large` - Larger button variant

#### Cards
- `.product-card` - Product card container
- `.benefit-card` - Benefit feature card
- `.testimonial-card` - Review card

---

## Testing Components

### Example Test Structure

```tsx
// app/__tests__/components/StarRating.test.tsx
import { render, screen } from '@testing-library/react';
import { StarRating } from '@/app/components/StarRating';

describe('StarRating', () => {
  it('renders correct number of filled stars', () => {
    render(<StarRating rating={3} />);
    const stars = screen.getAllByText('★');
    expect(stars).toHaveLength(5);
  });
  
  it('includes accessible label', () => {
    render(<StarRating rating={4} />);
    expect(screen.getByLabelText(/Rating: 4 out of 5 stars/)).toBeInTheDocument();
  });
});
```

---

## Accessibility Checklist

### All Components Should:

- [ ] Use semantic HTML elements
- [ ] Include ARIA labels where needed
- [ ] Support keyboard navigation
- [ ] Have visible focus states
- [ ] Meet color contrast requirements (WCAG AA)
- [ ] Work with screen readers
- [ ] Respect `prefers-reduced-motion`

### Example Accessible Component:

```tsx
<article className="product-card" role="article" aria-labelledby="product-1-name">
  <div className="product-icon" aria-hidden="true">💧</div>
  <h3 id="product-1-name">Hydrating Serum</h3>
  <p>Deep hydration with hyaluronic acid...</p>
  <button aria-label="Add Hydrating Serum to cart">
    Add to Cart
  </button>
</article>
```

---

## Component Quick Reference

| Component | Type | Location | Purpose |
|-----------|------|----------|---------|
| `Home` | Server | `app/page.tsx` | Landing page |
| `RootLayout` | Server | `app/layout.tsx` | HTML structure |
| `ProductPage` | Server | `app/products/[id]/page.tsx` | Product details |
| `StarRating` | Server | `app/page.tsx` | Star display |
| `AddToCartButton` | Client | `app/products/[id]/add-to-cart-button.tsx` | Cart interaction |

---

## Additional Resources

- [Next.js App Router Docs](https://nextjs.org/docs/app)
- [React Server Components](https://react.dev/reference/rsc/server-components)
- [TypeScript React Types](https://react-typescript-cheatsheet.netlify.app/)
