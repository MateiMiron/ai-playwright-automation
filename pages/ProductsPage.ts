import { Page, Locator, expect } from '@playwright/test';
import { BASE_URL } from '../utils/constants';

/**
 * Products page object for the read-only product catalog.
 * Supports search, filtering, and sorting operations.
 */
export class ProductsPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // ── LOCATORS ──────────────────────────────────────────────

  get heading(): Locator {
    return this.page.getByRole('heading', { level: 2, name: 'Products' });
  }

  get productCounter(): Locator {
    return this.page.getByText(/\d+ products?/);
  }

  get searchInput(): Locator {
    return this.page.getByRole('searchbox', { name: 'Search products...' });
  }

  get categoryDropdown(): Locator {
    return this.page.getByRole('combobox', { name: 'Filter by category' });
  }

  get stockStatusDropdown(): Locator {
    return this.page.getByRole('combobox', { name: 'Filter by stock status' });
  }

  get sortDropdown(): Locator {
    return this.page.getByRole('combobox', { name: 'Sort products' });
  }

  get productGrid(): Locator {
    return this.page.locator('.product-grid');
  }

  get productsNavButton(): Locator {
    return this.page.getByRole('button', { name: 'Products' });
  }

  // Dynamic locators for product cards
  productCard(productName: string): Locator {
    return this.page.locator(`.product-card:has(h3:text-is("${productName}"))`);
  }

  productName(productName: string): Locator {
    return this.page.getByRole('heading', { level: 3, name: productName, exact: true });
  }

  productPrice(productName: string): Locator {
    return this.productCard(productName).getByText(/^\$\d+\.\d{2}$/);
  }

  productStockBadge(productName: string): Locator {
    return this.productCard(productName).getByText(/^(In Stock|Out of Stock)$/);
  }

  productCategoryBadge(productName: string): Locator {
    return this.productCard(productName).getByText(/^(Electronics|Furniture|Office Supplies)$/);
  }

  productDescription(productName: string): Locator {
    return this.productCard(productName).locator('p');
  }

  // All visible product names
  get allProductNames(): Locator {
    return this.page.getByRole('main').getByRole('heading', { level: 3 });
  }

  // ── ACTIONS ───────────────────────────────────────────────

  async goto(): Promise<void> {
    // Navigate to base URL first
    await this.page.goto(BASE_URL);
    // Click the Products navigation button to trigger React router
    await this.productsNavButton.click();
    // Wait for the Products page to load
    await this.heading.waitFor({ state: 'visible' });
  }

  async searchProducts(searchTerm: string): Promise<void> {
    await this.searchInput.fill(searchTerm);
  }

  async clearSearch(): Promise<void> {
    await this.searchInput.clear();
  }

  async filterByCategory(category: string): Promise<void> {
    await this.categoryDropdown.selectOption(category);
  }

  async filterByStockStatus(status: string): Promise<void> {
    await this.stockStatusDropdown.selectOption(status);
  }

  async sortProducts(sortOption: string): Promise<void> {
    await this.sortDropdown.selectOption(sortOption);
  }

  async getAllVisibleProductNames(): Promise<string[]> {
    const names = await this.allProductNames.allTextContents();
    return names;
  }

  // ── ASSERTIONS ────────────────────────────────────────────

  async expectToBeVisible(): Promise<void> {
    await expect(this.heading).toBeVisible();
    await expect(this.productCounter).toBeVisible();
    await expect(this.searchInput).toBeVisible();
  }

  async expectProductCounterToBe(count: number): Promise<void> {
    // Note: The app always uses "products" (plural), even for count = 1
    const text = `${count} products`;
    await expect(this.productCounter).toHaveText(text);
  }

  async expectProductVisible(productName: string): Promise<void> {
    await expect(this.productName(productName)).toBeVisible();
  }

  async expectProductNotVisible(productName: string): Promise<void> {
    await expect(this.productName(productName)).not.toBeVisible();
  }

  async expectProductStockStatus(productName: string, status: string): Promise<void> {
    await expect(this.productStockBadge(productName)).toHaveText(status);
  }

  async expectProductPrice(productName: string, price: string): Promise<void> {
    await expect(this.productPrice(productName)).toHaveText(price);
  }

  async expectProductCategory(productName: string, category: string): Promise<void> {
    await expect(this.productCategoryBadge(productName)).toHaveText(category);
  }

  async expectProductsInOrder(expectedOrder: string[]): Promise<void> {
    const actualOrder = await this.getAllVisibleProductNames();
    expect(actualOrder).toEqual(expectedOrder);
  }

  async expectProductCount(count: number): Promise<void> {
    await expect(this.allProductNames).toHaveCount(count);
  }

  async expectNoProductsMessage(): Promise<void> {
    await expect(this.page.getByText('No products match your filters.')).toBeVisible();
  }
}
