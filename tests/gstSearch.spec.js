const { test } = require('@playwright/test');
const { GstSearchPage } = require('../pages/GstSearchPage');
const { saveJSON } = require('../utils/fileHelper');

test('Search GST and by name, and save results', async ({ page }) => {
    test.setTimeout(120000); // 2 minutes

    const gstPage = new GstSearchPage(page);
    const gstNumber = '27AAGCG4576J1Z6';
    const companyName = 'Google Cloud India Private Limited';

    await gstPage.goto();

    // 🔹 Search by GST
    await gstPage.searchGst(gstNumber);
    const gstResults = await gstPage.getSearchResults();
    console.log('GST Search Results:', gstResults);
    saveJSON('test-results', 'gst_results', gstResults);

    // 🔹 Search by Name
    await gstPage.searchByName(companyName);
    const nameResults = await gstPage.getNameSearchResults();
    console.log('Name Search Results:', nameResults);
    saveJSON('test-results', 'name_search_results', nameResults);
});