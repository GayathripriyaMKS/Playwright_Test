import { Page, expect } from '@playwright/test';

// Shared login so every demo file starts on the SauceDemo products page.
// This file has no ".spec", so Playwright does NOT run it as a test.
export const USER = 'standard_user';
export const PASS = 'secret_sauce';

export async function login(page: Page) {
  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill(USER);
  await page.getByPlaceholder('Password').fill(PASS);
  await page.getByRole('button', { name: 'Login' }).click();
  // confirm we really landed before the test continues
  await expect(page).toHaveURL(/inventory/);
}
