import test from "@playwright/test";

test("autosuggestions handeling", async({page})=>{
    await page.goto("https://www.google.com/");
    await page.locator('//textarea[@name="q"]').pressSequentially("Right", {delay:100});

    //await page.waitForTimeout(2000); can use intead of press seqentially method.

    //to get the auto suggest count.
    const count = await page.locator('//div[@id="Alh6id"]//li').all();
    console.log(await count.length);

    //get any perticular autosuggest text
    console.log(await count[2].innerText());

    //print all auto suggest
    for(let i of count){
        console.log(await i.innerText());
    }
});