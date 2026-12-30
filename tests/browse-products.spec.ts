import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('Browsing and Sorting Products', () => {
  test('Browsing and Sorting Products', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    // 1. Open Sauce Demo and sign in as standard_user
    await loginPage.goto();
    await loginPage.enterUsername('standard_user');
    await loginPage.enterPassword('secret_sauce');
    await loginPage.submit();

    // 2. Open the product sort control and select Price (low to high)
    await inventoryPage.sortByPriceLowToHigh();

    // 3. Review the displayed product order and prices
    await expect(inventoryPage.productsHeading).toBeVisible();
    await expect(inventoryPage.sortControl).toHaveValue('lohi');
    await expect(await inventoryPage.productCount()).toBe(6);
    await expect(await inventoryPage.productNames()).toEqual([
      'Sauce Labs Onesie',
      'Sauce Labs Bike Light',
      'Sauce Labs Bolt T-Shirt',
      'Test.allTheThings() T-Shirt (Red)',
      'Sauce Labs Backpack',
      'Sauce Labs Fleece Jacket',
    ]);
    await expect(await inventoryPage.productPrices()).toEqual([
      '$7.99',
      '$9.99',
      '$15.99',
      '$15.99',
      '$29.99',
      '$49.99',
    ]);
  });
});