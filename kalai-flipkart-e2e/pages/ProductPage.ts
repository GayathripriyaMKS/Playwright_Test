import { Locator, Page, expect } from '@playwright/test';
import { addToCart } from '../utils/flipkart';
import { CartPage } from './CartPage';

// Product tab (opens in a new tab from the results page)
export class ProductPage {
  readonly title: Locator;
  readonly price: Locator;
  readonly cartLink: Locator;

  constructor(readonly page: Page) {
    this.title = page.locator('h1').first();
    this.price = page.getByText(/^₹[\d,]+$/).first();
    this.cartLink = page.getByTitle('Cart', { exact: true });
  }

  async expectTitleAndPriceVisible(): Promise<string> {
    await expect.soft(this.title, 'Product title should be visible').toBeVisible();
    await expect.soft(this.price, 'Product price should be visible').toBeVisible();
    return (await this.title.innerText()).replace('...more', '').trim();
  }

  async addToCart() {
    await addToCart(this.page);
  }

  async openCart(): Promise<CartPage> {
    await this.cartLink.click();
    return new CartPage(this.page);
  }
}
