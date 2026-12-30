import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutInformationPage } from '../pages/CheckoutInformationPage';
import { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage';
import { CheckoutCompletePage } from '../pages/CheckoutCompletePage';

test.describe('Completing a Purchase', () => {
  test('Completing a Purchase', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const informationPage = new CheckoutInformationPage(page);
    const overviewPage = new CheckoutOverviewPage(page);
    const completePage = new CheckoutCompletePage(page);

    // 1. Open Sauce Demo and sign in as standard_user
    await loginPage.goto();
    await loginPage.enterUsername('standard_user');
    await loginPage.enterPassword('secret_sauce');
    await loginPage.submit();

    // 2. Add Sauce Labs Backpack to the cart and open the cart
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();

    // 3. Select Checkout
    await cartPage.startCheckout();

    // 4. Enter first name Alex, last name Smith, and postal code 10001
    await informationPage.fillCustomerInformation('Alex', 'Smith', '10001');

    // 5. Select Continue
    await informationPage.continueToOverview();

    // Verify checkout information advances to the order overview
    await expect(overviewPage.overviewHeading).toBeVisible();
    await expect(await overviewPage.itemNames()).toEqual(['Sauce Labs Backpack']);
    await expect(await overviewPage.itemQuantities()).toEqual(['1']);
    await expect(await overviewPage.itemPrices()).toEqual(['$29.99']);
    await expect(overviewPage.itemTotal).toHaveText('Item total: $29.99');
    await expect(overviewPage.tax).toHaveText('Tax: $2.40');
    await expect(overviewPage.total).toHaveText('Total: $32.39');

    // 6. Review the order overview and select Finish
    await overviewPage.finishOrder();

    // Verify the order confirmation and empty cart
    await expect(completePage.confirmationHeading).toBeVisible();
    await expect(completePage.dispatchConfirmation).toBeVisible();
    await expect(completePage.emptyCartButton).toBeVisible();
  });
});