import { test as base } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { DocsPage } from '../pages/DocsPage';
import { WikipediaPage } from '../pages/WikipediaPage';

type MyFixtures = {
  homePage: HomePage;
  docsPage: DocsPage;
  wikipediaPage: WikipediaPage;
  installationPage: DocsPage;
};

// Custom "test" that gives page classes to the tests
export const test = base.extend<MyFixtures>({
  // Gives the test a HomePage for the browser tab (no page is opened yet)
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },

  // Gives the test a DocsPage for the browser tab (no page is opened yet)
  docsPage: async ({ page }, use) => {
    await use(new DocsPage(page));
  },

  // Gives the test a WikipediaPage for the browser tab (no page is opened yet)
  wikipediaPage: async ({ page }, use) => {
    await use(new WikipediaPage(page));
  },

  // Opens https://playwright.dev/docs/intro BEFORE the test starts,
  // so the test begins already on the Installation page
  installationPage: async ({ page }, use) => {
    const docsPage = new DocsPage(page);
    await docsPage.gotoInstallation();
    await use(docsPage);
  },
});

// Tests import test and expect from this one file
export { expect } from '@playwright/test';
