import { test as base } from '@playwright/test';
import { DocsPage } from '../pages/DocsPage';
import { HomePage } from '../pages/HomePage';
import { WikipediaPage } from '../pages/WikipediaPage';

type PageFixtures = {
  homePage: HomePage;
  docsPage: DocsPage;
  /** A docs page that is already on Installation (/docs/intro) when the test starts. */
  installationPage: DocsPage;
  wikipediaPage: WikipediaPage;
};

export const test = base.extend<PageFixtures>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },

  docsPage: async ({ page }, use) => {
    await use(new DocsPage(page));
  },

  installationPage: async ({ page }, use) => {
    const installationPage = new DocsPage(page);
    await installationPage.open('/docs/intro');
    await use(installationPage);
  },

  wikipediaPage: async ({ page }, use) => {
    const wikipediaPage = new WikipediaPage(page);
    await wikipediaPage.open();
    await use(wikipediaPage);
  },
});

export { expect } from '@playwright/test';
