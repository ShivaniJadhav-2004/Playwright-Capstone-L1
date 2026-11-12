import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base-page';

export class ProductsPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async open(): Promise<void> {
    await this.goto('/products');
    await expect(this.page.getByRole('heading', { name: 'All Products' })).toBeVisible();
  }

  async search(query: string): Promise<void> {
    await this.page.locator('#search_product').fill(query);
    await this.page.locator('#submit_search').click({ noWaitAfter: true });
    await this.page.waitForURL(/\/products\?search=/, {
      timeout: 20_000,
      waitUntil: 'commit',
    });
    await expect(this.page.getByRole('heading', { name: 'Searched Products' })).toBeVisible({
      timeout: 20_000,
    });
  }

  async addProductToCart(name: string): Promise<void> {
    const product = this.productCard(name);
    await product.hover();
    await product.locator('.add-to-cart').first().click();
    await expect(this.page.getByRole('heading', { name: 'Added!' })).toBeVisible();
  }

  async expectProduct(name: string): Promise<void> {
    await expect(this.productCard(name)).toBeVisible();
  }

  async addFirstProductToCart(): Promise<void> {
    const product = this.page.locator('.product-image-wrapper').first();
    await product.hover();
    await product.locator('.add-to-cart').first().click();
    await expect(this.page.getByRole('heading', { name: 'Added!' })).toBeVisible();
  }

  productCard(name: string): Locator {
    return this.page.locator('.product-image-wrapper').filter({ hasText: name }).first();
  }

  async viewCartFromConfirmation(): Promise<void> {
    await this.page.getByRole('link', { name: /View Cart/i }).click();
  }

  async continueShopping(): Promise<void> {
    await this.page.getByRole('button', { name: /Continue Shopping/i }).click();
  }
}
