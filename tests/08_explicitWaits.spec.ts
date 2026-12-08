import { test, expect } from '@playwright/test';

// ===========================================================================
//  Explicit waits: wait for an element state yourself.
// locator.waitFor({ state: 'hidden' | 'visible' | ... })
// Use it when you must wait WITHOUT asserting (e.g. a loader to disappear).
//
// Page: click Start -> a loader spins -> result text appears.
// Run:  npx playwright test 08_explicitWaits.spec.ts --project=chromium --headed
// ===========================================================================

test('wait for the loader to disappear, then check the result', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dynamic_loading/1');

  await page.getByRole('button', { name: 'Start' }).click();

  // Explicitly wait until the loading spinner is hidden.
  await page.locator('#loading').waitFor({ state: 'hidden' });

  await expect(page.locator('#finish')).toHaveText('Hello World!');
});
