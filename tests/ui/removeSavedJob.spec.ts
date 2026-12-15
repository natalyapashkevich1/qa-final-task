import { test, expect } from '../fixtures/fixtures';
import { SEARCH, SAVED_JOBS_TIMEOUT } from '../test-data/testData';

test('User removes a saved job', async ({ exploreJobsPage, jobDetailsPage }) => {
  let expectedTitle: string;

  await test.step('Step 1: Open jobs search page', async () => {
    await exploreJobsPage.goTo();
    await expect(exploreJobsPage.keywordSearchField).toBeVisible();
  });

  await test.step('Step 2: Search for a job and open the first result', async () => {
    await exploreJobsPage.searchJobs(SEARCH.keyword);
    await expect(exploreJobsPage.jobListItems.first()).toBeVisible();
    expectedTitle = await exploreJobsPage.getFirstJobTitle();
    await exploreJobsPage.openJobItem(exploreJobsPage.jobListItems.first());
    await expect(jobDetailsPage.jobTitle).toHaveText(expectedTitle);
  });

  await test.step('Step 3: Save the job (precondition)', async () => {
    await jobDetailsPage.clickSaveButton();
    await expect(jobDetailsPage.savedJobsDropdownCount).toHaveText('(1)', { timeout: SAVED_JOBS_TIMEOUT });
  });

  await test.step('Step 4: Remove the job from Saved Jobs', async () => {
    await jobDetailsPage.clickUnsaveButton();
  });

  await test.step('Step 5: Check that Saved Jobs counter is 0', async () => {
    await expect(jobDetailsPage.savedJobsDropdownCount).toHaveText('(0)', { timeout: SAVED_JOBS_TIMEOUT });
  });

  await test.step('Step 6: Check that Saved Jobs list does not contain the job', async () => {
    await jobDetailsPage.clickSavedJobsButton();
    await expect(jobDetailsPage.savedJobsItems.filter({ hasText: expectedTitle })).toHaveCount(0);
  });
});
