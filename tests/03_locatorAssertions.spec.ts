import { test, expect } from '@playwright/test';
import { login } from './login.helper';

// Run:  npx playwright test 03_locatorAssertions.spec.ts --project=chromium --headed
// ===========================================================================

test('locator assertions on the products page', async ({ page }) => {
  await login(page);

  const menuButton = page.getByRole('button', { name: 'Open Menu' });
  await expect(menuButton).toBeVisible();   // is it shown?
  await expect(menuButton).toBeEnabled();   // can it be used?

  await expect(page.locator('.title')).toHaveText('Products');    // full match
  await expect(page.locator('.title')).toContainText('Prod');     // partial match

  await expect(page.locator('.inventory_item')).toHaveCount(10);   // retries

  const sort = page.locator('[data-test="product-sort-container"]');
  await expect(sort).toHaveValue('az');                            // input value
  await expect(sort).toHaveAttribute('data-test', 'product-sort-container');
});
