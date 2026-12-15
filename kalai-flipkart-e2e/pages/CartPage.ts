import { Page, expect } from '@playwright/test';

export class CartPage {
  constructor(readonly page: Page) {}

  async expectContains(productTitle: string) {
    await expect(this.page).toHaveURL(/viewcart/);
    await expect(this.page.getByText('Qty: 1').first()).toBeVisible();
    await expect(this.page.getByText(productTitle.slice(0, 25)).first(), 'Cart should contain the product we added')
      .toBeVisible();
  }
}
