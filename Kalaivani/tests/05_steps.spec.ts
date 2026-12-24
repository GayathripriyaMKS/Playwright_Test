import { test, expect } from '../fixtures/pageFixtures';

// Task 7: one test split into named steps (each step name shows in the HTML report and trace viewer)

test('docs navigation with named steps', async ({ homePage, docsPage }) => {
  await test.step('Open the playwright.dev home page', async () => {
    // Browser opens https://playwright.dev/
    await homePage.goto();
    // Home page heading is visible
    await expect(homePage.mainHeading).toBeVisible();
  });

  await test.step('Click Get started', async () => {
    // Click the green "Get started" button
    await homePage.clickGetStarted();
  });

  await test.step('Verify the Installation page', async () => {
    // Site moves to https://playwright.dev/docs/intro
    await expect(docsPage.page).toHaveURL(/\/docs\/intro/);
    // Page heading shows "Installation"
    await expect(docsPage.heading).toHaveText('Installation');
  });

  await test.step('Search for "locators" and open the result', async () => {
    // Click "Search" in the top bar and type "locators"
    await homePage.search('locators');
    // Click the "Locators" result
    await homePage.openSearchResult('Locators');
  });

  await test.step('Verify the Locators page', async () => {
    // Site moves to https://playwright.dev/docs/locators
    await expect(docsPage.page).toHaveURL(/\/docs\/locators/);
    // Page heading shows "Locators"
    await expect(docsPage.heading).toHaveText('Locators');
  });
});
