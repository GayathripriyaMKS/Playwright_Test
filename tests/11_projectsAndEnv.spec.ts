import { test, expect } from '@playwright/test';

// ===========================================================================
//  Projects and environments
//  - One test, run once per project (chromium, firefox, ...)
//  - BASE_URL from the terminal overrides the default in the config
//
// Run (two browsers):
//   npx playwright test 11_projectsAndEnv.spec.ts --project=chromium --project=firefox
// Run (override the environment URL):
//   BASE_URL=https://www.saucedemo.com npx playwright test 11_projectsAndEnv.spec.ts --project=chromium
// ===========================================================================

test('same test runs in every project', async ({ page, browserName }, testInfo) => {
  console.log(`project=${testInfo.project.name}  browser=${browserName}`);
  console.log('BASE_URL env =', process.env.BASE_URL ?? '(not set, config default is used)');
  console.log('baseURL used =', testInfo.project.use.baseURL);

  await page.goto('/');
  await expect(page).toHaveTitle('Swag Labs');
});
