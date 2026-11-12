import type { Page } from '@playwright/test';

export async function mockJsonResponse(
  page: Page,
  urlPattern: string,
  responseBody: unknown,
  status = 200,
): Promise<void> {
  await page.route(urlPattern, (route) =>
    route.fulfill({
      status,
      contentType: 'application/json',
      body: JSON.stringify(responseBody),
    }),
  );
}
