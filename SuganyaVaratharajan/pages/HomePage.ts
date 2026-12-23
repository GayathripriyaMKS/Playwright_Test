import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

/** Page object for the playwright.dev home page. */
export class HomePage extends BasePage {
    readonly getStartedLink: Locator;
    readonly githubLink: Locator;
    readonly themeToggle: Locator;

    constructor(page: Page) {
        super(page);
        this.getStartedLink = page.getByRole('link', { name: 'Get started' });
        this.githubLink = page.getByRole('link', { name: 'GitHub repository' });
        // The toggle's label says the current mode, e.g. "(currently light mode)".
        this.themeToggle = page
            .getByRole('button', { name: /switch between dark and light mode/i })
            .filter({ visible: true })
            .first();
    }

    async goto(): Promise<void> {
        await this.page.goto('/');
    }

    async clickGetStarted(): Promise<void> {
        await this.getStartedLink.click();
    }

    /** Clicks the GitHub icon and returns the new tab it opens. */
    async openGitHubInNewTab(): Promise<Page> {
        const newTabPromise = this.page.context().waitForEvent('page');
        await this.githubLink.click();
        const newTab = await newTabPromise;
        // GitHub is a heavy page whose full "load" event can take very long in Firefox;
        // DOMContentLoaded is enough, and toHaveURL in the test waits for the URL anyway.
        await newTab.waitForLoadState('domcontentloaded');
        return newTab;
    }

    /** Current theme, as Docusaurus writes it on the <html> element. */
    async currentTheme(): Promise<string | null> {
        return this.page.locator('html').getAttribute('data-theme');
    }

    /**
     * Theme the user picked, as Docusaurus saves it in localStorage.
     * The key is "theme", or "theme-<suffix>" when the site namespaces its storage.
     */
    async savedThemeChoice(): Promise<string | null> {
        return this.page.evaluate(() => {
            for (let i = 0; i < window.localStorage.length; i++) {
                const key = window.localStorage.key(i);
                if (key === 'theme' || key?.startsWith('theme-')) {
                    return window.localStorage.getItem(key);
                }
            }
            return null;
        });
    }

    /**
     * Clicks the theme toggle until the page shows dark mode.
     * The toggle cycles through light, dark and system, so it may take a few clicks;
     * toPass retries the block (no fixed waits) until dark mode sticks.
     */
    async switchToDarkMode(): Promise<void> {
        await this.openMobileMenuIfCollapsed();
        const html = this.page.locator('html');
        await expect(async () => {
            if ((await this.currentTheme()) !== 'dark') {
                await this.themeToggle.click();
            }
            await expect(html).toHaveAttribute('data-theme', 'dark', { timeout: 1_000 });
        }).toPass({ timeout: 15_000 });
    }
}