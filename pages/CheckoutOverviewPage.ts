import { type Locator, type Page } from '@playwright/test';

export class CheckoutOverviewPage {
  readonly overviewHeading: Locator;
  readonly cartItems: Locator;
  readonly itemTotal: Locator;
  readonly tax: Locator;
  readonly total: Locator;
  private readonly finishButton: Locator;

  constructor(private readonly page: Page) {
    this.overviewHeading = page.getByText('Checkout: Overview', { exact: true });
    this.cartItems = page.locator('.cart_item');
    this.itemTotal = page.locator('.summary_subtotal_label');
    this.tax = page.locator('.summary_tax_label');
    this.total = page.locator('.summary_total_label');
    this.finishButton = page.getByRole('button', { name: 'Finish' });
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

  async finishOrder(): Promise<void> {
    await this.finishButton.click();
  }
}
