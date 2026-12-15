import { Page, Locator } from '@playwright/test';
import { URLS } from '../test-data/testData';

export class ExploreJobsPage {
  readonly page: Page;
  readonly keywordSearchField: Locator;
  readonly searchLocationField: Locator;
  readonly searchJobsButton: Locator;
  readonly jobListItems: Locator;
  readonly emailInputField: Locator;
  readonly categoryDropdown: Locator;
  readonly subscriptionLocationField: Locator;
  readonly addButton: Locator;
  readonly signUpButton: Locator;
  readonly resultsHeading: Locator;
  readonly subscriptionInterests: Locator;
  readonly subscriptionSuccessMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    // the page has hidden duplicates of the search form, so only visible elements are taken
    this.keywordSearchField = page.getByLabel('Keyword Search').filter({ visible: true });
    this.searchLocationField = page.getByLabel('City, State, or ZIP').filter({ visible: true });
    this.searchJobsButton = page.locator('[data-last-action="search-submit"]').filter({ visible: true });
    this.jobListItems = page.locator('.job-list--search-results .job-list__item');
    this.emailInputField = page.getByRole('textbox', { name: 'Email' });
    this.categoryDropdown = page.getByRole('combobox', { name: 'Category' });
    this.subscriptionLocationField = page
      .getByRole('group', { name: 'Interested In' })
      .getByRole('combobox', { name: /^Location/ });
    this.addButton = page.getByRole('button', { name: 'Add Job Alert' });
    this.signUpButton = page.getByRole('button', { name: 'Sign up' });
    this.resultsHeading = page.getByRole('heading', { name: /^\d+ results?/ });
    this.subscriptionInterests = page.getByRole('group', { name: 'Interested In' }).getByRole('listitem');
    this.subscriptionSuccessMessage = page.getByText('Your subscription was submitted successfully.');
  }

  async enterKeyword(keyword: string) {
    await this.keywordSearchField.fill(keyword);
  }

  async enterSearchLocation(location: string) {
    await this.searchLocationField.fill(location);
  }

  async clickSearchJobsButton() {
    await this.searchJobsButton.click();
  }

  async getFirstJobTitle(): Promise<string> {
    const text = await this.jobListItems.first().getByRole('link').first().innerText();
    return text.split('\n')[0].trim();
  }

  async openJobItem(jobItem: Locator): Promise<void> {
    await jobItem.getByRole('link', { name: 'View job' }).click();
    await this.page.waitForURL('**/en/job/**');
  }
  async enterEmail(email: string) {
    await this.emailInputField.fill(email);
  }
  async selectCategory(category: string) {
    await this.categoryDropdown.selectOption({ label: category });
  }
  async addLocation(location: string, suggestion: string) {
    await this.subscriptionLocationField.pressSequentially(location, { delay: 50 });
    await this.page.getByText(suggestion, { exact: true }).click();
    await this.addButton.click();
  }
  async clickSignUpButton() {
    await this.signUpButton.click();
  }
  async searchJobs(keyword: string) {
    await this.enterKeyword(keyword);
    await this.clickSearchJobsButton();
  }

  async getResultsCount(): Promise<number> {
    await this.resultsHeading.waitFor();
    return parseInt(await this.resultsHeading.innerText(), 10);
  }
  async goTo() {
    await this.page.goto(URLS.jobSearch);
  }
}
