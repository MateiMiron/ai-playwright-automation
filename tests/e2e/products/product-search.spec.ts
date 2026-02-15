import { test } from '../../../fixtures/pages';
import { TEST_DATA } from '../../../utils/constants';

test.describe('Product Search', () => {
  test.beforeEach(async ({ productsPage }) => {
    await productsPage.goto();
    await productsPage.expectToBeVisible();
  });

  test('TC-053: Search products by name returns matching product @smoke', async ({ productsPage }) => {
    // Act
    await productsPage.searchProducts('mouse');

    // Assert
    await productsPage.expectProductVisible('Wireless Mouse');
    await productsPage.expectProductCount(1);
    await productsPage.expectProductCounterToBe(1);
  });

  test('TC-054: Search with partial match returns multiple products', async ({ productsPage }) => {
    // Act
    await productsPage.searchProducts('wire');

    // Assert
    await productsPage.expectProductVisible('Wireless Mouse');
    await productsPage.expectProductVisible('Wireless Charger');
    await productsPage.expectProductCount(2);
    await productsPage.expectProductCounterToBe(2);
  });

  test('TC-056: Search with no results shows no products', async ({ productsPage }) => {
    // Act
    await productsPage.searchProducts('nonexistent');

    // Assert
    await productsPage.expectProductCount(0);
    await productsPage.expectProductCounterToBe(0);
  });

  test('TC-087: Search is case-insensitive', async ({ productsPage }) => {
    await test.step('Search uppercase "WIRELESS"', async () => {
      await productsPage.searchProducts('WIRELESS');
    });

    await test.step('Verify matching products appear regardless of case', async () => {
      await productsPage.expectProductVisible('Wireless Mouse');
      await productsPage.expectProductVisible('Wireless Charger');
      await productsPage.expectProductCount(2);
    });
  });

  test('TC-057: Clear search shows all products again', async ({ productsPage }) => {
    // Arrange - First search for something
    await productsPage.searchProducts('mouse');
    await productsPage.expectProductCount(1);

    // Act - Clear the search
    await productsPage.clearSearch();

    // Assert - All 10 products should be visible
    await productsPage.expectProductCount(10);
    await productsPage.expectProductCounterToBe(10);

    // Verify some known products are visible
    await productsPage.expectProductVisible('Wireless Mouse');
    await productsPage.expectProductVisible('Desk Lamp');
    await productsPage.expectProductVisible('Monitor Stand');
  });
});
