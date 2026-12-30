import { type Locator, type Page } from '@playwright/test';

export class CheckoutCompletePage {
  readonly confirmationHeading: Locator;
  readonly dispatchConfirmation: Locator;
  readonly emptyCartButton: Locator;

  constructor(page: Page) {
    this.confirmationHeading = page.getByRole('heading', { name: 'Thank you for your order!' });
    this.dispatchConfirmation = page.getByText(/Your order has been dispatched/);
    this.emptyCartButton = page.getByRole('button', { name: 'Cart, empty' });
  }
}
