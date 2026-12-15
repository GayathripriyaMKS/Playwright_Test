import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { SearchPage } from '../pages/SearchPage';

// ---------------------------------------------------------------------------
// Full flow: search, sort, filter, product in a new tab, add to cart, check cart
// ---------------------------------------------------------------------------
test('Flipkart end-to-end: search, sort, filter, add to cart', async ({ page, context }) => {
  const login = new LoginPage(page);
  const search = new SearchPage(page);

  // 1. Open Flipkart and close the login popup if it appears
  await login.handlePopupAutomatically();
  await login.open();
  await login.closePopupIfShown();
  await expect(page).toHaveTitle(/Online Shopping/);

  // 2-3. Search for "wireless earbuds" and check the results
  await search.search('wireless earbuds');
  await search.expectResultsFor('wireless earbuds');

  // 4-5. Sort Price -- Low to High, filter 4★ & above
  await search.sortLowToHigh();
  await search.filterFourStarsAndAbove();

  // 6. First product opens in a new tab
  const product = await search.openFirstProduct();
  expect(context.pages().length, 'Search tab + product tab').toBe(2);
  await expect(product.page).toHaveURL(/\/p\//);

  // 7. Title and price are visible
  const productTitle = await product.expectTitleAndPriceVisible();

  // 8-9. Add to cart, open the cart, product is there
  await product.addToCart();
  const cart = await product.openCart();
  await cart.expectContains(productTitle);
});
