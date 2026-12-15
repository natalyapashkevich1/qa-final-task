# Final QA Tests

UI tests for the IKEA careers site ([ikea.com/global/en/jobs](https://www.ikea.com/global/en/jobs/) and [jobs.ikea.com](https://jobs.ikea.com/en)), written with [Playwright](https://playwright.dev/) and TypeScript.

## Test scenarios

| Test | File | What it checks |
|---|---|---|
| User can save job from search results | `tests/ui/searchForJob.spec.ts` | Navigates from the IKEA home page to the job search, searches by keyword, opens the first job, saves it and checks that it appears in Saved Jobs |
| User removes a saved job | `tests/ui/removeSavedJob.spec.ts` | Saves a job, removes it again and checks that the Saved Jobs counter is back to 0 and the job is no longer in the list |
| User can subscribe for job alerts | `tests/ui/subscribeForJob.spec.ts` | Fills in the job alert form (email, category, location) and checks the confirmation message |

## Project structure

```
tests/
  fixtures/fixtures.ts   # sets cookie consent and provides page objects to every test
  pages/                 # Page Object Model: locators and actions for each page
  test-data/testData.ts  # URLs, search keywords, form data, timeouts
  ui/                    # test specs
playwright.config.ts
```

## Setup

Requires [Node.js](https://nodejs.org/) 18 or newer.

```
npm install
npx playwright install
```

## Running the tests

```
# all tests in Chromium
npx playwright test --project=chromium

# all tests in Chromium, Firefox and WebKit
npx playwright test

# one file
npx playwright test tests/ui/removeSavedJob.spec.ts

# interactive UI mode
npx playwright test --ui

# open the HTML report of the last run
npx playwright show-report
```

## Notes

- The tests run against the **live IKEA site**, so results depend on its current content: for example, the search must return at least one job for "Manager" (the save job test falls back to "Designer").
- Tests run one at a time (`workers: 1`) to avoid overloading the live site, which made the Saved Jobs counter unreliable in parallel runs.
- **The subscription test creates a real job alert subscription** on every run, using a generated `@example.test` address. Run it sparingly; a full run in all three browsers creates three subscriptions.
- Cookie banners are skipped by setting consent cookies before each test (see `tests/fixtures/fixtures.ts`).
