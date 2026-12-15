import { test, expect } from '../fixtures/fixtures';
import { URLS, SEARCH, SAVED_JOBS_TIMEOUT } from '../test-data/testData';

test('User can save job from search results', async ({ page, homePage, exploreJobsPage, jobsPage, jobDetailsPage }) => {
  let expectedTitle: string;

  await test.step('Step 1: Open IKEA website', async () => {
    await homePage.goTo();
  });

  await test.step('Step 2: Navigate to jobs tab', async () => {
    await homePage.clickJobsTab();
    await expect(page).toHaveURL(URLS.careers);
  });

  await test.step('Step 3: Click on Explore available jobs link', async () => {
    await jobsPage.clickExploreJobsLink();
    await expect(page).toHaveURL(URLS.jobSearch);
  });

  await test.step('Step 4: Search for jobs and check that results are found', async () => {
    await exploreJobsPage.searchJobs(SEARCH.keyword);
    if ((await exploreJobsPage.getResultsCount()) === 0) {
      await exploreJobsPage.searchJobs(SEARCH.fallbackKeyword);
    }
    await expect(exploreJobsPage.jobListItems.first()).toBeVisible();
  });

  await test.step('Step 5: Click on the first job in the list', async () => {
    const firstJob = exploreJobsPage.jobListItems.first();
    expectedTitle = await exploreJobsPage.getFirstJobTitle();
    await exploreJobsPage.openJobItem(firstJob);
    await expect(jobDetailsPage.jobTitle).toHaveText(expectedTitle);
  });

  await test.step('Step 6: Click on the Save button', async () => {
    await jobDetailsPage.clickSaveButton();
  });

  await test.step('Step 7: Check that Saved Jobs element has 1 in it', async () => {
    await expect(jobDetailsPage.savedJobsDropdownCount).toHaveText('(1)', { timeout: SAVED_JOBS_TIMEOUT });
  });

  await test.step('Step 8: Click on the Saved Jobs button', async () => {
    await jobDetailsPage.clickSavedJobsButton();
    await expect(jobDetailsPage.savedJobsDropdownList).toBeVisible();
  });
  await test.step('Step 9: Check that the saved job contains the saved job title', async () => {
    await expect(jobDetailsPage.savedJobsItems.first()).toContainText(expectedTitle);
  });
});
