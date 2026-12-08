import { test, expect } from '@playwright/test';
import * as fs from 'fs';

// ===========================================================================
//  Why storageState? Look inside the saved file.
//  - It is plain JSON with cookies and localStorage
//  - SauceDemo keeps its session in the 'session-username' cookie
//  - Open playwright/.auth/standard.json in IntelliJ while this runs
//
// Run:  npx playwright test 14_storageStateFile.spec.ts --project=chromium-auth
// ===========================================================================

const authFile = 'playwright/.auth/standard.json';

test('auth file holds the SauceDemo session cookie', async () => {
  const state = JSON.parse(fs.readFileSync(authFile, 'utf-8'));
  const cookieNames = state.cookies.map((c: { name: string }) => c.name);

  console.log('cookies saved   :', cookieNames);
  console.log('origins (local) :', state.origins.length);

  expect(cookieNames).toContain('session-username');
});
