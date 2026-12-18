import test from "@playwright/test";

test("catching multiple web elements with xpath",async({page})=>{
    await page.goto("https://automatewithbipin.com/");

    //Normal xpath
    await page.locator('//input[@id="pincode"]').fill("413512");
    await page.locator('//input[@placeholder="House no, street"]').fill("R-103, SouthEnd");

    //with multiple tag-attribute value
    await page.locator('//input[@class="form-field"][@name="city"]').fill("Pune");

    //by text function
    const  b = await page.locator('//span[text()="Home"]').isVisible();
    console.log(b);
    
    //by removing spaces from the text
    const c = await page.locator('//div[normalize-space(text()="Same Day")][@class="slot"]').isHidden();
    console.log(c);
   
    //handling with previous webelements
    const a = await page.locator('//td[text()="Laptop"]/following-sibling::td[1]').textContent();
    console.log(a);

    //handling with preceeding webelements
    const x = await page.locator('//td[text()="25000"]/preceding-sibling::td[1]').textContent();
    console.log(x);
    
});