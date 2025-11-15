# Repository Instructions

## Project Overview
Next.js 16 application using App Router, React 19, and TypeScript 5.

## Tech Stack
- **Framework**: Next.js 16.0.3 (App Router, Server Components, Server Actions)
- **UI Library**: React 19.2.0 (Server Components, concurrent features)
- **Language**: TypeScript 5
- **Linting**: ESLint 9 with Next.js configuration
- **Compiler**: Babel React Compiler 1.0.0

## Build Commands
- **Development**: `npm run dev` - Starts dev server on http://localhost:3000
- **Production Build**: `npm run build` - Creates optimized production build
- **Production Start**: `npm run start` - Runs production server
- **Linting**: `npm run lint` - Runs ESLint

## Development Guidelines

### Component Strategy
- Use Server Components by default (no "use client" directive)
- Only use Client Components when needed for:
  - Browser APIs (window, document)
  - Event handlers and interactivity
  - React hooks (useState, useEffect, etc.)
  - Third-party libraries requiring client-side execution

### Type Safety
- Maintain strict TypeScript types throughout
- Avoid `any` types without explicit justification
- Define proper interfaces for props and data structures

### Code Organization
- Place route files in `app/` directory following App Router conventions
- Use `layout.tsx` for shared layouts
- Use `page.tsx` for route pages
- Use `loading.tsx` for loading states
- Use `error.tsx` for error boundaries
- Place global styles in `app/globals.css`

### Performance
- Optimize for Core Web Vitals
- Use proper Next.js caching strategies
- Leverage Server Components for data fetching
- Minimize client-side JavaScript

## Specialized Agents
Reference agents from `.github/agents/` for specialized tasks by invoking and using the `runSubagent` tool:
- **code-review-agent.md**: PR reviews and code quality
- **feature-implementation-agent.md**: Building new features
- **github-mcp-agent.md**: The agent to use for interacting with Github by leveraging GitHub's MCP tools
- **playwright-mcp-agent.md**: The agent to use for performing any task that can be done in a browser by leveraging Playwright's MCP tools
- **bug-fix-agent.md**: Debugging and troubleshooting
- **explainer-agent.md**: Code explanations and walkthroughs
- **documentation-agent.md**: Technical writing
- **testing-agent.md**: Test creation and coverage
- **refactoring-agent.md**: Code optimization
