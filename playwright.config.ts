import { defineConfig, devices } from '@playwright/test';
import { getConfig } from './src/utils/config';

const cfg = getConfig();
const isCI = !!process.env.CI;

export default defineConfig({
  testDir: 'tests',
  retries: isCI ? 2 : 0,
  reporter: [
    ['html', { open: 'never' }],
    ['junit', { outputFile: 'test-results/junit-results.xml' }]
  ],
  use: {
    baseURL: cfg.baseURL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    extraHTTPHeaders: {
      ...(cfg.apiToken ? { Authorization: `Bearer ${cfg.apiToken}` } : {}),
      ...cfg.defaultHeaders
    }
  },
  projects: [
    {
      name: 'Chromium',
      use: { ...devices['Desktop Chrome'] }
    },
    {
      name: 'Firefox',
      use: { ...devices['Desktop Firefox'] }
    },
    {
      name: 'WebKit',
      use: { ...devices['Desktop Safari'] }
    }
  ],
  // Respect baseURL for APIRequestContext as well
  // Playwright uses use.baseURL and use.extraHTTPHeaders for request fixture
});