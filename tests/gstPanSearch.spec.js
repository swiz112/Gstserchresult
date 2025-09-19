const { test, expect } = require('@playwright/test');
const fs = require('fs');

test('Search by PAN and capture GST details', async ({ page }) => {
  test.setTimeout(90000);
  await page.goto('https://www.knowyourgst.com/gst-number-search/by-name-pan/');

  // Wait for the PAN input field to be visible
  await page.getByLabel('Type Name or PAN or GST Number').waitFor({ state: 'visible', timeout: 90000 });

  // Enter PAN number
  await page.getByLabel('Type Name or PAN or GST Number').fill('Google Cloud India Private Limited');

  // Click on search button
  await page.getByRole('button', { name: 'Search GST number' }).click();

  // Wait for the search results to appear.
  // The locator '#searchresult' can return multiple elements, so we'll handle them all.
  await page.locator('[id="searchresult"]').first().waitFor({ state: 'visible', timeout: 90000 });

  // Capture a screenshot
  await page.screenshot({ path: 'pan_search_results.png' });

  // Get all search result containers
  const searchResultContainers = await page.locator('[id="searchresult"]').all();

  const results = [];

  for (const container of searchResultContainers) {
    // Extract details
    const companyName = await container.locator('h5').first().textContent();

    // To dynamically find the GST number, I'll get all the text from the result
    // and use a regular expression to find a value that matches the GST number format.
    const resultText = await container.textContent();
    const gstNumberMatch = resultText.match(/\d{2}[A-Z]{5}\d{4}[A-Z]{1}[A-Z\d]{1}Z[A-Z\d]{1}/);
    const gstNumber = gstNumberMatch ? gstNumberMatch[0] : 'Not Found';

    results.push({
      gstNumber: gstNumber,
      companyName: companyName.trim(),
    });
  }

  // Save data to a JSON file
  fs.writeFileSync('gst_pan_search_results.json', JSON.stringify(results, null, 2));
});

