import { test, expect } from '../fixtures/fixtures';
import { SUBSCRIPTION, generateEmail } from '../test-data/testData';

test('User can subscribe for job alerts', async ({ exploreJobsPage }) => {
  await test.step('Step 1: Open jobs search page', async () => {
    await exploreJobsPage.goTo();
    await expect(exploreJobsPage.keywordSearchField).toBeVisible();
  });

  await test.step('Step 2: Enter email in Subscription block', async () => {
    const email = generateEmail();
    await exploreJobsPage.enterEmail(email);
    await expect(exploreJobsPage.emailInputField).toHaveValue(email);
  });

  await test.step('Step 3: Select category in Subscription block', async () => {
    await exploreJobsPage.selectCategory(SUBSCRIPTION.category);
  });

  await test.step('Step 4: Input location in Subscription block', async () => {
    await exploreJobsPage.addLocation(SUBSCRIPTION.location, SUBSCRIPTION.locationSuggestion);
    await expect(exploreJobsPage.subscriptionInterests).toContainText(
      `${SUBSCRIPTION.category}, ${SUBSCRIPTION.locationSuggestion}`,
    );
  });

  await test.step('Step 5: Click sign up and check confirmation message', async () => {
    await exploreJobsPage.clickSignUpButton();
    await expect(exploreJobsPage.subscriptionSuccessMessage).toBeVisible();
  });
});
