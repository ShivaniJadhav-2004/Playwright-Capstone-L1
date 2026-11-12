import { expect, type Page } from '@playwright/test';
import { BasePage } from './base-page';

export class HomePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async open(): Promise<void> {
    await this.goto('/');
    await expect(this.page.getByRole('link', { name: /Signup \/ Login/i })).toBeVisible();
  }

  async openLogin(): Promise<void> {
    await this.page.getByRole('link', { name: /Signup \/ Login/i }).click();
  }

  async openProducts(): Promise<void> {
    await this.page.getByRole('link', { name: 'Products' }).click();
  }

  async openCart(): Promise<void> {
    await this.page.getByRole('link', { name: 'Cart' }).click();
  }

  async openContact(): Promise<void> {
    await this.page.getByRole('link', { name: 'Contact us' }).click();
  }
}
