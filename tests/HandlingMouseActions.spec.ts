import test from "@playwright/test";

test("mouse hover",async({page})=>{
    await page.goto("https://automatewithbipin.com/");
    await page.locator('//div[text()="Mouse Action"]').click();

    //hovering
    await page.locator('//button[@id="hoverBtn"]').hover();
});

test("Right click and hovering",async({page})=>{
    await page.goto("https://deluxe-menu.com/popup-mode-sample.html");
    await page.locator('//img[@src="data-samples/images/popup_pic.gif"]').click({button:"right"});

    //hovering
    await page.locator('//td[@id="dm2m1i1tdT"]').hover();
    await page.locator('//td[@id="dm2m2i1tdT"]').hover();

    await page.locator('//td[text()="Description of Files"]').click();
});

test("drag and drop",async({page})=>{
    await page.goto("https://automatewithbipin.com/");
    await page.locator('//div[text()="Mouse Action Advanced"]').click();

    const source = await page.locator('//div[@id="dragMe"]');
    const dest = await page.locator('//div[@id="dropHere"]');

    //drag & drop
    await source.dragTo(dest);
});