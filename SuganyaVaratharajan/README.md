# Playwright KT final assessment

Playwright + TypeScript tests for playwright.dev, en.wikipedia.org and the GitHub API.

## Install

    npm install
    npx playwright install

## Run

- All 4 browsers in parallel: `npx playwright test`
- One browser only: `npx playwright test --project=chromium`
- Headed: `npx playwright test --project=chromium --headed`
- Debug: `npx playwright test --debug`
- UI mode: `npx playwright test --ui`
- HTML report: `npx playwright show-report`
- With a trace: `npx playwright test --project=chromium --trace on`

## Layout

- `playwright.config.ts`: baseURL, fullyParallel, retries on CI, reporters, trace, screenshots, 4 projects
- `pages/`: page objects (BasePage, HomePage, DocsPage, WikipediaPage)
- `fixtures/pages.ts`: homePage, docsPage, installationPage, wikipediaPage fixtures
- `data/wikipedia-search.json`: data for the Wikipedia tests
- `tests/`: navigation, storage-state, wikipedia, api, network
- `ci/playwright.yml`: GitHub Actions workflow