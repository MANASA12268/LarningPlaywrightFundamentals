import { test, expect } from '@playwright/test';

test('Verify element by filter', async({page})=>{

    await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter")
    const forgottonpasswordlink = page.locator('a.list-group-item').filter({hasText:'Forgotten Password'})
    await forgottonpasswordlink.click();
     // await page.pause();


    // Order" vs "Order History
    //  /^Order/
      const accountLinks = page.locator('a.list-group-item');
    await expect(accountLinks).toHaveCount(13);

    const privacyLink = page.locator('footer a').filter({ hasText: 'Privacy Policy' });
    await expect(privacyLink).toHaveAttribute('href', '#privacy-policy');
    await page.waitForTimeout(10000);


});  