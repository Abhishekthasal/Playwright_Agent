import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('Signing Out', () => {
  test('Signing Out', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    // 1. Open Sauce Demo and sign in as standard_user
    await loginPage.goto();
    await loginPage.enterUsername('standard_user');
    await loginPage.enterPassword('secret_sauce');
    await loginPage.submit();

    // 2. Open the navigation menu
    await inventoryPage.openMenu();

    // 3. Select Logout
    await inventoryPage.logout();

    // Verify the login page is displayed with its login controls
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(loginPage.usernameField).toBeVisible();
    await expect(loginPage.passwordField).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
  });
});