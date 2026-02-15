import { Page, Locator, expect } from '@playwright/test';

/**
 * Navigation component — shared across all pages.
 * Handles navigation between Tasks, Contacts, and Products pages.
 */
export class NavigationComponent {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // ── LOCATORS ──────────────────────────────────────────────

  get brand(): Locator {
    return this.page.getByRole('navigation').getByText('QA Workshop');
  }

  get tasksButton(): Locator {
    return this.page.getByRole('button', { name: 'Tasks' });
  }

  get contactsButton(): Locator {
    return this.page.getByRole('button', { name: 'Contacts' });
  }

  get productsButton(): Locator {
    return this.page.getByRole('button', { name: 'Products' });
  }

  // ── ACTIONS ───────────────────────────────────────────────

  async navigateToTasks(): Promise<void> {
    await this.tasksButton.click();
  }

  async navigateToContacts(): Promise<void> {
    await this.contactsButton.click();
  }

  async navigateToProducts(): Promise<void> {
    await this.productsButton.click();
  }

  // ── ASSERTIONS ────────────────────────────────────────────

  async expectToBeVisible(): Promise<void> {
    await expect(this.brand).toBeVisible();
    await expect(this.tasksButton).toBeVisible();
    await expect(this.contactsButton).toBeVisible();
    await expect(this.productsButton).toBeVisible();
  }

  async expectTasksActive(): Promise<void> {
    await expect(this.tasksButton).toHaveClass(/active/);
  }

  async expectContactsActive(): Promise<void> {
    await expect(this.contactsButton).toHaveClass(/active/);
  }

  async expectProductsActive(): Promise<void> {
    await expect(this.productsButton).toHaveClass(/active/);
  }

  async expectBrandText(text: string): Promise<void> {
    await expect(this.brand).toHaveText(text);
  }
}
