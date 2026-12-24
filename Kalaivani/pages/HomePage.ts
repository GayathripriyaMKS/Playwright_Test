import { Locator, Page } from '@playwright/test';

// Page class for the playwright.dev home page (https://playwright.dev/)
export class HomePage {
  readonly page: Page;
  readonly mainHeading: Locator;
  readonly getStartedLink: Locator;
  readonly searchButton: Locator;
  readonly searchInput: Locator;
  readonly searchResults: Locator;
  readonly githubLink: Locator;
  readonly themeToggle: Locator;
  readonly mobileMenuButton: Locator;

  constructor(page: Page) {
    this.page = page;
    // Big heading on the home page: "Playwright enables reliable web automation..."
    this.mainHeading = page.getByRole('heading', { level: 1 });
    // Green "Get started" button
    this.getStartedLink = page.getByRole('link', { name: 'Get started' });
    // "Search" button in the top bar
    this.searchButton = page.getByRole('button', { name: /^Search/ });
    // Text box inside the search popup ("Search docs")
    this.searchInput = page.getByPlaceholder('Search docs');
    // Result rows in the search popup
    this.searchResults = page.getByRole('option');
    // GitHub icon in the top right
    this.githubLink = page.getByRole('link', { name: 'GitHub repository' });
    // Sun/moon button that switches light and dark mode
    this.themeToggle = page.getByRole('button', { name: /Switch between dark and light mode/ });
    // ☰ menu button, only shown on the phone screen
    this.mobileMenuButton = page.getByRole('button', { name: 'Toggle navigation bar' });
  }

  // Open https://playwright.dev/
  async goto() {
    await this.page.goto('/');
  }

  // Click "Get started" - the site moves to the Installation page
  async clickGetStarted() {
    await this.getStartedLink.click();
  }

  // Click "Search" to open the popup, then type the word
  async search(term: string) {
    await this.searchButton.click();
    await this.searchInput.fill(term);
  }

  // Click the first result row that contains the given text
  async openSearchResult(name: string) {
    await this.searchResults.filter({ hasText: name }).first().click();
  }

  // Phone screen only: open the ☰ menu, where the GitHub icon and theme button live
  async openMobileMenuIfNeeded() {
    if (await this.mobileMenuButton.isVisible()) {
      await this.mobileMenuButton.click();
    }
  }

  // Click the GitHub icon and return the new tab it opens
  async openGitHub(): Promise<Page> {
    await this.openMobileMenuIfNeeded();
    // Start listening for a new tab before clicking
    const newTabPromise = this.page.context().waitForEvent('page');
    // Click the GitHub icon - GitHub opens in a new tab
    await this.githubLink.first().click();
    // Catch the new tab and wait for GitHub to load
    const newTab = await newTabPromise;
    await newTab.waitForLoadState();
    return newTab;
  }

  // Click the sun/moon button until the site is dark (it cycles system -> light -> dark)
  async switchToDarkMode() {
    await this.openMobileMenuIfNeeded();
    const toggle = this.themeToggle.first();
    for (let i = 0; i < 3; i++) {
      // Button label says the current mode, e.g. "(currently light mode)"
      const label = (await toggle.getAttribute('aria-label')) ?? '';
      // Already dark: stop clicking
      if (label.includes('currently dark mode')) return;
      // Not dark yet: click again
      await toggle.click();
    }
  }
}
