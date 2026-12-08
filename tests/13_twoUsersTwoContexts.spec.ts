import { test, expect } from '@playwright/test';

// ===========================================================================
//  Two users in one test = two contexts in one browser
//  - userCtx uses the saved login, guestCtx gets an EMPTY storageState
//  - contexts made by hand inherit the config (baseURL AND storageState),
//    so a guest must override storageState explicitly
//  - needs the saved login, so it runs in the 'chromium-auth' project
//
// Run:  npx playwright test 13_twoUsersTwoContexts.spec.ts --project=chromium-auth --headed
// ===========================================================================

const authFile = 'playwright/.auth/standard.json';
const url = '/inventory.html'; // baseURL is inherited too
const empty = { cookies: [], origins: [] };

test('logged in vs logged out', async ({ browser }) => {
  const userCtx = await browser.newContext({ storageState: authFile });
  const guestCtx = await browser.newContext({ storageState: empty });
  const userPage = await userCtx.newPage();
  const guestPage = await guestCtx.newPage();

  await userPage.goto(url);
  await expect(userPage.locator('[data-test="title"]')).toHaveText('Products');

  await guestPage.goto(url);
  await expect(guestPage.locator('[data-test="error"]')).toBeVisible();

  await userCtx.close();
  await guestCtx.close();
});
