# Beceepter

Playwright test project for exercising a Beeceptor HTTP callout rule workflow in a browser.

## What this repo does

This project automates a Beeceptor console flow that:

- opens a Beeceptor endpoint console
- creates a new mock endpoint
- opens the Mock Rules dialog
- configures a callout rule
- sends a request to verify the endpoint response

The test is written with [Playwright](https://playwright.dev/) and runs in Chromium.

## Requirements

- Node.js 18 or newer
- npm
- internet access, since the test targets Beeceptor and a public webhook endpoint

## Install

```bash
npm install
```

## Run tests

Run the suite headlessly:

```bash
npm test
```

Run the suite in headed mode:

```bash
npm run test:headed
```

Open the HTML report:

```bash
npm run report
```

## Project structure

- `tests/beeceptor-callout.spec.js` - the main end-to-end Playwright test
- `playwright.config.js` - Playwright configuration
- `playwright-report/` - generated HTML test report output
- `test-results/` - generated failure artifacts such as screenshots and videos

## Notes

- The test interacts with a live Beeceptor console, so UI changes can break selectors.
- The current test uses best-effort locators and may need updates if the Beeceptor interface changes.
- If a run fails, check the Playwright report in `playwright-report/` for screenshots, video, and trace details.

## License

No license file is included in this repository yet.