# QA Workshop App - Comprehensive Test Plan

**Application URL:** http://localhost:5173  
**Date Created:** 2026-02-11  
**Version:** 1.0

---

## 1. Application Overview

The QA Workshop App is a multi-feature web application that provides task management, contact management, and product catalog functionality. It's a single-page application (SPA) with client-side navigation between three main modules.

### Key Features
- **Task Management**: Create, edit, complete, filter, and delete tasks with priority levels
- **Contact Management**: Add, edit, search, and delete contacts with validation
- **Product Catalog**: Browse, search, filter, and sort products by category, stock status, and price

### Technology Stack
- Single-page application (SPA)
- Client-side state management
- No authentication required (public access)

---

## 2. Pages and Components Discovered

### 2.1 Navigation (Global Component)
- **URL:** Present on all pages
- **Elements:**
  - QA Workshop brand/logo
  - Tasks navigation button
  - Contacts navigation button
  - Products navigation button
  - Active state indicator on current page

### 2.2 Tasks Page
- **URL:** http://localhost:5173/ (default)
- **Key Elements:**
  - Page heading: "Tasks"
  - Task counter: "X remaining" (shows active tasks only)
  - Add task form:
    - Title textbox (required)
    - Priority dropdown (Low/Medium/High, default: Medium)
    - Description textarea
    - "Add Task" button
  - Filter buttons: All, Active, Completed
  - Task list:
    - Checkbox (complete/incomplete toggle)
    - Task title and description
    - Priority badge
    - Edit button (inline editing)
    - Delete button
  - Empty states:
    - "No tasks yet. Add one above!" (initial state)
    - "No active tasks." (when filtered to Active)
    - "No completed tasks." (when filtered to Completed)

### 2.3 Contacts Page
- **URL:** http://localhost:5173/ (path: /contacts via client-side routing)
- **Key Elements:**
  - Page heading: "Contacts"
  - "Add Contact" button (toggles form visibility)
  - Search bar: "Search contacts..."
  - Contact counter: "X contact(s)"
  - Add/Edit contact form:
    - Name textbox (required, marked with *)
    - Email textbox (required, marked with *)
    - Phone textbox (optional)
    - Company textbox (optional)
    - "Add Contact" / "Update Contact" button
    - "Cancel" button
  - Contacts table:
    - Columns: Name, Email, Phone, Company, Actions
    - Edit button (opens inline edit form)
    - Delete button
  - Empty state: "No contacts yet. Add one above!"

### 2.4 Products Page
- **URL:** http://localhost:5173/ (path: /products via client-side routing)
- **Key Elements:**
  - Page heading: "Products"
  - Product counter: "X products"
  - Search bar: "Search products..."
  - Category filter dropdown: All Categories, Electronics, Furniture, Office Supplies
  - Stock status filter dropdown: All Stock, In Stock, Out of Stock
  - Sort dropdown: Sort by Name, Price: Low to High, Price: High to Low
  - Product grid:
    - Product cards showing:
      - Product name
      - Stock status badge (In Stock / Out of Stock)
      - Description
      - Price
      - Category badge
  - Pre-populated with 10 products:
    - Desk Lamp ($34.99, Office Supplies, In Stock)
    - Mechanical Keyboard ($89.99, Electronics, In Stock)
    - Monitor Stand ($49.99, Furniture, Out of Stock)
    - Notebook ($12.99, Office Supplies, In Stock)
    - Pen Set ($8.99, Office Supplies, In Stock)
    - Standing Desk Mat ($39.99, Furniture, In Stock)
    - USB-C Hub ($45.99, Electronics, Out of Stock)
    - Webcam HD ($59.99, Electronics, In Stock)
    - Wireless Charger ($19.99, Electronics, In Stock)
    - Wireless Mouse ($29.99, Electronics, In Stock)

---

## 3. Suggested Page Objects

Following the project structure in `pages/{PageName}.ts`:

### 3.1 NavigationComponent.ts
**Purpose:** Shared navigation component used across all pages

**Locators:**
- `brandLogo`
- `tasksButton`
- `contactsButton`
- `productsButton`

**Actions:**
- `async navigateToTasks()`
- `async navigateToContacts()`
- `async navigateToProducts()`

**Assertions:**
- `async expectTasksActive()`
- `async expectContactsActive()`
- `async expectProductsActive()`

### 3.2 TasksPage.ts
**Purpose:** Task management page

**Locators:**
- `pageHeading`
- `taskCounter`
- `titleInput`
- `priorityDropdown`
- `descriptionInput`
- `addTaskButton`
- `allFilterButton`
- `activeFilterButton`
- `completedFilterButton`
- `taskList`
- `emptyStateMessage`
- Task item locators (dynamic):
  - `taskCheckbox(taskTitle: string)`
  - `taskEditButton(taskTitle: string)`
  - `taskDeleteButton(taskTitle: string)`
  - `taskTitle(taskTitle: string)`
  - `taskDescription(taskTitle: string)`
  - `taskPriorityBadge(taskTitle: string)`

**Actions:**
- `async addTask(title: string, priority: 'Low' | 'Medium' | 'High', description?: string)`
- `async toggleTaskComplete(taskTitle: string)`
- `async editTask(oldTitle: string, newTitle: string, newPriority?: string, newDescription?: string)`
- `async deleteTask(taskTitle: string)`
- `async filterAll()`
- `async filterActive()`
- `async filterCompleted()`
- `async saveEditedTask()`
- `async cancelEditedTask()`

**Assertions:**
- `async expectTaskCounterToBe(count: number)`
- `async expectTaskVisible(taskTitle: string)`
- `async expectTaskNotVisible(taskTitle: string)`
- `async expectTaskCompleted(taskTitle: string)`
- `async expectTaskNotCompleted(taskTitle: string)`
- `async expectEmptyState(message: string)`
- `async expectTaskPriority(taskTitle: string, priority: string)`
- `async expectEditFormVisible()`
- `async expectAddFormVisible()`

### 3.3 ContactsPage.ts
**Purpose:** Contact management page

**Locators:**
- `pageHeading`
- `addContactButton`
- `searchInput`
- `contactCounter`
- `nameInput`
- `emailInput`
- `phoneInput`
- `companyInput`
- `submitButton` (Add Contact / Update Contact)
- `cancelButton`
- `contactsTable`
- `emptyStateMessage`
- Contact row locators (dynamic):
  - `contactRow(name: string)`
  - `contactEditButton(name: string)`
  - `contactDeleteButton(name: string)`

**Actions:**
- `async clickAddContact()`
- `async fillContactForm(name: string, email: string, phone?: string, company?: string)`
- `async submitContactForm()`
- `async cancelContactForm()`
- `async searchContacts(query: string)`
- `async editContact(name: string)`
- `async updateContact(name: string, email: string, phone?: string, company?: string)`
- `async deleteContact(name: string)`

**Assertions:**
- `async expectContactCounterToBe(count: number)`
- `async expectContactVisible(name: string)`
- `async expectContactNotVisible(name: string)`
- `async expectFormVisible()`
- `async expectFormHidden()`
- `async expectFormTitle(title: string)` // "New Contact" or "Edit Contact"
- `async expectEmptyState()`
- `async expectContactInTable(name: string, email: string, phone?: string, company?: string)`

### 3.4 ProductsPage.ts
**Purpose:** Product catalog browsing page

**Locators:**
- `pageHeading`
- `productCounter`
- `searchInput`
- `categoryFilter`
- `stockStatusFilter`
- `sortDropdown`
- `productGrid`
- Product card locators (dynamic):
  - `productCard(productName: string)`
  - `productName(productName: string)`
  - `productStockStatus(productName: string)`
  - `productDescription(productName: string)`
  - `productPrice(productName: string)`
  - `productCategory(productName: string)`

**Actions:**
- `async searchProducts(query: string)`
- `async filterByCategory(category: 'All Categories' | 'Electronics' | 'Furniture' | 'Office Supplies')`
- `async filterByStockStatus(status: 'All Stock' | 'In Stock' | 'Out of Stock')`
- `async sortProducts(sortOption: 'Sort by Name' | 'Price: Low to High' | 'Price: High to Low')`
- `async getAllVisibleProducts()`
- `async getProductCount()`

**Assertions:**
- `async expectProductCounterToBe(count: number)`
- `async expectProductVisible(productName: string)`
- `async expectProductNotVisible(productName: string)`
- `async expectProductStockStatus(productName: string, status: 'In Stock' | 'Out of Stock')`
- `async expectProductPrice(productName: string, price: string)`
- `async expectProductCategory(productName: string, category: string)`
- `async expectProductsInOrder(order: string[])` // For sorting validation
- `async expectOnlyCategory(category: string)` // All visible products match category

---

## 4. Constants to Define

In `utils/constants.ts`:

```typescript
export const URLS = {
  BASE_URL: 'http://localhost:5173',
};

export const TASKS = {
  PRIORITIES: {
    LOW: 'Low',
    MEDIUM: 'Medium',
    HIGH: 'High',
  },
  EMPTY_STATES: {
    NO_TASKS: 'No tasks yet. Add one above!',
    NO_ACTIVE: 'No active tasks.',
    NO_COMPLETED: 'No completed tasks.',
  },
};

export const CONTACTS = {
  PLACEHOLDERS: {
    NAME: 'Full name',
    EMAIL: 'email@example.com',
    PHONE: '(555) 123-4567',
    COMPANY: 'Company name',
  },
  EMPTY_STATE: 'No contacts yet. Add one above!',
};

export const PRODUCTS = {
  CATEGORIES: {
    ALL: 'All Categories',
    ELECTRONICS: 'Electronics',
    FURNITURE: 'Furniture',
    OFFICE_SUPPLIES: 'Office Supplies',
  },
  STOCK_STATUS: {
    ALL: 'All Stock',
    IN_STOCK: 'In Stock',
    OUT_OF_STOCK: 'Out of Stock',
  },
  SORT_OPTIONS: {
    BY_NAME: 'Sort by Name',
    PRICE_LOW_TO_HIGH: 'Price: Low to High',
    PRICE_HIGH_TO_LOW: 'Price: High to Low',
  },
};

export const TEST_DATA = {
  TASKS: {
    SAMPLE_TASK_1: {
      title: 'Complete test documentation',
      description: 'Write comprehensive test plan for the QA Workshop application',
      priority: 'High',
    },
    SAMPLE_TASK_2: {
      title: 'Review pull request',
      description: 'Review and approve PR #123',
      priority: 'Medium',
    },
    SAMPLE_TASK_3: {
      title: 'Update dependencies',
      description: '',
      priority: 'Low',
    },
  },
  CONTACTS: {
    SAMPLE_CONTACT_1: {
      name: 'John Doe',
      email: 'john.doe@example.com',
      phone: '(555) 123-4567',
      company: 'Acme Corp',
    },
    SAMPLE_CONTACT_2: {
      name: 'Jane Smith',
      email: 'jane.smith@example.com',
      phone: '(555) 987-6543',
      company: 'Tech Solutions',
    },
    SAMPLE_CONTACT_3: {
      name: 'Bob Johnson',
      email: 'bob@example.com',
      phone: '',
      company: '',
    },
  },
  PRODUCTS: {
    KNOWN_PRODUCTS: [
      { name: 'Desk Lamp', price: '$34.99', category: 'Office Supplies', stock: 'In Stock' },
      { name: 'Mechanical Keyboard', price: '$89.99', category: 'Electronics', stock: 'In Stock' },
      { name: 'Monitor Stand', price: '$49.99', category: 'Furniture', stock: 'Out of Stock' },
      { name: 'Notebook', price: '$12.99', category: 'Office Supplies', stock: 'In Stock' },
      { name: 'Pen Set', price: '$8.99', category: 'Office Supplies', stock: 'In Stock' },
      { name: 'Standing Desk Mat', price: '$39.99', category: 'Furniture', stock: 'In Stock' },
      { name: 'USB-C Hub', price: '$45.99', category: 'Electronics', stock: 'Out of Stock' },
      { name: 'Webcam HD', price: '$59.99', category: 'Electronics', stock: 'In Stock' },
      { name: 'Wireless Charger', price: '$19.99', category: 'Electronics', stock: 'In Stock' },
      { name: 'Wireless Mouse', price: '$29.99', category: 'Electronics', stock: 'In Stock' },
    ],
  },
};

export const VALIDATION = {
  CONTACTS: {
    INVALID_EMAILS: [
      'invalid-email',
      'missing@domain',
      '@example.com',
      'user@',
      'user @example.com',
    ],
    VALID_EMAILS: [
      'test@example.com',
      'user.name@example.co.uk',
      'firstname+lastname@example.com',
    ],
  },
};
```

---

## 5. Test Scenarios by Feature

### Feature: Tasks Management

#### Test File: `tests/e2e/tasks/task-creation.spec.ts`

**Priority: P0 (Critical) @smoke**

##### TC-001: Add task with all fields
1. Navigate to Tasks page
2. Fill in title: "Complete test documentation"
3. Select priority: "High"
4. Fill in description: "Write comprehensive test plan"
5. Click "Add Task" button
6. **Expected:** Task appears in the list with correct details
7. **Expected:** Task counter shows "1 remaining"
8. **Expected:** Form fields are cleared

##### TC-002: Add task with only required fields
1. Navigate to Tasks page
2. Fill in title: "Simple task"
3. Leave priority as default (Medium)
4. Leave description empty
5. Click "Add Task" button
6. **Expected:** Task is created successfully
7. **Expected:** Priority shows "medium"
8. **Expected:** Description is empty or not displayed

##### TC-003: Add multiple tasks
1. Navigate to Tasks page
2. Add task "Task 1" with High priority
3. Add task "Task 2" with Medium priority
4. Add task "Task 3" with Low priority
5. **Expected:** All three tasks appear in the list
6. **Expected:** Task counter shows "3 remaining"
7. **Expected:** Tasks are displayed in creation order

##### TC-004: Add task with empty title (negative)
**Priority: P1**
1. Navigate to Tasks page
2. Leave title field empty
3. Fill in description
4. Click "Add Task" button
5. **Expected:** Task is not created OR validation error shown
6. **Expected:** Task counter remains "0 remaining"

##### TC-005: Add task with special characters
**Priority: P2**
1. Navigate to Tasks page
2. Fill in title: "Task with <script>alert('xss')</script> & special chars: @#$%"
3. Fill in description: "Testing 'quotes' and \"double quotes\""
4. Click "Add Task" button
5. **Expected:** Task is created and displayed correctly
6. **Expected:** Special characters are properly escaped/sanitized
7. **Expected:** No XSS vulnerabilities

##### TC-006: Add task with extremely long text
**Priority: P2**
1. Navigate to Tasks page
2. Fill in title with 500 characters
3. Fill in description with 5000 characters
4. Click "Add Task" button
5. **Expected:** Task is created OR character limit validation is shown
6. **Expected:** UI displays long text appropriately (truncation/ellipsis)

#### Test File: `tests/e2e/tasks/task-completion.spec.ts`

**Priority: P0 (Critical) @smoke**

##### TC-007: Complete a task
1. Navigate to Tasks page
2. Add a new task
3. Click the checkbox to mark task as complete
4. **Expected:** Task is marked as completed (checkbox checked)
5. **Expected:** Task counter shows "0 remaining"
6. **Expected:** Task may have visual indication (strikethrough, opacity, etc.)

##### TC-008: Uncomplete a completed task
1. Navigate to Tasks page
2. Add and complete a task
3. Click the checkbox again to mark as incomplete
4. **Expected:** Task is marked as active
5. **Expected:** Task counter shows "1 remaining"

##### TC-009: Complete multiple tasks
**Priority: P1**
1. Navigate to Tasks page
2. Add 5 tasks
3. Complete 3 out of 5 tasks
4. **Expected:** Task counter shows "2 remaining"
5. **Expected:** All 5 tasks still visible in "All" view

#### Test File: `tests/e2e/tasks/task-filtering.spec.ts`

**Priority: P0 (Critical) @smoke**

##### TC-010: Filter tasks - All view
1. Navigate to Tasks page
2. Add 2 active tasks and complete 1 task
3. Click "All" filter button
4. **Expected:** All 3 tasks are visible
5. **Expected:** "All" button is highlighted/active

##### TC-011: Filter tasks - Active view
1. Navigate to Tasks page
2. Add 2 active tasks and complete 1 task
3. Click "Active" filter button
4. **Expected:** Only 2 active tasks are visible
5. **Expected:** Completed task is not visible
6. **Expected:** "Active" button is highlighted/active

##### TC-012: Filter tasks - Completed view
1. Navigate to Tasks page
2. Add 2 active tasks and complete 1 task
3. Click "Completed" filter button
4. **Expected:** Only 1 completed task is visible
5. **Expected:** Active tasks are not visible
6. **Expected:** "Completed" button is highlighted/active

##### TC-013: Empty state for filtered views
**Priority: P1**
1. Navigate to Tasks page
2. Add 1 task but don't complete it
3. Click "Completed" filter
4. **Expected:** Empty state message shows "No completed tasks."
5. Add and complete 1 task
6. Click "Active" filter
7. **Expected:** Empty state message shows "No active tasks."

##### TC-014: Filter persistence during actions
**Priority: P2**
1. Navigate to Tasks page
2. Add 3 tasks, complete 1
3. Click "Active" filter
4. Complete one of the visible active tasks
5. **Expected:** Task disappears from Active view immediately
6. **Expected:** Filter remains on "Active"

#### Test File: `tests/e2e/tasks/task-editing.spec.ts`

**Priority: P1**

##### TC-015: Edit task title
1. Navigate to Tasks page
2. Add a task with title "Original Title"
3. Click Edit button
4. Change title to "Updated Title"
5. Click Save
6. **Expected:** Task title is updated
7. **Expected:** Edit mode is exited
8. **Expected:** Other task properties remain unchanged

##### TC-016: Edit task priority
1. Navigate to Tasks page
2. Add a task with Medium priority
3. Click Edit button
4. Change priority to High
5. Click Save
6. **Expected:** Task priority badge shows "high"
7. **Expected:** Edit mode is exited

##### TC-017: Edit task description
1. Navigate to Tasks page
2. Add a task with description
3. Click Edit button
4. Change description
5. Click Save
6. **Expected:** Description is updated
7. **Expected:** Edit mode is exited

##### TC-018: Edit task - Cancel changes
1. Navigate to Tasks page
2. Add a task
3. Click Edit button
4. Modify all fields
5. Click Cancel
6. **Expected:** No changes are saved
7. **Expected:** Edit mode is exited
8. **Expected:** Original task data is preserved

##### TC-019: Edit completed task
**Priority: P2**
1. Navigate to Tasks page
2. Add and complete a task
3. Click Edit button
4. Modify the task
5. Click Save
6. **Expected:** Task remains completed
7. **Expected:** Changes are saved

##### TC-020: Edit task to empty title (negative)
**Priority: P2**
1. Navigate to Tasks page
2. Add a task
3. Click Edit button
4. Clear the title field
5. Click Save
6. **Expected:** Validation error OR title is not updated
7. **Expected:** Task retains original title

#### Test File: `tests/e2e/tasks/task-deletion.spec.ts`

**Priority: P1**

##### TC-021: Delete a task
1. Navigate to Tasks page
2. Add a task
3. Click Delete button
4. **Expected:** Task is removed from the list
5. **Expected:** Task counter decrements
6. **Expected:** No confirmation dialog appears OR if dialog appears, confirm deletion

##### TC-022: Delete completed task
1. Navigate to Tasks page
2. Add and complete a task
3. Click Delete button
4. **Expected:** Task is removed
5. **Expected:** Task counter remains "0 remaining"

##### TC-023: Delete task while in filtered view
**Priority: P2**
1. Navigate to Tasks page
2. Add 3 tasks, complete 1
3. Switch to "Completed" filter
4. Delete the completed task
5. **Expected:** Task is removed
6. **Expected:** "No completed tasks." message appears
7. Switch to "All" filter
8. **Expected:** Only 2 tasks remain

##### TC-024: Delete all tasks
**Priority: P2**
1. Navigate to Tasks page
2. Add 5 tasks
3. Delete all 5 tasks one by one
4. **Expected:** Empty state message appears: "No tasks yet. Add one above!"
5. **Expected:** Task counter shows "0 remaining"

---

### Feature: Contacts Management

#### Test File: `tests/e2e/contacts/contact-creation.spec.ts`

**Priority: P0 (Critical) @smoke**

##### TC-025: Add contact with all fields
1. Navigate to Contacts page
2. Click "Add Contact" button
3. Fill in Name: "John Doe"
4. Fill in Email: "john.doe@example.com"
5. Fill in Phone: "(555) 123-4567"
6. Fill in Company: "Acme Corp"
7. Click "Add Contact" button
8. **Expected:** Contact appears in the table with all details
9. **Expected:** Contact counter shows "1 contact"
10. **Expected:** Form is hidden
11. **Expected:** Form fields are cleared

##### TC-026: Add contact with only required fields
1. Navigate to Contacts page
2. Click "Add Contact" button
3. Fill in Name: "Jane Smith"
4. Fill in Email: "jane@example.com"
5. Leave Phone and Company empty
6. Click "Add Contact" button
7. **Expected:** Contact is created successfully
8. **Expected:** Phone and Company columns show empty or "-"

##### TC-027: Add multiple contacts
**Priority: P1**
1. Navigate to Contacts page
2. Add contact "Alice" with alice@example.com
3. Add contact "Bob" with bob@example.com
4. Add contact "Charlie" with charlie@example.com
5. **Expected:** All three contacts appear in the table
6. **Expected:** Contact counter shows "3 contacts"

##### TC-028: Cancel adding contact
1. Navigate to Contacts page
2. Click "Add Contact" button
3. Fill in all fields
4. Click "Cancel" button
5. **Expected:** Form is hidden
6. **Expected:** No contact is created
7. **Expected:** Contact counter remains "0 contacts"

##### TC-029: Add contact with missing required fields (negative)
**Priority: P1**

**Scenario A: Missing Name**
1. Navigate to Contacts page
2. Click "Add Contact" button
3. Leave Name empty
4. Fill in Email
5. Click "Add Contact" button
6. **Expected:** Validation error OR contact not created

**Scenario B: Missing Email**
1. Navigate to Contacts page
2. Click "Add Contact" button
3. Fill in Name
4. Leave Email empty
5. Click "Add Contact" button
6. **Expected:** Validation error OR contact not created

**Scenario C: Missing both**
1. Navigate to Contacts page
2. Click "Add Contact" button
3. Leave all fields empty
4. Click "Add Contact" button
5. **Expected:** Validation errors OR contact not created

##### TC-030: Add contact with invalid email format (negative)
**Priority: P1**
1. Navigate to Contacts page
2. Click "Add Contact" button
3. Fill in Name: "Test User"
4. Fill in Email: "invalid-email" (no @ symbol)
5. Click "Add Contact" button
6. **Expected:** Validation error message
7. **Expected:** Contact not created

**Additional invalid email tests:**
- "user@" (missing domain)
- "@example.com" (missing username)
- "user @example.com" (space in email)
- "user..name@example.com" (double dots)

##### TC-031: Add contact with special characters in name
**Priority: P2**
1. Navigate to Contacts page
2. Click "Add Contact" button
3. Fill in Name: "O'Brien-Smith Jr."
4. Fill in Email: "obrien@example.com"
5. Click "Add Contact" button
6. **Expected:** Contact is created
7. **Expected:** Name displays correctly with apostrophe and hyphen

##### TC-032: Add contact with duplicate email
**Priority: P2**
1. Navigate to Contacts page
2. Add contact "User 1" with "test@example.com"
3. Add contact "User 2" with "test@example.com" (same email)
4. **Expected:** Either both contacts created OR validation prevents duplicate
5. **Note:** Document actual behavior for future reference

##### TC-033: Add contact with extremely long input
**Priority: P2**
1. Navigate to Contacts page
2. Click "Add Contact" button
3. Fill in Name with 200 characters
4. Fill in Email: "verylongemailaddress@verylongdomainname.com"
5. Fill in Company with 200 characters
6. Click "Add Contact" button
7. **Expected:** Contact created OR character limit enforced
8. **Expected:** Table displays long text appropriately

##### TC-034: Form visibility toggle
**Priority: P2**
1. Navigate to Contacts page
2. Click "Add Contact" button
3. **Expected:** Form becomes visible
4. **Expected:** Button changes to "Cancel" OR form overlay appears
5. Click "Cancel"
6. **Expected:** Form is hidden
7. **Expected:** Button returns to "Add Contact"

#### Test File: `tests/e2e/contacts/contact-search.spec.ts`

**Priority: P0 (Critical) @smoke**

##### TC-035: Search contacts by name
1. Navigate to Contacts page
2. Add contacts: "John Doe", "Jane Smith", "John Johnson"
3. Type "john" in search box
4. **Expected:** Only "John Doe" and "John Johnson" are visible
5. **Expected:** "Jane Smith" is not visible
6. **Expected:** Contact counter shows "2 contacts" OR "2 of 3 contacts"

##### TC-036: Search contacts by email
**Priority: P1**
1. Navigate to Contacts page
2. Add contact "Alice" with "alice@acme.com"
3. Add contact "Bob" with "bob@example.com"
4. Type "acme" in search box
5. **Expected:** Only "Alice" is visible

##### TC-037: Search contacts by company
**Priority: P1**
1. Navigate to Contacts page
2. Add contact "User 1" with company "Tech Solutions"
3. Add contact "User 2" with company "Acme Corp"
4. Type "tech" in search box
5. **Expected:** Only "User 1" is visible

##### TC-038: Search contacts by phone
**Priority: P2**
1. Navigate to Contacts page
2. Add contact with phone "(555) 123-4567"
3. Add contact with phone "(555) 987-6543"
4. Type "123" in search box
5. **Expected:** Only first contact is visible

##### TC-039: Search with no results
**Priority: P1**
1. Navigate to Contacts page
2. Add several contacts
3. Type "xyz123nonexistent" in search box
4. **Expected:** No contacts are visible
5. **Expected:** Empty state or "No results found" message
6. **Expected:** Contact counter shows "0 contacts" OR "0 of X contacts"

##### TC-040: Clear search
**Priority: P1**
1. Navigate to Contacts page
2. Add 3 contacts
3. Type "john" in search box (filters to subset)
4. Clear search box
5. **Expected:** All 3 contacts are visible again
6. **Expected:** Contact counter shows "3 contacts"

##### TC-041: Search is case-insensitive
**Priority: P2**
1. Navigate to Contacts page
2. Add contact "John Doe"
3. Type "JOHN" in search box
4. **Expected:** "John Doe" is visible
5. Type "john" in search box
6. **Expected:** "John Doe" is visible

##### TC-042: Real-time search filtering
**Priority: P2**
1. Navigate to Contacts page
2. Add contacts: "Alice", "Bob", "Charlie"
3. Type "a" in search box
4. **Expected:** "Alice" and "Charlie" visible
5. Type "al" (append to search)
6. **Expected:** Only "Alice" visible
7. Backspace to "a"
8. **Expected:** "Alice" and "Charlie" visible again

#### Test File: `tests/e2e/contacts/contact-editing.spec.ts`

**Priority: P1**

##### TC-043: Edit contact - update all fields
1. Navigate to Contacts page
2. Add contact "John Doe" with email "john@old.com"
3. Click Edit button for the contact
4. Update Name to "John Smith"
5. Update Email to "john@new.com"
6. Update Phone to "(555) 999-8888"
7. Update Company to "New Corp"
8. Click "Update Contact" button
9. **Expected:** All fields are updated in the table
10. **Expected:** Edit form is hidden

##### TC-044: Edit contact - update single field
1. Navigate to Contacts page
2. Add contact with all fields populated
3. Click Edit button
4. Only update Email field
5. Click "Update Contact" button
6. **Expected:** Email is updated
7. **Expected:** Other fields remain unchanged

##### TC-045: Edit contact - cancel changes
1. Navigate to Contacts page
2. Add contact "Original Name" with "original@example.com"
3. Click Edit button
4. Change all fields
5. Click "Cancel" button
6. **Expected:** No changes are saved
7. **Expected:** Edit form is hidden
8. **Expected:** Original data is preserved

##### TC-046: Edit contact - clear optional fields
**Priority: P2**
1. Navigate to Contacts page
2. Add contact with all fields including Phone and Company
3. Click Edit button
4. Clear Phone and Company fields
5. Click "Update Contact" button
6. **Expected:** Phone and Company are cleared/empty
7. **Expected:** Name and Email remain

##### TC-047: Edit contact - invalid email (negative)
**Priority: P1**
1. Navigate to Contacts page
2. Add valid contact
3. Click Edit button
4. Change Email to "invalid-email"
5. Click "Update Contact" button
6. **Expected:** Validation error shown
7. **Expected:** Contact not updated with invalid email

##### TC-048: Edit contact - clear required fields (negative)
**Priority: P1**
1. Navigate to Contacts page
2. Add contact
3. Click Edit button
4. Clear Name field
5. Click "Update Contact" button
6. **Expected:** Validation error OR contact not updated

##### TC-049: Edit form pre-population
**Priority: P2**
1. Navigate to Contacts page
2. Add contact "Test" with "test@example.com", "(555) 123-4567", "Test Corp"
3. Click Edit button
4. **Expected:** All fields are pre-filled with current values
5. **Expected:** Form heading shows "Edit Contact"

#### Test File: `tests/e2e/contacts/contact-deletion.spec.ts`

**Priority: P1**

##### TC-050: Delete a contact
1. Navigate to Contacts page
2. Add contact "John Doe"
3. Click Delete button for the contact
4. **Expected:** Contact is removed from table
5. **Expected:** Contact counter decrements to "0 contacts"
6. **Expected:** No confirmation dialog OR if dialog appears, confirm deletion

##### TC-051: Delete contact while search is active
**Priority: P2**
1. Navigate to Contacts page
2. Add contacts: "Alice", "Bob", "Charlie"
3. Search for "Bob"
4. Delete "Bob" from filtered results
5. **Expected:** "Bob" is removed
6. **Expected:** Search shows "No results" or clears to show remaining contacts
7. Clear search
8. **Expected:** Only "Alice" and "Charlie" remain

##### TC-052: Delete all contacts
**Priority: P2**
1. Navigate to Contacts page
2. Add 5 contacts
3. Delete all 5 contacts one by one
4. **Expected:** Empty state message appears: "No contacts yet. Add one above!"
5. **Expected:** Contact counter shows "0 contacts"

---

### Feature: Products Catalog

#### Test File: `tests/e2e/products/product-search.spec.ts`

**Priority: P0 (Critical) @smoke**

##### TC-053: Search products by name
1. Navigate to Products page
2. Type "mouse" in search box
3. **Expected:** Only "Wireless Mouse" is visible
4. **Expected:** Product counter updates accordingly

##### TC-054: Search products - partial match
**Priority: P1**
1. Navigate to Products page
2. Type "wire" in search box
3. **Expected:** "Wireless Mouse" and "Wireless Charger" are visible
4. **Expected:** Other products are hidden

##### TC-055: Search products by description
**Priority: P2**
1. Navigate to Products page
2. Type "usb" in search box
3. **Expected:** "USB-C Hub" is visible
4. **Expected:** "Wireless Mouse" may be visible if description mentions USB

##### TC-056: Search with no results
**Priority: P1**
1. Navigate to Products page
2. Type "xyz123nonexistent" in search box
3. **Expected:** No products are visible
4. **Expected:** Empty state or "No products found" message
5. **Expected:** Product counter shows "0 products"

##### TC-057: Clear search
**Priority: P1**
1. Navigate to Products page
2. Type "keyboard" in search box
3. Clear search box
4. **Expected:** All 10 products are visible
5. **Expected:** Product counter shows "10 products"

##### TC-058: Case-insensitive search
**Priority: P2**
1. Navigate to Products page
2. Type "WEBCAM" in search box
3. **Expected:** "Webcam HD" is visible
4. Type "webcam" in search box
5. **Expected:** "Webcam HD" is visible

#### Test File: `tests/e2e/products/product-filtering.spec.ts`

**Priority: P0 (Critical) @smoke**

##### TC-059: Filter by category - Electronics
1. Navigate to Products page
2. Select "Electronics" from category dropdown
3. **Expected:** Only Electronics products are visible (Keyboard, Mouse, Charger, Webcam, USB-C Hub - 5 products)
4. **Expected:** Product counter shows "5 products" (or actual count)
5. **Expected:** All visible products show "Electronics" category badge

##### TC-060: Filter by category - Furniture
1. Navigate to Products page
2. Select "Furniture" from category dropdown
3. **Expected:** Only Furniture products are visible (Monitor Stand, Standing Desk Mat - 2 products)
4. **Expected:** All visible products show "Furniture" category badge

##### TC-061: Filter by category - Office Supplies
1. Navigate to Products page
2. Select "Office Supplies" from category dropdown
3. **Expected:** Only Office Supplies products are visible (Desk Lamp, Notebook, Pen Set - 3 products)
4. **Expected:** All visible products show "Office Supplies" category badge

##### TC-062: Filter by category - All Categories
**Priority: P1**
1. Navigate to Products page
2. Select "Electronics" from category dropdown
3. Select "All Categories" from category dropdown
4. **Expected:** All 10 products are visible
5. **Expected:** Product counter shows "10 products"

##### TC-063: Filter by stock status - In Stock
1. Navigate to Products page
2. Select "In Stock" from stock status dropdown
3. **Expected:** Only products with "In Stock" badge are visible (8 products)
4. **Expected:** Monitor Stand and USB-C Hub are NOT visible

##### TC-064: Filter by stock status - Out of Stock
1. Navigate to Products page
2. Select "Out of Stock" from stock status dropdown
3. **Expected:** Only "Monitor Stand" and "USB-C Hub" are visible (2 products)
4. **Expected:** Both show "Out of Stock" badge

##### TC-065: Filter by stock status - All Stock
**Priority: P1**
1. Navigate to Products page
2. Select "Out of Stock" from stock status dropdown
3. Select "All Stock" from stock status dropdown
4. **Expected:** All 10 products are visible

##### TC-066: Combine category and stock filters
**Priority: P1**
1. Navigate to Products page
2. Select "Electronics" from category dropdown
3. Select "Out of Stock" from stock status dropdown
4. **Expected:** Only "USB-C Hub" is visible (Electronics + Out of Stock)
5. Select "In Stock" from stock status dropdown
6. **Expected:** Only In Stock Electronics products are visible (4 products: Keyboard, Mouse, Charger, Webcam)

##### TC-067: Combine search and filters
**Priority: P2**
1. Navigate to Products page
2. Type "wireless" in search box
3. Select "Electronics" from category dropdown
4. **Expected:** Only "Wireless Mouse" and "Wireless Charger" are visible
5. Select "All Categories"
6. **Expected:** Still only wireless products visible (search persists)

##### TC-068: Filter with no results
**Priority: P2**
1. Navigate to Products page
2. Select "Office Supplies" from category dropdown
3. Select "Out of Stock" from stock status dropdown
4. **Expected:** No products are visible (no Office Supplies are out of stock)
5. **Expected:** Empty state or "No products found" message

#### Test File: `tests/e2e/products/product-sorting.spec.ts`

**Priority: P1**

##### TC-069: Sort by name (alphabetical)
1. Navigate to Products page
2. Verify default sort is "Sort by Name"
3. **Expected:** Products are in alphabetical order:
   - Desk Lamp
   - Mechanical Keyboard
   - Monitor Stand
   - Notebook
   - Pen Set
   - Standing Desk Mat
   - USB-C Hub
   - Webcam HD
   - Wireless Charger
   - Wireless Mouse

##### TC-070: Sort by price - Low to High
1. Navigate to Products page
2. Select "Price: Low to High" from sort dropdown
3. **Expected:** Products are ordered by ascending price:
   - Pen Set ($8.99)
   - Notebook ($12.99)
   - Wireless Charger ($19.99)
   - Wireless Mouse ($29.99)
   - Desk Lamp ($34.99)
   - Standing Desk Mat ($39.99)
   - USB-C Hub ($45.99)
   - Monitor Stand ($49.99)
   - Webcam HD ($59.99)
   - Mechanical Keyboard ($89.99)

##### TC-071: Sort by price - High to Low
1. Navigate to Products page
2. Select "Price: High to Low" from sort dropdown
3. **Expected:** Products are ordered by descending price:
   - Mechanical Keyboard ($89.99)
   - Webcam HD ($59.99)
   - Monitor Stand ($49.99)
   - USB-C Hub ($45.99)
   - Standing Desk Mat ($39.99)
   - Desk Lamp ($34.99)
   - Wireless Mouse ($29.99)
   - Wireless Charger ($19.99)
   - Notebook ($12.99)
   - Pen Set ($8.99)

##### TC-072: Sort persists with filters
**Priority: P2**
1. Navigate to Products page
2. Select "Price: Low to High"
3. Select "Electronics" from category dropdown
4. **Expected:** Electronics products are sorted by price low to high
5. **Expected:** Sort order persists when filters change

##### TC-073: Sort after search
**Priority: P2**
1. Navigate to Products page
2. Type "desk" in search box
3. Select "Price: High to Low"
4. **Expected:** "Monitor Stand" ($49.99) appears before "Desk Lamp" ($34.99)

#### Test File: `tests/e2e/products/product-display.spec.ts`

**Priority: P2**

##### TC-074: Verify all product cards display correctly
1. Navigate to Products page
2. For each of the 10 products, verify:
   - Product name is visible
   - Price is displayed correctly
   - Category badge is shown
   - Stock status badge is shown
   - Description is visible
3. **Expected:** All products display complete information

##### TC-075: Verify stock status badge styling
1. Navigate to Products page
2. Find an "In Stock" product
3. **Expected:** "In Stock" badge has appropriate styling (color: green/success)
4. Find an "Out of Stock" product
5. **Expected:** "Out of Stock" badge has appropriate styling (color: red/error)

##### TC-076: Product counter accuracy
**Priority: P1**
1. Navigate to Products page
2. **Expected:** Counter shows "10 products"
3. Apply filter to reduce visible products
4. **Expected:** Counter updates to match visible product count
5. Clear all filters
6. **Expected:** Counter returns to "10 products"

---

### Feature: Navigation and Cross-Module

#### Test File: `tests/e2e/navigation/page-navigation.spec.ts`

**Priority: P0 (Critical) @smoke**

##### TC-077: Navigate between all pages
1. Navigate to Tasks page (default)
2. **Expected:** Tasks page is displayed
3. **Expected:** "Tasks" button is highlighted/active
4. Click "Contacts" button
5. **Expected:** Contacts page is displayed
6. **Expected:** "Contacts" button is highlighted/active
7. Click "Products" button
8. **Expected:** Products page is displayed
9. **Expected:** "Products" button is highlighted/active
10. Click "Tasks" button
11. **Expected:** Tasks page is displayed

##### TC-078: URL changes during navigation
**Priority: P2**
1. Navigate to Tasks page
2. **Expected:** URL is http://localhost:5173/ or /tasks
3. Click Contacts
4. **Expected:** URL updates (possibly to /contacts)
5. Click Products
6. **Expected:** URL updates (possibly to /products)
7. **Note:** Document actual URL structure

##### TC-079: Browser back/forward navigation
**Priority: P2**
1. Navigate to Tasks page
2. Click Contacts
3. Click Products
4. Click browser back button
5. **Expected:** Contacts page is displayed
6. Click browser back button
7. **Expected:** Tasks page is displayed
8. Click browser forward button
9. **Expected:** Contacts page is displayed

##### TC-080: Direct URL access
**Priority: P2**
1. Open browser to http://localhost:5173/
2. **Expected:** Tasks page loads (default)
3. Navigate to http://localhost:5173/contacts (if route exists)
4. **Expected:** Contacts page loads directly
5. Navigate to http://localhost:5173/products (if route exists)
6. **Expected:** Products page loads directly

##### TC-081: State isolation between pages
**Priority: P1**
1. Navigate to Tasks page
2. Add 3 tasks
3. Navigate to Contacts page
4. Add 2 contacts
5. Navigate to Products page
6. Apply filters
7. Navigate back to Tasks
8. **Expected:** 3 tasks still exist
9. Navigate to Contacts
10. **Expected:** 2 contacts still exist
11. Navigate to Products
12. **Expected:** Filters may or may not persist (document behavior)

##### TC-082: Brand/logo click
**Priority: P2**
1. Navigate to Contacts page
2. Click on "QA Workshop" brand/logo
3. **Expected:** Navigates to home/Tasks page OR no action
4. **Note:** Document actual behavior

---

### Feature: Data Persistence and State Management

#### Test File: `tests/e2e/persistence/data-persistence.spec.ts`

**Priority: P1**

##### TC-083: Task data persists on page refresh
1. Navigate to Tasks page
2. Add 3 tasks with varying priorities
3. Complete 1 task
4. Refresh the page (F5 or browser refresh)
5. **Expected:** All 3 tasks are still present
6. **Expected:** Completed task is still marked as completed
7. **Expected:** Task priorities are preserved

##### TC-084: Contact data persists on page refresh
1. Navigate to Contacts page
2. Add 3 contacts
3. Refresh the page
4. **Expected:** All 3 contacts are still present
5. **Expected:** All contact data is intact

##### TC-085: Product filters reset on page refresh
1. Navigate to Products page
2. Apply category filter "Electronics"
3. Apply sort "Price: Low to High"
4. Refresh the page
5. **Expected:** Filters may reset to defaults OR persist
6. **Note:** Document actual behavior

##### TC-086: Search persists or resets on page refresh
**Priority: P2**
1. Navigate to Contacts page
2. Search for "john"
3. Refresh the page
4. **Expected:** Search may clear OR persist
5. **Note:** Document actual behavior

##### TC-087: Data persists across page navigation
1. Navigate to Tasks page
2. Add 2 tasks
3. Navigate to Contacts page
4. Navigate back to Tasks page
5. **Expected:** 2 tasks are still present

##### TC-088: Data cleared on browser close (if session storage)
**Priority: P2**
1. Add data to Tasks and Contacts
2. Close browser completely
3. Open browser and navigate to app
4. **Expected:** Data may be cleared OR persisted (depends on storage type)
5. **Note:** Document whether app uses localStorage or sessionStorage

---

### Feature: Accessibility and Usability

#### Test File: `tests/e2e/accessibility/keyboard-navigation.spec.ts`

**Priority: P2**

##### TC-089: Tab navigation through form fields
1. Navigate to Tasks page
2. Press Tab to focus on Title field
3. Press Tab to move to Priority dropdown
4. Press Tab to move to Description field
5. Press Tab to move to "Add Task" button
6. **Expected:** Tab order is logical and follows visual layout
7. **Expected:** Focus indicators are visible

##### TC-090: Enter key submits forms
1. Navigate to Tasks page
2. Fill in task title
3. Press Enter key
4. **Expected:** Task is added (form submits)

##### TC-091: Escape key cancels edit mode
**Priority: P2**
1. Navigate to Contacts page
2. Add a contact
3. Click Edit
4. Press Escape key
5. **Expected:** Edit mode is cancelled
6. **Expected:** Changes are discarded

##### TC-092: Form field placeholders
**Priority: P2**
1. Navigate to Contacts page
2. Click "Add Contact"
3. **Expected:** All fields show helpful placeholder text
4. **Expected:** Placeholders disappear when typing begins

##### TC-093: Required field indicators
**Priority: P2**
1. Navigate to Contacts page
2. Click "Add Contact"
3. **Expected:** Required fields (Name, Email) are marked with "*"
4. **Expected:** Optional fields (Phone, Company) have no "*"

##### TC-094: Empty state messages
**Priority: P1**
1. Navigate to each page when empty
2. **Expected:** Helpful empty state messages guide users:
   - Tasks: "No tasks yet. Add one above!"
   - Contacts: "No contacts yet. Add one above!"
   - Products: Shows products (not empty)

#### Test File: `tests/e2e/accessibility/responsive-design.spec.ts`

**Priority: P3**

##### TC-095: Mobile viewport - Navigation
1. Resize browser to mobile viewport (375x667)
2. Navigate between pages
3. **Expected:** Navigation is accessible and functional
4. **Expected:** Layout adapts to mobile screen

##### TC-096: Mobile viewport - Forms
1. Resize browser to mobile viewport
2. Navigate to Contacts page
3. Add a contact
4. **Expected:** Form fields are usable on mobile
5. **Expected:** No horizontal scrolling required

##### TC-097: Tablet viewport
1. Resize browser to tablet viewport (768x1024)
2. Test all main features
3. **Expected:** All functionality works correctly
4. **Expected:** Layout is appropriate for tablet

##### TC-098: Desktop viewport - Large screen
1. Resize browser to large desktop (1920x1080)
2. Navigate to Products page
3. **Expected:** Product grid uses available space effectively
4. **Expected:** Layout is not stretched or awkward

---

## 6. Smoke Test Suite (@smoke tag)

The following tests should be tagged with `@smoke` and run on every commit/PR:

**Total: 15 tests (< 5 minutes execution)**

### Tasks (5 tests)
- TC-001: Add task with all fields
- TC-002: Add task with only required fields
- TC-007: Complete a task
- TC-010: Filter tasks - All view
- TC-011: Filter tasks - Active view

### Contacts (5 tests)
- TC-025: Add contact with all fields
- TC-026: Add contact with only required fields
- TC-035: Search contacts by name
- TC-043: Edit contact - update all fields
- TC-050: Delete a contact

### Products (3 tests)
- TC-053: Search products by name
- TC-059: Filter by category - Electronics
- TC-063: Filter by stock status - In Stock

### Navigation (2 tests)
- TC-077: Navigate between all pages
- TC-081: State isolation between pages

---

## 7. Test Execution Priority

### P0 - Critical (Must Pass) - 23 tests
Run on every commit, blocking for releases
- All smoke tests (15)
- TC-004: Add task with empty title (validation)
- TC-029: Add contact with missing required fields
- TC-030: Add contact with invalid email
- TC-056: Search products with no results
- TC-065: Filter by stock status - All Stock
- TC-076: Product counter accuracy
- TC-087: Data persists across page navigation
- TC-094: Empty state messages

### P1 - High Priority - 35 tests
Run daily or before releases
- All remaining task management tests
- All contact editing and deletion tests
- Product filtering and display tests
- Navigation tests
- Basic data persistence tests

### P2 - Medium Priority - 30 tests
Run weekly or as part of regression suite
- Edge cases
- Special character handling
- Long text input tests
- Search edge cases
- URL navigation tests
- Keyboard navigation

### P3 - Low Priority - 10 tests
Run as needed or before major releases
- Responsive design tests
- Advanced accessibility tests
- Browser compatibility tests

---

## 8. Edge Cases and Negative Tests

### Input Validation
- **Empty required fields** (TC-004, TC-029)
- **Invalid email formats** (TC-030, TC-047)
- **Special characters and XSS** (TC-005, TC-031)
- **Extremely long input** (TC-006, TC-033)
- **Clearing required fields during edit** (TC-020, TC-048)

### Data Integrity
- **Duplicate data handling** (TC-032: duplicate email)
- **Concurrent editing** (not explicitly covered - future test)
- **Data consistency after errors** (not explicitly covered - future test)

### Search and Filter Edge Cases
- **No results found** (TC-039, TC-056, TC-068)
- **Search with special characters** (future test)
- **Filter combinations that yield no results** (TC-068)
- **Case sensitivity** (TC-041, TC-058)

### State Management
- **Filter persistence during CRUD operations** (TC-014, TC-051)
- **Search active during deletion** (TC-051)
- **Edit mode cancellation** (TC-018, TC-045)
- **Page refresh behavior** (TC-083 - TC-086)

### Boundary Conditions
- **Zero items** (empty states)
- **One item** (single task/contact)
- **Many items** (stress test with 100+ items - future test)
- **Maximum input length** (TC-006, TC-033)

---

## 9. Accessibility and Usability Concerns

### Positive Observations
- ✓ Required fields marked with asterisk (*)
- ✓ Placeholder text provides guidance
- ✓ Empty states are informative
- ✓ Counter updates provide feedback
- ✓ Semantic HTML (navigation, main, table, headings)

### Areas to Verify During Testing
1. **Keyboard Navigation**
   - Can all interactive elements be reached via Tab?
   - Is tab order logical?
   - Can forms be submitted with Enter?
   - Can modals/forms be closed with Escape?

2. **Visual Feedback**
   - Are focus indicators visible?
   - Are active states clearly indicated?
   - Are error messages displayed prominently?

3. **Form Validation**
   - Are validation errors shown in real-time or on submit?
   - Are error messages descriptive?
   - Are required fields validated?
   - Is email format validated?

4. **Screen Reader Support**
   - Are ARIA labels present where needed?
   - Are form fields properly labeled?
   - Are dynamic updates announced?

5. **Responsive Design**
   - Does the layout adapt to different screen sizes?
   - Are all features usable on mobile?
   - Is text readable at all sizes?

6. **Color Contrast**
   - Do stock status badges have sufficient contrast?
   - Are priority badges readable?
   - Is text readable against backgrounds?

7. **Error Handling**
   - What happens if form submission fails?
   - Are network errors handled gracefully?
   - Can users recover from errors?

8. **Loading States**
   - Are there loading indicators for async operations?
   - Is the app usable during data loading?

### Recommended Accessibility Tests (Future)
- **Automated accessibility scanning** (axe-core, Lighthouse)
- **Screen reader testing** (NVDA, JAWS, VoiceOver)
- **Keyboard-only navigation test**
- **Color blindness simulation**
- **High contrast mode testing**

---

## 10. Data and Storage Considerations

### Observations from Exploration
- Data appears to persist in browser (likely localStorage or sessionStorage)
- No authentication/login required
- No backend API calls observed (client-side only)
- State is maintained across page navigation

### Test Recommendations
1. Verify storage mechanism (localStorage vs sessionStorage)
2. Test maximum storage limits (how many items can be stored?)
3. Test data persistence across browser sessions
4. Test data isolation (multiple browser tabs/windows)
5. Test clearing browser data (does it reset the app?)

---

## 11. Test Environment Requirements

### Prerequisites
- Node.js and npm installed
- Playwright installed and configured
- Application running at http://localhost:5173
- Modern browser (Chrome, Firefox, Safari, Edge)

### Test Data Setup
- Each test should start with a clean slate (no pre-existing data)
- Use `beforeEach` hooks to reset application state
- Consider creating test data fixtures for common scenarios

### Cleanup
- Tests should clean up after themselves (delete created items)
- OR use isolated storage per test (if possible)
- OR reset application state before each test

---

## 12. Known Limitations and Future Testing

### Not Covered in This Plan
1. **Performance testing** (load time, responsiveness)
2. **Cross-browser compatibility** (Chrome, Firefox, Safari, Edge)
3. **Security testing** (XSS, CSRF, SQL injection if backend exists)
4. **Internationalization** (multiple languages, if supported)
5. **API testing** (if backend exists)
6. **Visual regression testing** (screenshot comparison)
7. **Stress testing** (1000+ items in each module)
8. **Concurrency testing** (multiple users/tabs)
9. **Browser compatibility** (older browser versions)
10. **Network conditions** (slow 3G, offline mode)

### Future Enhancements
- Add visual regression tests for UI changes
- Implement performance budgets and monitoring
- Add API contract tests if backend is introduced
- Implement automated accessibility scanning
- Add E2E tests for error scenarios (network failures)
- Test data export/import functionality (if added)

---

## 13. Test Execution Strategy

### CI/CD Pipeline Stages

**Stage 1: Smoke Tests (@smoke) - ~5 minutes**
- Run on every commit/PR
- Must pass to proceed
- 15 critical tests covering all features

**Stage 2: Regression Suite (P0 + P1) - ~20 minutes**
- Run before merges to main branch
- 58 tests covering core functionality
- Blocks release if failures occur

**Stage 3: Full Suite (All tests) - ~45 minutes**
- Run nightly or before releases
- 98 tests including edge cases
- Failures are reviewed but may not block release

**Stage 4: Extended Suite (Future) - ~2 hours**
- Run weekly
- Includes accessibility, performance, visual regression
- Findings tracked for future improvements

### Parallel Execution
- Run tests in parallel by feature (tasks, contacts, products)
- Ensure tests are independent and can run concurrently
- Use Playwright's built-in sharding: `--shard=1/3`

### Reporting
- Generate Allure reports for detailed results
- Track flaky tests and investigate
- Maintain dashboard with test health metrics

---

## 14. Success Metrics

### Test Coverage Goals
- **Code coverage:** >80% (if instrumentation is available)
- **Feature coverage:** 100% of documented features
- **User flow coverage:** All critical user journeys tested

### Quality Gates
- **Pass rate:** >95% for smoke tests
- **Flakiness:** <2% flaky test rate
- **Execution time:** Smoke tests <5 minutes
- **Bug detection:** Catch 90% of bugs before production

### Maintenance
- Review and update test plan quarterly
- Add tests for new features within same sprint
- Refactor tests when page objects change
- Remove obsolete tests promptly

---

## 15. Appendix: Test Data Reference

### Sample Tasks
```javascript
const SAMPLE_TASKS = [
  { title: 'Complete test documentation', priority: 'High', description: 'Write comprehensive test plan' },
  { title: 'Review pull request', priority: 'Medium', description: 'Review and approve PR #123' },
  { title: 'Update dependencies', priority: 'Low', description: '' },
  { title: 'Fix critical bug', priority: 'High', description: 'Address production issue ASAP' },
  { title: 'Write unit tests', priority: 'Medium', description: 'Increase code coverage to 80%' },
];
```

### Sample Contacts
```javascript
const SAMPLE_CONTACTS = [
  { name: 'John Doe', email: 'john.doe@example.com', phone: '(555) 123-4567', company: 'Acme Corp' },
  { name: 'Jane Smith', email: 'jane.smith@example.com', phone: '(555) 987-6543', company: 'Tech Solutions' },
  { name: 'Bob Johnson', email: 'bob@example.com', phone: '', company: '' },
  { name: "Alice O'Brien", email: 'alice@startup.io', phone: '(555) 111-2222', company: 'Startup Inc' },
  { name: 'Charlie Brown', email: 'charlie@consulting.com', phone: '(555) 333-4444', company: 'Consulting Group' },
];
```

### Invalid Email Examples
```javascript
const INVALID_EMAILS = [
  'invalid-email',          // No @ symbol
  'missing@domain',         // No TLD
  '@example.com',          // No username
  'user@',                 // No domain
  'user @example.com',     // Space in email
  'user..name@example.com', // Double dots
];
```

### Special Characters Test Strings
```javascript
const SPECIAL_STRINGS = [
  "O'Brien-Smith Jr.",                    // Apostrophe, hyphen
  "<script>alert('xss')</script>",       // XSS attempt
  "Test & Company <Ltd>",                // Ampersand, angle brackets
  "日本語テスト",                          // Non-Latin characters
  "Emoji Test 😀 🎉",                    // Emojis
  "Very long string...".repeat(100),     // 1000+ characters
];
```

---

## Document Control

**Version:** 1.0  
**Last Updated:** 2026-02-11  
**Author:** QA Workshop Test Planning Agent  
**Review Cycle:** Quarterly or after major feature releases

**Change Log:**
- 2026-02-11: Initial test plan created based on application exploration
- Future: Add API testing section when backend is introduced
- Future: Add performance testing benchmarks
- Future: Add visual regression testing approach

---

**End of Test Plan**
