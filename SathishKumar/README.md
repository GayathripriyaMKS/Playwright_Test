# Playwright KT final assessment - Sathish Kumar

Playwright + TypeScript tests for [playwright.dev](https://playwright.dev), [en.wikipedia.org](https://en.wikipedia.org) and the public [GitHub API](https://docs.github.com/en/rest).

## Install

Needs Node.js 20 or later.

```bash
cd SathishKumar
npm install
npx playwright install        # Chromium, Firefox and WebKit
```

## Run

| Command | What it does |
| --- | --- |
| `npx playwright test` | Whole suite on all four projects (chromium, firefox, webkit, mobile-chrome) in parallel |
| `npx playwright test --project=chromium` | Whole suite on one browser (`npm run test:chromium`) |
| `npx playwright test tests/wikipedia.spec.ts` | One spec file |
| `npx playwright test --headed --project=chromium` | Watch the browser (`npm run test:headed`) |
| `npx playwright show-report` | Open the HTML report of the last run (`npm run report`) |
| `npx playwright show-trace test-results/<test>/trace.zip` | Open a trace in the trace viewer |
| `npm run typecheck` | TypeScript check without running tests |

To see a trace without a failure, add `--trace on`, for example
`npx playwright test -g "locators" --project=chromium --trace on`.

## Project layout

```
playwright.config.ts   baseURL, fullyParallel, retries on CI, reporters, trace, screenshots, projects
pages/                 page objects: BasePage (shared top bar), HomePage, DocsPage, WikipediaPage
fixtures/fixtures.ts   homePage, docsPage, installationPage (already on /docs/intro), wikipediaPage
data/                  wikipedia-search.json: search terms and the heading each should open
tests/
  navigation.spec.ts     Get started, docs search (in test.step blocks), GitHub new tab, installationPage fixture
  storage-state.spec.ts  dark mode saved with storageState and reused in a new context
  wikipedia.spec.ts      one test per row of the JSON file, including a term with no results
  api.spec.ts            GET /repos/microsoft/playwright on the GitHub API
  network.spec.ts        waitForResponse, blocking images with page.route, mocking /docs/intro with route.fulfill
ci/playwright.yml      GitHub Actions workflow (for review; see the note at the top of the file)
```

## How the tasks are covered

| Task | Where |
| --- | --- |
| 1. Setup and config | `playwright.config.ts`: `baseURL` `https://playwright.dev`, `fullyParallel: true`, `retries: 2` on CI |
| 2. Locators, assertions, new tab | `tests/navigation.spec.ts`; only `getByRole` / `getByText` locators, no XPath, no `waitForTimeout` |
| 3. Context and storageState | `tests/storage-state.spec.ts`; playwright.dev keeps the theme in localStorage, which `storageState` saves |
| 4. Page objects and fixtures | `pages/`, `fixtures/fixtures.ts`; the Installation test has no `goto` |
| 5. Data-driven testing | `data/wikipedia-search.json` (5 articles + 1 made-up term), `tests/wikipedia.spec.ts` |
| 6. Parallel and cross-browser | 4 projects in the config; commands above for all projects and for one browser |
| 7. Debugging and reporting | list + HTML reporters, `trace: 'on-first-retry'`, `screenshot: 'only-on-failure'`; named `test.step` blocks in the search test |
| 8. API and network | `tests/api.spec.ts`, `tests/network.spec.ts` |
| 9. CI/CD | `ci/playwright.yml`: installs, type-checks, runs the tests and uploads the HTML report |

## Notes

- On small screens playwright.dev moves the GitHub icon and the theme switch into a side menu, and Wikipedia hides its search box behind a Search button. The page objects open these first when needed, so the same tests run on the mobile project.
- The GitHub API allows 60 unauthenticated requests per hour per IP address.
