import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ExamplePage } from '../pages/ExamplePage';

// TODO: Import your page objects here as you create them
// import { HomePage } from '../pages/HomePage';
// import { DashboardPage } from '../pages/DashboardPage';

/**
 * Register page objects as fixtures for dependency injection.
 * Tests destructure these from the test function args.
 */
type PageFixtures = {
  loginPage: LoginPage;
  examplePage: ExamplePage;
  // TODO: Add your page objects here
  // homePage: HomePage;
  // dashboardPage: DashboardPage;
};

export const test = base.extend<PageFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  examplePage: async ({ page }, use) => {
    await use(new ExamplePage(page));
  },

  // TODO: Register your page objects here
  // homePage: async ({ page }, use) => {
  //   await use(new HomePage(page));
  // },
});

export { expect } from '@playwright/test';
