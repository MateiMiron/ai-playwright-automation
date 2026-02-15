import { test } from '../../../fixtures/pages';
import { createTask } from '../../../utils/test-data-factory';

test.describe('Task Deletion', () => {
  const createdTasks: string[] = [];

  test.beforeEach(async ({ tasksPage }) => {
    await tasksPage.goto();
  });

  test.afterEach(async ({ tasksPage }) => {
    if (process.env.KEEP_DATA) return;
    for (const title of createdTasks) {
      if (await tasksPage.taskItem(title).isVisible()) {
        try { await tasksPage.deleteTask(title); } catch { /* already gone */ }
      }
    }
    createdTasks.length = 0;
  });

  test('TC-021: Delete a task', async ({ tasksPage }) => {
    const task = createTask({ priority: 'High' });
    createdTasks.push(task.title);

    await tasksPage.addTask(task.title, task.priority, task.description);
    await tasksPage.expectTaskVisible(task.title);

    await tasksPage.deleteTask(task.title);

    await tasksPage.expectTaskNotVisible(task.title);
  });

  test('TC-022: Delete completed task', async ({ tasksPage }) => {
    const task = createTask({ priority: 'Medium' });
    createdTasks.push(task.title);

    await tasksPage.addTask(task.title, task.priority, task.description);
    await tasksPage.toggleTaskComplete(task.title);
    await tasksPage.expectTaskCompleted(task.title);

    await tasksPage.deleteTask(task.title);

    await tasksPage.expectTaskNotVisible(task.title);
  });

  test('TC-024: Delete multiple tasks sequentially', async ({ tasksPage }) => {
    const task1 = createTask({ priority: 'High' });
    const task2 = createTask({ priority: 'Medium' });
    const task3 = createTask({ priority: 'Low' });
    createdTasks.push(task1.title, task2.title, task3.title);

    await tasksPage.addTask(task1.title, task1.priority, task1.description);
    await tasksPage.addTask(task2.title, task2.priority, task2.description);
    await tasksPage.addTask(task3.title, task3.priority, task3.description);

    await tasksPage.deleteTask(task1.title);
    await tasksPage.deleteTask(task2.title);
    await tasksPage.deleteTask(task3.title);

    await tasksPage.expectTaskNotVisible(task1.title);
    await tasksPage.expectTaskNotVisible(task2.title);
    await tasksPage.expectTaskNotVisible(task3.title);
  });
});
