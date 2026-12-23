import { test, expect } from '../fixtures/fixtures';

// Task 8: catch, block and mock network traffic on playwright.dev.
test.describe('playwright.dev network', () => {
  test('the docs search sends a query that succeeds', async ({ homePage }) => {
    await homePage.open();
    await homePage.searchButton.click();

    // Start waiting before typing, so the response can't be missed.
    const searchResponse = homePage.page.waitForResponse(
      (response) => response.url().includes('algolia') && response.request().method() === 'POST',
    );
    await homePage.searchBox.fill('locators');

    expect((await searchResponse).status()).toBe(200);
  });

  test('the home page still shows its main heading with all images blocked', async ({ homePage }) => {
    const blockedImages: string[] = [];
    await homePage.page.route('**/*', (route) => {
      if (route.request().resourceType() === 'image') {
        blockedImages.push(route.request().url());
        return route.abort();
      }
      return route.continue();
    });

    await homePage.open();

    await expect(homePage.mainHeading).toHaveText(
      'Playwright enables reliable web automation for testing, scripting, and AI agents.',
    );
    expect(blockedImages.length).toBeGreaterThan(0);
  });

  test('a mocked /docs/intro shows my heading instead of the real one', async ({ docsPage }) => {
    await docsPage.page.route('**/docs/intro', (route) =>
      route.fulfill({
        status: 200,
        contentType: 'text/html',
        body: '<!doctype html><html><body><h1>Mocked Installation page</h1></body></html>',
      }),
    );

    await docsPage.open('/docs/intro');

    await expect(docsPage.mainHeading).toHaveText('Mocked Installation page');
    await expect(docsPage.page.getByRole('heading', { name: 'Installation', exact: true })).toHaveCount(0);
  });
});
