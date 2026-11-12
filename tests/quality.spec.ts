import AxeBuilder from '@axe-core/playwright';
import { test, expect } from '../fixtures/test.fixture';

test('homepage accessibility audit reports no new critical WCAG A/AA violations', async ({ page, homePage }, testInfo) => {
  await homePage.open();
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();
  await testInfo.attach('axe-accessibility-results', {
    body: JSON.stringify(results, null, 2),
    contentType: 'application/json',
  });
  const knownSiteIssues = new Set(['button-name']);
  const newCritical = results.violations.filter(
    (violation) => violation.impact === 'critical' && !knownSiteIssues.has(violation.id),
  );

  expect(newCritical, JSON.stringify(newCritical, null, 2)).toEqual([]);
});

test('homepage matches the approved visual baseline', async ({ page, homePage }) => {
  await homePage.open();
  await expect(page).toHaveScreenshot('homepage.png', {
    timeout: 20_000,
    mask: [page.locator('#slider-carousel'), page.locator('insertion'), page.locator('iframe')],
  });
});
