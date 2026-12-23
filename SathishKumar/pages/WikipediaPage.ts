import { Locator, Page } from '@playwright/test';

export class WikipediaPage {
  static readonly url = 'https://en.wikipedia.org/wiki/Main_Page';

  readonly searchField: Locator;
  readonly articleHeading: Locator;
  readonly noResultsMessage: Locator;
  private readonly openSearchButton: Locator;

  constructor(readonly page: Page) {
    // Desktop shows a search box; the mobile site shows a combobox in a search dialog.
    this.searchField = page
      .getByRole('searchbox', { name: 'Search Wikipedia' })
      .or(page.getByRole('combobox', { name: 'Search Wikipedia' }));
    this.openSearchButton = page.getByRole('button', { name: 'Search', exact: true });
    this.articleHeading = page.getByRole('heading', { level: 1 });
    this.noResultsMessage = page.getByText('There were no results matching the query.');
  }

  async open(): Promise<void> {
    await this.page.goto(WikipediaPage.url);
  }

  /** Types the term and presses Enter, like a user would. */
  async search(term: string): Promise<void> {
    // On mobile the search field is hidden until the Search button opens it.
    if (!(await this.searchField.isVisible())) {
      await this.openSearchButton.click();
    }
    await this.searchField.fill(term);
    await this.searchField.press('Enter');
  }
}
