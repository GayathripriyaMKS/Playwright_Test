import { test, expect } from '@playwright/test';
import { login } from './login.helper';


// Run:  npx playwright test 05_genericAssertions.spec.ts --project=chromium --headed
// ===========================================================================

test('generic assertions on data read from the page', async ({ page }) => {
  await login(page);

  //  Make sure the list is rendered before reading it.
  await expect(page.locator('.inventory_item_name')).toHaveCount(6);

  // Read the values into a normal array.
  const names = await page.locator('.inventory_item_name').allInnerTexts();

  // Generic checks (run once) on that array.
  expect(names).toContain('Sauce Labs Backpack');
  expect(names.length).toBeGreaterThan(0);
  expect(names.length).toBe(6);
});
