import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  // Task 1: run tests in files in parallel
  fullyParallel: true,
  // Fail the build on CI if test.only is left in the source
  forbidOnly: !!process.env.CI,
  // Task 1: retry 2 times on CI only
  retries: process.env.CI ? 2 : 0,
  // Single worker on CI for stability; local uses the default
  workers: process.env.CI ? 1 : undefined,

  // Task 7: list in the terminal + HTML report
  reporter: [['list'], ['html', { open: 'never' }]],

  use: {
    // Task 1
    baseURL: 'https://playwright.dev',
    // Task 7: trace on first retry, screenshot on failure
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },

  // Task 6: three desktop browsers + one mobile device
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
    { name: 'mobile-chrome', use: { ...devices['Pixel 5'] } },
  ],
});
