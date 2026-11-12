import { expect, type Page } from '@playwright/test';
import type { User } from '../testdata/users';
import { BasePage } from './base-page';

export class AuthPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async signUp(user: User): Promise<void> {
    await this.page.locator('[data-qa="signup-name"]').fill(user.name);
    await this.page.locator('[data-qa="signup-email"]').fill(user.email);
    await this.page.locator('[data-qa="signup-button"]').click({ noWaitAfter: true });

    await expect(this.page.locator('[data-qa="password"]')).toBeVisible();
    await this.page.locator('#id_gender1').check();
    await this.page.locator('[data-qa="password"]').fill(user.password);
    await this.page.locator('[data-qa="days"]').selectOption('10');
    await this.page.locator('[data-qa="months"]').selectOption('5');
    await this.page.locator('[data-qa="years"]').selectOption('1990');
    await this.page.locator('[data-qa="first_name"]').fill(user.firstName);
    await this.page.locator('[data-qa="last_name"]').fill(user.lastName);
    await this.page.locator('[data-qa="address"]').fill(user.address);
    await this.page.locator('[data-qa="country"]').selectOption({ label: 'Canada' });
    await this.page.locator('[data-qa="state"]').fill(user.state);
    await this.page.locator('[data-qa="city"]').fill(user.city);
    await this.page.locator('[data-qa="zipcode"]').fill(user.zipcode);
    await this.page.locator('[data-qa="mobile_number"]').fill(user.mobileNumber);
    await this.page.locator('[data-qa="create-account"]').click();

    await expect(this.page.getByText('Account Created!', { exact: true })).toBeVisible();
    await this.page.locator('[data-qa="continue-button"]').click();
    await expect(this.page.getByText(`Logged in as ${user.name}`)).toBeVisible();
  }

  async login(user: User): Promise<void> {
    await this.page.locator('[data-qa="login-email"]').fill(user.email);
    await this.page.locator('[data-qa="login-password"]').fill(user.password);
    await this.page.locator('[data-qa="login-button"]').click({ noWaitAfter: true });
    await expect(this.page.getByText(`Logged in as ${user.name}`)).toBeVisible();
  }

  async logout(): Promise<void> {
    await this.page.getByRole('link', { name: 'Logout' }).click({ noWaitAfter: true });
    await expect(this.page.locator('[data-qa="login-email"]')).toBeVisible();
  }
}
