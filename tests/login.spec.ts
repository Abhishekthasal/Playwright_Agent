import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('Signing In', () => {
  test('Signing In', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    // 1. Open the Sauce Demo login page
    await loginPage.goto();

    // 2. Enter username standard_user and password secret_sauce
    await loginPage.enterUsername('standard_user');
    await loginPage.enterPassword('secret_sauce');

    // 3. Select Login
    await loginPage.submit();

    // Verify: Login succeeds and navigates to the inventory page; the Products heading and six products are visible; cart starts empty.
    await expect(page).toHaveURL(/inventory\.html$/);
    await expect(inventoryPage.productsHeading).toBeVisible();
    await expect(inventoryPage.productCount()).resolves.toBe(6);
    await expect(inventoryPage.cartBadge).toHaveCount(0);
  });
});