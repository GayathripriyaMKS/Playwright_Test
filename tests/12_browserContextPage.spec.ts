import { test, expect } from '@playwright/test';
import { login } from './login.helper';

// ===========================================================================
//  Browser, Context, Page
//  - Every test gets a NEW context, so nothing leaks from one test to another
//  - Tabs (pages) in the SAME context share cookies
//  - A different context does NOT share them
//
// Run:  npx playwright test 12_browserContextPage.spec.ts --project=chromium --headed
// ===========================================================================

test('isolation A: write to localStorage', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => localStorage.setItem('demo', 'from test A'));
  expect(await page.evaluate(() => localStorage.getItem('demo'))).toBe('from test A');
});

test('isolation B: a new test starts with an empty context', async ({ page }) => {
  await page.goto('/');
  // test A wrote 'demo', but B has its own context, so it sees nothing
  expect(await page.evaluate(() => localStorage.getItem('demo'))).toBeNull();
});

test('two tabs in ONE context share the login', async ({ page, context }) => {
  await login(page);

  const secondTab = await context.newPage();
  await secondTab.goto('/inventory.html');
  await expect(secondTab.locator('[data-test="title"]')).toHaveText('Products');
});

test('a NEW context does not share the login', async ({ page, browser }) => {
  await login(page);

  const otherContext = await browser.newContext();
  const otherPage = await otherContext.newPage();
  await otherPage.goto('/inventory.html');
  await expect(otherPage.locator('[data-test="error"]')).toBeVisible();

  await otherContext.close(); // contexts created by hand must be closed
});
