import { type Locator, type Page } from '@playwright/test';

export class InventoryPage {
  readonly productsHeading: Locator;
  readonly productCards: Locator;
  readonly sortControl: Locator;
  readonly cartButton: Locator;
  readonly cartBadge: Locator;
  private readonly menuButton: Locator;
  private readonly logoutButton: Locator;

  constructor(private readonly page: Page) {
    this.productsHeading = page.getByText('Products', { exact: true });
    this.productCards = page.locator('.inventory_item');
    this.sortControl = page.getByRole('combobox', { name: 'Sort products' });
    this.cartButton = page.getByRole('button', { name: /Cart/ });
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.menuButton = page.getByRole('button', { name: 'Open Menu' });
    this.logoutButton = page.getByRole('button', { name: 'Logout' });
  }

  async productCount(): Promise<number> {
    return this.productCards.count();
  }

  async productNames(): Promise<string[]> {
    return this.productCards.locator('.inventory_item_name').allTextContents();
  }

  async productPrices(): Promise<string[]> {
    return this.productCards.locator('.inventory_item_price').allTextContents();
  }

  async sortByPriceLowToHigh(): Promise<void> {
    await this.sortControl.selectOption('lohi');
  }

  async addProductToCart(productName: string): Promise<void> {
    await this.productCards
      .filter({ hasText: productName })
      .getByRole('button', { name: 'Add to cart' })
      .click();
  }

  async openCart(): Promise<void> {
    await this.cartButton.click();
  }

  async openMenu(): Promise<void> {
    await this.menuButton.click();
  }

  async logout(): Promise<void> {
    await this.logoutButton.click();
  }
}
