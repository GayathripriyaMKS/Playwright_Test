import { type Page } from '@playwright/test';
import { BasePage } from './BasePage';

/** Page object for any playwright.dev docs page (e.g. /docs/intro). */
export class DocsPage extends BasePage {
    constructor(page: Page) {
        super(page);
    }

    async goto(path = '/docs/intro'): Promise<void> {
        await this.page.goto(path);
    }
}