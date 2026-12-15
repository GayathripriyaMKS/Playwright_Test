import { Locator, Page, expect } from '@playwright/test';
import { registerLoginPopupHandler, closeLoginPopupIfShown } from '../utils/flipkart';

// Flipkart login popup (shows on load, we never log in: login needs an OTP)
export class LoginPage {
  readonly closeButton: Locator;

  constructor(readonly page: Page) {
    this.closeButton = page.getByRole('button', { name: '✕', exact: true });
  }

  async open() {
    await this.page.goto('/');
  }

  // Register once: Playwright closes the popup before any action whenever it shows
  async handlePopupAutomatically() {
    await registerLoginPopupHandler(this.page);
  }

  async closePopupIfShown() {
    await closeLoginPopupIfShown(this.page);
  }

  async expectPopupClosed() {
    await expect(this.closeButton).toBeHidden();
  }
}
