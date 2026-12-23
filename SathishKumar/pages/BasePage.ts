import { expect, Locator, Page } from '@playwright/test';

/** Parts of the playwright.dev top bar that every page shares. */
export abstract class BasePage {
  readonly mainHeading: Locator;
  readonly searchButton: Locator;
  readonly searchBox: Locator;
  readonly githubLink: Locator;
  readonly themeToggle: Locator;
  private readonly openMenuButton: Locator;

  constructor(readonly page: Page) {
    this.mainHeading = page.getByRole('heading', { level: 1 });
    this.searchButton = page.getByRole('button', { name: /^Search/ });
    this.searchBox = page.getByRole('searchbox');
    this.githubLink = page.getByRole('link', { name: 'GitHub repository' });
    this.themeToggle = page.getByRole('button', { name: /Switch between dark and light mode/ });
    this.openMenuButton = page.getByRole('button', { name: 'Toggle navigation bar' });
  }

  /**
   * On small screens the GitHub icon and the theme switch move into a side menu.
   * Open that menu first when its button is shown; on desktop this does nothing.
   */
  protected async openMenuIfCollapsed(): Promise<void> {
    if (await this.openMenuButton.isVisible()) {
      await this.openMenuButton.click();
    }
  }

  /** Searches the docs and opens the result with exactly this title. */
  async searchAndOpen(query: string, resultTitle: string): Promise<void> {
    await this.searchButton.click();
    await this.searchBox.fill(query);
    await this.page.getByRole('listbox').getByRole('link', { name: resultTitle, exact: true }).click();
  }

  /** The GitHub icon opens in a new tab, so wait for that tab and return it. */
  async openGitHubInNewTab(): Promise<Page> {
    await this.openMenuIfCollapsed();
    const newTabOpened = this.page.context().waitForEvent('page');
    await this.githubLink.click();
    return newTabOpened;
  }

  /** The switch cycles light, dark and system mode, so click until it reports dark mode. */
  async switchToDarkMode(): Promise<void> {
    await this.openMenuIfCollapsed();
    for (let clicks = 0; clicks < 3; clicks++) {
      const label = (await this.themeToggle.getAttribute('aria-label')) ?? '';
      if (label.includes('currently dark mode')) return;
      await this.themeToggle.click();
      // Wait for the switch to change before reading it again.
      await expect(this.themeToggle).not.toHaveAttribute('aria-label', label);
    }
    throw new Error('The theme switch never reached dark mode');
  }

  /** "dark" or "light": the theme playwright.dev applies to the page. */
  currentTheme(): Promise<string | null> {
    return this.page.locator('html').getAttribute('data-theme');
  }
}
