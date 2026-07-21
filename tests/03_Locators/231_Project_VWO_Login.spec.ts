import{test,expect} from "@playwright/test";

test("TC1:verify the app.vwo login is not working", async({page})=>{

    await page.goto("https://app.vwo.com/#login");

    //default locators
    //id,Name,class,Tag,Custom Locators(via CSS selector)

    // Css slector=> browser -Css engine, Help you to find the element
    // by using the default elements
    // id=>#id
    //className=>.
    //name=> [name="value"]
    // Tag =>[tag]

    //<input 
    //  type="email"
    //  class="text-input W(100%)"
    //  name="username" 
    //  vwo-html-translate-attr="placeholder" 
    //  vwo-html-translate-placeholder="login:enterEmailID"
    //  id="login-username" 
    //  data-qa="hocewoqisi"
    //  placeholder="Enter email ID">

    let user_name = page.locator("#login-username");
    let password = page.locator("#login-password");
    let signin = page.locator("#js-login-btn")

    await user_name.fill("manasa@gmail.com");
    await password.fill("123");
    await signin.click();
    console.log("All Actions completed");

    let error_message = page.locator("#js-notification-box-msg");
    await expect(error_message).toContainText("Your email, password, IP address or location did not match")


});

