import { Page, Locator } from '@playwright/test';

import { URLS } from '../test-data/testData';

export class HomePage {
  readonly page: Page;
  readonly jobsTab: Locator;

  constructor(page: Page) {
    this.page = page;
    this.jobsTab = page.getByRole('link', { name: 'Jobs', exact: true });
  }
  async goTo() {
    await this.page.goto(URLS.home, {
      waitUntil: 'domcontentloaded',
    });
  }
  async clickJobsTab() {
    await this.jobsTab.click();
  }
}
