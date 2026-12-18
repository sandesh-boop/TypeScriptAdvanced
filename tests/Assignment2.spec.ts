import test from "@playwright/test";

test("Count Sweater Listings on Flipkart",async({page})=>{
    await page.goto("https://www.flipkart.com/");
    await page.waitForLoadState("load");
    try {
        await page.locator('//div[@class="q7ywiQ"]/span[@class="b3wTlE"]').click();
        
    } catch(e)
    {
        console.log("Login poup didn't came");
           
    }
    await page.locator('//div[text()="Fashion"]').click();
    await page.locator('//div[text()="Winter store "]').click();
    await page.locator('//div[text()="Sweaters "]').first().click();

    const ProCount = await page.locator('//span[@class="KM04z2"]').innerText();
    const count = ProCount.match(/of\s*([\d,]+)/)?.[1];
    console.log(count);

});

/*    
match() returns an array of matches.
/ /	  Starts and ends the regex
of	  Matches the exact text of
\s*	  Matches zero or more spaces
( )	  Capturing group – stores matched text
[\d,] Matches a digit (0–9) or comma
+	  Matches one or more occurrences
[1]   Returns the first captured group
 */