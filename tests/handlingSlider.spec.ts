
import { test, expect } from '@playwright/test';

test('move the slider to the center', async ({ page }) => {
    await page.goto('https://jqueryui.com/resources/demos/slider/default.html');

    const track = await page.locator('//div[@id="slider"]');

    const block = await page.locator('//span[@class="ui-slider-handle ui-corner-all ui-state-default"]');

    //to get the x, y coordinated width & hight of the track.
    let box = await track.boundingBox();
    console.log(box);
    
    if(!box){
        throw new Error("there is coordinate for tracks available.");   
    }

    const x = box.x + box.width/2;
    const y = box.y;

    await block.hover();
    await page.mouse.down();
    await page.mouse.move(x,y);
    await page.mouse.up();
    
});

