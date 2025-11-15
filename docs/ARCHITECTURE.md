# Architecture Documentation

## Overview

This is a server-first Next.js 16 application built using the App Router, React 19 Server Components, and TypeScript 5. The architecture prioritizes performance, SEO, and developer experience through strategic use of modern React patterns.

## Technology Stack

- **Framework**: Next.js 16.0.3
- **React**: 19.2.0 with Server Components
- **TypeScript**: 5.x
- **Styling**: CSS Modules + Global CSS
- **Fonts**: Geist Sans & Geist Mono (Next.js Font Optimization)
- **Build Tool**: Next.js Compiler with React Compiler 1.0.0

## App Router Structure

```
app/
├── layout.tsx                 # Root layout (Server Component)
├── page.tsx                   # Home page (Server Component)
├── globals.css                # Global styles
├── lib/
│   └── products.ts            # Product data & utilities
├── types/
│   └── product.ts             # TypeScript interfaces
└── products/
    └── [id]/
        ├── page.tsx           # Product detail page (Server Component)
        ├── add-to-cart-button.tsx  # Client Component
        ├── not-found.tsx      # 404 page
        └── product-detail.css # Product page styles
```

### Route Organization

- **`/`** - Landing page with hero, products, benefits, testimonials
- **`/products/[id]`** - Dynamic product detail pages (statically generated)

## Component Hierarchy

### Root Layout (`app/layout.tsx`)

The root layout provides:
- HTML document structure
- Font optimization (Geist Sans & Geist Mono)
- Global metadata (title, description, Open Graph)
- CSS variable injection via font classes

**Type**: Server Component

### Home Page (`app/page.tsx`)

Main landing page containing five major sections:

1. **Hero Section** - Call-to-action with navigation
2. **Products Section** - Grid of product cards with links
3. **Benefits Section** - Feature highlights
4. **Testimonials Section** - Customer reviews with star ratings
5. **CTA Section** - Final conversion prompt

**Type**: Server Component

**Child Components**:
- `StarRating` - Inline Server Component for rendering star ratings

### Product Detail Pages (`app/products/[id]/page.tsx`)

Dynamically generated pages for each product:
- Uses `generateStaticParams()` for static generation at build time
- Uses `generateMetadata()` for dynamic SEO metadata
- Displays comprehensive product information
- Integrates Client Component for interactivity

**Type**: Server Component

**Child Components**:
- `AddToCartButton` - Client Component for cart interaction

## Data Flow

### Product Data Architecture

```typescript
// Type Hierarchy
Product (basic info)
  └─> ProductDetails (extends Product with detailed info)

// Data Sources
products.ts
├── products: Product[]          // Shared product list
├── productDetails: Record<string, ProductDetails>  // Detail data
├── getProductById(id)           // Retrieval utility
└── getAllProductIds()           // Static generation helper
```

### Data Flow Patterns

1. **Home Page**:
   ```
   products.ts → products array → map to JSX → render product cards
   ```

2. **Product Detail Page**:
   ```
   URL param → getProductById() → ProductDetails → render details
   Build time → getAllProductIds() → generateStaticParams() → static pages
   ```

3. **Local Data** (Benefits, Testimonials):
   ```
   Defined inline in page.tsx → mapped to JSX → rendered
   ```

## Server vs Client Component Strategy

### Server Components (Default)

**Used for**:
- All route pages (`layout.tsx`, `page.tsx`)
- Static content rendering
- Data fetching
- SEO-optimized content

**Benefits**:
- Zero client-side JavaScript
- Faster initial page load
- Better SEO
- Reduced bundle size

**Examples**:
- `app/layout.tsx`
- `app/page.tsx`
- `app/products/[id]/page.tsx`
- `StarRating` component (inline in `page.tsx`)

### Client Components

**Used for**:
- Interactive features requiring event handlers
- Browser APIs access
- React hooks (`useState`, `useEffect`, etc.)

**Marked with**: `'use client'` directive at top of file

**Examples**:
- `AddToCartButton` - Uses `onClick` handler

### Decision Matrix

| Feature | Component Type | Reason |
|---------|---------------|--------|
| Product listing | Server | Static content, no interactivity |
| Star rating display | Server | Static rendering, no interaction |
| Add to Cart button | Client | Requires `onClick` event handler |
| Navigation links | Server | Uses Next.js `<Link>` (works in Server Components) |
| Form inputs | Client | Requires state management |

## Static Generation Strategy

### Build-time Generation

Product detail pages use **Static Site Generation (SSG)**:

```typescript
// Generate params for all products at build time
export function generateStaticParams() {
  const productIds = getAllProductIds();
  return productIds.map((id) => ({ id }));
}
```

**Result**: All product pages pre-rendered as static HTML at build time.

**Benefits**:
- Instant page loads
- Optimal SEO
- No server processing per request
- CDN-friendly

### Metadata Generation

Each product page generates unique metadata:

```typescript
export async function generateMetadata({ params }): Promise<Metadata> {
  const product = getProductById(id);
  return {
    title: `${product.name} | Premium Skincare`,
    description: product.description,
    openGraph: { ... }
  };
}
```

## Type System Architecture

### Core Types

**`Product`** - Basic product information
```typescript
interface Product {
  id: string;
  name: string;
  description: string;
  price: string;
  icon: string;
}
```

**`ProductDetails`** - Extended product information
```typescript
interface ProductDetails extends Product {
  longDescription: string;
  ingredients: string[];
  benefits: string[];
  howToUse: string;
  size: string;
}
```

**`Benefit`** - Feature highlight
```typescript
interface Benefit {
  id: string;
  title: string;
  description: string;
  icon: string;
}
```

**`Testimonial`** - Customer review
```typescript
interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
}
```

### Type Safety Patterns

1. **Explicit Return Types**: All components use `ReactNode` return type
2. **Typed Props**: All component props are explicitly typed
3. **Async Params**: Uses `Promise<{ id: string }>` for Next.js 15+ async params
4. **Strict Null Checks**: Handles `undefined` returns from `getProductById()`

## Styling Architecture

### CSS Organization

1. **Global Styles** (`globals.css`)
   - CSS custom properties (design tokens)
   - Reset and base styles
   - Typography system
   - Layout primitives
   - Shared component styles
   - Responsive utilities

2. **Page-specific Styles** (`product-detail.css`)
   - Scoped to product detail pages
   - Extends global design system

### Design Token System

CSS custom properties provide a consistent design language:

```css
:root {
  /* Colors */
  --color-primary: #8B9D83;
  --color-secondary: #D4C5B9;
  
  /* Spacing */
  --spacing-sm: 1rem;
  --spacing-md: 1.5rem;
  
  /* Typography */
  --font-sans: var(--font-geist-sans);
  
  /* Transitions */
  --transition-base: 250ms ease-in-out;
}
```

### Responsive Strategy

- **Mobile-first approach**
- **Breakpoints**: 480px, 768px
- **Flexible grids**: `grid-template-columns: repeat(auto-fit, minmax(280px, 1fr))`
- **Fluid typography**: `clamp()` for responsive text sizing

## Performance Optimizations

### Font Loading

- Next.js Font Optimization with `next/font/google`
- Variable fonts for reduced file size
- Automatic font subsetting
- CSS variable injection for FOIT/FOUT prevention

### Image Strategy

- Uses emoji icons (zero image requests)
- Future enhancement: Next.js `<Image>` component for photos

### Code Splitting

- Automatic route-based code splitting
- Client Components loaded on-demand
- Server Components have zero client bundle

### Caching Strategy

- Static pages cached indefinitely
- CDN-friendly static generation
- Immutable product data (no revalidation needed)

## Error Handling

### Not Found Pages

Product detail pages use Next.js `notFound()`:

```typescript
if (!product) {
  notFound();
}
```

Renders `app/products/[id]/not-found.tsx`

### Type Safety

TypeScript provides compile-time error prevention:
- Required props validation
- Type checking for product IDs
- Return type enforcement

## Accessibility Features

1. **Semantic HTML**: Proper use of `<article>`, `<section>`, `<nav>`, etc.
2. **ARIA Labels**: Star rating includes descriptive `aria-label`
3. **Focus Styles**: Visible focus indicators for keyboard navigation
4. **Reduced Motion**: Respects `prefers-reduced-motion` media query
5. **Color Contrast**: WCAG AA compliant color palette

## Future Architecture Considerations

### State Management

Currently using local state. For complex cart functionality, consider:
- React Context for global cart state
- Zustand for lightweight state management
- Server Actions for cart mutations

### API Integration

When connecting to backend:
- Use Server Components for data fetching
- Implement API routes in `app/api/`
- Consider React Query for client-side caching

### Database Layer

For dynamic product data:
- Server Components with database queries
- Implement ISR (Incremental Static Regeneration)
- Add `revalidate` for timed updates

### Authentication

For user accounts:
- Use NextAuth.js or similar
- Server Components for protected routes
- Middleware for route protection
