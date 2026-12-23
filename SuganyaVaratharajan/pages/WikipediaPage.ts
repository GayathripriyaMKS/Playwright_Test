import { type Locator, type Page } from '@playwright/test';

/** Page object for en.wikipedia.org search. */
export class WikipediaPage {
    static readonly baseUrl = 'https://en.wikipedia.org';

    readonly articleHeading: Locator;
    readonly noResultsMessage: Locator;

    constructor(private readonly page: Page) {
        this.articleHeading = page.getByRole('heading', { level: 1 });
        this.noResultsMessage = page.getByText(/There were no results matching the query/i);
    }

    /**
     * Runs a Wikipedia search the same way the "Search" box does:
     * an exact match goes straight to the article, otherwise the
     * search results page opens. Going through the search URL keeps
     * the test stable on desktop and on the mobile site.
     */
    async search(term: string): Promise<void> {
        const query = new URLSearchParams({ search: term, title: 'Special:Search', go: 'Go' });
        await this.page.goto(`${WikipediaPage.baseUrl}/w/index.php?${query}`);
    }
}