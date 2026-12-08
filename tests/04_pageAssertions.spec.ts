import { test, expect } from '@playwright/test';
import { login } from './login.helper';

// Run:  npx playwright test 04_pageAssertions.spec.ts --project=chromium --headed
// ===========================================================================

test('page title and url after login', async ({ page }) => {
  await login(page);

  await expect(page).toHaveTitle('Swag Labs');       // exact string
  await expect(page).toHaveURL(/inventory\.html/);   // regex, more robust
});
