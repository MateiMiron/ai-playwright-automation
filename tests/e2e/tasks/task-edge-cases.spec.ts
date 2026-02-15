import { test, expect } from '../../../fixtures/pages';
import { createTask } from '../../../utils/test-data-factory';
import { TASKS } from '../../../utils/constants';

test.describe('Task Edge Cases', () => {
  test.beforeEach(async ({ tasksPage }) => {
    await tasksPage.goto();
  });

  test.afterEach(async ({ tasksPage }) => {
    if (process.env.KEEP_DATA) return;
    await tasksPage.deleteAllVisibleTasks();
  });

  test('TC-005: Reject whitespace-only title', async ({ tasksPage }) => {
    await tasksPage.titleInput.fill('   ');
    await tasksPage.addTaskButton.click();

    // Form should NOT have cleared — the whitespace title was rejected
    await expect(tasksPage.titleInput).toHaveValue('   ');
  });

  test('TC-006: Special characters in task title are rendered safely', async ({ tasksPage }) => {
    const specialTitle = createTask({ title: `<b>Bold</b> & "quotes" <script>alert(1)</script>-${Date.now()}` }).title;
    await tasksPage.addTask(specialTitle);

    await tasksPage.expectTaskVisible(specialTitle);
    // Verify no script execution - page title should remain unchanged
    await expect(tasksPage.page).toHaveTitle('QA Workshop App');
  });

  test('TC-014: Form resets to defaults after adding a task', async ({ tasksPage }) => {
    const task = createTask({ priority: 'High' });
    await tasksPage.addTask(task.title, task.priority, task.description);

    await tasksPage.expectTitleInputEmpty();
    await tasksPage.expectDescriptionInputEmpty();
    await tasksPage.expectPriorityDropdownValue('Medium');
  });

  test('TC-020: Task counter tracks active tasks correctly', async ({ tasksPage }) => {
    // Add first task and read counter (page is stable after addTask waits for form clear)
    const task1 = createTask();
    const task2 = createTask();
    await tasksPage.addTask(task1.title);
    const counterText = await tasksPage.taskCounter.textContent();
    const afterFirstAdd = parseInt(counterText!);

    await tasksPage.addTask(task2.title);
    await tasksPage.expectTaskCounterToBe(afterFirstAdd + 1);

    await tasksPage.toggleTaskComplete(task1.title);
    await tasksPage.expectTaskCounterToBe(afterFirstAdd);

    await tasksPage.toggleTaskComplete(task2.title);
    await tasksPage.expectTaskCounterToBe(afterFirstAdd - 1);

    // Uncomplete one - counter should go back up
    await tasksPage.toggleTaskComplete(task1.title);
    await tasksPage.expectTaskCounterToBe(afterFirstAdd);
  });

  test('TC-023: Delete button triggers confirmation dialog', async ({ tasksPage }) => {
    const task = createTask();
    await tasksPage.addTask(task.title);

    // Dismiss the dialog - task should remain
    tasksPage.page.once('dialog', dialog => dialog.dismiss());
    await tasksPage.taskDeleteButton(task.title).click();

    await tasksPage.expectTaskVisible(task.title);
  });

  test('TC-085: Empty state transitions — appears after last task deleted, hides after add', async ({ tasksPage }) => {
    test.skip(!!process.env.KEEP_DATA, 'Requires clean state');

    await test.step('Verify empty state is shown initially', async () => {
      await tasksPage.expectEmptyState(TASKS.EMPTY_STATES.NO_TASKS);
    });

    const task = createTask();

    await test.step('Add a task — empty state should disappear', async () => {
      await tasksPage.addTask(task.title);
      await tasksPage.expectTaskVisible(task.title);
      await tasksPage.expectNoEmptyState(TASKS.EMPTY_STATES.NO_TASKS);
    });

    await test.step('Delete the task — empty state should reappear', async () => {
      await tasksPage.deleteTask(task.title);
      await tasksPage.expectEmptyState(TASKS.EMPTY_STATES.NO_TASKS);
    });
  });
});
