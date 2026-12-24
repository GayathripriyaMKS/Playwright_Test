import { test, expect } from '../fixtures/pageFixtures';

// Task 4: Task 2 tests rewritten with page classes given through fixtures

test.describe('Task 4 - page objects and fixtures', () => {
  test('Get started opens the Installation page', async ({ homePage, docsPage }) => {
    // Browser opens https://playwright.dev/ (home page)
    await homePage.goto();
    // Click the green "Get started" button
    await homePage.clickGetStarted();

    // Site moves to https://playwright.dev/docs/intro
    await expect(docsPage.page).toHaveURL(/\/docs\/intro/);
    // Page heading shows "Installation"
    await expect(docsPage.heading).toHaveText('Installation');
  });

  test('site search finds the Locators page', async ({ homePage, docsPage }) => {
    // Browser opens https://playwright.dev/ (home page)
    await homePage.goto();
    // Click "Search" in the top bar and type "locators" - the result list appears
    await homePage.search('locators');
    // Click the "Locators" result
    await homePage.openSearchResult('Locators');

    // Site moves to https://playwright.dev/docs/locators
    await expect(docsPage.page).toHaveURL(/\/docs\/locators/);
    // Page heading shows "Locators"
    await expect(docsPage.heading).toHaveText('Locators');
  });

  test('GitHub icon opens the Playwright repo in a new tab', async ({ homePage }) => {
    // github.com can be slow to load: give this test 3x the normal time (90s)
    test.slow();

    // Browser opens https://playwright.dev/ (home page)
    await homePage.goto();
    // Click the GitHub icon (top right) and catch the new tab it opens
    const newTab = await homePage.openGitHub();

    // New tab shows https://github.com/microsoft/playwright
    await expect(newTab).toHaveURL('https://github.com/microsoft/playwright');
  });

  test('installationPage fixture opens the Installation page', async ({ installationPage }) => {
    // No goto here: the installationPage fixture already opened
    // https://playwright.dev/docs/intro before this test started

    // Browser is on the Installation page
    await expect(installationPage.page).toHaveURL(/\/docs\/intro/);
    // Page heading shows "Installation"
    await expect(installationPage.heading).toHaveText('Installation');
  });
});
