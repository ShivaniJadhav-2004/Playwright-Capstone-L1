# Enterprise E-commerce Playwright Framework

TypeScript end-to-end automation for [Automation Exercise](https://automationexercise.com/), built with Playwright Test.

## Requirements and setup

- Node.js 20 or newer
- npm

```powershell
npm install
npx playwright install
Copy-Item .env.example .env
npm test
```

Set `BASE_URL` to target another compatible environment. Browser projects run on Chromium, Firefox, and WebKit. Install only the browsers you need with `npx playwright install chromium`, `firefox`, or `webkit`.

## Test coverage

Eight tests cover:

1. Account registration and logout.
2. Logout and login with the newly registered account.
3. Data-driven searches for multiple products, cart addition, and removal.
4. Authenticated checkout and order placement.
5. Valid Contact Us form submission.
6. Critical WCAG A/AA accessibility violations with axe-core.
7. Homepage visual regression against browser-specific baselines.
8. Deterministic browser API interception and response mocking.

Tests create unique account emails so parallel workers and repeated runs do not collide. The application under test is external; live workflow tests therefore require network access and a reachable Automation Exercise site.

## Framework design

```text
config/                 Environment configuration
fixtures/               Typed Playwright fixtures for page objects
pages/                  Page Object Model and user-facing interactions
testdata/               Generated, isolated test data
tests/                  Independent business and quality scenarios
utils/                  Reserved for shared helpers as the suite grows
reports/                HTML and JSON execution reports
tests/__screenshots__/  Browser-specific visual baselines
```

`playwright.config.ts` centralizes browser projects, timeouts, retries, reporters, and failure artifacts. One retry is enabled locally (two in CI) because the publicly hosted system can intermittently return upstream 5xx errors. Tests use semantic roles and stable application `data-qa` attributes where possible; locator auto-waiting and web-first assertions provide synchronization instead of fixed sleeps. Custom fixtures construct page objects per test, while account data and product-search cases are kept separate from test logic.

## Running and debugging

```powershell
npm run test:chromium
npm run test:firefox
npm run test:webkit
npm run test:headed
npm run test:debug
npm run report
```

HTML and JSON reports are written under `reports/`. On failure, Playwright retains a trace, screenshot, and video in `test-results/`. Open a trace with:

```powershell
npx playwright show-trace test-results\<test-folder>\trace.zip
```

### Visual baseline workflow

Review and generate browser-specific golden screenshots after confirming the page is in its intended visual state:

```powershell
npm run test:update-snapshots
```

Commit the resulting `tests/__screenshots__/` baselines. Normal runs compare against those reviewed files; a missing baseline is an intentional setup failure, not silently accepted output.

## Network mocking

`tests/network.spec.ts` intercepts the browser's product-list request and fulfills it with a controlled JSON response. This keeps the scenario deterministic and demonstrates how to isolate UI/API behavior from a changing backend. Use narrow route patterns and realistic response contracts; do not mock the end-to-end workflows that should exercise the live service.

## Accessibility and visual testing

The axe scan attaches its complete JSON report and fails on newly observed critical WCAG A/AA violations. The current external site has a known `button-name` issue, which is explicitly allowlisted so it remains visible in the report without blocking unrelated regression checks. Visual snapshots mask the rotating homepage carousel and third-party insertion/iframe content, and are separate for each browser engine to avoid dynamic and cross-engine rendering noise.

## AI-assisted development

Copilot can accelerate initial test scaffolding and locator discovery, but generated code should be checked against the live DOM, tightened to stable selectors, reviewed for isolation and concurrency, and validated by running the suite. No AI-generated locator or assertion should replace a business requirement or a reproducible test result.

See [docs/architecture-presentation.md](docs/architecture-presentation.md) for a concise walkthrough of architecture and design decisions.
