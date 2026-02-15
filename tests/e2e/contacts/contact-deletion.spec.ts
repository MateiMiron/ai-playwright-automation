import { test } from '../../../fixtures/pages';
import { createContact } from '../../../utils/test-data-factory';

test.describe('Contact Deletion', () => {
  const createdContacts: string[] = [];

  test.beforeEach(async ({ contactsPage }) => {
    await contactsPage.goto();
  });

  test.afterEach(async ({ contactsPage }) => {
    if (process.env.KEEP_DATA) return;
    await contactsPage.clearSearch();
    for (const name of createdContacts) {
      if (await contactsPage.contactRow(name).isVisible()) {
        try { await contactsPage.deleteContact(name); } catch { /* already gone */ }
      }
    }
    createdContacts.length = 0;
  });

  test('TC-050 @smoke: Delete a contact', async ({ contactsPage }) => {
    const contact = createContact();
    createdContacts.push(contact.name);

    await contactsPage.addContact(contact.name, contact.email, contact.phone, contact.company);
    await contactsPage.expectContactVisible(contact.name);

    await contactsPage.deleteContact(contact.name);

    await contactsPage.expectContactNotVisible(contact.name);
  });

  test('TC-051: Delete contact while search is active', async ({ contactsPage }) => {
    const contact1 = createContact();
    const contact2 = createContact();
    const contact3 = createContact();
    createdContacts.push(contact1.name, contact2.name, contact3.name);

    await contactsPage.addContact(contact1.name, contact1.email);
    await contactsPage.addContact(contact2.name, contact2.email);
    await contactsPage.addContact(contact3.name, contact3.email);

    // Search for contact2's unique name
    await contactsPage.searchContacts(contact2.name);
    await contactsPage.expectContactVisible(contact2.name);

    // Delete contact2 from filtered results
    await contactsPage.deleteContact(contact2.name);
    await contactsPage.expectContactNotVisible(contact2.name);

    // Clear search - contact1 and contact3 remain
    await contactsPage.clearSearch();
    await contactsPage.expectContactVisible(contact1.name);
    await contactsPage.expectContactVisible(contact3.name);
    await contactsPage.expectContactNotVisible(contact2.name);
  });

  test('TC-052: Delete all contacts', async ({ contactsPage }) => {
    const contacts = Array.from({ length: 5 }, () => createContact());
    createdContacts.push(...contacts.map(c => c.name));

    for (const c of contacts) {
      await contactsPage.addContact(c.name, c.email, c.phone, c.company);
    }

    for (const c of contacts) {
      await contactsPage.deleteContact(c.name);
    }

    for (const c of contacts) {
      await contactsPage.expectContactNotVisible(c.name);
    }
  });
});
