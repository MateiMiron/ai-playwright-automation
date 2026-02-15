import { test as base } from '@playwright/test';
import { TasksPage } from '../pages/TasksPage';
import { ProductsPage } from '../pages/ProductsPage';
import { NavigationComponent } from '../pages/NavigationComponent';
import { ContactsPage } from '../pages/ContactsPage';
import lockfile from 'proper-lockfile';
import { mkdirSync, writeFileSync } from 'fs';
import path from 'path';

// Lock files for serializing parallel workers that share mutable app state.
// Only active when KEEP_DATA is set (no afterEach cleanup → higher race risk).
const LOCK_DIR = path.join(__dirname, '..', '.locks');
mkdirSync(LOCK_DIR, { recursive: true });

const TASKS_LOCK = path.join(LOCK_DIR, 'tasks');
const CONTACTS_LOCK = path.join(LOCK_DIR, 'contacts');
writeFileSync(TASKS_LOCK, '', { flag: 'a' });
writeFileSync(CONTACTS_LOCK, '', { flag: 'a' });

const lockOpts = { retries: { retries: 60, minTimeout: 200, maxTimeout: 1000 } };

async function withLock<T>(lockFile: string, fn: () => Promise<T>): Promise<T> {
  if (!process.env.KEEP_DATA) return fn();
  const release = await lockfile.lock(lockFile, lockOpts);
  try {
    return await fn();
  } finally {
    await release();
  }
}

type PageFixtures = {
  tasksPage: TasksPage;
  productsPage: ProductsPage;
  navigationComponent: NavigationComponent;
  contactsPage: ContactsPage;
  consoleErrors: string[];
};

export const test = base.extend<PageFixtures>({
  tasksPage: async ({ page }, use) => {
    await withLock(TASKS_LOCK, () => use(new TasksPage(page)));
  },

  productsPage: async ({ page }, use) => {
    await use(new ProductsPage(page));
  },

  navigationComponent: async ({ page }, use) => {
    await use(new NavigationComponent(page));
  },

  contactsPage: async ({ page }, use) => {
    await withLock(CONTACTS_LOCK, () => use(new ContactsPage(page)));
  },

  // Auto-fixture: captures browser console errors for every test.
  // Tests can request { consoleErrors } to inspect or assert on them.
  consoleErrors: [async ({ page }, use) => {
    const errors: string[] = [];
    page.on('console', msg => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });
    await use(errors);
  }, { auto: true }],
});

export { expect } from '@playwright/test';
