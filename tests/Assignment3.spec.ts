import test, { errors } from "@playwright/test";

test("Price Slider on Amazon.in",async({page})=>{

    await page.goto("https://www.amazon.in/");
    await page.locator('//input[@placeholder="Search Amazon.in"]').fill("Headphones");
    await page.locator('//input[@id="nav-search-submit-button"]').click();

    const slider = await page.locator('//input[@id="p_36/range-slider_slider-item_upper-bound-slider"]');

    const box = await slider.boundingBox();
    console.log(box);

    if(!box){
        throw Error("Price slide not found");
    }

    const startX = box.x + 100;
    const startY = box.y + box.height / 2;

    const x = startX + 2000;

    await page.mouse.move(startX,startY);
    await page.mouse.down();
    await page.mouse.move(x,startY, { steps: 10 });
    await page.mouse.up();

});