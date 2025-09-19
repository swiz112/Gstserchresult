import { test, expect } from '@playwright/test';

test('Search by PAN and capture GST details', async ({ page }) => {
  await page.goto('https://www.knowyourgst.com/');
  console.log("URL is:", page.url());

  const dropdown = page.locator('//a[@class="dropdown-trigger"]');
  await dropdown.click();
  console.log("Clicked dropdown button");

  const searchByName = page.locator('text=SEARCH GST NUMBER BY NAME OR PAN');
  await searchByName.click();
  console.log("Clicked 'SEARCH GST NUMBER BY NAME OR PAN'");
  await page.goto('https://www.knowyourgst.com/gst-number-search/by-name-pan/');
});
