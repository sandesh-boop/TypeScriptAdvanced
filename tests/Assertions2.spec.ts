import test, { expect } from "@playwright/test";

test("assertions",async({page})=>{
    await page.goto("https://playwright.dev/");

    await expect(page).toHaveTitle(/Playwright/);
});

test("download",async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/download");
    await page.locator('//a[text()="probe.png"]').click();

    //wait for download 
    const downlaod = await page.waitForEvent("download");

    expect(await downlaod.failure()).toBeNull();
});
