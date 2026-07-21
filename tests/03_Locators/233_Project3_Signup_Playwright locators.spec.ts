import { test, expect } from '@playwright/test';


test( 'Verify the signup page has an error with the incorrect email ID. ', async ( { page } ) => {

    await page.goto( "https://vwo.com/free-trial/" );
    await page.getByRole ('textbox', {name:"email"}).fill("abcd");

    await page.getByRole('checkbox').check();
    await page.getByRole('button',{name:"Create a Free Trial Account"}).click();

  //et error_PW_mesaage = await page.getByText("The email address you entered is incorrect").textContent();
   let message = await page.locator( "//div[contains(@class,'invalid-reason')]" ).first().textContent();
  expect(message).toContain("The email address you entered is incorrect.")



} );