# Testing Infrastructure

## Overview
This Next.js 16 skincare app uses **Vitest** with **React Testing Library** for comprehensive testing. The testing strategy focuses on high-value tests that ensure reliability without aiming for 100% coverage.

## Testing Stack
- **Test Runner**: Vitest 4.x
- **Component Testing**: React Testing Library
- **DOM Environment**: happy-dom
- **Assertion Library**: @testing-library/jest-dom

## Test Structure

```
app/
├── __tests__/
│   ├── page.test.tsx              # Home page comprehensive tests
│   ├── components/
│   │   └── StarRating.test.tsx    # StarRating component tests
│   └── lib/
│       └── products.test.ts       # Product data library tests
```

## Running Tests

### Watch Mode (Development)
```bash
npm test
```
Runs tests in watch mode. Automatically reruns tests when files change.

### Single Run (CI/Production)
```bash
npm run test:run
```
Runs all tests once and exits. Ideal for CI/CD pipelines.

### Coverage Report
```bash
npm run test:coverage
```
Generates a coverage report in the terminal and creates HTML report in `coverage/` directory.

### UI Mode
```bash
npm run test:ui
```
Opens Vitest's interactive UI for exploring tests, viewing results, and debugging.

## Test Coverage

### Home Page (`app/__tests__/page.test.tsx`)
Comprehensive tests covering:
- **Hero Section**: Title, subtitle, CTA buttons, links
- **Products Section**: All 4 products, links, pricing, descriptions
- **Benefits Section**: All 4 benefit cards with icons and descriptions
- **Testimonials Section**: Customer reviews, ratings, semantic HTML
- **Call to Action Section**: CTA heading and button
- **Footer**: Copyright and semantic HTML
- **Accessibility**: Heading hierarchy, ARIA labels, semantic elements
- **Page Structure**: Section ordering, CSS classes, containers

**Test Count**: 50+ assertions across multiple test suites

### StarRating Component (`app/__tests__/components/StarRating.test.tsx`)
Tests for the star rating display:
- Renders correct number of stars (5 total)
- Filled vs empty star logic
- Accessibility with aria-labels
- Edge cases (0, 1, 5 stars, decimals)

**Test Count**: 10+ assertions

### Products Data Library (`app/__tests__/lib/products.test.ts`)
Tests for product data integrity:
- Product array structure and properties
- Price formatting validation
- `getProductById()` function
- `getAllProductIds()` function
- Data consistency between basic and detailed product info

**Test Count**: 20+ assertions

## Configuration Files

### `vitest.config.mts`
- Configures Vitest with React plugin
- Sets happy-dom as test environment
- Configures path aliases (@/)
- Coverage settings (v8 provider, HTML + JSON reports)

### `vitest.setup.ts`
- Imports @testing-library/jest-dom matchers
- Auto-cleanup after each test
- Mocks Next.js navigation hooks

## Testing Philosophy

### What We Test
✅ Component rendering and DOM structure  
✅ Data display accuracy  
✅ User-facing text content  
✅ Accessibility attributes (ARIA, semantic HTML)  
✅ Navigation links and hrefs  
✅ Data utility functions  
✅ Edge cases and error scenarios  

### What We Don't Test
❌ CSS styling and visual appearance  
❌ Next.js framework internals  
❌ Third-party library implementations  
❌ Trivial getter/setter functions  

## Best Practices

1. **Readable Tests**: Test names describe what they verify
2. **User-Centric**: Query by roles, labels, and text users see
3. **Isolated**: Each test is independent
4. **Fast**: Unit tests run in milliseconds
5. **Maintainable**: Avoid brittle selectors tied to implementation details

## Adding New Tests

### For Components
```typescript
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import YourComponent from '@/app/components/YourComponent';

describe('YourComponent', () => {
  it('renders correctly', () => {
    render(<YourComponent />);
    expect(screen.getByRole('heading')).toBeInTheDocument();
  });
});
```

### For Utilities
```typescript
import { describe, it, expect } from 'vitest';
import { yourFunction } from '@/app/lib/yourLib';

describe('yourFunction', () => {
  it('returns expected output', () => {
    expect(yourFunction('input')).toBe('expected');
  });
});
```

## Continuous Integration

These tests are designed to run in CI/CD pipelines:

```yaml
# Example GitHub Actions
- name: Run tests
  run: npm run test:run
```

## Troubleshooting

### Common Issues

**Issue**: Tests fail with "Cannot find module '@/...'"  
**Solution**: Ensure path aliases are configured in `vitest.config.mts`

**Issue**: "document is not defined"  
**Solution**: Check that `environment: 'happy-dom'` is set in config

**Issue**: Next.js navigation errors  
**Solution**: Navigation is mocked in `vitest.setup.ts`

## Future Enhancements

Potential additions as the app grows:
- E2E tests with Playwright for critical user flows
- Visual regression testing
- Performance testing for Core Web Vitals
- Integration tests for Server Actions
- Snapshot testing for complex components

## Resources

- [Vitest Documentation](https://vitest.dev/)
- [React Testing Library](https://testing-library.com/react)
- [Testing Library Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)
