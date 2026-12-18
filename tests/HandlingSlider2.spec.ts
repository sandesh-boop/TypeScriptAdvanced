import { test, expect } from '@playwright/test';

test('move the slider to the 5500 price', async ({ page }) => {
    await page.goto("https://automatewithbipin.com/");
    await page.locator('//div[text()="Mouse Action Advanced"]').click();
    
    const slide = await page.locator('//div[@id="budgetSlider"]');

    let box = await slide.boundingBox();
    console.log(box);

    if(!box){
        throw new Error("Details not available");
    } 

    const x = box.x + box.width/2;
    const y = box.y;

    await page.mouse.down();
    await page.mouse.move(x,y);
    await page.mouse.up();

});