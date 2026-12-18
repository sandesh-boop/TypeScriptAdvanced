import test from '@playwright/test';

test('visible area screenshot', async ({ page }) => {
    await page.goto("https://playwright.dev/");

    //capture Screenshots
    await page.screenshot({path:"Screenshots/VisibleView.png", fullPage:false});
});

test('FULL SCREEN WITH SROLLABLE area screenshot', async ({ page }) => {
    await page.goto("https://playwright.dev/");

    //capture Screenshots
    await page.screenshot({path:"Screenshots/FullView.png", fullPage:true});
});

test('screenshot of a webelement', async ({ page }) => {
    await page.goto("https://playwright.dev/");

    //capture Screenshots
    await page.locator('//img[@src="img/logos/Browsers.png"]').screenshot({path:"Screenshots/WebelementView.png"})
});