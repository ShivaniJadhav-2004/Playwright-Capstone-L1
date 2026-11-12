import { test } from '../fixtures/test.fixture';

test('customer submits a valid Contact Us request', async ({ contactPage }) => {
  await contactPage.open();
  await contactPage.submitValidRequest(
    'Capstone Customer',
    'capstone@example.com',
    'Order question',
    'Please provide an update about my recent order.',
  );
});
