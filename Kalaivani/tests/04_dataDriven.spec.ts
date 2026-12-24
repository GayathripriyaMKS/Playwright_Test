import { test, expect } from '../fixtures/pageFixtures';
import { readTestData, WikiSearchRow } from '../utils/testData';

// Task 5: one Wikipedia search test per row in testdata/wikiSearch.json

// Read the search words and expected headings from testdata/wikiSearch.json
const rows = readTestData<WikiSearchRow[]>('wikiSearch.json');

test.describe('Task 5 - Wikipedia data-driven search', () => {
  // Create one test for each row in the file
  for (const row of rows) {
    test(`search: ${row.term}`, async ({ wikipediaPage }) => {
      // Browser opens https://en.wikipedia.org/ (Wikipedia home page)
      await wikipediaPage.goto();
      // Type the word into "Search Wikipedia" and press Enter
      // (on the phone screen, the search icon is tapped first to show the box)
      await wikipediaPage.search(row.term);

      if (row.expectedHeading) {
        // Real word: Wikipedia opens the article, e.g. https://en.wikipedia.org/wiki/Node.js
        // Article heading matches the expected heading from the file
        await expect(wikipediaPage.heading).toHaveText(row.expectedHeading);
      } else {
        // Made-up word: Wikipedia opens the "Search results" page
        await expect(wikipediaPage.heading).toHaveText('Search results');
        // Page shows "There were no results matching the query."
        await expect(wikipediaPage.noResultsMessage).toBeVisible();
      }
    });
  }
});
