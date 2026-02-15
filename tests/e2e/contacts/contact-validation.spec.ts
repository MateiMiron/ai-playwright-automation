import { test, expect } from '../../../fixtures/pages';
import { createContact } from '../../../utils/test-data-factory';

test.describe('Contact Validation', () => {
  test.beforeEach(async ({ contactsPage }) => {
    await contactsPage.goto();
  });

  test.afterEach(async ({ contactsPage }) => {
    if (process.env.KEEP_DATA) return;
    await contactsPage.deleteAllVisibleContacts();
  });

  test('TC-030: Reject invalid email format', async ({ contactsPage }) => {
    await contactsPage.clickAddContact();
    await contactsPage.fillContactForm('Test User', 'not-an-email');
    await contactsPage.submitContactForm();

    // Error message should appear and form should stay open
    await contactsPage.expectValidationError('Invalid email format');
    await contactsPage.expectFormVisible();
  });

  test('TC-031: Allow duplicate contact names', async ({ contactsPage }) => {
    const contact = createContact();

    // Add first, read counter (page is stable after addContact completes)
    await contactsPage.addContact(contact.name, contact.email, contact.phone, contact.company);
    const counterText = await contactsPage.contactCounter.textContent();
    const afterFirst = parseInt(counterText!);

    await contactsPage.addContact(contact.name, `other-${contact.email}`);
    await contactsPage.expectContactCounterToBe(afterFirst + 1);
  });

  test('TC-032: Form clears after successful submission', async ({ contactsPage }) => {
    const contact = createContact();
    await contactsPage.addContact(contact.name, contact.email, contact.phone, contact.company);

    // Form should be hidden after adding
    await contactsPage.expectFormHidden();

    // Re-open form and verify fields are empty
    await contactsPage.clickAddContact();
    await contactsPage.expectFormFieldsCleared();
  });

  test('TC-033: Contact counter updates correctly after add and delete', async ({ contactsPage }) => {
    const contact1 = createContact();
    const contact2 = createContact();

    await contactsPage.addContact(contact1.name, contact1.email);
    await contactsPage.expectContactVisible(contact1.name);
    await contactsPage.addContact(contact2.name, contact2.email);
    await contactsPage.expectContactVisible(contact2.name);

    // Read counter after both adds are confirmed visible (stable baseline)
    const counterText = await contactsPage.contactCounter.textContent();
    const afterBothAdds = parseInt(counterText!);

    await contactsPage.deleteContact(contact1.name);
    await contactsPage.expectContactCounterToBe(afterBothAdds - 1);

    await contactsPage.deleteContact(contact2.name);
    await contactsPage.expectContactCounterToBe(afterBothAdds - 2);
  });

  test('TC-086: Validation error disappears after correcting input', async ({ contactsPage }) => {
    const contact = createContact();

    await test.step('Submit invalid email and verify error appears', async () => {
      await contactsPage.clickAddContact();
      await contactsPage.fillContactForm(contact.name, 'not-an-email');
      await contactsPage.submitContactForm();
      await contactsPage.expectValidationError('Invalid email format');
    });

    await test.step('Fix the email and resubmit', async () => {
      await contactsPage.emailInput.clear();
      await contactsPage.emailInput.fill(contact.email);
      await contactsPage.submitContactForm();
    });

    await test.step('Verify error is gone and contact was added', async () => {
      await contactsPage.expectNoValidationError('Invalid email format');
      await contactsPage.expectContactVisible(contact.name);
    });
  });

  test('TC-034: Edit contact form pre-fills with existing data', async ({ contactsPage }) => {
    const contact = createContact();
    await contactsPage.addContact(contact.name, contact.email, contact.phone, contact.company);

    await contactsPage.editContact(contact.name);

    await expect(contactsPage.nameInput).toHaveValue(contact.name);
    await expect(contactsPage.emailInput).toHaveValue(contact.email);
    await expect(contactsPage.phoneInput).toHaveValue(contact.phone);
    await expect(contactsPage.companyInput).toHaveValue(contact.company);
  });
});
