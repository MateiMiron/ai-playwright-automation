import { test as setup } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { USERS } from '../../utils/constants';

const authFile = '.auth/user.json';

/**
 * Authentication setup — runs once before all e2e tests.
 * Logs in and saves session state so tests start authenticated.
 *
 * TODO: Adapt the login flow and wait condition for your app.
 */
setup('authenticate as standard user', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(USERS.STANDARD.username, USERS.STANDARD.password);

  // TODO: Wait for your app's post-login page to confirm login succeeded
  // await page.waitForURL('**/dashboard');

  // Save signed-in state (cookies + localStorage)
  await page.context().storageState({ path: authFile });
});
