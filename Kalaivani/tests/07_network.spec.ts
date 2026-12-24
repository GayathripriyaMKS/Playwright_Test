import { test, expect } from '../fixtures/pageFixtures';

// Task 8 (network): waitForResponse, blocking images, mocking a page

test.describe('Task 8 - network on playwright.dev', () => {
  test('waitForResponse catches the docs search call', async ({ homePage }) => {
    // Browser opens https://playwright.dev/
    await homePage.goto();

    // Start waiting for the site's search request before typing
    // (the site sends the search to its search service, algolia.net)
    const searchResponsePromise = homePage.page.waitForResponse(
      (res) => res.url().includes('algolia.net') && res.request().method() === 'POST',
    );
    // Click "Search" and type "locators" - the site sends the search request in the background
    await homePage.search('locators');
    // Catch the reply to that request
    const searchResponse = await searchResponsePromise;

    // The reply came back with status 200 (OK)
    expect(searchResponse.status()).toBe(200);
  });

  test('home page still shows its heading with images blocked', async ({ page, homePage }) => {
    // Before the page loads: tell the browser to refuse every image file
    const blockedImages: string[] = [];
    await page.route('**/*.{png,jpg,jpeg,svg,gif,webp}', (route) => {
      // Note which image was blocked, then cancel the request
      blockedImages.push(route.request().url());
      return route.abort();
    });

    // Browser opens https://playwright.dev/ - page loads with no pictures or logos
    await homePage.goto();

    // Main heading is still visible
    await expect(homePage.mainHeading).toBeVisible();
    // Heading text is still the real home page text
    await expect(homePage.mainHeading).toContainText('Playwright enables reliable web automation');
    // At least one image was actually blocked
    expect(blockedImages.length).toBeGreaterThan(0);
  });

  test('route.fulfill returns a mocked /docs/intro page', async ({ page, docsPage }) => {
    // Before the page loads: if the browser asks for /docs/intro, answer with our own HTML
    // (the real site is never contacted for this page)
    await page.route('**/docs/intro', (route) =>
      route.fulfill({
        status: 200,
        contentType: 'text/html',
        body: '<html><body><h1>Mocked Intro Page</h1><p>Served by route.fulfill</p></body></html>',
      }),
    );

    // Browser opens https://playwright.dev/docs/intro - our mocked page shows instead
    await docsPage.goto('/docs/intro');

    // Page heading shows our text "Mocked Intro Page"
    await expect(docsPage.heading).toHaveText('Mocked Intro Page');
    // The real "Installation" heading is not on the page
    await expect(page.getByRole('heading', { name: 'Installation' })).toHaveCount(0);
  });
});
