import test from "@playwright/test";

test("Access the flipcart site and get the title", async({page})=> {
    await page.goto("https://www.flipkart.com/");
    console.log(await page.title()); 
})

test("Access amazon site and perform all getBy oprations", async({page})=> {
    await page.goto("https://www.amazon.in/");
    await page.getByRole("searchbox").fill("toy car");
    await page.waitForTimeout(2000);
    await page.locator('//input[@type="submit"]').click();
    
})