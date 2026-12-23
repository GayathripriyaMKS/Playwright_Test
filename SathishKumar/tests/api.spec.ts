import { test, expect } from '@playwright/test';

// Task 8: call the public GitHub API directly, without a browser page.
test('GitHub API returns the microsoft/playwright repository', async ({ request }) => {
  const response = await request.get('https://api.github.com/repos/microsoft/playwright', {
    headers: { Accept: 'application/vnd.github+json' },
  });

  expect(response.status()).toBe(200);
  const repo = await response.json();
  expect(repo.full_name).toBe('microsoft/playwright');
  expect(repo.language).toBe('TypeScript');
});
