import { test, expect } from '../fixtures/pages';

/**
 * Task 2 (locators, assertions, new tab) written with the
 * Task 4 page objects, which come from fixtures.
 */
test.describe('playwright.dev navigation', () => {
    test('Get started opens the Installation page', async ({ homePage, docsPage, page }) => {
        await homePage.goto();
        await homePage.clickGetStarted();

        await expect(page).toHaveURL(/\/docs\/intro/);
        await expect(docsPage.mainHeading).toHaveText('Installation');
    });

    // Task 7: one test split into named steps (visible in the HTML report and trace).
    test('site search finds the Locators page', async ({ homePage, docsPage, page }) => {
        await test.step('Open the home page', async () => {
            await homePage.goto();
        });

        await test.step('Search for "locators"', async () => {
            await homePage.searchFor('locators');
        });

        await test.step('Check the Locators page opened', async () => {
            await expect(page).toHaveURL(/\/docs\/locators/);
            await expect(docsPage.mainHeading).toHaveText('Locators');
        });
    });

    test('GitHub icon opens the Playwright repo in a new tab', async ({ homePage, isMobile }) => {
        test.skip(isMobile, 'The GitHub icon is only in the desktop top bar');

        await homePage.goto();
        const githubTab = await homePage.openGitHubInNewTab();

        await expect(githubTab).toHaveURL('https://github.com/microsoft/playwright');
        await githubTab.close();
    });
});

/** Task 4: installationPage fixture opens the page, so there is no goto here. */
test('Installation page is open before the test starts', async ({ installationPage, page }) => {
    await expect(page).toHaveURL(/\/docs\/intro/);
    await expect(installationPage.mainHeading).toHaveText('Installation');
});