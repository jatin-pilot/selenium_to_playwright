import { test } from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage';

/**
 * Migrated from JUnit/TestNG class:
 * Original Java source: TODO update with exact path (e.g., LoginNegativeTests.java)
 */

test.describe('Login - negative flow', () => {
  test('shows error with invalid credentials', async ({ page }) => {
    const login = new LoginPage(page);

    await login.goto();
    await login.login('not.a.user@example.com', 'wrong-password');

    await login.assertErrorVisible(/invalid|incorrect|failed/i);
  });
});