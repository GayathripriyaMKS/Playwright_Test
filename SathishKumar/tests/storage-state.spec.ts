import { test, expect } from '../fixtures/fixtures';
import { HomePage } from '../pages/HomePage';

// Task 3: save the dark-mode choice with storageState and reuse it in a new context.
test('dark mode is kept in a new context loaded from storageState', async ({ homePage, browser }, testInfo) => {
  const statePath = testInfo.outputPath('dark-mode-state.json');

  await test.step('Switch the site to dark mode and save the state', async () => {
    await homePage.open();
    await homePage.switchToDarkMode();
    await expect(homePage.page.locator('html')).toHaveAttribute('data-theme', 'dark');
    // playwright.dev keeps the choice in localStorage, which storageState saves.
    await homePage.page.context().storageState({ path: statePath });
  });

  await test.step('Open the site in a new context loaded with that file', async () => {
    const darkContext = await browser.newContext({
      storageState: statePath,
      baseURL: testInfo.project.use.baseURL,
    });
    try {
      const darkHomePage = new HomePage(await darkContext.newPage());
      await darkHomePage.open();
      await expect(darkHomePage.page.locator('html')).toHaveAttribute('data-theme', 'dark');
    } finally {
      await darkContext.close();
    }
  });
});
