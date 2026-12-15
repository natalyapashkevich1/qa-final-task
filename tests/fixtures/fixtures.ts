import { test as base } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { JobsPage } from '../pages/JobsPage';
import { ExploreJobsPage } from '../pages/ExploreJobsPage';
import { JobDetailsPage } from '../pages/JobDetailsPage';

type Pages = {
  homePage: HomePage;
  jobsPage: JobsPage;
  exploreJobsPage: ExploreJobsPage;
  jobDetailsPage: JobDetailsPage;
};

export const test = base.extend<Pages>({
  // every test gets a page with cookie consent already given
  page: async ({ page, context }, use) => {
    // Cookie consent is set up front, so the cookie banners never show and cannot cover buttons.
    // On jobs.ikea.com the Save button is rendered only after cookies are accepted.
    await context.addCookies([
      { name: 'interIkeaConsent', value: 'v1.0', domain: 'www.ikea.com', path: '/' },
      { name: 'CookieConsent', value: '0|1|2|3', domain: 'jobs.ikea.com', path: '/' },
    ]);

    // fallback: if the www.ikea.com banner still shows up, accept it
    await page.addLocatorHandler(
      page.getByRole('dialog', { name: 'Hej! You are in control of your cookies.' }),
      async (dialog) => {
        await dialog.getByRole('button', { name: 'Accept' }).click();
      },
    );

    await use(page);
  },

  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  jobsPage: async ({ page }, use) => {
    await use(new JobsPage(page));
  },
  exploreJobsPage: async ({ page }, use) => {
    await use(new ExploreJobsPage(page));
  },
  jobDetailsPage: async ({ page }, use) => {
    await use(new JobDetailsPage(page));
  },
});

export { expect } from '@playwright/test';
