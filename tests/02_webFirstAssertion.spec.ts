import { test, expect } from '@playwright/test';
import { login } from './login.helper';

// Run:  npx playwright test 02_webFirstAssertion.spec.ts --project=chromium --headed
// ===========================================================================

test('web-first assertion waits for the Products heading', async ({ page }) => {
  await login(page);

  // Playwright retries this until '.title' really shows 'Products'.
  await expect(page.locator('.title')).toHaveText('Products');
  await expect(page.locator('.title')).toBeVisible();
});

// DEMO TIP: change 'Products' to 'Wrong' and run again.
// You will see it retry for 5s and then fail with "waiting for ...".
// That is the auto-retry in action. Change it back afterwards.
