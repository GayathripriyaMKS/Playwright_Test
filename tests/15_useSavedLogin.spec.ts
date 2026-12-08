import { test, expect } from '@playwright/test';

// ===========================================================================
//  Use the saved login
//  - No login steps in the test. The 'page' already carries the session.
//  - A describe block can start logged out by overriding storageState.
//
// Run:  npx playwright test 15_useSavedLogin.spec.ts --project=chromium-auth --headed
// ===========================================================================

test('add item to cart without any login steps', async ({ page }) => {
  await page.goto('/inventory.html');
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
});

test.describe('logged out', () => {
  // empty state = start without any cookies
  test.use({ storageState: { cookies: [], origins: [] } });

  test('inventory page is blocked without a session', async ({ page }) => {
    await page.goto('/inventory.html');
    await expect(page.locator('[data-test="error"]')).toContainText(/logged in/);
  });
});
