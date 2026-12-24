import { test, expect } from '@playwright/test';

// Task 2: locators, assertions and advanced UI on playwright.dev

test.describe('Task 2 - playwright.dev locators and assertions', () => {
  test.beforeEach(async ({ page }) => {
    // Browser opens https://playwright.dev/ (home page) before every test
    await page.goto('/');
  });

  test('Get started opens the Installation page', async ({ page }) => {
    // Click the green "Get started" button on the home page
    await page.getByRole('link', { name: 'Get started' }).click();

    // Site moves to https://playwright.dev/docs/intro
    await expect(page).toHaveURL(/\/docs\/intro/);
    // Page heading shows "Installation"
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Installation');
  });

  test('site search finds the Locators page', async ({ page }) => {
    // Click "Search" in the top bar - the search popup opens
    await page.getByRole('button', { name: /^Search/ }).click();
    // Type "locators" in the popup - the result list appears
    await page.getByPlaceholder('Search docs').fill('locators');
    // Click the "Locators" result
    await page.getByRole('option').filter({ hasText: 'Locators' }).first().click();

    // Site moves to https://playwright.dev/docs/locators
    await expect(page).toHaveURL(/\/docs\/locators/);
    // Page heading shows "Locators"
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Locators');
  });

  test('GitHub icon opens the Playwright repo in a new tab', async ({ page, context }) => {
    // github.com can be slow to load: give this test 3x the normal time (90s)
    test.slow();

    // Phone screen only: open the ☰ menu, the GitHub icon is inside it
    const menuButton = page.getByRole('button', { name: 'Toggle navigation bar' });
    if (await menuButton.isVisible()) {
      await menuButton.click();
    }

    // Start listening for a new tab before clicking
    const newTabPromise = context.waitForEvent('page');
    // Click the GitHub icon (top right) - the site opens GitHub in a new tab
    await page.getByRole('link', { name: 'GitHub repository' }).first().click();
    // Catch the new tab
    const newTab = await newTabPromise;

    // New tab shows https://github.com/microsoft/playwright
    await expect(newTab).toHaveURL('https://github.com/microsoft/playwright');
  });
});
