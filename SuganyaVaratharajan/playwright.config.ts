import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright configuration for the KT final assessment.
 * Docs: https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
    testDir: './tests',

    // Task 1 + Task 6: run every test in parallel, across files and within files.
    fullyParallel: true,

    // Fail the CI build if test.only is left in the code.
    forbidOnly: !!process.env.CI,

    // Task 1: 2 retries on CI, none locally.
    retries: process.env.CI ? 2 : 0,

    // Use fewer workers on CI for stability; let Playwright decide locally.
    workers: process.env.CI ? 2 : undefined,

    // Task 7: list reporter in the terminal + HTML report.
    reporter: [['list'], ['html', { open: 'never' }]],

    timeout: 60_000,
    expect: { timeout: 10_000 },

    use: {
        // Task 1: base URL for playwright.dev.
        baseURL: 'https://playwright.dev',

        // Task 7: trace on first retry, screenshot on failure.
        trace: 'on-first-retry',
        screenshot: 'only-on-failure',

        // Force light system theme, so the dark-mode test proves the saved state.
        colorScheme: 'light',
    },

    // Task 6: three desktop browsers and one mobile device.
    projects: [
        { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
        { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
        { name: 'webkit', use: { ...devices['Desktop Safari'] } },
        { name: 'mobile-chrome', use: { ...devices['Pixel 7'] } },
    ],
});