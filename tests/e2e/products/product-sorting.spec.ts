import { test } from '../../../fixtures/pages';
import { PRODUCTS } from '../../../utils/constants';

test.describe('Product Sorting', () => {
  test.beforeEach(async ({ productsPage }) => {
    await productsPage.goto();
    await productsPage.expectToBeVisible();
  });

  test('TC-069: Sort by name displays products in alphabetical order', async ({ productsPage }) => {
    // Act
    await productsPage.sortProducts(PRODUCTS.SORT_OPTIONS.BY_NAME);

    // Assert - Verify products are in alphabetical order
    const expectedOrder = [
      'Desk Lamp',
      'Mechanical Keyboard',
      'Monitor Stand',
      'Notebook',
      'Pen Set',
      'Standing Desk Mat',
      'USB-C Hub',
      'Webcam HD',
      'Wireless Charger',
      'Wireless Mouse',
    ];

    await productsPage.expectProductsInOrder(expectedOrder);
  });

  test('TC-070: Sort by price low to high displays products in ascending price order', async ({ productsPage }) => {
    // Act
    await productsPage.sortProducts(PRODUCTS.SORT_OPTIONS.PRICE_LOW_HIGH);

    // Assert - Verify products are sorted by price (low to high)
    const expectedOrder = [
      'Pen Set',           // $8.99
      'Notebook',          // $12.99
      'Wireless Charger',  // $19.99
      'Wireless Mouse',    // $29.99
      'Desk Lamp',         // $34.99
      'Standing Desk Mat', // $39.99
      'USB-C Hub',         // $45.99
      'Monitor Stand',     // $49.99
      'Webcam HD',         // $59.99
      'Mechanical Keyboard', // $89.99
    ];

    await productsPage.expectProductsInOrder(expectedOrder);
  });

  test('TC-071: Sort by price high to low displays products in descending price order', async ({ productsPage }) => {
    // Act
    await productsPage.sortProducts(PRODUCTS.SORT_OPTIONS.PRICE_HIGH_LOW);

    // Assert - Verify products are sorted by price (high to low)
    const expectedOrder = [
      'Mechanical Keyboard', // $89.99
      'Webcam HD',         // $59.99
      'Monitor Stand',     // $49.99
      'USB-C Hub',         // $45.99
      'Standing Desk Mat', // $39.99
      'Desk Lamp',         // $34.99
      'Wireless Mouse',    // $29.99
      'Wireless Charger',  // $19.99
      'Notebook',          // $12.99
      'Pen Set',           // $8.99
    ];

    await productsPage.expectProductsInOrder(expectedOrder);
  });
});
