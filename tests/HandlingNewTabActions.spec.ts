import test from "@playwright/test";

test("perform few actions on new tab opened", async({page,context})=>{
    await page.goto("https://playwright.dev/");

    await page.locator('//a[@aria-label="GitHub repository"]').click();

    //wait for the event popup
    await page.waitForEvent('popup');

    const tabs = await context.pages();
    console.log(tabs.length);

    //to ensure that the tab is completely loaded
    await tabs[1].waitForLoadState();
    
    console.log(tabs[1].title());
    await tabs[1].locator('//button[@id="_R_3idahlik5_"]').click();

    await tabs[1].waitForTimeout(1000);

    //to clsoe the newly opened tab
    await tabs[1].close();

    //to close all the tabs in the browser.
    await context.close();
    
})