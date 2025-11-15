# Documentation Index

Welcome to the Premium Skincare Next.js Application documentation. This guide will help you understand, develop, and maintain the application.

## Quick Start

New to the project? Start here:

1. **[Development Guide](./DEVELOPMENT.md)** - Setup, installation, and getting started
2. **[Architecture Overview](./ARCHITECTURE.md)** - Understand the system design
3. **[Component Documentation](./COMPONENTS.md)** - Learn about each component

## Documentation Structure

### 📐 [ARCHITECTURE.md](./ARCHITECTURE.md)

**System architecture and technical design**

Topics covered:
- Technology stack overview
- App Router structure and file organization
- Component hierarchy and relationships
- Data flow patterns
- Server vs Client Component strategy
- Static generation approach
- Type system architecture
- Styling architecture and design tokens
- Performance optimizations
- Error handling patterns
- Accessibility features

**Best for**: Understanding how the application is structured and why design decisions were made.

---

### 🧩 [COMPONENTS.md](./COMPONENTS.md)

**Comprehensive component documentation**

Topics covered:
- Page components (Home, ProductPage, RootLayout)
- Reusable components (StarRating, AddToCartButton)
- Component props and usage examples
- Server vs Client component patterns
- Styling conventions per component
- Testing examples
- Accessibility guidelines
- Component quick reference

**Best for**: Learning how to use existing components and understanding component patterns.

---

### 💻 [DEVELOPMENT.md](./DEVELOPMENT.md)

**Developer guide and best practices**

Topics covered:
- Getting started and prerequisites
- Adding new products
- Modifying page sections
- Styling conventions and design tokens
- TypeScript patterns and best practices
- File organization guidelines
- Common development tasks
- Testing guide
- Performance optimization tips
- Deployment checklist
- Troubleshooting

**Best for**: Day-to-day development work, adding features, and solving problems.

---

## Common Tasks Quick Links

### For Developers

- **Adding a product**: [DEVELOPMENT.md → Adding New Products](./DEVELOPMENT.md#adding-new-products)
- **Creating a new section**: [DEVELOPMENT.md → Modifying Page Sections](./DEVELOPMENT.md#modifying-page-sections)
- **Styling guidelines**: [DEVELOPMENT.md → Styling Conventions](./DEVELOPMENT.md#styling-conventions)
- **TypeScript patterns**: [DEVELOPMENT.md → TypeScript Patterns](./DEVELOPMENT.md#typescript-patterns)

### For Architects

- **Understanding data flow**: [ARCHITECTURE.md → Data Flow](./ARCHITECTURE.md#data-flow)
- **Server/Client strategy**: [ARCHITECTURE.md → Server vs Client Component Strategy](./ARCHITECTURE.md#server-vs-client-component-strategy)
- **Performance patterns**: [ARCHITECTURE.md → Performance Optimizations](./ARCHITECTURE.md#performance-optimizations)

### For Designers

- **Design tokens**: [DEVELOPMENT.md → Design Token Usage](./DEVELOPMENT.md#design-token-usage)
- **Responsive design**: [ARCHITECTURE.md → Styling Architecture](./ARCHITECTURE.md#styling-architecture)
- **Component styles**: [COMPONENTS.md → Component Styling Guide](./COMPONENTS.md#component-styling-guide)

---

## Project Overview

### What is this application?

A modern, server-first e-commerce landing page for a premium skincare brand built with:
- **Next.js 16** (App Router)
- **React 19** (Server Components)
- **TypeScript 5**

### Key Features

- 🚀 **Server-first architecture** - Fast initial loads, optimal SEO
- 📱 **Responsive design** - Mobile, tablet, and desktop support
- ♿ **Accessibility** - WCAG AA compliant, screen reader friendly
- 🎨 **Design system** - Consistent styling with CSS custom properties
- 🔍 **SEO optimized** - Dynamic metadata, semantic HTML
- ⚡ **Performance** - Static generation, zero client JS where possible
- 🧪 **Well tested** - Vitest with React Testing Library

### Application Structure

```
nextjs-app/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Landing page
│   ├── layout.tsx         # Root layout
│   ├── globals.css        # Global styles
│   ├── lib/               # Data and utilities
│   ├── types/             # TypeScript types
│   └── products/[id]/     # Product detail pages
├── docs/                   # Documentation (you are here)
├── public/                 # Static assets
└── __tests__/             # Test files
```

---

## Technology Decisions

### Why Next.js 16 App Router?

- Modern React patterns (Server Components)
- Built-in routing and navigation
- Automatic code splitting
- Static site generation
- SEO optimization out of the box

### Why Server Components?

- Zero client-side JavaScript for static content
- Faster initial page loads
- Better SEO crawling
- Reduced bundle size
- Direct server-side data access

### Why TypeScript?

- Type safety prevents runtime errors
- Better developer experience with IntelliSense
- Self-documenting code
- Easier refactoring

---

## Development Workflow

### 1. Local Development

```bash
npm run dev
# Visit http://localhost:3000
```

### 2. Making Changes

- Edit files in `app/` directory
- Changes auto-reload in browser
- Check console for errors

### 3. Testing

```bash
npm run test
npm run test:coverage
```

### 4. Building

```bash
npm run build
npm run start
```

### 5. Linting

```bash
npm run lint
```

---

## Contributing Guidelines

### Code Style

- Follow existing patterns in the codebase
- Use TypeScript strict mode
- Write meaningful component and variable names
- Add JSDoc comments for complex functions

### Component Guidelines

- Default to Server Components
- Only use Client Components when necessary
- Keep components focused and single-purpose
- Use proper TypeScript types

### Styling Guidelines

- Use CSS custom properties (design tokens)
- Follow BEM-inspired naming conventions
- Mobile-first responsive design
- Maintain accessibility standards

### Git Workflow

```bash
# Create feature branch
git checkout -b feature/your-feature-name

# Make changes and commit
git add .
git commit -m "Add new feature"

# Push and create PR
git push origin feature/your-feature-name
```

---

## Support and Resources

### Documentation

- This documentation suite (ARCHITECTURE, COMPONENTS, DEVELOPMENT)
- Inline code comments
- TypeScript types as documentation

### External Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [MDN Web Docs](https://developer.mozilla.org)

### Project Files

- `README.md` - Project overview and setup
- `TESTING.md` - Testing documentation
- `TEST_SUMMARY.md` - Test coverage summary

---

## FAQ

### How do I add a new product?

See [DEVELOPMENT.md → Adding New Products](./DEVELOPMENT.md#adding-new-products)

### How do I create a new page?

See [DEVELOPMENT.md → Adding a New Route](./DEVELOPMENT.md#adding-a-new-route)

### When should I use Client Components?

See [ARCHITECTURE.md → Server vs Client Component Strategy](./ARCHITECTURE.md#server-vs-client-component-strategy)

### How do I modify styles?

See [DEVELOPMENT.md → Styling Conventions](./DEVELOPMENT.md#styling-conventions)

### How are product pages generated?

See [ARCHITECTURE.md → Static Generation Strategy](./ARCHITECTURE.md#static-generation-strategy)

---

## Document Version

**Last Updated**: November 15, 2025

**Documentation Version**: 1.0.0

**Application Version**: Next.js 16.0.3, React 19.2.0

---

## Quick Reference

| Task | Documentation | Section |
|------|---------------|---------|
| Setup project | [DEVELOPMENT.md](./DEVELOPMENT.md) | Getting Started |
| Add product | [DEVELOPMENT.md](./DEVELOPMENT.md) | Adding New Products |
| Add section | [DEVELOPMENT.md](./DEVELOPMENT.md) | Modifying Page Sections |
| Understand architecture | [ARCHITECTURE.md](./ARCHITECTURE.md) | Overview |
| Learn components | [COMPONENTS.md](./COMPONENTS.md) | Component Documentation |
| Style guidelines | [DEVELOPMENT.md](./DEVELOPMENT.md) | Styling Conventions |
| TypeScript patterns | [DEVELOPMENT.md](./DEVELOPMENT.md) | TypeScript Patterns |
| Testing | [DEVELOPMENT.md](./DEVELOPMENT.md) | Testing Guide |
| Deployment | [DEVELOPMENT.md](./DEVELOPMENT.md) | Deployment Checklist |
