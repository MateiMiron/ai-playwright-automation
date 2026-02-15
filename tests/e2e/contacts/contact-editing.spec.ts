import { test, expect } from '../../../fixtures/pages';
import { createContact } from '../../../utils/test-data-factory';

test.describe('Contact Editing', () => {
  const createdContacts: string[] = [];

  test.beforeEach(async ({ contactsPage }) => {
    await contactsPage.goto();
  });

  test.afterEach(async ({ contactsPage }) => {
    if (process.env.KEEP_DATA) return;
    await contactsPage.clearSearch();
    for (const name of createdContacts) {
      try { await contactsPage.deleteContact(name); } catch { /* already gone */ }
    }
    createdContacts.length = 0;
  });

  test('TC-043 @smoke: Edit contact - update all fields', async ({ contactsPage }) => {
    const original = createContact();
    const updated = createContact();
    createdContacts.push(original.name, updated.name);

    await contactsPage.addContact(original.name, original.email, original.phone, original.company);

    await contactsPage.editContact(original.name);
    await contactsPage.expectFormVisible();

    await contactsPage.updateContact(updated.name, updated.email, updated.phone, updated.company);

    await contactsPage.expectContactInTable(updated.name, updated.email, updated.phone, updated.company);
    await contactsPage.expectFormHidden();
    await contactsPage.expectContactNotVisible(original.name);

    // Original no longer exists, update tracking
    const idx = createdContacts.indexOf(original.name);
    if (idx !== -1) createdContacts.splice(idx, 1);
  });

  test('TC-044: Edit contact - update single field', async ({ contactsPage }) => {
    const original = createContact();
    const updatedEmail = createContact().email;
    createdContacts.push(original.name);

    await contactsPage.addContact(original.name, original.email, original.phone, original.company);

    await contactsPage.editContact(original.name);
    await contactsPage.updateContact(original.name, updatedEmail, original.phone, original.company);

    await contactsPage.expectContactInTable(original.name, updatedEmail, original.phone, original.company);
  });

  test('TC-045: Cancel editing', async ({ contactsPage }) => {
    const original = createContact();
    const different = createContact();
    createdContacts.push(original.name);

    await contactsPage.addContact(original.name, original.email, original.phone, original.company);

    await contactsPage.editContact(original.name);
    await contactsPage.fillContactForm(different.name, different.email, different.phone, different.company);
    await contactsPage.cancelContactForm();

    await contactsPage.expectFormHidden();
    await contactsPage.expectContactInTable(original.name, original.email, original.phone, original.company);
    await contactsPage.expectContactNotVisible(different.name);
  });

  test('TC-090: Edit contact while search is active persists after clearing search', async ({ contactsPage }) => {
    const contact1 = createContact();
    const contact2 = createContact();
    const updatedEmail = createContact().email;
    createdContacts.push(contact1.name, contact2.name);

    await contactsPage.addContact(contact1.name, contact1.email);
    await contactsPage.addContact(contact2.name, contact2.email);

    await test.step('Search to filter to one contact', async () => {
      await contactsPage.searchContacts(contact1.name);
      await contactsPage.expectContactVisible(contact1.name);
      await contactsPage.expectContactNotVisible(contact2.name);
    });

    await test.step('Edit the filtered contact', async () => {
      await contactsPage.editContact(contact1.name);
      await contactsPage.updateContact(contact1.name, updatedEmail);
    });

    await test.step('Clear search and verify both contacts, with edit persisted', async () => {
      await contactsPage.clearSearch();
      await contactsPage.expectContactInTable(contact1.name, updatedEmail);
      await contactsPage.expectContactVisible(contact2.name);
    });
  });
});
