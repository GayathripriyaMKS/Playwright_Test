import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

// Task 3: context and storageState

test('dark mode is kept in a new context loaded from storageState', async ({ browser, context, page }, testInfo) => {
  // File where the browser storage is saved (one file per browser so parallel runs don't clash)
  const statePath = `playwright/.auth/dark-mode-${testInfo.project.name}.json`;

  // Browser opens https://playwright.dev/ - site shows in light mode
  const homePage = new HomePage(page);
  await homePage.goto();
  // Click the sun/moon button in the top bar until the site turns dark
  await homePage.switchToDarkMode();
  // Site is now dark: <html data-theme="dark">
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  // Save the browser storage (the site keeps "theme = dark" in localStorage) to the file
  await context.storageState({ path: statePath });

  // Open a second, separate browser window loaded with the saved file
  const darkContext = await browser.newContext({ storageState: statePath });
  const darkPage = await darkContext.newPage();
  // Open https://playwright.dev/ in the new window - nothing is clicked here
  await darkPage.goto('https://playwright.dev/');
  // Site opens already in dark mode, because the saved setting was loaded
  await expect(darkPage.locator('html')).toHaveAttribute('data-theme', 'dark');
  // Close the second window
  await darkContext.close();
});
