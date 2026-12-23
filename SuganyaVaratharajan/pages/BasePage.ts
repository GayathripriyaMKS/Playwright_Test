import { type Locator, type Page } from '@playwright/test';

/** Shared behaviour for every playwright.dev page. */
export abstract class BasePage {
    readonly mainHeading: Locator;
    readonly searchButton: Locator;
    readonly searchInput: Locator;
    readonly searchResults: Locator;
    readonly mobileMenuButton: Locator;

    constructor(protected readonly page: Page) {
        this.mainHeading = page.getByRole('heading', { level: 1 });
        this.searchButton = page.getByRole('button', { name: /search/i });
        this.searchInput = page.getByPlaceholder('Search docs');
        this.searchResults = page.getByRole('option');
        this.mobileMenuButton = page.getByRole('button', { name: 'Toggle navigation bar' });
    }

    /** Searches the docs with the site search (DocSearch) and opens the first result. */
    async searchFor(term: string): Promise<void> {
        await this.searchButton.click();
        await this.searchInput.fill(term);
        await this.searchResults.first().waitFor();
        await this.searchInput.press('Enter');
    }

    /** On small screens the top bar items live in a side menu: open it if needed. */
    async openMobileMenuIfCollapsed(): Promise<void> {
        if (await this.mobileMenuButton.isVisible()) {
            await this.mobileMenuButton.click();
        }
    }
}