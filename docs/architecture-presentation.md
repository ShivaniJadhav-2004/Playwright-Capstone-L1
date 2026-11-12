# Framework Architecture — Client Walkthrough

## Objective

Provide a maintainable, cross-browser safety net for the e-commerce journeys most likely to affect customers: identity, product discovery, cart and checkout, and customer support.

## Architecture

```text
Business tests
      |
Custom Playwright fixtures
      |
Page objects ---- Test data
      |
Automation Exercise
      |
HTML/JSON reports + traces, screenshots, and videos
```

- **Tests** express business outcomes and remain independent.
- **Page objects** encapsulate page-specific selectors and user actions.
- **Fixtures** create a fresh set of page objects for each Playwright test.
- **Test data** generates unique customer identities to support parallel and repeat runs.
- **Configuration** centralizes browser engines, URL, timeouts, retry policy, and reporting.

## Engineering decisions

1. Prefer accessible roles and the application's stable `data-qa` hooks over brittle positional selectors.
2. Use Playwright auto-waiting and web-first assertions; avoid fixed delays.
3. Run Chromium, Firefox, and WebKit so browser-specific regressions surface early.
4. Retain traces, screenshots, and videos on failure to make triage actionable.
5. Use axe-core for automated WCAG checks, attach the full audit, and track the external site's known unlabeled-button issue explicitly; use reviewed, per-browser screenshot baselines for visual changes.
6. Mock a narrowly scoped product API request in a dedicated test; keep critical customer journeys against the live application.

## Execution and reporting

Run `npm test` for all eight scenarios across the three browser projects. Open `reports/html` with `npm run report`; inspect `reports/results.json` for machine-readable results. For a failure, start with the report, then open the attached trace to review actions, DOM snapshots, and network activity.

## AI-assisted testing

AI is useful for drafting repetitive scaffolding and proposing locator candidates. Engineers must verify selectors against the application, remove brittle generated assumptions, review test isolation, and execute the tests before treating any output as evidence.
