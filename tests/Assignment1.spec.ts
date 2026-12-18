import test from '@playwright/test';

test('handling trending searches and Autosuggest', async ({ page }) => {
    
    //handling trending searches
    await page.goto("https://search.yahoo.com/?guccounter=1");

    const count = await page.locator('//ul[@class="compArticleList story-list chip-list theme-trendingChips"]/li').all();
    console.log(count.length);

    for(let i of count){
        let text = await i.innerText();
        console.log(text.replace(/^\d+\s*/,'').trim());
    }
    //Autosuggest
    await page.locator('//input[@placeholder="Search the web"]').pressSequentially("Hello Kitty",{delay:100});

    await page.waitForTimeout(2000);

    const nos = await page.locator('//ul[@id="sa-tray-0"]//li').all();
    console.log(nos.length);

    for(let j of nos){
        console.log(await j.innerText());
    }   
});

