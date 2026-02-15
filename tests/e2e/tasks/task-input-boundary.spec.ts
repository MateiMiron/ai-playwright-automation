import { test, expect } from '../../../fixtures/pages';
import { createTask } from '../../../utils/test-data-factory';

test.describe('Task Input Boundary', () => {
  test.beforeEach(async ({ tasksPage }) => {
    await tasksPage.goto();
  });

  test.afterEach(async ({ tasksPage }) => {
    if (process.env.KEEP_DATA) return;
    await tasksPage.deleteAllVisibleTasks();
  });

  test('TC-091: Very long task title is accepted and displayed', async ({ tasksPage }) => {
    const suffix = `-${Date.now()}`;
    const longTitle = createTask({ title: 'A'.repeat(500 - suffix.length) + suffix }).title;

    await test.step('Add task with 500-character title', async () => {
      await tasksPage.addTask(longTitle);
    });

    await test.step('Verify the task is visible in the list', async () => {
      await tasksPage.expectTaskVisible(longTitle);
    });
  });

  test('TC-092: Keyboard Enter submits the task form', async ({ tasksPage }) => {
    const task = createTask();

    await test.step('Fill title and press Enter', async () => {
      await tasksPage.titleInput.fill(task.title);
      await tasksPage.titleInput.press('Enter');
    });

    await test.step('Verify task was added and form cleared', async () => {
      await tasksPage.expectTaskVisible(task.title);
      await tasksPage.expectTitleInputEmpty();
    });
  });

  test('TC-093: Rapid sequential task additions all succeed', async ({ tasksPage }) => {
    const tasks = [createTask(), createTask(), createTask()];

    await test.step('Add 3 tasks in quick succession', async () => {
      for (const task of tasks) {
        await tasksPage.addTask(task.title);
      }
    });

    await test.step('Verify all 3 tasks are visible', async () => {
      for (const task of tasks) {
        await tasksPage.expectTaskVisible(task.title);
      }
    });
  });
});
