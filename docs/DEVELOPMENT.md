# Development Guide

## Getting Started

### Prerequisites

- **Node.js**: 18.x or higher
- **npm**: 9.x or higher
- **Code Editor**: VS Code recommended

### Installation

```bash
# Clone or download the repository
cd nextjs-app

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:3000` to view the application.

### Available Scripts

```bash
npm run dev        # Start development server (localhost:3000)
npm run build      # Create production build
npm run start      # Run production server
npm run lint       # Run ESLint
npm run test       # Run tests with Vitest
npm run test:coverage  # Run tests with coverage report
```

---

## Adding New Products

### Step 1: Update Product Data

**File**: `app/lib/products.ts`

Add to the `products` array for homepage display:

```typescript
export const products: Product[] = [
  // Existing products...
  {
    id: '5',  // Use next sequential ID
    name: 'Anti-Aging Eye Cream',
    description: 'Reduces fine lines and dark circles around the delicate eye area.',
    price: '$44.99',
    icon: '👁️'  // Choose relevant emoji
  }
];
```

### Step 2: Add Detailed Product Information

In the same file, add to `productDetails`:

```typescript
export const productDetails: Record<string, ProductDetails> = {
  // Existing products...
  '5': {
    id: '5',
    name: 'Anti-Aging Eye Cream',
    description: 'Reduces fine lines and dark circles around the delicate eye area.',
    price: '$44.99',
    icon: '👁️',
    longDescription: 'A comprehensive description of the product, its unique benefits, and what makes it special. This should be 2-3 sentences explaining the product in detail.',
    ingredients: [
      'Retinol 0.3%',
      'Hyaluronic Acid',
      'Caffeine',
      'Peptide Complex',
      'Vitamin K',
      'Niacinamide'
    ],
    benefits: [
      'Reduces appearance of fine lines and wrinkles',
      'Diminishes dark circles and puffiness',
      'Hydrates and firms delicate eye area',
      'Suitable for all skin types',
      'Ophthalmologist tested',
      'Fragrance-free formula'
    ],
    howToUse: 'Apply a small amount to clean skin around the eye area morning and evening. Gently pat with ring finger until absorbed. Avoid direct contact with eyes.',
    size: '15ml / 0.5 fl oz'
  }
};
```

### Step 3: Rebuild the Application

```bash
npm run build
```

The new product page will be automatically generated at `/products/5`.

### Product ID Guidelines

- Use **sequential numeric IDs** ('1', '2', '3', etc.)
- IDs must be **unique**
- IDs are **strings**, not numbers
- Keep IDs **simple and predictable**

### Product Data Best Practices

1. **Icons**: Use single emoji characters for consistency
2. **Descriptions**: Keep short descriptions under 150 characters
3. **Long Descriptions**: Aim for 2-4 sentences (100-200 words)
4. **Ingredients**: List 5-10 key ingredients
5. **Benefits**: Include 4-8 specific benefits
6. **How to Use**: Provide clear, step-by-step instructions
7. **Price Format**: Use consistent format: `$XX.XX`
8. **Size Format**: Include both metric and imperial units

---

## Modifying Page Sections

### Adding a New Section to Home Page

**File**: `app/page.tsx`

**Pattern to follow**:

```tsx
{/* Your New Section */}
<section id="your-section-id" className="section-your-name">
  <div className="container">
    <div className="section-header">
      <h2 className="section-title">Section Title</h2>
      <p className="section-description">
        Section description text
      </p>
    </div>
    
    {/* Section content */}
    <div className="your-content-grid">
      {/* Your content here */}
    </div>
  </div>
</section>
```

**Example - Adding a FAQ Section**:

1. **Add data structure**:
```typescript
interface FAQ {
  id: string;
  question: string;
  answer: string;
}

const faqs: FAQ[] = [
  {
    id: '1',
    question: 'Are your products vegan?',
    answer: 'Yes, all our products are 100% vegan and cruelty-free.'
  },
  // Add more FAQs...
];
```

2. **Add section markup**:
```tsx
<section id="faq" className="section-faq">
  <div className="container">
    <div className="section-header">
      <h2 className="section-title">Frequently Asked Questions</h2>
      <p className="section-description">
        Find answers to common questions about our products
      </p>
    </div>
    
    <div className="faq-list">
      {faqs.map((faq) => (
        <article key={faq.id} className="faq-item">
          <h3 className="faq-question">{faq.question}</h3>
          <p className="faq-answer">{faq.answer}</p>
        </article>
      ))}
    </div>
  </div>
</section>
```

3. **Add styles** to `app/globals.css`:
```css
.section-faq {
  background: var(--color-surface);
}

.faq-list {
  max-width: 800px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
}

.faq-item {
  padding: var(--spacing-lg);
  background: var(--color-background);
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
}

.faq-question {
  font-size: 1.25rem;
  margin-bottom: var(--spacing-sm);
  color: var(--color-text-primary);
}

.faq-answer {
  color: var(--color-text-secondary);
  line-height: 1.7;
}
```

### Modifying Existing Sections

#### Update Benefits

**Location**: `app/page.tsx` - `benefits` array

```typescript
const benefits: Benefit[] = [
  {
    id: '1',
    title: 'Your New Benefit',
    description: 'Description of this benefit and why it matters.',
    icon: '🌟'  // Choose appropriate emoji
  },
  // Add or modify existing benefits...
];
```

#### Update Testimonials

**Location**: `app/page.tsx` - `testimonials` array

```typescript
const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Customer Name',
    role: 'Customer Title',
    content: 'Their testimonial quote goes here.',
    rating: 5  // 1-5 stars
  },
  // Add more testimonials...
];
```

---

## Styling Conventions

### Design Token Usage

Always use CSS custom properties from `globals.css`:

```css
/* Good ✓ */
.my-component {
  color: var(--color-text-primary);
  padding: var(--spacing-lg);
  border-radius: var(--radius-md);
  transition: var(--transition-base);
}

/* Avoid ✗ */
.my-component {
  color: #2C3E2C;
  padding: 2rem;
  border-radius: 1rem;
  transition: 250ms ease-in-out;
}
```

### Available Design Tokens

#### Colors
```css
--color-primary          /* Sage green - primary brand color */
--color-primary-light    /* Light sage - hover states */
--color-primary-dark     /* Dark sage - active states */
--color-secondary        /* Warm beige - secondary elements */
--color-accent           /* Cream - backgrounds */
--color-background       /* Off-white - page background */
--color-surface          /* Pure white - cards/surfaces */
--color-text-primary     /* Deep green-black - headings */
--color-text-secondary   /* Muted green - body text */
--color-text-light       /* Light text - subtle text */
--color-border           /* Subtle border color */
--color-shadow           /* Shadow color with opacity */
```

#### Spacing
```css
--spacing-xs      /* 0.5rem - 8px */
--spacing-sm      /* 1rem - 16px */
--spacing-md      /* 1.5rem - 24px */
--spacing-lg      /* 2rem - 32px */
--spacing-xl      /* 3rem - 48px */
--spacing-2xl     /* 4rem - 64px */
--spacing-3xl     /* 6rem - 96px */
```

#### Border Radius
```css
--radius-sm       /* 0.5rem - Small corners */
--radius-md       /* 1rem - Medium corners */
--radius-lg       /* 1.5rem - Large corners */
--radius-full     /* 9999px - Pills/buttons */
```

#### Typography
```css
--font-sans       /* Primary font (Geist Sans) */
--font-mono       /* Monospace font (Geist Mono) */
```

#### Transitions
```css
--transition-fast  /* 150ms - Quick interactions */
--transition-base  /* 250ms - Standard transitions */
--transition-slow  /* 350ms - Slower animations */
```

### Component Styling Pattern

**For global components**, add to `app/globals.css`:

```css
/* Component styles */
.my-component {
  background: var(--color-surface);
  border-radius: var(--radius-md);
  padding: var(--spacing-lg);
  transition: all var(--transition-base);
}

.my-component:hover {
  box-shadow: 0 8px 16px var(--color-shadow);
  transform: translateY(-4px);
}

/* Responsive */
@media (max-width: 768px) {
  .my-component {
    padding: var(--spacing-md);
  }
}
```

**For page-specific styles**, create a CSS file in the same directory:

```css
/* app/my-page/page.css */
@import '../globals.css';

.page-specific-class {
  /* Styles here */
}
```

Import in your page component:
```tsx
import './page.css';
```

### Responsive Design Guidelines

**Mobile-first approach**:

```css
/* Base styles (mobile) */
.component {
  font-size: 1rem;
  padding: var(--spacing-md);
}

/* Tablet and up */
@media (min-width: 768px) {
  .component {
    font-size: 1.125rem;
    padding: var(--spacing-lg);
  }
}

/* Desktop and up */
@media (min-width: 1024px) {
  .component {
    font-size: 1.25rem;
    padding: var(--spacing-xl);
  }
}
```

**Use fluid typography**:

```css
.heading {
  font-size: clamp(2rem, 5vw, 4rem);
  /* min: 2rem, preferred: 5vw, max: 4rem */
}
```

---

## TypeScript Patterns

### Component Props

Always define explicit prop types:

```typescript
// Good ✓
interface MyComponentProps {
  title: string;
  count: number;
  isActive?: boolean;  // Optional prop
  onAction: () => void;
}

export function MyComponent({ title, count, isActive = false, onAction }: MyComponentProps) {
  return <div>{title}</div>;
}
```

### Type Reusability

Extract shared types to `app/types/`:

```typescript
// app/types/common.ts
export interface BaseEntity {
  id: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface User extends BaseEntity {
  name: string;
  email: string;
}
```

### Server Component Types

```typescript
import type { ReactNode } from 'react';

export default function ServerComponent(): ReactNode {
  return <div>Content</div>;
}
```

### Async Server Components

```typescript
export default async function AsyncServerComponent() {
  const data = await fetchData();
  
  return <div>{data.title}</div>;
}
```

### Client Component Types

```tsx
'use client';

import { useState } from 'react';

export function ClientComponent() {
  const [count, setCount] = useState<number>(0);
  
  return (
    <button onClick={() => setCount(prev => prev + 1)}>
      Count: {count}
    </button>
  );
}
```

### Avoid `any` Type

```typescript
// Bad ✗
function processData(data: any) {
  return data.value;
}

// Good ✓
interface DataType {
  value: string;
}

function processData(data: DataType) {
  return data.value;
}
```

---

## File Organization

### Directory Structure Best Practices

```
app/
├── layout.tsx              # Root layout
├── page.tsx                # Home page
├── globals.css             # Global styles
├── types/                  # Shared TypeScript types
│   └── *.ts
├── lib/                    # Utilities and data
│   └── *.ts
├── components/             # Shared components (create as needed)
│   └── *.tsx
└── [route-name]/           # Route folders
    ├── page.tsx            # Route page component
    ├── layout.tsx          # Route-specific layout (optional)
    ├── loading.tsx         # Loading state (optional)
    ├── error.tsx           # Error boundary (optional)
    ├── not-found.tsx       # 404 page (optional)
    └── *.css               # Route-specific styles
```

### File Naming Conventions

- **Routes**: Use lowercase with hyphens: `my-route/page.tsx`
- **Components**: Use PascalCase: `MyComponent.tsx`
- **Types**: Use PascalCase: `Product.ts`
- **Utilities**: Use camelCase: `productHelpers.ts`
- **Styles**: Match associated component: `MyComponent.css`

### Import Organization

```typescript
// 1. React and Next.js imports
import { ReactNode } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

// 2. Third-party libraries
import { format } from 'date-fns';

// 3. Local absolute imports (using @/ alias)
import { Product } from '@/app/types/product';
import { getProducts } from '@/app/lib/products';

// 4. Relative imports
import { LocalComponent } from './LocalComponent';
import './styles.css';

// 5. Type-only imports
import type { Metadata } from 'next';
```

---

## Common Development Tasks

### Adding a New Route

1. **Create route folder**:
```bash
mkdir -p app/my-route
```

2. **Create page component**:
```tsx
// app/my-route/page.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'My Route | Premium Skincare',
  description: 'Description for SEO',
};

export default function MyRoutePage() {
  return (
    <div className="container">
      <h1>My Route</h1>
    </div>
  );
}
```

3. **Add navigation link**:
```tsx
<Link href="/my-route">My Route</Link>
```

### Adding Client Interactivity

1. **Create client component file**:
```tsx
// app/components/InteractiveButton.tsx
'use client';

export function InteractiveButton() {
  const handleClick = () => {
    console.log('Button clicked!');
  };
  
  return (
    <button onClick={handleClick} className="btn-primary">
      Click Me
    </button>
  );
}
```

2. **Import in server component**:
```tsx
// app/page.tsx
import { InteractiveButton } from '@/app/components/InteractiveButton';

export default function Page() {
  return (
    <div>
      <h1>Server Content</h1>
      <InteractiveButton />
    </div>
  );
}
```

### Adding Form Handling

```tsx
'use client';

import { useState } from 'react';

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Handle form submission
    console.log(formData);
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        placeholder="Name"
        required
      />
      {/* More fields... */}
      <button type="submit">Submit</button>
    </form>
  );
}
```

---

## Testing Guide

### Writing Component Tests

**Location**: `app/__tests__/components/`

```typescript
import { render, screen } from '@testing-library/react';
import { MyComponent } from '@/app/components/MyComponent';

describe('MyComponent', () => {
  it('renders correctly', () => {
    render(<MyComponent title="Test" />);
    expect(screen.getByText('Test')).toBeInTheDocument();
  });
  
  it('handles interaction', async () => {
    const handleClick = vi.fn();
    render(<MyComponent onAction={handleClick} />);
    
    const button = screen.getByRole('button');
    await userEvent.click(button);
    
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
```

### Running Tests

```bash
# Run all tests
npm run test

# Run with coverage
npm run test:coverage

# Run in watch mode
npm run test -- --watch

# Run specific test file
npm run test -- StarRating.test.tsx
```

---

## Performance Best Practices

### 1. Use Server Components by Default

```tsx
// Default to Server Components ✓
export default function Page() {
  return <div>Static content</div>;
}

// Only use Client Components when needed
'use client';
export function InteractiveWidget() {
  const [state, setState] = useState();
  return <div>Interactive content</div>;
}
```

### 2. Optimize Images

```tsx
import Image from 'next/image';

<Image
  src="/product.jpg"
  alt="Product name"
  width={800}
  height={600}
  priority  // For above-the-fold images
/>
```

### 3. Use Loading States

```tsx
// app/products/loading.tsx
export default function Loading() {
  return <div>Loading products...</div>;
}
```

### 4. Implement Error Boundaries

```tsx
// app/products/error.tsx
'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div>
      <h2>Something went wrong!</h2>
      <button onClick={reset}>Try again</button>
    </div>
  );
}
```

---

## Deployment Checklist

Before deploying to production:

- [ ] Run `npm run build` successfully
- [ ] Run `npm run lint` with no errors
- [ ] Run `npm run test` with all tests passing
- [ ] Test all pages in production mode (`npm run start`)
- [ ] Verify responsive design on mobile/tablet/desktop
- [ ] Check accessibility with screen reader
- [ ] Test performance with Lighthouse
- [ ] Review SEO metadata on all pages
- [ ] Verify all environment variables are set
- [ ] Test 404 and error pages

---

## Troubleshooting

### Common Issues

**Build Fails**:
```bash
# Clear cache and rebuild
rm -rf .next
npm run build
```

**Type Errors**:
```bash
# Check TypeScript directly
npx tsc --noEmit
```

**Styling Issues**:
- Check CSS custom property usage
- Verify class names match CSS
- Use browser DevTools to inspect styles

**Component Not Updating**:
- Check if component should be a Client Component
- Verify props are being passed correctly
- Clear browser cache and restart dev server

---

## Additional Resources

- **Next.js Documentation**: https://nextjs.org/docs
- **React Documentation**: https://react.dev
- **TypeScript Handbook**: https://www.typescriptlang.org/docs
- **MDN Web Docs**: https://developer.mozilla.org
- **Vitest Documentation**: https://vitest.dev
