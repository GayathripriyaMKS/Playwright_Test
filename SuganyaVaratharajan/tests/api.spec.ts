import { test, expect } from '@playwright/test';

/** Task 8: API test against the public GitHub API. */
test('GitHub API returns the microsoft/playwright repo', async ({ request }) => {
    const headers: Record<string, string> = { Accept: 'application/vnd.github+json' };
    // Optional: a token raises GitHub's rate limit (60 requests/hour without one).
    if (process.env.GITHUB_TOKEN) {
        headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const response = await request.get('https://api.github.com/repos/microsoft/playwright', { headers });

    expect(response.status()).toBe(200);
    const repo = await response.json();
    expect(repo.full_name).toBe('microsoft/playwright');
    expect(repo.language).toBe('TypeScript');
});