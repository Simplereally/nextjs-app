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

## Specialized Agents
Liberally use the `runSubagent` tool to invoke any agents from `.github/agents/` for any tasks that fit their roles:
- **code-review-agent.md**: PR reviews and code quality
- **feature-implementation-agent.md**: Building new features
- **github-mcp-agent.md**: Use this agent to use for interacting with Github by leveraging GitHub's MCP tools
- **playwright-mcp-agent.md**: The agent to use for performing any task that can be done in a browser by leveraging Playwright's MCP tools - not just automation or testing (e.g. site navigation, web scraping, data extraction, form submission, etc)
- **bug-fix-agent.md**: Debugging and troubleshooting
- **explainer-agent.md**: Code explanations and walkthroughs
- **documentation-agent.md**: Technical writing
- **testing-agent.md**: Test creation and coverage
- **refactoring-agent.md**: Code optimization
