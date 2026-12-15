export const URLS = {
  home: 'https://www.ikea.com/global/en/',
  careers: 'https://www.ikea.com/global/en/jobs/',
  jobSearch: 'https://jobs.ikea.com/en',
};

export const SEARCH = {
  keyword: 'Manager',
  fallbackKeyword: 'Designer',
};

export const SUBSCRIPTION = {
  category: 'Customer Relations',
  location: 'London',
  locationSuggestion: 'London, England',
};

export const SAVED_JOBS_TIMEOUT = 15_000;

export function generateEmail(): string {
  return `test_${Date.now()}@example.test`;
}
