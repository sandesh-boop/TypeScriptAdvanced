import test from '@playwright/test';


test('visible area screenshot', async ({ page }) => {
    await page.goto("https://playwright.dev/");

    //capture Screenshots
    const time = new Date().toISOString().replace(/[:.]/g,"_");
    
    await page.screenshot({path:`Screenshots/ViewWithTimeStamp_${time}.png`, fullPage:false});
});
