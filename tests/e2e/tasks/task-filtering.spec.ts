import { test } from '../../../fixtures/pages';
import { createTask } from '../../../utils/test-data-factory';

test.describe('Task Filtering', () => {
  let task1: ReturnType<typeof createTask>;
  let task2: ReturnType<typeof createTask>;
  let task3: ReturnType<typeof createTask>;
  let createdTasks: string[];

  test.beforeEach(async ({ tasksPage }) => {
    await tasksPage.goto();

    task1 = createTask({ priority: 'High' });
    task2 = createTask({ priority: 'Medium' });
    task3 = createTask({ priority: 'Low' });
    createdTasks = [task1.title, task2.title, task3.title];

    await tasksPage.addTask(task1.title, task1.priority, task1.description);
    await tasksPage.addTask(task2.title, task2.priority, task2.description);
    await tasksPage.addTask(task3.title, task3.priority, task3.description);

    // Complete one task
    await tasksPage.toggleTaskComplete(task3.title);
  });

  test.afterEach(async ({ tasksPage }) => {
    if (process.env.KEEP_DATA) return;
    await tasksPage.filterAll();
    for (const title of createdTasks) {
      try { await tasksPage.deleteTask(title); } catch { /* already gone */ }
    }
  });

  test('TC-010: Filter All - all tasks visible @smoke', async ({ tasksPage }) => {
    await tasksPage.filterAll();

    await tasksPage.expectTaskVisible(task1.title);
    await tasksPage.expectTaskVisible(task2.title);
    await tasksPage.expectTaskVisible(task3.title);
  });

  test('TC-011: Filter Active - only active tasks @smoke', async ({ tasksPage }) => {
    await tasksPage.filterActive();

    await tasksPage.expectTaskVisible(task1.title);
    await tasksPage.expectTaskVisible(task2.title);
    await tasksPage.expectTaskNotVisible(task3.title);
  });

  test('TC-012: Filter Completed - only completed tasks', async ({ tasksPage }) => {
    await tasksPage.filterCompleted();

    await tasksPage.expectTaskNotVisible(task1.title);
    await tasksPage.expectTaskNotVisible(task2.title);
    await tasksPage.expectTaskVisible(task3.title);
  });

  test('TC-013: Filter views show correct tasks after completion', async ({ tasksPage }) => {
    await tasksPage.filterCompleted();
    await tasksPage.expectTaskVisible(task3.title);
    await tasksPage.expectTaskNotVisible(task1.title);
    await tasksPage.expectTaskNotVisible(task2.title);

    await tasksPage.filterActive();
    await tasksPage.expectTaskVisible(task1.title);
    await tasksPage.expectTaskVisible(task2.title);
    await tasksPage.expectTaskNotVisible(task3.title);

    await tasksPage.filterAll();
    await tasksPage.expectTaskVisible(task1.title);
    await tasksPage.expectTaskVisible(task2.title);
    await tasksPage.expectTaskVisible(task3.title);
  });
});
