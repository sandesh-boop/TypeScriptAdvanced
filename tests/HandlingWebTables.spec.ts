import { test, expect } from '@playwright/test';

//To get any row value - //table[@class="data-table text-nowrap striped mark-visited highlight-on-hover"]/tbody/tr[5]/td[5]
//To get first row any value - //table[@class="data-table text-nowrap striped mark-visited highlight-on-hover"]/tbody/tr/td[5]
//To get any whole row - //table[@class="data-table text-nowrap striped mark-visited highlight-on-hover"]/tbody/tr[5]
//To get any whole column - //table[@class="data-table text-nowrap striped mark-visited highlight-on-hover"]/tbody/tr[5]/td

test('Validate we table values', async ({ page }) => {

    await page.goto("https://www.screener.in/screens/1525180/daily-gainers/");
    
    //to get all company names in the table
    const AllCompnies = await page.locator('//table[@class="data-table text-nowrap striped mark-visited highlight-on-hover"]/tbody/tr/td[2]').all();

    //to get all the Qtr Profit values from table
    const AllProfit = await page.locator('//table[@class="data-table text-nowrap striped mark-visited highlight-on-hover"]/tbody/tr/td[8]').all();
    
    //Print one of the companies Profit value
    for(let i=0; i<AllCompnies.length; i++)
    {
        if((await AllCompnies[i].textContent())?.trim()==="TCS")
        {
            console.log(await AllProfit[i].textContent());
            break;
        }
    }
});