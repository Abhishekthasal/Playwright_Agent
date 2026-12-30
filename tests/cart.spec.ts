import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';

test.describe('Managing the Shopping Cart', () => {
  test('Managing the Shopping Cart', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    // 1. Open Sauce Demo and sign in as standard_user
    await loginPage.goto();
    await loginPage.enterUsername('standard_user');
    await loginPage.enterPassword('secret_sauce');
    await loginPage.submit();

    // 2. Add Sauce Labs Onesie to the cart
    await inventoryPage.addProductToCart('Sauce Labs Onesie');
    await expect(inventoryPage.cartBadge).toHaveText('1');

    // 3. Open the cart
    await inventoryPage.openCart();

    // 4. Verify the cart line item, quantity, and price
    await expect(cartPage.cartHeading).toBeVisible();
    await expect(await cartPage.itemNames()).toEqual(['Sauce Labs Onesie']);
    await expect(await cartPage.itemQuantities()).toEqual(['1']);
    await expect(await cartPage.itemPrices()).toEqual(['$7.99']);

    // 5. Select Remove for the Onesie
    await cartPage.removeProduct('Sauce Labs Onesie');
    await expect(cartPage.cartItems).toHaveCount(0);
    await expect(cartPage.cartBadge).toHaveCount(0);
  });
});