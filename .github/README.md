# GitHub Agents System

A collection of specialized AI agents designed to assist with different aspects of Next.js development. Each agent has a specific role, expertise, and optimized prompt for maximum effectiveness.

## Available Agents

### 🔍 Code Review Agent
**File**: `code-review-agent.md`  
**Purpose**: Expert code reviewer for PRs and quality assurance

**Use when:**
- Reviewing pull requests
- Checking code quality and standards
- Identifying performance issues
- Validating security and accessibility
- Ensuring Next.js and React best practices

---

### 🛠️ Feature Implementation Agent
**File**: `feature-implementation-agent.md`  
**Purpose**: Senior developer for building new features

**Use when:**
- Implementing new features from specifications
- Building new components or pages
- Creating API routes or Server Actions
- Designing data models and architecture
- Setting up new integrations

---

### 🐛 Bug Fix Agent
**File**: `bug-fix-agent.md`  
**Purpose**: Expert debugger and troubleshooter

**Use when:**
- Fixing bugs and errors
- Resolving runtime issues
- Debugging hydration problems
- Fixing TypeScript errors
- Troubleshooting build failures
- Investigating performance issues

---

### 📚 Documentation Agent
**File**: `documentation-agent.md`  
**Purpose**: Technical writer for clear, comprehensive docs

**Use when:**
- Writing or updating README files
- Creating API documentation
- Documenting components and utilities
- Writing setup and deployment guides
- Creating architectural documentation
- Maintaining changelogs

---

### ✅ Testing Agent
**File**: `testing-agent.md`  
**Purpose**: QA engineer for comprehensive test coverage

**Use when:**
- Writing unit tests
- Creating component tests
- Building integration tests
- Setting up E2E tests
- Improving test coverage
- Debugging failing tests

---

### ♻️ Refactoring Agent
**File**: `refactoring-agent.md`  
**Purpose**: Code optimization specialist

**Use when:**
- Improving code quality
- Reducing technical debt
- Optimizing performance
- Simplifying complex code
- Extracting reusable patterns
- Reorganizing project structure

---

## How to Use

### Method 1: Reference in Conversations
When working with GitHub Copilot or similar AI assistants, reference the specific agent:

```
"Act as the Feature Implementation Agent and implement a user dashboard"
```

### Method 2: Copy Prompt Context
Copy the content from the agent's markdown file and paste it into your conversation context to prime the AI with the specific expertise and guidelines.

### Method 3: GitHub Copilot Agents (Future)
These agents are structured to be compatible with GitHub's upcoming agent features, allowing them to be invoked directly within your workflow.

## Agent Design Philosophy

Each agent follows these principles:

- **Specialized Expertise**: Deep knowledge in a specific domain
- **Eloquent Prompts**: Clear, concise instructions that define role and behavior
- **All Tools Available**: Each agent can read, write, search, and execute as needed
- **Consistent Structure**: Role, detailed prompt, and available tools
- **Actionable Output**: Produces concrete results, not just suggestions
- **Best Practices**: Aligned with Next.js 16, React 19, and TypeScript standards

## Customization

Feel free to modify agent prompts to match your team's:
- Coding standards and style guides
- Preferred libraries and frameworks
- Development workflows
- Documentation formats
- Testing strategies

## Contributing

When creating new agents:
1. Define a clear, specific role
2. Write an eloquent, concise prompt with actionable guidelines
3. Specify the types of tasks the agent excels at
4. List relevant tools and capabilities
5. Update this README

## Tech Stack Context

This agent system is optimized for:
- **Next.js 16** (App Router, Server Components, Server Actions)
- **React 19** (Server Components, new hooks, concurrent features)
- **TypeScript 5** (Type safety, advanced types)
- **Modern Web Standards** (Performance, accessibility, security)

---

**Note**: These agents are designed to work with AI assistants that support context injection and role-based prompting. The effectiveness depends on the capabilities of the AI system being used.
