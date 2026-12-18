import test from "@playwright/test";

test("Dropdown & Autosuggestions handeling", async ({page})=>{
    await page.goto("https://www.wikipedia.org/");
    await page.locator('//select[@id="searchLanguage"]').selectOption("Suomi");//with text
    await page.locator('//select[@id="searchLanguage"]').selectOption({index:45});//with index {argumant:value}
    await page.locator('//select[@id="searchLanguage"]').selectOption("ta");//with value

    //print the count of values in dropdown
    const count = await page.locator('//select[@id="searchLanguage"]/option').all();
    console.log(count.length);

    //print particular values from the dropdown
    console.log(await count[0].textContent());

    //print all values from the dropdown
    for(let i of count){
        console.log(await i.textContent());
    }
});

/* test("Dropdown",async({page})=>{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await page.locator('//select[@id="dropdown-class-example"]').selectOption("Option2");

    const dropdown = await page.locator('//select[@id="dropdown-class-example"]/option').all();
    console.log(await dropdown[2].textContent());

    for(let i of dropdown){
        console.log(await i.textContent());
    }
    
}); */  
