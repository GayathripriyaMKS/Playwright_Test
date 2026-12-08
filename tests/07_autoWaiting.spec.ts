import { test, expect } from '@playwright/test';

// ===========================================================================

// Page: an input that is disabled, then becomes enabled after ~2s.
// Run:  npx playwright test 07_autoWaiting.spec.ts --project=chromium --headed
// ===========================================================================

test('fill waits until the input becomes enabled', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dynamic_controls');

  // Click "Enable" - the input is enabled only after a short delay.
  await page.getByRole('button', { name: 'Enable' }).click();

  // No sleep: fill() auto-waits until the input is editable.
  await page.locator('#input-example input').fill('playwright');

  await expect(page.locator('#input-example input')).toHaveValue('playwright');
});
