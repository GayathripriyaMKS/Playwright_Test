import { test, expect } from '../fixtures/pages';

/** Task 8: waitForResponse, blocking with page.route, mocking with route.fulfill. */
test.describe('Network handling on playwright.dev', () => {
    test('waitForResponse catches a script the home page loads', async ({ page, homePage }) => {
        // Start waiting before the navigation, so the response can't be missed.
        const responsePromise = page.waitForResponse(
            (response) =>
                response.url().startsWith('https://playwright.dev/') &&
                response.request().resourceType() === 'script',
        );

        await homePage.goto();
        const response = await responsePromise;

        expect(response.status()).toBe(200);
        expect(response.ok()).toBe(true);
    });

    test('home page still shows its heading with all images blocked', async ({ page, homePage }) => {
        const blockedImages: string[] = [];
        await page.route('**/*', (route) => {
            if (route.request().resourceType() === 'image') {
                blockedImages.push(route.request().url());
                return route.abort();
            }
            return route.continue();
        });

        await homePage.goto();

        await expect(homePage.mainHeading).toBeVisible();
        await expect(homePage.mainHeading).toContainText('Playwright');
        expect(blockedImages.length).toBeGreaterThan(0);
    });

    test('/docs/intro can be replaced with a mocked page', async ({ page, docsPage }) => {
        const mockedHeading = 'Mocked Installation Page';

        await page.route('**/docs/intro', (route) =>
            route.fulfill({
                status: 200,
                contentType: 'text/html',
                body: `<!DOCTYPE html>
<html lang="en">
  <head><title>Mock</title></head>
  <body>
    <h1>${mockedHeading}</h1>
    <p>This page was returned by route.fulfill.</p>
  </body>
</html>`,
            }),
        );

        await docsPage.goto('/docs/intro');

        await expect(docsPage.mainHeading).toHaveText(mockedHeading);
        await expect(page.getByRole('heading', { name: 'Installation', exact: true })).toHaveCount(0);
    });
});