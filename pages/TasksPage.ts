import { Page, Locator, expect } from '@playwright/test';
import { BASE_URL } from '../utils/constants';

/**
 * Tasks page object - handles task management operations.
 */
export class TasksPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // ── LOCATORS ──────────────────────────────────────────────

  get heading(): Locator {
    return this.page.getByRole('heading', { name: 'Tasks', level: 2 });
  }

  get taskCounter(): Locator {
    return this.page.getByText(/\d+ remaining/);
  }

  get titleInput(): Locator {
    return this.page.getByRole('textbox', { name: 'Title' });
  }

  get priorityDropdown(): Locator {
    return this.page.getByRole('combobox', { name: 'Priority' });
  }

  get descriptionInput(): Locator {
    return this.page.getByRole('textbox', { name: 'Description' });
  }

  get addTaskButton(): Locator {
    return this.page.getByRole('button', { name: 'Add Task' });
  }

  get allFilterButton(): Locator {
    return this.page.getByRole('button', { name: 'All', exact: true });
  }

  get activeFilterButton(): Locator {
    return this.page.getByRole('button', { name: 'Active' });
  }

  get completedFilterButton(): Locator {
    return this.page.getByRole('button', { name: 'Completed' });
  }

  get emptyStateMessage(): Locator {
    return this.page.getByText(/No tasks yet|No active tasks|No completed tasks/);
  }

  get allTaskItems(): Locator {
    return this.page.locator('.task-item');
  }

  // Dynamic locators for task items
  taskItem(title: string): Locator {
    return this.allTaskItems.filter({
      has: this.page.locator('.task-title', { hasText: title }),
    });
  }

  taskCheckbox(title: string): Locator {
    return this.taskItem(title).getByRole('checkbox');
  }

  taskEditButton(title: string): Locator {
    return this.taskItem(title).getByRole('button', { name: 'Edit' });
  }

  taskDeleteButton(title: string): Locator {
    return this.taskItem(title).getByRole('button', { name: 'Delete' });
  }

  taskPriorityBadge(title: string): Locator {
    return this.taskItem(title).locator('.priority-badge');
  }

  // Edit-mode locators (visible only when a task is being edited)
  // Note: Edit form inputs lack accessible names, so CSS selectors are the correct fallback.
  get editTitleInput(): Locator {
    return this.page.locator('.task-edit input[type="text"]');
  }

  get editPriorityDropdown(): Locator {
    return this.page.locator('.task-edit select');
  }

  get saveButton(): Locator {
    return this.page.getByRole('button', { name: 'Save' });
  }

  get cancelButton(): Locator {
    return this.page.getByRole('button', { name: 'Cancel' });
  }

  // ── ACTIONS ───────────────────────────────────────────────

  async goto(): Promise<void> {
    await this.page.goto(BASE_URL);
  }

  async addTask(title: string, priority?: string, description?: string): Promise<void> {
    await this.titleInput.fill(title);

    if (priority) {
      // Convert priority to lowercase for the select value (e.g., "High" -> "high")
      await this.priorityDropdown.selectOption(priority.toLowerCase());
    }

    // Always fill description (clear it if empty to avoid residual text from previous adds)
    await this.descriptionInput.fill(description || '');

    await this.addTaskButton.click();
    // Wait for form to clear, confirming the task was added
    await expect(this.titleInput).toHaveValue('');
  }

  async toggleTaskComplete(title: string): Promise<void> {
    await this.taskCheckbox(title).click();
  }

  async editTask(title: string): Promise<void> {
    await this.taskEditButton(title).click();
  }

  async deleteTask(title: string): Promise<void> {
    this.page.once('dialog', dialog => dialog.accept());
    await this.taskDeleteButton(title).click();
  }

  async deleteAllVisibleTasks(): Promise<void> {
    await this.filterAll();
    while (await this.allTaskItems.count() > 0) {
      const before = await this.allTaskItems.count();
      this.page.once('dialog', dialog => dialog.accept());
      await this.allTaskItems.first().getByRole('button', { name: 'Delete' }).click();
      await expect(this.allTaskItems).toHaveCount(before - 1, { timeout: 5000 });
    }
  }

  async filterAll(): Promise<void> {
    await this.allFilterButton.click();
  }

  async filterActive(): Promise<void> {
    await this.activeFilterButton.click();
  }

  async filterCompleted(): Promise<void> {
    await this.completedFilterButton.click();
  }

  async saveEditedTask(): Promise<void> {
    await this.saveButton.click();
  }

  async cancelEditedTask(): Promise<void> {
    await this.cancelButton.click();
  }

  async editTaskTitle(oldTitle: string, newTitle: string): Promise<void> {
    await this.editTask(oldTitle);
    await this.editTitleInput.clear();
    await this.editTitleInput.fill(newTitle);
    await this.saveEditedTask();
  }

  async editTaskPriority(title: string, newPriority: string): Promise<void> {
    await this.editTask(title);
    await this.editPriorityDropdown.selectOption(newPriority.toLowerCase());
    await this.saveEditedTask();
  }

  // ── ASSERTIONS ────────────────────────────────────────────

  async expectToBeVisible(): Promise<void> {
    await expect(this.heading).toBeVisible();
    await expect(this.addTaskButton).toBeVisible();
  }

  async expectTaskCounterToBe(count: number): Promise<void> {
    await expect(this.taskCounter).toHaveText(`${count} remaining`);
  }

  async expectTaskVisible(title: string): Promise<void> {
    // Check that the task item with this title is visible
    await expect(this.taskItem(title)).toBeVisible();
  }

  async expectTaskNotVisible(title: string): Promise<void> {
    // Check that no task item with this title exists or is visible
    await expect(this.taskItem(title)).not.toBeVisible();
  }

  async expectTaskCompleted(title: string): Promise<void> {
    await expect(this.taskCheckbox(title)).toBeChecked();
  }

  async expectTaskNotCompleted(title: string): Promise<void> {
    await expect(this.taskCheckbox(title)).not.toBeChecked();
  }

  async expectEmptyState(message: string): Promise<void> {
    await expect(this.page.getByText(message)).toBeVisible();
  }

  async expectNoEmptyState(message: string): Promise<void> {
    await expect(this.page.getByText(message)).not.toBeVisible();
  }

  async expectTaskPriority(title: string, priority: string): Promise<void> {
    const priorityBadge = this.taskPriorityBadge(title);
    await expect(priorityBadge).toHaveText(priority.toLowerCase());
  }

  async expectTitleInputEmpty(): Promise<void> {
    await expect(this.titleInput).toHaveValue('');
  }

  async expectDescriptionInputEmpty(): Promise<void> {
    await expect(this.descriptionInput).toHaveValue('');
  }

  async expectPriorityDropdownValue(priority: string): Promise<void> {
    // Expect lowercase value (e.g., "medium" not "Medium")
    await expect(this.priorityDropdown).toHaveValue(priority.toLowerCase());
  }
}
