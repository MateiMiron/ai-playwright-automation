import { Page, Locator, expect } from '@playwright/test';
import { BASE_URL } from '../utils/constants';

/**
 * Contacts page object for contact management functionality.
 * Follows the Page Object Model pattern: Locators → Actions → Assertions
 */
export class ContactsPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // ── LOCATORS ──────────────────────────────────────────────

  get pageHeading(): Locator {
    return this.page.getByRole('heading', { name: 'Contacts', level: 2 });
  }

  get addContactButton(): Locator {
    return this.page.getByRole('button', { name: 'Add Contact' });
  }

  get searchInput(): Locator {
    return this.page.getByPlaceholder('Search contacts...');
  }

  get contactCounter(): Locator {
    return this.page.getByText(/\d+ contacts?/);
  }

  get nameInput(): Locator {
    return this.page.getByPlaceholder('Full name');
  }

  get emailInput(): Locator {
    return this.page.getByPlaceholder('email@example.com');
  }

  get phoneInput(): Locator {
    return this.page.getByPlaceholder('(555) 123-4567');
  }

  get companyInput(): Locator {
    return this.page.getByPlaceholder('Company name');
  }

  get submitButton(): Locator {
    return this.page.locator('form').getByRole('button', { name: /Add Contact|Update Contact/i });
  }

  get cancelButton(): Locator {
    return this.page.locator('form').getByRole('button', { name: 'Cancel' });
  }

  get contactsTable(): Locator {
    return this.page.locator('table, [role="table"]');
  }

  get emptyStateMessage(): Locator {
    return this.page.getByText('No contacts yet. Add one above!');
  }

  get contactForm(): Locator {
    return this.page.locator('form, [role="form"]').filter({ hasText: /Name|Email/ });
  }

  // Dynamic locators for specific contacts
  contactRow(name: string): Locator {
    return this.page.locator('tbody tr').filter({ hasText: name });
  }

  contactEditButton(name: string): Locator {
    return this.contactRow(name).getByRole('button', { name: /edit/i });
  }

  contactDeleteButton(name: string): Locator {
    return this.contactRow(name).getByRole('button', { name: /delete/i });
  }

  contactCell(name: string, columnName: string): Locator {
    return this.contactRow(name).locator(`td:has-text("${columnName}"), [role="cell"]:has-text("${columnName}")`);
  }

  get contactsNavButton(): Locator {
    return this.page.getByRole('button', { name: 'Contacts' });
  }

  get allContactRows(): Locator {
    return this.page.locator('tbody tr').filter({
      has: this.page.getByRole('button', { name: /delete/i }),
    });
  }

  // ── ACTIONS ───────────────────────────────────────────────

  async goto(): Promise<void> {
    await this.page.goto(BASE_URL);
    await this.contactsNavButton.click();
    await this.expectToBeVisible();
  }

  async clickAddContact(): Promise<void> {
    await this.addContactButton.click();
  }

  async fillContactForm(name: string, email: string, phone?: string, company?: string): Promise<void> {
    await this.nameInput.fill(name);
    await this.emailInput.fill(email);

    if (phone !== undefined) {
      await this.phoneInput.fill(phone);
    }

    if (company !== undefined) {
      await this.companyInput.fill(company);
    }
  }

  async submitContactForm(): Promise<void> {
    await this.submitButton.click();
  }

  async cancelContactForm(): Promise<void> {
    await this.cancelButton.click();
  }

  async addContact(name: string, email: string, phone?: string, company?: string): Promise<void> {
    await this.clickAddContact();
    await this.fillContactForm(name, email, phone, company);
    await this.submitContactForm();
  }

  async searchContacts(query: string): Promise<void> {
    await this.searchInput.fill(query);
  }

  async clearSearch(): Promise<void> {
    await this.searchInput.clear();
  }

  async editContact(name: string): Promise<void> {
    await this.contactEditButton(name).click();
  }

  async updateContact(name: string, email: string, phone?: string, company?: string): Promise<void> {
    await this.fillContactForm(name, email, phone, company);
    await this.submitContactForm();
  }

  async deleteContact(name: string): Promise<void> {
    // Handle potential confirmation dialog
    this.page.once('dialog', dialog => dialog.accept());
    await this.contactDeleteButton(name).click();
    // Wait for the contact to be removed from the DOM
    await expect(this.contactRow(name)).not.toBeAttached({ timeout: 5000 });
  }

  async deleteAllVisibleContacts(): Promise<void> {
    await this.clearSearch();
    while (await this.allContactRows.count() > 0) {
      const before = await this.allContactRows.count();
      this.page.once('dialog', dialog => dialog.accept());
      await this.allContactRows.first().getByRole('button', { name: /delete/i }).click();
      await expect(this.allContactRows).toHaveCount(before - 1, { timeout: 5000 });
    }
  }

  // ── ASSERTIONS ────────────────────────────────────────────

  async expectToBeVisible(): Promise<void> {
    await expect(this.pageHeading).toBeVisible();
    await expect(this.addContactButton).toBeVisible();
  }

  async expectContactCounterToBe(count: number): Promise<void> {
    const text = count === 1 ? '1 contact' : `${count} contacts`;
    await expect(this.contactCounter).toHaveText(text);
  }

  async expectContactVisible(name: string): Promise<void> {
    await expect(this.contactRow(name)).toBeVisible();
  }

  async expectContactNotVisible(name: string): Promise<void> {
    await expect(this.contactRow(name)).not.toBeVisible();
  }

  async expectFormVisible(): Promise<void> {
    await expect(this.nameInput).toBeVisible();
    await expect(this.emailInput).toBeVisible();
    await expect(this.submitButton).toBeVisible();
    await expect(this.cancelButton).toBeVisible();
  }

  async expectFormHidden(): Promise<void> {
    await expect(this.nameInput).not.toBeVisible();
  }

  async expectEmptyState(): Promise<void> {
    await expect(this.emptyStateMessage).toBeVisible();
  }

  async expectContactInTable(name: string, email: string, phone?: string, company?: string): Promise<void> {
    const row = this.contactRow(name);
    await expect(row).toBeVisible();
    await expect(row).toContainText(email);

    if (phone) {
      await expect(row).toContainText(phone);
    }

    if (company) {
      await expect(row).toContainText(company);
    }
  }

  async expectFormFieldsCleared(): Promise<void> {
    await expect(this.nameInput).toHaveValue('');
    await expect(this.emailInput).toHaveValue('');
  }

  async expectSearchValue(value: string): Promise<void> {
    await expect(this.searchInput).toHaveValue(value);
  }

  async expectValidationError(message: string): Promise<void> {
    await expect(this.page.getByText(message)).toBeVisible();
  }

  async expectNoValidationError(message: string): Promise<void> {
    await expect(this.page.getByText(message)).not.toBeVisible();
  }
}
