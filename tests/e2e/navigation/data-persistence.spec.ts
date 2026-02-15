import { test, expect } from '../../../fixtures/pages';
import { createTask } from '../../../utils/test-data-factory';
import { createContact } from '../../../utils/test-data-factory';

test.describe('Data Persistence', () => {
  test.describe('Tasks', () => {
    const createdTasks: string[] = [];

    test.afterEach(async ({ tasksPage }) => {
      for (const title of createdTasks) {
        try { await tasksPage.deleteTask(title); } catch { /* already gone */ }
      }
      createdTasks.length = 0;
    });

    test('TC-082: Tasks persist after page reload', async ({ tasksPage }) => {
      await tasksPage.goto();
      const task = createTask({ priority: 'High' });
      createdTasks.push(task.title);

      await tasksPage.addTask(task.title, task.priority, task.description);
      const counterBefore = await tasksPage.taskCounter.textContent();

      await tasksPage.page.reload();

      await tasksPage.expectTaskVisible(task.title);
      await tasksPage.expectTaskPriority(task.title, task.priority);
      await expect(tasksPage.taskCounter).toHaveText(counterBefore!);
    });

    test('TC-084: Completed task state persists after reload', async ({ tasksPage }) => {
      await tasksPage.goto();
      const task = createTask();
      createdTasks.push(task.title);

      await tasksPage.addTask(task.title);
      await tasksPage.toggleTaskComplete(task.title);
      await tasksPage.expectTaskCompleted(task.title);
      const counterBefore = await tasksPage.taskCounter.textContent();

      await tasksPage.page.reload();

      await tasksPage.expectTaskCompleted(task.title);
      await expect(tasksPage.taskCounter).toHaveText(counterBefore!);
    });
  });

  test.describe('Contacts', () => {
    const createdContacts: string[] = [];

    test.afterEach(async ({ contactsPage }) => {
      await contactsPage.goto();
      for (const name of createdContacts) {
        try { await contactsPage.deleteContact(name); } catch { /* already gone */ }
      }
      createdContacts.length = 0;
    });

    test('TC-083: Contacts persist after page reload', async ({ contactsPage, navigationComponent }) => {
      await contactsPage.goto();
      const contact = createContact();
      createdContacts.push(contact.name);

      await contactsPage.addContact(contact.name, contact.email, contact.phone, contact.company);

      await contactsPage.page.reload();
      // After reload, app lands on Tasks — navigate back to Contacts
      await navigationComponent.navigateToContacts();

      await contactsPage.expectContactVisible(contact.name);
      await contactsPage.expectContactInTable(contact.name, contact.email, contact.phone, contact.company);
    });
  });
});
