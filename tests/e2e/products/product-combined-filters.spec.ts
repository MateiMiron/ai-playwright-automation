import { test, expect } from '../../../fixtures/pages';
import { PRODUCTS } from '../../../utils/constants';

test.describe('Product Combined Filters', () => {
  test.beforeEach(async ({ productsPage }) => {
    await productsPage.goto();
  });

  test('TC-067: Search combined with category filter narrows results', async ({ productsPage }) => {
    await productsPage.searchProducts('wireless');
    await productsPage.filterByCategory(PRODUCTS.CATEGORIES.ELECTRONICS);

    await productsPage.expectProductVisible('Wireless Charger');
    await productsPage.expectProductVisible('Wireless Mouse');
    await productsPage.expectProductCounterToBe(2);
  });

  test('TC-068: Search + category + stock filter with no results shows empty state', async ({ productsPage }) => {
    await productsPage.searchProducts('wireless');
    await productsPage.filterByCategory(PRODUCTS.CATEGORIES.ELECTRONICS);
    await productsPage.filterByStockStatus(PRODUCTS.STOCK_STATUS.OUT_OF_STOCK);

    await productsPage.expectProductCounterToBe(0);
    await productsPage.expectNoProductsMessage();
  });

  test('TC-072: Reset category filter restores products hidden by filter', async ({ productsPage }) => {
    await productsPage.filterByCategory(PRODUCTS.CATEGORIES.FURNITURE);
    await productsPage.expectProductCounterToBe(2);

    await productsPage.filterByCategory(PRODUCTS.CATEGORIES.ALL);
    await productsPage.expectProductCounterToBe(10);
  });

  test('TC-073: Search combined with sort maintains correct order', async ({ productsPage }) => {
    await productsPage.searchProducts('wireless');
    await productsPage.sortProducts(PRODUCTS.SORT_OPTIONS.PRICE_LOW_HIGH);

    const names = await productsPage.getAllVisibleProductNames();
    expect(names).toEqual(['Wireless Charger', 'Wireless Mouse']);
  });

  test('TC-089: Product card displays all data correctly for a known product', async ({ productsPage }) => {
    const product = 'Mechanical Keyboard';

    await test.step('Verify product name, price, category, and stock badge', async () => {
      await productsPage.expectProductVisible(product);
      await productsPage.expectProductPrice(product, '$89.99');
      await productsPage.expectProductCategory(product, 'Electronics');
      await productsPage.expectProductStockStatus(product, 'In Stock');
    });
  });

  test('TC-074: Product counter updates correctly with each filter applied', async ({ productsPage }) => {
    await productsPage.expectProductCounterToBe(10);

    await productsPage.filterByCategory(PRODUCTS.CATEGORIES.ELECTRONICS);
    await productsPage.expectProductCounterToBe(5);

    await productsPage.filterByStockStatus(PRODUCTS.STOCK_STATUS.OUT_OF_STOCK);
    await productsPage.expectProductCounterToBe(1);
    await productsPage.expectProductVisible('USB-C Hub');
  });
});
