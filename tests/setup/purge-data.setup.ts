import { test as setup } from '@playwright/test';
import { BASE_URL } from '../../utils/constants';

/**
 * Global data purge — runs once before all e2e tests.
 * Uses the REST API to delete all tasks and contacts for a fast, reliable clean slate.
 */
setup('purge all test data', async ({ request }) => {
  // Purge all tasks
  const tasksResponse = await request.get(`${BASE_URL}/api/tasks`);
  const tasks = await tasksResponse.json();
  for (const task of tasks) {
    await request.delete(`${BASE_URL}/api/tasks/${task.id}`);
  }

  // Purge all contacts
  const contactsResponse = await request.get(`${BASE_URL}/api/contacts`);
  const contacts = await contactsResponse.json();
  for (const contact of contacts) {
    await request.delete(`${BASE_URL}/api/contacts/${contact.id}`);
  }
});
