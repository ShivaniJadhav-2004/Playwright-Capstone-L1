import { test, expect } from '../fixtures/test.fixture';
import { mockJsonResponse } from '../utils/mock-api-response';

test('browser product-list request can be isolated with a deterministic mock', async ({ page, homePage }) => {
  const mockedProduct = { id: 101, name: 'Mocked Blue Top', price: 'Rs. 500' };
  await homePage.open();
  await mockJsonResponse(page, '**/api/productsList', {
    responseCode: 200,
    products: [mockedProduct],
  });

  const result = await page.evaluate(async () => {
    const response = await fetch('/api/productsList', { method: 'POST' });
    return response.json();
  });

  expect(result).toEqual({ responseCode: 200, products: [mockedProduct] });
});
