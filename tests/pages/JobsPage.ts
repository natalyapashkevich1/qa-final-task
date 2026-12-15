import { Page, Locator } from '@playwright/test';

export class JobsPage {
  readonly page: Page;
  readonly exploreAvailableJobsLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.exploreAvailableJobsLink = page.getByRole('link', { name: 'Explore available jobs' });
  }

  async clickExploreJobsLink() {
    await this.exploreAvailableJobsLink.click();
  }
}
