import { test, expect } from '../fixtures/fixtures';
import searchCases from '../data/wikipedia-search.json';

// Task 5: one test per row of data/wikipedia-search.json.
// A row with "expectedHeading": null is a made-up term that has no article.
type SearchCase = { term: string; expectedHeading: string | null };

test.describe('Wikipedia search', () => {
  for (const { term, expectedHeading } of searchCases as SearchCase[]) {
    if (expectedHeading) {
      test(`"${term}" opens the "${expectedHeading}" article`, async ({ wikipediaPage }) => {
        await wikipediaPage.search(term);
        await expect(wikipediaPage.articleHeading).toHaveText(expectedHeading);
      });
    } else {
      test(`"${term}" shows that there are no results`, async ({ wikipediaPage }) => {
        await wikipediaPage.search(term);
        await expect(wikipediaPage.noResultsMessage).toBeVisible();
      });
    }
  }
});
