import { test, expect } from '@playwright/test';

// ===========================================================================
//  - Avoid waitForTimeout (fixed sleep). Wait for the RESULT instead.
// Same page as slide 12 but the element appears only after a delay.
//
// Run:  npx playwright test 09_avoidTimeout.spec.ts --project=chromium --headed
// ===========================================================================

test('BAD: fixed sleep - too long or too short, and flaky', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dynamic_loading/2');
  await page.getByRole('button', { name: 'Start' }).click();

  // Guessing the wait time. Wasteful if fast, fails if slow.
  await page.waitForTimeout(6000);

  await expect(page.locator('#finish')).toHaveText('Hello World!');
});

test('GOOD: web-first assertion waits exactly as long as needed', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dynamic_loading/2');
  await page.getByRole('button', { name: 'Start' }).click();

  // No guessing: retries until the text appears (give it up to 10s).
  await expect(page.locator('#finish')).toHaveText('Hello World!', { timeout: 10_000 });
});
