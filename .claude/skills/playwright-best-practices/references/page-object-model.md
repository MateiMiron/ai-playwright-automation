# Page Object Model (POM)

## Table of Contents

1. [Overview](#overview)
2. [Basic Structure](#basic-structure)
3. [Fixture-Based Dependency Injection](#fixture-based-dependency-injection)
4. [Component Objects](#component-objects)
5. [Composition Patterns](#composition-patterns)
6. [Best Practices](#best-practices)

## Overview

Page Object Model encapsulates page structure and interactions, providing:

- **Maintainability**: Change selectors in one place
- **Reusability**: Share page interactions across tests
- **Readability**: Tests express intent, not implementation

**Important**: Page objects must always be injected via fixtures — never instantiate them with `new` in test bodies.

## Basic Structure

### Page Class

```typescript
// pages/login.page.ts
import { Page, Locator, expect } from "@playwright/test";

export class LoginPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // ── LOCATORS (as getters) ──────────────────────────────

  get emailInput(): Locator {
    return this.page.getByLabel("Email");
  }

  get passwordInput(): Locator {
    return this.page.getByLabel("Password");
  }

  get submitButton(): Locator {
    return this.page.getByRole("button", { name: "Sign in" });
  }

  get errorMessage(): Locator {
    return this.page.getByRole("alert");
  }

  // ── ACTIONS ────────────────────────────────────────────

  async goto() {
    await this.page.goto("/login");
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  // ── ASSERTIONS ─────────────────────────────────────────

  async expectError(message: string) {
    await expect(this.errorMessage).toContainText(message);
  }
}
```

## Fixture-Based Dependency Injection

Page objects are registered as fixtures and injected into tests. The `new` keyword only appears inside fixture definitions — never in test bodies.

### Fixture Definition

```typescript
// fixtures/pages.ts
import { test as base } from "@playwright/test";
import { LoginPage } from "../pages/login.page";
import { DashboardPage } from "../pages/dashboard.page";

type Pages = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
};

// `new` only appears here — inside fixture definitions
export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },
});

export { expect } from "@playwright/test";
```

### Usage in Tests

```typescript
// tests/login.spec.ts
import { test } from "../fixtures/pages";

test.describe("Login", () => {
  test("successful login redirects to dashboard", async ({ loginPage, page }) => {
    await loginPage.goto();
    await loginPage.login("user@example.com", "password123");
    await expect(page).toHaveURL("/dashboard");
  });

  test("shows error for invalid credentials", async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login("invalid@example.com", "wrong");
    await loginPage.expectError("Invalid credentials");
  });
});
```

### Fixtures with Setup and Teardown

```typescript
export const test = base.extend<MyFixtures>({
  todoPage: async ({ page }, use) => {
    const todoPage = new TodoPage(page);
    await todoPage.goto();

    await use(todoPage); // Test runs here

    // Teardown (optional)
    await todoPage.clearTodos();
  },
});
```

## Component Objects

Components come in two flavors depending on whether they always appear the same way or vary by context:

| Type | Examples | Constructor takes | Why |
|------|----------|-------------------|-----|
| **Singleton** | Navbar, footer, sidebar, header | `Page` | Same root on every page — component owns its locator |
| **Contextual** | Modal, tooltip, dropdown, list item | `Locator` | Different instance per usage — parent scopes it |

### Singleton Components

Singleton components always live at the same DOM location. They take `page` and define their own root as a getter — this avoids repeating the same root locator in every parent page object:

```typescript
// components/navbar.component.ts
import { Page, Locator } from "@playwright/test";

export class NavbarComponent {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Component owns its root locator — single source of truth
  get container(): Locator {
    return this.page.getByRole("navigation");
  }

  get logo(): Locator {
    return this.container.getByRole("link", { name: "Home" });
  }

  get searchInput(): Locator {
    return this.container.getByRole("searchbox");
  }

  get userMenu(): Locator {
    return this.container.getByRole("button", { name: /user menu/i });
  }

  async search(query: string) {
    await this.searchInput.fill(query);
    await this.searchInput.press("Enter");
  }

  async openUserMenu() {
    await this.userMenu.click();
  }
}
```

### Contextual Components

Contextual components vary per usage — a page may have multiple modals, tooltips, or list items. The parent passes a root locator to scope the component to the right DOM element:

```typescript
// components/modal.component.ts
import { Locator, expect } from "@playwright/test";

export class ModalComponent {
  private readonly root: Locator;

  constructor(root: Locator) {
    this.root = root;
  }

  get title(): Locator {
    return this.root.getByRole("heading");
  }

  get closeButton(): Locator {
    return this.root.getByRole("button", { name: "Close" });
  }

  get confirmButton(): Locator {
    return this.root.getByRole("button", { name: "Confirm" });
  }

  async expectTitle(title: string) {
    await expect(this.title).toHaveText(title);
  }

  async close() {
    await this.closeButton.click();
  }

  async confirm() {
    await this.confirmButton.click();
  }
}
```

## Composition Patterns

### Page with Components

Page objects compose components. Singleton components receive `page` (they own their root). Contextual components receive a locator from the parent:

```typescript
// pages/dashboard.page.ts
import { Page, Locator } from "@playwright/test";
import { NavbarComponent } from "../components/navbar.component";
import { ModalComponent } from "../components/modal.component";

export class DashboardPage {
  readonly page: Page;
  readonly navbar: NavbarComponent;

  constructor(page: Page) {
    this.page = page;
    // Singleton: navbar owns its root, just needs page
    this.navbar = new NavbarComponent(page);
  }

  get newProjectButton(): Locator {
    return this.page.getByRole("button", { name: "New Project" });
  }

  get dialogContainer(): Locator {
    return this.page.getByRole("dialog");
  }

  async goto() {
    await this.page.goto("/dashboard");
  }

  async createProject() {
    await this.newProjectButton.click();
    // Contextual: parent scopes the modal to the right dialog element
    return new ModalComponent(this.dialogContainer);
  }
}
```

### Page Navigation (Returning New Page Objects)

When an action navigates to a different page, the method can return a new page object. The `new` here is within a page object method, not in test code:

```typescript
// pages/login.page.ts
export class LoginPage {
  // ... locators and other methods ...

  async login(email: string, password: string): Promise<DashboardPage> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
    return new DashboardPage(this.page);
  }
}

// Usage in tests — loginPage is injected via fixture
test("login navigates to dashboard", async ({ loginPage }) => {
  await loginPage.goto();
  const dashboardPage = await loginPage.login("user@example.com", "pass");
  await dashboardPage.expectWelcomeMessage();
});
```

## Best Practices

### Do

- **Inject page objects via fixtures** — `new` only appears in fixture definitions and inside other page objects
- **Define locators as getters** — single source of truth in the Locators section
- **Reference getters in actions/assertions** — never construct locators inline in methods
- **Import `test` from fixtures** — `import { test } from '../fixtures/pages'`, never from `@playwright/test`
- **Return new page objects** when navigation occurs (within page object methods)
- **Expose elements** for custom assertions in tests
- **Use descriptive method names** — `submitOrder()` not `clickButton()`
- **Keep methods focused** — one action per method

### Don't

- **Don't instantiate page objects in tests** — always use fixture injection
- **Don't put inline locators in action/assertion methods** — extract as getters
- **Don't import `test` from `@playwright/test` in spec files** — use the fixtures re-export
- **Don't expose implementation details** — hide complex interactions
- **Don't make page objects too large** — split into components
- **Don't share state** between page object instances

### Directory Structure

```
project/
├── pages/
│   ├── login.page.ts
│   ├── dashboard.page.ts
│   └── settings.page.ts
├── components/
│   ├── navbar.component.ts
│   ├── modal.component.ts
│   └── table.component.ts
├── fixtures/
│   └── pages.ts          ← all page objects registered here
├── utils/
│   ├── constants.ts
│   └── test-data-factory.ts
└── tests/
    └── e2e/
        ├── login/
        │   └── login.spec.ts
        └── dashboard/
            └── dashboard.spec.ts
```

## Related References

- **Locator strategies**: See [locators.md](locators.md) for selecting elements
- **Fixtures**: See [fixtures-hooks.md](fixtures-hooks.md) for advanced fixture patterns
- **Test organization**: See [test-organization.md](test-organization.md) for structuring test suites
