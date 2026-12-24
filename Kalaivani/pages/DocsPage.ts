import { Locator, Page } from '@playwright/test';

// Page class for playwright.dev docs pages (e.g. https://playwright.dev/docs/intro)
export class DocsPage {
  readonly page: Page;
  readonly heading: Locator;

  constructor(page: Page) {
    this.page = page;
    // Main heading of the docs page, e.g. "Installation" or "Locators"
    this.heading = page.getByRole('heading', { level: 1 });
  }

  // Open a docs page, e.g. goto('/docs/intro') opens https://playwright.dev/docs/intro
  async goto(path: string) {
    await this.page.goto(path);
  }

  // Open the Installation page https://playwright.dev/docs/intro
  async gotoInstallation() {
    await this.goto('/docs/intro');
  }

  // A link in the docs left menu, found by its exact text
  sideNavLink(name: string): Locator {
    return this.page.getByRole('link', { name, exact: true });
  }
}
