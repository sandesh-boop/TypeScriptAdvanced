import test from "@playwright/test";

test("checkboxes", async({page})=>{
    await page.goto("https://automatewithbipin.com/");
    await page.locator('//div[text()="Checkbox"]').click();

    await page.locator('//input[@id="terms"]').click();
    const b = await page.locator('//input[@id="terms"]').isChecked();
    console.log(b);
    
    console.log(await page.locator('//input[@id="newsletter"]').isChecked());

});