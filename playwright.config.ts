import 'dotenv/config';
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 0 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['list'],
    ['allure-playwright', {
      detail: true,
      outputFolder: 'allure-results',
      suiteTitle: false,
    }],
  ],
  use: {
    baseURL: 'http://localhost:5173',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },

  projects: [
    // Setup — purge stale data before e2e tests
    {
      name: 'setup',
      testDir: './tests/setup',
      testMatch: 'purge-data.setup.ts',
    },

    // E2E tests — depend on setup completing first
    {
      name: 'e2e',
      use: {
        ...devices['Desktop Chrome'],
      },
      testDir: './tests/e2e',
      dependencies: ['setup'],
    },

    // API tests
    {
      name: 'api',
      use: { ...devices['Desktop Chrome'] },
      testDir: './tests/api',
    },
  ],
});
