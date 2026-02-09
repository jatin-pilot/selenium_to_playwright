import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage';
import { getConfig } from '../../src/utils/config';

/**
 * Migrated from JUnit/TestNG class:
 * Original Java source: TODO update with exact path (e.g., LoginTests.java)
 */

test.describe('Login - positive flow', () => {
  test('logs in with valid credentials and lands on dashboard', async ({ page }) => {
    const cfg = getConfig();
    await page.goto(cfg.baseURL + '/');
    const login = new LoginPage(page);

    await login.goto();
    await login.login(cfg.testUser ?? 'demo.user@example.com', cfg.testPassword ?? 'SuperSecret123!');

    // Example post-login assertion
    await expect(page.getByRole('heading', { name: /dashboard|home/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /logout/i })).toBeVisible();
  });
});