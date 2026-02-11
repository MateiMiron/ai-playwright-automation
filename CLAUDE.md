# Playwright Test Automation Project

## Workflow: Explore → Plan → Generate → Heal

This project uses a structured workflow powered by Claude Code agents:

### 1. Explore the App
Use `playwright-cli` to open and explore the target application:
```
playwright-cli open <url>
playwright-cli snapshot
playwright-cli click <ref>
```

### 2. Create a Test Plan
Ask the **playwright-test-planner** agent to explore the app and create a comprehensive test plan:
```
"Create a test plan for <url>"
```
The plan will be saved in the `specs/` directory.

### 3. Build Page Objects
For each page discovered, create a page object in `pages/` following the pattern:
- Locators as getters
- Action methods (async)
- Assertion methods (prefixed with "expect")

Register each page object in `fixtures/pages.ts`.

### 4. Generate Tests
Use the **playwright-test-generator-custom** agent to generate tests using the POM pattern:
```
"Generate tests for the login feature using the custom generator"
```

### 5. Heal Failing Tests
Use the **playwright-test-healer** agent to debug and fix any failures:
```
"Fix the failing tests"
```

## Project Conventions
- **Page Objects**: `pages/{PageName}.ts` — Locators → Actions → Assertions
- **Fixtures**: `fixtures/pages.ts` — all page objects registered for DI
- **Constants**: `utils/constants.ts` — URLs, users, error messages, test data
- **Tests**: `tests/e2e/{feature}/{functionality}.spec.ts`
- **Auth Setup**: `tests/setup/auth.setup.ts` — login once, reuse state
- **Test Plans**: `specs/` — generated test plan documents
- **Import rule**: Always `import { test } from '../../fixtures/pages'`, never from `@playwright/test`
- **No raw locators in tests** — always use page object methods
- **Multiple related tests per file** (3-6 scenarios grouped by feature)
- **Use beforeEach** for shared setup (navigation, common preconditions)
- **Use constants** for all test data — no hardcoded strings in tests
- **Tag smoke tests** with `@smoke` for fast CI feedback

## Running Tests
```bash
npm test                    # Run all tests
npm run test:e2e            # Run e2e tests only
npm run test:auth           # Run auth tests only
npm run test:smoke          # Run smoke tests only
npm run test:headed         # Run with visible browser
npm run test:report         # Run + generate Allure report
```

## Key Commands
```bash
npx playwright test --ui                    # Open Playwright UI mode
npx playwright test --grep "test name"      # Run specific test
npx playwright test --project=e2e           # Run specific project
npx playwright show-report                  # View HTML report
npx playwright test --repeat-each=5         # Run tests 5x (flaky check)
```
