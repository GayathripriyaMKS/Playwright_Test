import { test, expect } from '../fixtures/fixtures';

// Tasks 2, 4 and 7: locators, assertions, a new tab, page objects and named steps.
test.describe('playwright.dev navigation', () => {
  test('Get started opens the Installation page', async ({ homePage, docsPage }) => {
    await homePage.open();
    await homePage.clickGetStarted();

    await expect(docsPage.page).toHaveURL(/\/docs\/intro$/);
    await expect(docsPage.mainHeading).toHaveText('Installation');
  });

  test('search for "locators" opens the Locators page', async ({ homePage, docsPage }) => {
    await test.step('Open the home page', async () => {
      await homePage.open();
      await expect(homePage.mainHeading).toBeVisible();
    });

    await test.step('Search for "locators" and open the result', async () => {
      await homePage.searchAndOpen('locators', 'Locators');
    });

    await test.step('Check the URL and heading of the Locators page', async () => {
      await expect(docsPage.page).toHaveURL(/\/docs\/locators$/);
      await expect(docsPage.mainHeading).toHaveText('Locators');
    });
  });

  test('GitHub icon opens the Playwright repository in a new tab', async ({ homePage }) => {
    await homePage.open();

    const githubTab = await homePage.openGitHubInNewTab();

    await expect(githubTab).toHaveURL('https://github.com/microsoft/playwright');
  });
});

test.describe('Installation page fixture', () => {
  // The installationPage fixture opens /docs/intro, so this test has no goto.
  test('opens on the Installation page', async ({ installationPage }) => {
    await expect(installationPage.page).toHaveURL(/\/docs\/intro$/);
    await expect(installationPage.mainHeading).toHaveText('Installation');
    await expect(installationPage.sectionHeading('Installing Playwright')).toBeVisible();
  });
});
