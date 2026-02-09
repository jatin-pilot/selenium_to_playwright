/**
 * LoginPage - Playwright Page Object Model
 * Accessibility-first locators with web-first assertions.
 *
 * Migrated from Selenium Java Page Object:
 * Original Java source: TODO update with exact path, e.g.,
 * https://github.com/PilotFlyingJ/DAX-IM-QA/blob/DAX-IM-JL/src/test/java/com/company/pages/LoginPage.java
 */
import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly errorAlert: Locator;

  constructor(page: Page) {
    this.page = page;

    // Prefer accessible locators
    this.usernameInput = page.getByLabel(/email|username/i, { exact: false }).or(page.getByPlaceholder(/email|username/i));
    this.passwordInput = page.getByLabel(/password/i).or(page.getByPlaceholder(/password/i));
    this.submitButton = page.getByRole('button', { name: /sign in|log in|submit/i });

    // Fallback for error alert by role or test id
    this.errorAlert = page.getByRole('alert').or(page.getByTestId?.('login-error') ?? page.locator('[data-testid="login-error"], .alert-error'));
  }

  async goto() {
    await this.page.goto('/login');
    await expect(this.usernameInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
  }

  async login(username: string, password: string) {
    await expect(this.submitButton).toBeEnabled();
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  async assertErrorVisible(message?: RegExp | string) {
    await expect(this.errorAlert).toBeVisible();
    if (message) {
      await expect(this.errorAlert).toContainText(message);
    }
  }
}