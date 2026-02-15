import { test, expect } from '../../../fixtures/pages';
import { createContact, createSearchKey } from '../../../utils/test-data-factory';

test.describe('Contact Search', () => {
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

  test('TC-035 @smoke: Search contacts by name', async ({ contactsPage }) => {
    const key = createSearchKey('Alpha');
    const contact1 = createContact({ name: `${key} One` });
    const contact2 = createContact({ name: `Beta${Date.now()} Two` });
    const contact3 = createContact({ name: `${key} Three` });
    createdContacts.push(contact1.name, contact2.name, contact3.name);

    await contactsPage.addContact(contact1.name, contact1.email, contact1.phone, contact1.company);
    await contactsPage.addContact(contact2.name, contact2.email, contact2.phone, contact2.company);
    await contactsPage.addContact(contact3.name, contact3.email);

    await contactsPage.searchContacts(key);

    await contactsPage.expectContactVisible(contact1.name);
    await contactsPage.expectContactVisible(contact3.name);
    await contactsPage.expectContactNotVisible(contact2.name);
  });

  test('TC-036: Search contacts by email', async ({ contactsPage }) => {
    const emailDomain = createSearchKey('dom');
    const contact1 = createContact({ email: `alice@${emailDomain}.com` });
    const contact2 = createContact();
    createdContacts.push(contact1.name, contact2.name);

    await contactsPage.addContact(contact1.name, contact1.email, contact1.phone, contact1.company);
    await contactsPage.addContact(contact2.name, contact2.email, contact2.phone, contact2.company);

    await contactsPage.searchContacts(emailDomain);

    await contactsPage.expectContactVisible(contact1.name);
    await contactsPage.expectContactNotVisible(contact2.name);
  });

  test('TC-039: Search with no results', async ({ contactsPage }) => {
    const contact1 = createContact();
    const contact2 = createContact();
    createdContacts.push(contact1.name, contact2.name);

    await contactsPage.addContact(contact1.name, contact1.email);
    await contactsPage.addContact(contact2.name, contact2.email);

    await contactsPage.searchContacts(createSearchKey('zzz'));

    await contactsPage.expectContactNotVisible(contact1.name);
    await contactsPage.expectContactNotVisible(contact2.name);
  });

  test('TC-088: Search is case-insensitive', async ({ contactsPage }) => {
    const key = createSearchKey('CaseTest');
    const contact = createContact({ name: `${key} Person` });
    createdContacts.push(contact.name);

    await contactsPage.addContact(contact.name, contact.email);

    await test.step('Search with uppercase key', async () => {
      await contactsPage.searchContacts(key.toUpperCase());
      await contactsPage.expectContactVisible(contact.name);
    });

    await test.step('Search with lowercase key', async () => {
      await contactsPage.clearSearch();
      await contactsPage.searchContacts(key.toLowerCase());
      await contactsPage.expectContactVisible(contact.name);
    });
  });

  test('TC-040: Clear search', async ({ contactsPage }) => {
    const key = createSearchKey('Find');
    const contact1 = createContact({ name: `${key} Alice` });
    const contact2 = createContact({ name: `Hidden${Date.now()} Bob` });
    const contact3 = createContact({ name: `${key} Charlie` });
    createdContacts.push(contact1.name, contact2.name, contact3.name);

    await contactsPage.addContact(contact1.name, contact1.email, contact1.phone, contact1.company);
    await contactsPage.addContact(contact2.name, contact2.email, contact2.phone, contact2.company);
    await contactsPage.addContact(contact3.name, contact3.email);

    await contactsPage.searchContacts(key);
    await contactsPage.expectContactVisible(contact1.name);
    await contactsPage.expectContactNotVisible(contact2.name);

    await contactsPage.clearSearch();

    await contactsPage.expectContactVisible(contact1.name);
    await contactsPage.expectContactVisible(contact2.name);
    await contactsPage.expectContactVisible(contact3.name);
  });
});
