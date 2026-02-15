import { test, expect } from '../../../fixtures/pages';
import { TASKS } from '../../../utils/constants';
import { createTask } from '../../../utils/test-data-factory';

test.describe('Task Creation', () => {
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

  test('TC-001: Add task with all fields (title, High priority, description) @smoke', async ({ tasksPage }) => {
    const task = createTask({ priority: 'High' });
    createdTasks.push(task.title);

    await tasksPage.addTask(task.title, task.priority, task.description);

    await tasksPage.expectTaskVisible(task.title);
    await tasksPage.expectTaskPriority(task.title, task.priority);
    await tasksPage.expectTitleInputEmpty();
    await tasksPage.expectDescriptionInputEmpty();
  });

  test('TC-002: Add task with only required fields (just title) @smoke', async ({ tasksPage }) => {
    const task = createTask();
    createdTasks.push(task.title);

    await tasksPage.addTask(task.title);

    await tasksPage.expectTaskVisible(task.title);
    await tasksPage.expectTaskPriority(task.title, TASKS.PRIORITIES.MEDIUM);
    await tasksPage.expectTitleInputEmpty();
  });

  test('TC-003: Add multiple tasks (3 tasks with different priorities)', async ({ tasksPage }) => {
    const task1 = createTask({ priority: 'High' });
    const task2 = createTask({ priority: 'Medium' });
    const task3 = createTask({ priority: 'Low' });
    createdTasks.push(task1.title, task2.title, task3.title);

    await tasksPage.addTask(task1.title, task1.priority, task1.description);
    await tasksPage.addTask(task2.title, task2.priority, task2.description);
    await tasksPage.addTask(task3.title, task3.priority, task3.description);

    await tasksPage.expectTaskVisible(task1.title);
    await tasksPage.expectTaskVisible(task2.title);
    await tasksPage.expectTaskVisible(task3.title);
  });

  test('TC-004: Add task with empty title (negative)', async ({ tasksPage }) => {
    const description = 'Description without title';
    await tasksPage.titleInput.fill('');
    await tasksPage.priorityDropdown.selectOption(TASKS.PRIORITIES.HIGH.toLowerCase());
    await tasksPage.descriptionInput.fill(description);
    await tasksPage.addTaskButton.click();

    // Form should not clear — submission was blocked by validation
    await expect(tasksPage.descriptionInput).toHaveValue(description);
  });
});
