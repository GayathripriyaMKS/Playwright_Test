import { test, expect } from '@playwright/test';
import { login } from './login.helper';


// Run:  npx playwright test 06_notSoftMessage.spec.ts --project=chromium --headed
// ===========================================================================

test('not, soft assertions and a custom message', async ({ page }) => {
  await login(page);

  // .not  - after a successful login there is NO error banner.
  await expect(page.locator('[data-test="error"]')).not.toBeVisible();

  // expect.soft - several independent checks on one screen.
  // If one fails the test keeps running and is marked failed at the end.
  await expect.soft(page.locator('.title')).toHaveText('Products');
  await expect.soft(page.locator('.shopping_cart_link')).toBeVisible();

  // Custom message - easier to understand the report when it fails.
  await expect(
    page.locator('.title'),
    'Products heading should be visible after a successful login',
  ).toBeVisible();
});
