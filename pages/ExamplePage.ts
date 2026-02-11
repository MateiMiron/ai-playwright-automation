import { Page, Locator, expect } from '@playwright/test';

/**
 * Example page object — copy this pattern for each page in your app.
 *
 * Structure:
 *   1. LOCATORS (as getters — computed on each access, never stale)
 *   2. ACTIONS  (async methods that perform user interactions)
 *   3. ASSERTIONS (async methods prefixed with "expect")
 */
export class ExamplePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // ── LOCATORS ──────────────────────────────────────────────

  get heading(): Locator {
    return this.page.getByRole('heading', { level: 1 });
  }

  get submitButton(): Locator {
    return this.page.getByRole('button', { name: 'Submit' });
  }

  get emailInput(): Locator {
    return this.page.getByRole('textbox', { name: 'Email' });
  }

  // ── ACTIONS ───────────────────────────────────────────────

  async goto(): Promise<void> {
    await this.page.goto('/');
  }

  async fillEmail(email: string): Promise<void> {
    await this.emailInput.fill(email);
  }

  async clickSubmit(): Promise<void> {
    await this.submitButton.click();
  }

  // ── ASSERTIONS ────────────────────────────────────────────

  async expectToBeVisible(): Promise<void> {
    await expect(this.heading).toBeVisible();
  }

  async expectHeadingText(text: string): Promise<void> {
    await expect(this.heading).toHaveText(text);
  }
}
