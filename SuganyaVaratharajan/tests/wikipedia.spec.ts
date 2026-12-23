import { test, expect } from '../fixtures/pages';
import searchData from '../data/wikipedia-search.json';

type SearchCase = {
    term: string;
    /** Heading the article should open with, or null when there should be no results. */
    expectedHeading: string | null;
};

const cases = searchData as SearchCase[];

/** Task 5: one test per row of data/wikipedia-search.json. */
test.describe('Wikipedia search (data-driven)', () => {
    for (const { term, expectedHeading } of cases) {
        if (expectedHeading) {
            test(`"${term}" opens the "${expectedHeading}" article`, async ({ wikipediaPage }) => {
                await wikipediaPage.search(term);
                await expect(wikipediaPage.articleHeading).toHaveText(expectedHeading);
            });
        } else {
            test(`"${term}" shows no results`, async ({ wikipediaPage }) => {
                await wikipediaPage.search(term);
                await expect(wikipediaPage.noResultsMessage).toBeVisible();
            });
        }
    }
});