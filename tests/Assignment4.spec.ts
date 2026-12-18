import test, { expect } from '@playwright/test';

//Search for "backpack" on Flipkart, sort the results by price low to high, and check that the first 5 prices are in ascending order.

test('Sort by Price on Flipkart', async ({ page }) => {
    
    await page.goto("https://www.flipkart.com");
    await page.waitForLoadState("load");
    try {
        await page.locator('//div[@class="q7ywiQ"]/span[@class="b3wTlE"]').click();
        
    } catch(e)
    {
        console.log("Login poup didn't came");
           
    }

    const searchBox = await page.locator('//input[@class="nw1UBF v1zwn26"]').first();
    await searchBox.fill("Backpack");
    await searchBox.press("Enter");

    await page.waitForLoadState("domcontentloaded");

    await page.locator('//div[text()="Price -- Low to High"]').click();
    await page.waitForTimeout(3000);

    const priceElement = await page.locator('//div[@class="hZ3P6w"]');
    let prices = [];

    for(let i=0; i<5; i++){
        let price = await priceElement.nth(i).innerText();
        let actualPrice = Number(price.replace(/[₹,]/g,''));
        prices.push(actualPrice);
    }
    console.log(prices);

    for(let i=0; i<prices.length-1; i++){
        expect(prices[i]).toBeLessThanOrEqual(prices[i + 1]);
    }
});