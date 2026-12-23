import { test as base } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { DocsPage } from '../pages/DocsPage';
import { WikipediaPage } from '../pages/WikipediaPage';

type PageFixtures = {
    homePage: HomePage;
    docsPage: DocsPage;
    /** Docs page that is already open on Installation (/docs/intro) when the test starts. */
    installationPage: DocsPage;
    wikipediaPage: WikipediaPage;
};

/** Task 4: page objects are given to tests through fixtures. */
export const test = base.extend<PageFixtures>({
    homePage: async ({ page }, use) => {
        await use(new HomePage(page));
    },

    docsPage: async ({ page }, use) => {
        await use(new DocsPage(page));
    },

    installationPage: async ({ page }, use) => {
        const installationPage = new DocsPage(page);
        await installationPage.goto('/docs/intro');
        await use(installationPage);
    },

    wikipediaPage: async ({ page }, use) => {
        await use(new WikipediaPage(page));
    },
});

export { expect } from '@playwright/test';