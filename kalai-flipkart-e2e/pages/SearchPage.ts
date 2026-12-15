import { Locator, Page, expect } from '@playwright/test';
import { SEARCH_PLACEHOLDER, clickUntilUrl, openProductWithAddToCart } from '../utils/flipkart';
import { ProductPage } from './ProductPage';

// Search box (home page) and results page
export class SearchPage {
  readonly searchBox: Locator;
  readonly cards: Locator;

  constructor(readonly page: Page) {
    this.searchBox = page.getByPlaceholder(SEARCH_PLACEHOLDER).first();
    this.cards = page.locator('[data-id]');
  }

  async search(term: string) {
    await expect(this.searchBox).toBeVisible();
    await this.searchBox.fill(term);
    await this.searchBox.press('Enter');
  }

  async expectResultsFor(term: string) {
    const encoded = term.replace(' ', '(%20|\\+)');
    await expect(this.page).toHaveURL(new RegExp(`search\\?q=${encoded}`));
    await expect(this.page.getByText(`results for "${term}"`, { exact: false }),
      'Results header should mention the search term').toBeVisible();
    await expect(this.cards.first()).toBeVisible();
  }

  async sortLowToHigh() {
    await clickUntilUrl(this.page, this.page.getByText('Price -- Low to High', { exact: true }), /sort=price_asc/);
    await expect(this.cards.first()).toBeVisible();
  }

  // Selling price of each of the first `count` result cards.
  // A card shows the selling price first, then the struck-out MRP, so take the first ₹ amount.
  async sellingPrices(count = 10): Promise<number[]> {
    const total = Math.min(await this.cards.count(), count);
    const prices: number[] = [];
    for (let i = 0; i < total; i++) {
      const text = await this.cards.nth(i).getByText(/^₹[\d,]+$/).first().innerText();
      prices.push(Number(text.replace(/[₹,]/g, '')));
    }
    return prices;
  }

  async filterFourStarsAndAbove() {
    await clickUntilUrl(this.page, this.page.getByText('4★ & above', { exact: true }), /facets\.rating/);
    await expect(this.cards.first()).toBeVisible();
  }

  // Opens a product in the new tab and returns its page object
  async openFirstProduct(): Promise<ProductPage> {
    const tab = await openProductWithAddToCart(this.page);
    await tab.bringToFront();
    return new ProductPage(tab);
  }
}
