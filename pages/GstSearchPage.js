class GstSearchPage {
    constructor(page) {
        this.page = page;
        this.searchInput = 'input[placeholder="Enter company name or GSTIN"]';
        this.searchButton = 'button:has-text("SEARCH")';

        // Wait for Business Name heading as proof results loaded
        this.resultContainer = 'h4:has-text("Business Name")';
    }

    async goto() {
        console.log('Navigating to ClearTax GST Search page...');
        await this.page.goto('https://cleartax.in/gst-number-search/');
        await this.page.waitForSelector(this.searchInput, { timeout: 15000 });
        console.log('Page loaded.');
    }

    async searchGst(gstNumber) {
        console.log(`Entering GST Number: ${gstNumber}`);
        await this.page.fill(this.searchInput, gstNumber);
        await this.page.click(this.searchButton);

        console.log('Waiting for GST results to appear...');
        await this.page.waitForSelector(this.resultContainer, { timeout: 40000 });
        console.log('Results loaded.');
    }

    async getSearchResults() {
        const results = {};

        results.businessName = await this.getFieldValue('Business Name');
        results.pan = await this.getFieldValue('PAN');
        results.address = await this.getFieldValue('Address');
        results.entityType = await this.getFieldValue('Entity Type');
        results.natureOfBusiness = await this.getFieldValue('Nature of business');
        results.pincode = await this.getFieldValue('Pincode');
        results.departmentCode = await this.getFieldValue('Department Code');
        results.registrationType = await this.getFieldValue('Registration Type');
        results.registrationDate = await this.getFieldValue('Registration Date');

        return results;
    }

    async getFieldValue(fieldLabel) {
        // Match the <h4> label and fetch the next sibling text
        const locator = this.page.locator(`//h4[contains(text(),"${fieldLabel}")]/following-sibling::*[1]`);
        if (await locator.count() > 0) {
            return locator.first().innerText();
        }
        return 'N/A';
    }

    async searchByName(name) {
        console.log(`Searching by name: ${name}`);
        // Click on the "Search by Name" tab
        await this.page.click('text=Search by Name');
        await this.page.fill(this.searchInput, name);
        await this.page.click(this.searchButton);
        await this.page.waitForSelector('.block.rounded-lg.shadow-md.border.border-font-150', { timeout: 60000 });
        console.log('Name search results loaded.');
    }

    async getNameSearchResults() {
        const results = [];
        const resultContainer = this.page.locator('.block.rounded-lg.shadow-md.border.border-font-150');
        const rows = await resultContainer.locator('.flex.items-start.justify-between').all();

        for (const row of rows) {
            const tradeName = await row.locator('.text-base.font-semibold').innerText();
            const gstin = await row.locator('.text-s-14.font-medium').last().innerText();
            results.push({ tradeName, gstin });
        }

        return results;
    }
}

module.exports = { GstSearchPage };