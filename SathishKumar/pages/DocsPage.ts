import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

/** Any page under /docs, such as Installation (/docs/intro) or Locators (/docs/locators). */
export class DocsPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async open(path: string): Promise<void> {
    await this.page.goto(path);
  }

  /**
   * A section heading (h2) on the page. Each one also holds a hidden "Direct link to ..."
   * anchor, which is part of its accessible name, so match the start of the name.
   */
  sectionHeading(name: string): Locator {
    const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return this.page.getByRole('heading', { level: 2, name: new RegExp(`^${escapedName}`) });
  }
}
