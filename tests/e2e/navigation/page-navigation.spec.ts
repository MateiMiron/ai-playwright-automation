import { test, expect } from '../../../fixtures/pages';
import { BASE_URL } from '../../../utils/constants';
import { createTask } from '../../../utils/test-data-factory';

test.describe('Page Navigation', () => {
  const createdTasks: string[] = [];

  test.beforeEach(async ({ tasksPage }) => {
    await tasksPage.goto();
  });

  test.afterEach(async ({ tasksPage }) => {
    if (process.env.KEEP_DATA) return;
    for (const title of createdTasks) {
      try { await tasksPage.deleteTask(title); } catch { /* already gone */ }
    }
    createdTasks.length = 0;
  });

  test('TC-077 @smoke: Navigate between all pages and verify each page loads with active nav state', async ({
    tasksPage,
    contactsPage,
    productsPage,
    navigationComponent,
    page,
  }) => {
    await tasksPage.expectToBeVisible();
    await expect(page).toHaveURL(BASE_URL);

    await navigationComponent.navigateToContacts();
    await contactsPage.expectToBeVisible();
    await expect(page).toHaveURL(BASE_URL);
    await navigationComponent.expectContactsActive();

    await navigationComponent.navigateToProducts();
    await productsPage.expectToBeVisible();
    await expect(page).toHaveURL(BASE_URL);
    await navigationComponent.expectProductsActive();

    await navigationComponent.navigateToTasks();
    await tasksPage.expectToBeVisible();
    await expect(page).toHaveURL(BASE_URL);
    await navigationComponent.expectTasksActive();
  });

  test('TC-081 @smoke: State isolation between pages - tasks persist after navigation', async ({
    tasksPage,
    contactsPage,
    navigationComponent,
  }) => {
    const task = createTask({ priority: 'High' });
    createdTasks.push(task.title);

    await tasksPage.addTask(task.title, task.priority, task.description);
    await tasksPage.expectTaskVisible(task.title);

    await navigationComponent.navigateToContacts();
    await contactsPage.expectToBeVisible();

    await navigationComponent.navigateToTasks();
    await tasksPage.expectToBeVisible();

    await tasksPage.expectTaskVisible(task.title);
    await tasksPage.expectTaskPriority(task.title, task.priority);
  });
});
