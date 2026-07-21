import { test, expect } from '@playwright/test';

test('Basic Web Test - Verify Select!', async ({ page }) => {

    // Open the dropdown
     await page.goto('https://app.thetestingacademy.com/playwright/tables/dropdowns');
     await page.locator ('#lang-trigger').click();
     await page.getByRole('option', { name: 'Java', exact: true }).click();
     await page.pause()

     await page.getByTestId('experience-trigger').click();
    await page.getByText("Mid-level (4-6 years)", { exact: true }).click();

});

