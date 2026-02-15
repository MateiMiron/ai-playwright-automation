import { test } from '../../../fixtures/pages';
import { TASKS } from '../../../utils/constants';
import { createTask } from '../../../utils/test-data-factory';

test.describe('Task Editing', () => {
  const createdTasks: string[] = [];
  let originalTask: ReturnType<typeof createTask>;

  test.beforeEach(async ({ tasksPage }) => {
    await tasksPage.goto();
    originalTask = createTask({ priority: 'High' });
    createdTasks.push(originalTask.title);
    await tasksPage.addTask(originalTask.title, originalTask.priority, originalTask.description);
  });

  test.afterEach(async ({ tasksPage }) => {
    if (process.env.KEEP_DATA) return;
    for (const title of createdTasks) {
      try { await tasksPage.deleteTask(title); } catch { /* already gone */ }
    }
    createdTasks.length = 0;
  });

  test('TC-015: Edit task title', async ({ tasksPage }) => {
    const newTitle = createTask().title;
    createdTasks.push(newTitle);

    await tasksPage.editTaskTitle(originalTask.title, newTitle);
    // Old title no longer exists, remove from tracking
    const idx = createdTasks.indexOf(originalTask.title);
    if (idx !== -1) createdTasks.splice(idx, 1);

    await tasksPage.expectTaskNotVisible(originalTask.title);
    await tasksPage.expectTaskVisible(newTitle);
  });

  test('TC-016: Edit task priority', async ({ tasksPage }) => {
    const newPriority = TASKS.PRIORITIES.LOW;

    await tasksPage.editTaskPriority(originalTask.title, newPriority);

    await tasksPage.expectTaskVisible(originalTask.title);
    await tasksPage.expectTaskPriority(originalTask.title, newPriority);
  });

  test('TC-018: Edit task - cancel changes', async ({ tasksPage }) => {
    const cancelledTitle = createTask().title;

    await tasksPage.editTask(originalTask.title);
    await tasksPage.editTitleInput.clear();
    await tasksPage.editTitleInput.fill(cancelledTitle);
    await tasksPage.editPriorityDropdown.selectOption(TASKS.PRIORITIES.LOW.toLowerCase());
    await tasksPage.cancelEditedTask();

    await tasksPage.expectTaskVisible(originalTask.title);
    await tasksPage.expectTaskPriority(originalTask.title, originalTask.priority);
    await tasksPage.expectTaskNotVisible(cancelledTitle);
  });
});
