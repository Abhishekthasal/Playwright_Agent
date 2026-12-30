import { type Locator, type Page } from '@playwright/test';

export class CartPage {
  readonly cartHeading: Locator;
  readonly cartItems: Locator;
  readonly cartBadge: Locator;
  private readonly checkoutButton: Locator;

  constructor(private readonly page: Page) {
    this.cartHeading = page.getByText('Your Cart', { exact: true });
    this.cartItems = page.locator('.cart_item');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
  }

  async itemNames(): Promise<string[]> {
    return this.cartItems.locator('.inventory_item_name').allTextContents();
  }

  async itemQuantities(): Promise<string[]> {
    return this.cartItems.locator('.cart_quantity').allTextContents();
  }

  async itemPrices(): Promise<string[]> {
    return this.cartItems.locator('.inventory_item_price').allTextContents();
  }

  async removeProduct(productName: string): Promise<void> {
    await this.cartItems
      .filter({ hasText: productName })
      .getByRole('button', { name: 'Remove' })
      .click();
  }

  async startCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
