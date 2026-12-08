import { test, expect } from '@playwright/test';

// ===========================================================================
//  These values come from playwright.config.ts
//  - baseURL lets us write page.goto('/') instead of the full URL
//  - timeout, retries and the project name are readable through testInfo
//
// Run:  npx playwright test 10_configAndBaseUrl.spec.ts --project=chromium --headed
// ===========================================================================

test('baseURL: goto("/") uses the URL from the config', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/saucedemo\.com/);
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
});

test('config values are visible inside a test', async ({}, testInfo) => {
  console.log('project :', testInfo.project.name);
  console.log('timeout :', testInfo.timeout);
  console.log('retries :', testInfo.project.retries);
  console.log('baseURL :', testInfo.project.use.baseURL);

  // 30 s is the default test timeout (change it in the config and rerun)
  expect(testInfo.timeout).toBe(30_000);
});
