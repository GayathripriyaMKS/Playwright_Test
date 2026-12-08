import { test, expect } from '@playwright/test';
import { USER, PASS } from './login.helper';

// Run:  npx playwright test 01_basicAssertion.spec.ts --project=chromium --headed
// ===========================================================================

test('login lands on the inventory page', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill(USER);
  await page.getByPlaceholder('Password').fill(PASS);
  await page.getByRole('button', { name: 'Login' }).click();

  // This single line is the assertion. Remove it and the test proves nothing.
  await expect(page).toHaveURL(/inventory/);
});
