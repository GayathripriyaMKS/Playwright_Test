import { test, expect } from '@playwright/test';

// Task 8 (API): public GitHub API with the request fixture

test('GitHub API returns the microsoft/playwright repo', async ({ request }) => {
  // No browser opens: send a GET request straight to the GitHub API
  const response = await request.get('https://api.github.com/repos/microsoft/playwright', {
    headers: { Accept: 'application/vnd.github+json' },
  });

  // GitHub replies with status 200 (OK)
  expect(response.status()).toBe(200);

  // Read the JSON data GitHub sent back about the repo
  const body = await response.json();
  // Repo name is "microsoft/playwright"
  expect(body.full_name).toBe('microsoft/playwright');
  // Repo main language is "TypeScript"
  expect(body.language).toBe('TypeScript');
});
