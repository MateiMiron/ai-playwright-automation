import { test } from '../../../fixtures/pages';
import { createTask } from '../../../utils/test-data-factory';

test.describe('Task Completion', () => {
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

  test('TC-007: Complete a task @smoke', async ({ tasksPage }) => {
    const task = createTask({ priority: 'High' });
    createdTasks.push(task.title);

    await tasksPage.addTask(task.title, task.priority, task.description);
    await tasksPage.toggleTaskComplete(task.title);

    await tasksPage.expectTaskCompleted(task.title);
  });

  test('TC-008: Uncomplete a completed task', async ({ tasksPage }) => {
    const task = createTask({ priority: 'Medium' });
    createdTasks.push(task.title);

    await tasksPage.addTask(task.title, task.priority, task.description);
    await tasksPage.toggleTaskComplete(task.title);
    await tasksPage.expectTaskCompleted(task.title);

    await tasksPage.toggleTaskComplete(task.title);

    await tasksPage.expectTaskNotCompleted(task.title);
  });

  test('TC-009: Complete multiple tasks', async ({ tasksPage }) => {
    const task1 = createTask({ priority: 'High' });
    const task2 = createTask({ priority: 'Medium' });
    const task3 = createTask({ priority: 'Low' });
    createdTasks.push(task1.title, task2.title, task3.title);

    await tasksPage.addTask(task1.title, task1.priority, task1.description);
    await tasksPage.addTask(task2.title, task2.priority, task2.description);
    await tasksPage.addTask(task3.title, task3.priority, task3.description);

    await tasksPage.toggleTaskComplete(task1.title);
    await tasksPage.expectTaskCompleted(task1.title);

    await tasksPage.toggleTaskComplete(task2.title);
    await tasksPage.expectTaskCompleted(task2.title);

    await tasksPage.toggleTaskComplete(task3.title);
    await tasksPage.expectTaskCompleted(task3.title);
  });
});
