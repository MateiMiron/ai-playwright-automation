import { test } from '../../../fixtures/pages';
import { PRODUCTS, TEST_DATA } from '../../../utils/constants';

test.describe('Product Filtering', () => {
  test.beforeEach(async ({ productsPage }) => {
    await productsPage.goto();
    await productsPage.expectToBeVisible();
  });

  test('TC-059: Filter by category Electronics shows only Electronics products @smoke', async ({ productsPage }) => {
    // Act
    await productsPage.filterByCategory(PRODUCTS.CATEGORIES.ELECTRONICS);

    // Assert - Verify Electronics products are visible
    await productsPage.expectProductVisible('Mechanical Keyboard');
    await productsPage.expectProductVisible('Webcam HD');
    await productsPage.expectProductVisible('Wireless Charger');
    await productsPage.expectProductVisible('Wireless Mouse');
    await productsPage.expectProductVisible('USB-C Hub');

    // Assert - Verify non-Electronics products are not visible
    await productsPage.expectProductNotVisible('Desk Lamp');
    await productsPage.expectProductNotVisible('Monitor Stand');
    await productsPage.expectProductNotVisible('Notebook');

    // Assert - Count should be 5 Electronics products
    await productsPage.expectProductCount(5);
    await productsPage.expectProductCounterToBe(5);
  });

  test('TC-060: Filter by category Furniture shows only Furniture products', async ({ productsPage }) => {
    // Act
    await productsPage.filterByCategory(PRODUCTS.CATEGORIES.FURNITURE);

    // Assert - Verify Furniture products are visible
    await productsPage.expectProductVisible('Monitor Stand');
    await productsPage.expectProductVisible('Standing Desk Mat');

    // Assert - Verify non-Furniture products are not visible
    await productsPage.expectProductNotVisible('Wireless Mouse');
    await productsPage.expectProductNotVisible('Desk Lamp');

    // Assert - Count should be 2 Furniture products
    await productsPage.expectProductCount(2);
    await productsPage.expectProductCounterToBe(2);
  });

  test('TC-061: Filter by category Office Supplies shows only Office Supplies products', async ({ productsPage }) => {
    // Act
    await productsPage.filterByCategory(PRODUCTS.CATEGORIES.OFFICE_SUPPLIES);

    // Assert - Verify Office Supplies products are visible
    await productsPage.expectProductVisible('Desk Lamp');
    await productsPage.expectProductVisible('Notebook');
    await productsPage.expectProductVisible('Pen Set');

    // Assert - Verify non-Office Supplies products are not visible
    await productsPage.expectProductNotVisible('Wireless Mouse');
    await productsPage.expectProductNotVisible('Monitor Stand');

    // Assert - Count should be 3 Office Supplies products
    await productsPage.expectProductCount(3);
    await productsPage.expectProductCounterToBe(3);
  });

  test('TC-063: Filter by stock status In Stock shows only in-stock products @smoke', async ({ productsPage }) => {
    // Act
    await productsPage.filterByStockStatus(PRODUCTS.STOCK_STATUS.IN_STOCK);

    // Assert - Verify in-stock products are visible
    await productsPage.expectProductVisible('Wireless Mouse');
    await productsPage.expectProductVisible('Desk Lamp');
    await productsPage.expectProductVisible('Mechanical Keyboard');

    // Assert - Verify out-of-stock products are not visible
    await productsPage.expectProductNotVisible('Monitor Stand');
    await productsPage.expectProductNotVisible('USB-C Hub');

    // Assert - Count should be 8 in-stock products
    await productsPage.expectProductCount(8);
    await productsPage.expectProductCounterToBe(8);
  });

  test('TC-064: Filter by stock status Out of Stock shows only out-of-stock products', async ({ productsPage }) => {
    // Act
    await productsPage.filterByStockStatus(PRODUCTS.STOCK_STATUS.OUT_OF_STOCK);

    // Assert - Verify out-of-stock products are visible
    await productsPage.expectProductVisible('Monitor Stand');
    await productsPage.expectProductVisible('USB-C Hub');

    // Assert - Verify in-stock products are not visible
    await productsPage.expectProductNotVisible('Wireless Mouse');
    await productsPage.expectProductNotVisible('Desk Lamp');

    // Assert - Count should be 2 out-of-stock products
    await productsPage.expectProductCount(2);
    await productsPage.expectProductCounterToBe(2);
  });

  test('TC-066: Combine category and stock filters works correctly', async ({ productsPage }) => {
    // Act - Filter by Electronics category
    await productsPage.filterByCategory(PRODUCTS.CATEGORIES.ELECTRONICS);

    // Act - Then filter by In Stock
    await productsPage.filterByStockStatus(PRODUCTS.STOCK_STATUS.IN_STOCK);

    // Assert - Verify only in-stock Electronics products are visible
    await productsPage.expectProductVisible('Mechanical Keyboard');
    await productsPage.expectProductVisible('Webcam HD');
    await productsPage.expectProductVisible('Wireless Charger');
    await productsPage.expectProductVisible('Wireless Mouse');

    // Assert - Verify out-of-stock Electronics is not visible
    await productsPage.expectProductNotVisible('USB-C Hub');

    // Assert - Verify non-Electronics products are not visible
    await productsPage.expectProductNotVisible('Desk Lamp');
    await productsPage.expectProductNotVisible('Monitor Stand');

    // Assert - Count should be 4 in-stock Electronics products
    await productsPage.expectProductCount(4);
    await productsPage.expectProductCounterToBe(4);
  });
});
