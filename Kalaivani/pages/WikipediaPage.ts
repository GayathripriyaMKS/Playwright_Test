import { Locator, Page } from '@playwright/test';

// Page class for Wikipedia (https://en.wikipedia.org/)
export class WikipediaPage {
  static readonly URL = 'https://en.wikipedia.org/';

  readonly page: Page;
  readonly searchBox: Locator;
  readonly searchToggle: Locator;
  readonly heading: Locator;
  readonly noResultsMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    // "Search Wikipedia" box: a searchbox on desktop, a combobox in the phone search popup
    this.searchBox = page
      .getByRole('searchbox', { name: 'Search Wikipedia' })
      .or(page.getByRole('combobox', { name: 'Search Wikipedia' }))
      .filter({ visible: true })
      .first();
    // Search icon that shows the search box on the phone screen
    this.searchToggle = page.getByRole('button', { name: 'Search' }).first();
    // Main heading: the article title, or "Search results"
    this.heading = page.getByRole('heading', { level: 1 });
    // Message shown when nothing matches the search
    this.noResultsMessage = page.getByText('There were no results matching the query.');
  }

  // Open https://en.wikipedia.org/
  async goto() {
    await this.page.goto(WikipediaPage.URL);
  }

  // Type the word in "Search Wikipedia" and press Enter
  async search(term: string) {
    // Phone screen: the box is hidden, so tap the search icon first
    if (!(await this.searchBox.isVisible())) {
      await this.searchToggle.click();
    }
    await this.searchBox.fill(term);
    await this.searchBox.press('Enter');
  }
}
