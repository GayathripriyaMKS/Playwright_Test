import { Locator, Page, expect } from '@playwright/test';

export const SEARCH_PLACEHOLDER = 'Search for Products, Brands and More';

// Login popup close button. Only the popup's ✕ has role="button" (filter chips also show ✕).
const closeButton = (page: Page) => page.getByRole('button', { name: '✕', exact: true });

// Advanced UI deck (Overlays): register once, Playwright closes the popup
// before any action whenever it shows. Handlers are per page, so call it on every new tab too.
export async function registerLoginPopupHandler(page: Page) {
  await page.addLocatorHandler(closeButton(page), async (close) => {
    await close.click();
  });
}

// Close the popup right away if it shows (needed before typing: it steals focus).
export async function closeLoginPopupIfShown(page: Page) {
  const close = closeButton(page);
  try {
    await close.waitFor({ state: 'visible', timeout: 10_000 });
    await close.click();
    await close.waitFor({ state: 'hidden' });
  } catch {
    // popup did not appear on this run
  }
}

// Waits deck: toPass() replaces Thread.sleep(). Flipkart ignores a click that lands
// before its JavaScript is ready, so click, check the result, and retry until it works.
export async function clickUntilUrl(page: Page, target: Locator, url: RegExp) {
  await expect(async () => {
    await target.click();
    await expect(page).toHaveURL(url, { timeout: 3_000 });
  }).toPass({ timeout: 20_000 });
}

// Retry until the Cart badge shows 1. It only clicks while the badge has no number,
// so the item is never added twice.
export async function addToCart(tab: Page) {
  const cartLink = tab.getByTitle('Cart', { exact: true });
  await expect(async () => {
    if (!(await cartLink.innerText()).includes('1')) {
      await tab.getByText('Add to cart', { exact: true }).click();
    }
    await expect(cartLink).toContainText('1', { timeout: 3_000 });
  }, 'Cart badge should show 1 item').toPass({ timeout: 25_000 });
}

// Advanced UI deck (Tabs): start waiting for the popup, then click.
// Some products have no "Add to cart" (only Buy now), so open cards in order
// and keep the first tab that has the button.
export async function openProductWithAddToCart(page: Page, tries = 5): Promise<Page> {
  const cards = page.locator('[data-id]');
  for (let i = 0; i < tries; i++) {
    const popupPromise = page.waitForEvent('popup');
    await cards.nth(i).locator('a[href*="/p/"]').first().click();
    const tab = await popupPromise;
    await tab.waitForLoadState();
    await tab.getByText('Buy now', { exact: true }).waitFor();
    if ((await tab.getByText('Add to cart', { exact: true }).count()) > 0) {
      await registerLoginPopupHandler(tab);
      return tab;
    }
    await tab.close();
    await page.bringToFront();
  }
  throw new Error(`None of the first ${tries} products has an "Add to cart" button`);
}
