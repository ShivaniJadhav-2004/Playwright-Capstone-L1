import { expect, type Page } from '@playwright/test';
import { BasePage } from './base-page';

export class CartPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async open(): Promise<void> {
    await this.goto('/view_cart');
  }

  async expectProduct(name: string): Promise<void> {
    await expect(this.page.locator('#cart_info_table')).toContainText(name);
  }

  async removeFirstProduct(): Promise<void> {
    await this.page.locator('#cart_info_table .cart_quantity_delete').first().click();
    await expect(this.page.locator('#cart_info_table tbody tr')).toHaveCount(0);
  }

  async proceedToCheckout(): Promise<void> {
    await this.page.getByText('Proceed To Checkout', { exact: true }).click();
  }
}
