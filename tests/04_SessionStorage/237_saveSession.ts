import { chromium } from "playwright"

async function savesession() {
    const browser = await chromium.launch( { headless: false } );
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto( "https://app.wingify.com/#/login" );

    await page.fill( "#login-username", "manasa.arravati@perigorddata.com" );
    await page.fill( "#login-password", "Manasa123!" );

    await page.click( "#js-login-btn" );

    await page.waitForURL( /#\/(dashboard|home)/ );

    await context.storageState( { path: "./user-session.json" } );

    console.log( "Session saved successfully" );

    await browser.close();
}

savesession();