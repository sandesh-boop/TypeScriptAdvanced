//Shadow DOM / Shadow Root

import test from "@playwright/test";

test("Handle wesite with shadow dom",async({page})=>{
    await page.goto("https://shop.polymer-project.org/",{waitUntil:"networkidle"});

    await page.getByText("Men's Outerwear").nth(0).click();
});