import { expect, type Page } from '@playwright/test';
import { BasePage } from './base-page';

export class CheckoutPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async expectDeliveryAddress(): Promise<void> {
    await expect(this.page.locator('#address_delivery')).toBeVisible();
  }

  async placeOrder(): Promise<void> {
    await this.page.getByRole('link', { name: 'Place Order' }).click();
    await this.page.locator('[data-qa="name-on-card"]').fill('Capstone Customer');
    await this.page.locator('[data-qa="card-number"]').fill('4111111111111111');
    await this.page.locator('[data-qa="cvc"]').fill('123');
    await this.page.locator('[data-qa="expiry-month"]').fill('12');
    await this.page.locator('[data-qa="expiry-year"]').fill('2030');
    await this.page.locator('[data-qa="pay-button"]').click();
    await expect(this.page.getByText('Order Placed!', { exact: false })).toBeVisible();
  }
}
