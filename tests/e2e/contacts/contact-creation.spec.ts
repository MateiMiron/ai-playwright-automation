import { test } from '../../../fixtures/pages';
import { createContact } from '../../../utils/test-data-factory';

test.describe('Contact Creation', () => {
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

  test('TC-025 @smoke: Add contact with all fields', async ({ contactsPage }) => {
    const contact = createContact();
    createdContacts.push(contact.name);

    await contactsPage.clickAddContact();
    await contactsPage.expectFormVisible();

    await contactsPage.fillContactForm(contact.name, contact.email, contact.phone, contact.company);
    await contactsPage.submitContactForm();

    await contactsPage.expectContactInTable(contact.name, contact.email, contact.phone, contact.company);
    await contactsPage.expectFormHidden();
  });

  test('TC-026 @smoke: Add contact with only required fields', async ({ contactsPage }) => {
    const contact = createContact();
    createdContacts.push(contact.name);

    await contactsPage.addContact(contact.name, contact.email);

    await contactsPage.expectContactVisible(contact.name);
    await contactsPage.expectContactInTable(contact.name, contact.email);
  });

  test('TC-027: Add multiple contacts', async ({ contactsPage }) => {
    const contact1 = createContact();
    const contact2 = createContact();
    const contact3 = createContact();
    createdContacts.push(contact1.name, contact2.name, contact3.name);

    await contactsPage.addContact(contact1.name, contact1.email, contact1.phone, contact1.company);
    await contactsPage.addContact(contact2.name, contact2.email, contact2.phone, contact2.company);
    await contactsPage.addContact(contact3.name, contact3.email);

    await contactsPage.expectContactVisible(contact1.name);
    await contactsPage.expectContactVisible(contact2.name);
    await contactsPage.expectContactVisible(contact3.name);
  });

  test('TC-028: Cancel adding contact', async ({ contactsPage }) => {
    const contact = createContact();
    // Not pushing to createdContacts — this contact should never be created

    await contactsPage.clickAddContact();
    await contactsPage.fillContactForm(contact.name, contact.email, contact.phone, contact.company);

    await contactsPage.cancelContactForm();

    await contactsPage.expectFormHidden();
    await contactsPage.expectContactNotVisible(contact.name);
  });

  test('TC-029: Add contact with missing required fields (negative)', async ({ contactsPage }) => {
    const contact = createContact();

    await contactsPage.clickAddContact();
    await contactsPage.expectFormVisible();

    // Scenario A: Missing Name
    await contactsPage.fillContactForm('', contact.email);
    await contactsPage.submitContactForm();
    await contactsPage.expectFormVisible();

    // Scenario B: Missing Email
    await contactsPage.fillContactForm(contact.name, '');
    await contactsPage.submitContactForm();
    await contactsPage.expectFormVisible();

    // Scenario C: Missing both
    await contactsPage.fillContactForm('', '');
    await contactsPage.submitContactForm();
    await contactsPage.expectFormVisible();
  });
});
