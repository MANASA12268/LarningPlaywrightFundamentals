import { test, expect } from "@playwright/test";

test("two users interact", async ({ browser }) => {
    let Context1 = await browser.newContext();
    let linkPage1 = await Context1.newPage();

    let Context2= await browser.newContext();
    let linkPage2 = await Context2.newPage();

    await linkPage1.goto("https://app.thetestingacademy.com/playwright/ttacart/");
    console.log("TTA-Cart page is opened");

    await linkPage2.goto(" https://tta-bank-digital-973242068062.us-west1.run.app/");
    console.log("TTA-Bank page is opned");
    await linkPage1.close();
    await linkPage2.close();
});