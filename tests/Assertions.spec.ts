import { test, expect } from '@playwright/test';

test('assert after login', async ({ page }) => {

    await page.goto("https://demoblaze.com/index.html");

    await page.locator('//a[@id="login2"]').click();
    await page.locator('//input[@id="loginusername"]').fill("bipin1234");
    await page.locator('//input[@id="loginpassword"]').fill("Password_1234");
    await page.locator('//button[text()="Log in"]').click();

    //Assertions-1
    expect(await page.locator('//a[@id="logout2"]')).toHaveText("Log out");

    page.waitForTimeout(2000);

    //Assertions-2
    const text = await page.locator('//a[text()="Welcome bipin1234"]').textContent();
    console.log(text);
    expect(text).toBe("Welcome bipin1234");
});