import { test as setup, expect } from '@playwright/test';

// ===========================================================================
// Slide 9: Setup test. Logs in ONE time and saves the session to a file.
// Runs automatically before 'chromium-auth' (see dependencies in the config).
// No ".spec" in the name, so only the 'setup' project runs it.
//
// Run:  npx playwright test --project=setup --headed
// ===========================================================================

export const authFile = 'playwright/.auth/standard.json';

setup('login as standard_user and save the session', async ({ page }) => {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/inventory/);

  // Saves cookies + localStorage of this context into the JSON file
  await page.context().storageState({ path: authFile });
});
