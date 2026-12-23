import fs from 'node:fs';
import path from 'node:path';
import { test, expect } from '../fixtures/pages';
import { HomePage } from '../pages/HomePage';

/** Task 3: save dark mode with storageState and load it in a new context. */
test('dark mode is kept in a new context loaded from storageState', async ({ browser, homePage, page }, testInfo) => {
    // One file per project, so parallel browsers don't overwrite each other's state.
    const stateFile = path.join(testInfo.outputDir, 'dark-mode-state.json');

    await test.step('Switch the site to dark mode', async () => {
        await homePage.goto();
        await homePage.switchToDarkMode();
        await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    });

    await test.step('Save the storage state to a file', async () => {
        await page.context().storageState({ path: stateFile });
        expect(fs.existsSync(stateFile)).toBe(true);
    });

    await test.step('Open the site in a new context with that state', async () => {
        // The project's colorScheme is "light", so dark here can only come from the saved state.
        const context = await browser.newContext({
            baseURL: testInfo.project.use.baseURL,
            colorScheme: 'light',
            storageState: stateFile,
        });
        const newPage = await context.newPage();
        const newHome = new HomePage(newPage);

        await newHome.goto();
        await expect(newPage.locator('html')).toHaveAttribute('data-theme', 'dark');
        expect(await newHome.savedThemeChoice()).toBe('dark');

        await context.close();
    });
});