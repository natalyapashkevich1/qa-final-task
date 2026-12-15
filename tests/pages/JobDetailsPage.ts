import { Page, Locator, expect } from '@playwright/test';

export class JobDetailsPage {
  readonly page: Page;
  readonly saveButton: Locator;
  readonly savedJobsDropdownCount: Locator;
  readonly savedJobsButton: Locator;
  readonly savedJobsDropdownList: Locator;
  readonly savedJobsItems: Locator;
  readonly jobTitle: Locator;

  constructor(page: Page) {
    this.page = page;
    // not by name: the aria-label may change after saving, and the locator must still find the button
    this.saveButton = page.locator('.js-save-job-btn').filter({ visible: true }).first();
    this.savedJobsDropdownCount = page.locator('.saved-jobs-dropdown__number');
    this.savedJobsButton = page.locator('.saved-jobs-dropdown__button');
    this.savedJobsDropdownList = page.locator('.saved-jobs-dropdown__list');
    this.savedJobsItems = page.locator('.saved-jobs-dropdown__list-item');
    this.jobTitle = page.getByRole('heading', { level: 1 });
  }

  async clickSaveButton() {
    // the site sets this attribute once its script is attached to the button;
    // a click before that does nothing
    await expect(this.saveButton).toHaveAttribute('data-a11y-save-job-bound', '1');
    await this.saveButton.click();
    await expect(this.saveButton).toHaveAttribute('data-job-saved', 'true');
  }

  async clickSavedJobsButton() {
    await this.savedJobsButton.click();
  }

  async clickUnsaveButton() {
    await expect(this.saveButton).toHaveAttribute('data-job-saved', 'true');
    await this.saveButton.click();
    await expect(this.saveButton).toHaveAttribute('data-job-saved', 'false');
  }
}
