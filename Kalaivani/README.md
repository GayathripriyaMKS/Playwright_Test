# Playwright KT Final Assessment - Kalaivani

Playwright + TypeScript project covering the KT topics against
[playwright.dev](https://playwright.dev), [en.wikipedia.org](https://en.wikipedia.org)
and the public [GitHub API](https://api.github.com/repos/microsoft/playwright).

## Prerequisites

- Node.js (LTS)
- npm

## Install

```bash
cd Kalaivani
npm ci                      # or: npm install
npx playwright install --with-deps
```

## Run

```bash
npx playwright test                         # whole suite, all 4 projects in parallel
npx playwright test --project=chromium      # one browser only
npx playwright test tests/04_dataDriven.spec.ts   # one file
npx playwright test --headed                # see the browser
npx playwright test --ui                    # UI mode
npx playwright show-report                  # open the HTML report
npx playwright test --project=chromium --trace on  # record a trace for every test
```

## Project structure

```
Kalaivani/
├── playwright.config.ts   # baseURL, fullyParallel, retries, reporters, trace, projects
├── pages/                 # page classes (POM)
│   ├── HomePage.ts
│   ├── DocsPage.ts
│   └── WikipediaPage.ts
├── fixtures/
│   └── pageFixtures.ts    # homePage, docsPage, wikipediaPage, installationPage
├── utils/
│   └── testData.ts        # reads JSON test data
├── testdata/
│   └── wikiSearch.json    # Wikipedia search terms + expected headings
├── tests/
│   ├── 01_locators.spec.ts     # Task 2
│   ├── 02_storageState.spec.ts # Task 3
│   ├── 03_pomFixtures.spec.ts  # Task 4
│   ├── 04_dataDriven.spec.ts   # Task 5
│   ├── 05_steps.spec.ts        # Task 7 (test.step)
│   ├── 06_api.spec.ts          # Task 8 (API)
│   └── 07_network.spec.ts      # Task 8 (network)
└── ci/
    └── playwright.yml     # Task 9 GitHub Actions workflow
```

## Task mapping

| Task | Where |
|------|-------|
| 1 Setup and config | `playwright.config.ts`, this README |
| 2 Locators, assertions, new tab | `tests/01_locators.spec.ts` |
| 3 Context and storageState (dark mode) | `tests/02_storageState.spec.ts` |
| 4 Page objects and fixtures | `pages/`, `fixtures/pageFixtures.ts`, `tests/03_pomFixtures.spec.ts` |
| 5 Data-driven (Wikipedia) | `testdata/wikiSearch.json`, `tests/04_dataDriven.spec.ts` |
| 6 Parallel and cross-browser | `projects` in `playwright.config.ts` (chromium, firefox, webkit, Pixel 5) |
| 7 Debugging and reporting | `reporter`, `trace`, `screenshot` in config; `tests/05_steps.spec.ts` |
| 8 API and network | `tests/06_api.spec.ts`, `tests/07_network.spec.ts` |
| 9 CI/CD | `ci/playwright.yml` |
