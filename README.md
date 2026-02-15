# AI-Driven Playwright Automation

A fully AI-generated Playwright test suite built without writing a single line of test code by hand. This project demonstrates an end-to-end workflow where Claude Code agents explore a live application, plan test coverage, build page objects, generate tests, and self-heal failures -- all driven by custom Playwright skills and a CLI that puts a real browser in the AI's hands.

**74 tests. 18 spec files. 4 page objects. Zero manual code.**

## The Approach

Traditional test automation means a human writes every locator, every assertion, every page object. This project flips that: AI agents do the work, guided by custom skills that encode Playwright best practices as reusable knowledge.

The stack:

- **Playwright CLI** -- a shell-based browser automation tool (not MCP) that lets Claude Code open, navigate, click, fill, and snapshot a real browser. The AI sees the app the way a tester would.
- **Custom Playwright Skills** -- modded skill files (`.claude/skills/`) that inject deep Playwright expertise into the agent context. Covers 35+ reference topics: Page Object Model, locator strategy, flaky test fixes, CI/CD, accessibility, security testing, and more.
- **Specialized Claude Code Agents** -- purpose-built subagents for each phase of the workflow:
  - `playwright-test-planner` -- explores the app and produces a comprehensive test plan
  - `playwright-test-generator-custom` -- generates tests following POM pattern, fixtures, and project conventions
  - `playwright-test-healer` -- debugs and fixes failing tests autonomously

## Workflow: Explore > Plan > Generate > Heal

### 1. Explore the App

The Playwright CLI gives the AI a real browser session. No mocks, no guessing at the DOM.

```
playwright-cli open http://localhost:5173
playwright-cli snapshot                     # AI reads the page structure
playwright-cli click e5                     # interact via element refs
playwright-cli fill e3 "test@example.com"   # fill forms
playwright-cli screenshot                   # visual confirmation
```

The AI navigates every page, discovers UI patterns, and builds a mental model of the application before writing any code.

### 2. Plan Test Coverage

The `playwright-test-planner` agent explores the full app and generates a structured test plan covering happy paths, negative cases, edge cases, and cross-feature interactions. The plan is saved to `specs/test-plan.md` -- a 1700-line document covering 90+ test scenarios across all features.

### 3. Build Page Objects

Using the `playwright-best-practices` skill (which loads the `page-object-model.md` reference), the AI generates page objects following strict conventions:

- Locators as getters (never inline)
- Async action methods
- Assertion methods prefixed with `expect`
- All registered in `fixtures/pages.ts` for dependency injection

### 4. Generate Tests

The `playwright-test-generator-custom` agent writes spec files that follow every project convention: imports from fixtures (never `@playwright/test`), uses page object methods (never raw locators), groups 3-6 related tests per file, uses `beforeEach` for shared setup, pulls test data from constants, and tags smoke tests with `@smoke`.

### 5. Heal Failures

When tests break, the `playwright-test-healer` agent reads failures, inspects traces, fixes locators or timing issues, and re-runs until green. No manual debugging.

## Custom Skills

The `.claude/skills/` directory contains two modded skill packages:

### `playwright-best-practices`
Based on [currents.dev](https://currents.dev)'s reference, expanded with 35+ topic-specific guides:

| Category | Topics |
|---|---|
| **Core** | POM, locators, assertions/waiting, fixtures/hooks, test organization |
| **Testing types** | E2E, component, API, visual, accessibility, security, mobile |
| **Advanced** | Network mocking, WebSockets, multi-user, iframes, canvas/WebGL |
| **Infrastructure** | CI/CD, global setup, parallel execution, test coverage, Allure reporting |
| **Debugging** | Flaky tests, trace viewer, console errors, race conditions |

### `playwright-cli`
A shell-based browser automation skill with commands for navigation, interaction, screenshots, network mocking, storage state, tracing, video recording, and multi-tab workflows.

## App Under Test

The `app/` directory contains a React + Remult + SQLite application with three features: **Tasks**, **Contacts**, and **Products**. Each has full CRUD operations, search/filter, and validation.

> Based on [qa-augmented-workshop](https://github.com/bwfellow/qa-augmented-workshop) by **bwfellow**, **Noam Honig**, and **Yoni Rapoport**.

## Getting Started

### Prerequisites

- Node.js (LTS)
- npm

### 1. Install dependencies

```bash
npm install          # test project
cd app && npm install && cd ..   # application
```

### 2. Start the application

The app needs two processes. Open two terminals from `app/`:

**Terminal A -- Frontend (port 5173):**
```bash
cd app
npm run dev
```

**Terminal B -- Backend API (port 3002):**
```bash
cd app
npm run dev-node
```

Verify:
- http://localhost:5173 -- app UI (Tasks / Contacts / Products)
- http://localhost:3002/api/tasks -- API returns JSON

### 3. Run tests

```bash
npm test                    # all tests
npm run test:e2e            # e2e only
npm run test:smoke          # smoke tests (@smoke tag)
npm run test:headed         # visible browser
npm run test:report         # run + Allure report
```

```bash
npx playwright test --ui                    # UI mode
npx playwright test --grep "test name"      # specific test
npx playwright test --repeat-each=5         # flaky check
npx playwright show-report                  # HTML report
```

## Project Structure

```
.claude/skills/             # Custom Playwright skills (best practices + CLI)
app/                        # Application under test (React + Remult + SQLite)
pages/                      # Page Object Model classes
fixtures/                   # Playwright fixtures (DI for page objects)
tests/
  setup/                    # Global setup (data purge via API)
  e2e/                      # End-to-end test specs
    contacts/               #   creation, editing, deletion, search, validation
    navigation/             #   page nav, data persistence
    products/               #   search, filtering, sorting, combined filters
    tasks/                  #   creation, editing, completion, deletion, filtering, edge cases
specs/                      # AI-generated test plan
utils/                      # Constants and test data factory
```
